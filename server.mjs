// MacWeb server: serves the site and relays requests for the Scramjet proxy.
// Run:  node server.mjs        (PORT env var sets the port, default 8080)
// No npm packages needed (Node 20 or newer).
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import dns from 'node:dns';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = +process.env.PORT || 8080;
const ALLOW_PRIVATE = process.env.ALLOW_PRIVATE === '1'; // testing only: lets the relay reach localhost/LAN
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.map': 'application/json', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8' };

/* ---------- safety: never let the relay reach this machine's private network ---------- */
function isPrivateIp(ip) {
  if (net.isIPv6(ip)) {
    const l = ip.toLowerCase();
    if (l === '::1' || l === '::' || l.startsWith('fe80') || l.startsWith('fc') || l.startsWith('fd')) return true;
    const m = l.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    return m ? isPrivateIp(m[1]) : false;
  }
  const [a, b] = ip.split('.').map(Number);
  return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
}
/* Site names are looked up over DNS-over-HTTPS (Cloudflare, then Google) so a filtering DNS on the host's network
   cannot swap in a "blocked" address. If DoH is unreachable it falls back to the system resolver. */
const dohCache = new Map();
let dohDownUntil = 0;
async function doh(host, type) {
  for (const base of ['https://1.1.1.1/dns-query', 'https://8.8.8.8/resolve']) {
    try {
      const r = await fetch(base + '?name=' + encodeURIComponent(host) + '&type=' + type, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(2500) });
      const j = await r.json();
      const want = type === 'A' ? 1 : 28;
      const a = (j.Answer || []).filter(x => x.type === want).map(x => x.data);
      if (a.length || j.Status === 0) return a;
    } catch { }
  }
  return null;
}
async function resolveHost(host) {
  const hit = dohCache.get(host);
  if (hit && hit.t > Date.now()) return hit.v;
  let v = null;
  if (Date.now() > dohDownUntil) {
    const [a4, a6] = await Promise.all([doh(host, 'A'), doh(host, 'AAAA')]);
    if (a4 === null && a6 === null) dohDownUntil = Date.now() + 60000;
    else { v = [...(a4 || []).map(address => ({ address, family: 4 })), ...(a6 || []).map(address => ({ address, family: 6 }))]; if (!v.length) v = null; }
  }
  if (!v) v = await new Promise(ok => dns.lookup(host, { all: true }, (err, list) => ok(err ? null : list.map(x => ({ address: x.address, family: x.family })))));
  if (v) dohCache.set(host, { v, t: Date.now() + 60000 });
  return v;
}
function safeLookup(hostname, opts, cb) {
  if (typeof opts === 'function') { cb = opts; opts = {}; }
  opts = opts || {};
  (async () => {
    let list = net.isIP(hostname) ? [{ address: hostname, family: net.isIPv6(hostname) ? 6 : 4 }] : await resolveHost(hostname);
    if (!list || !list.length) { const e = new Error('could not find that site'); e.code = 'ENOTFOUND'; return cb(e); }
    if (!ALLOW_PRIVATE && list.some(x => isPrivateIp(x.address))) return cb(new Error('refused: that name points to a private network address'));
    if (opts.family === 4 || opts.family === 6) { const f = list.filter(x => x.family === opts.family); if (f.length) list = f; }
    if (opts.all) return cb(null, list);
    const first = list.find(x => x.family === 4) || list[0];
    cb(null, first.address, first.family);
  })().catch(e => cb(e));
}
function checkTarget(u) {
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('only http and https are allowed');
  const h = u.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(h) && !ALLOW_PRIVATE && isPrivateIp(h)) throw new Error('refused: private network address');
}
/* Browsers always send Origin on these calls. Only accept our own pages so other sites cannot use this relay. */
function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true;
  try { return new URL(o).host === req.headers.host; } catch { return false; }
}
const b64dec = s => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));
const b64enc = o => Buffer.from(JSON.stringify(o), 'utf8').toString('base64url');
const HOP = new Set(['connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization', 'te', 'trailer', 'transfer-encoding', 'upgrade', 'host', 'content-length']);

/* ---------- HTTP relay ---------- */
async function readBody(req) { const c = []; for await (const x of req) c.push(x); return Buffer.concat(c); }
function fail(res, msg, code = 502) { if (!res.headersSent) res.writeHead(code, { 'x-relay-error': encodeURIComponent(msg), 'cache-control': 'no-store' }); res.end(); }

async function relayFetch(req, res) {
  if (!sameOrigin(req)) return fail(res, 'bad origin', 403);
  let meta, target;
  try { meta = b64dec(req.headers['x-relay']); target = new URL(meta.url); checkTarget(target); } catch (e) { return fail(res, e.message || 'bad request', 400); }
  const body = await readBody(req);
  const headers = [];
  let hasAE = false;
  for (const [k, v] of meta.headers || []) {
    const l = k.toLowerCase();
    if (HOP.has(l)) continue;
    if (l === 'accept-encoding') { hasAE = true; continue; }
    headers.push(k, String(v));
  }
  headers.push('Accept-Encoding', 'gzip, deflate, br'); // we decompress below, so the browser always gets plain bytes
  headers.push('Host', target.host);
  if (body.length || !['GET', 'HEAD'].includes(meta.method)) headers.push('Content-Length', String(body.length));
  const lib = target.protocol === 'https:' ? https : http;
  const up = lib.request({ protocol: target.protocol, hostname: target.hostname.replace(/^\[|\]$/g, ''), port: target.port || undefined, path: target.pathname + target.search, method: meta.method, headers, lookup: safeLookup, timeout: 120000 /* idle limit: cloud gaming sign-in and session calls long-poll for a minute or more */ }, ures => {
    const out = [];
    for (let i = 0; i < ures.rawHeaders.length; i += 2) {
      const k = ures.rawHeaders[i], l = k.toLowerCase();
      if (HOP.has(l) || l === 'content-encoding' || l === 'content-length') continue;
      out.push([k, ures.rawHeaders[i + 1]]);
    }
    let stream = ures;
    const enc = (ures.headers['content-encoding'] || '').toLowerCase().trim();
    try {
      if (enc === 'gzip' || enc === 'x-gzip') stream = ures.pipe(zlib.createGunzip());
      else if (enc === 'deflate') stream = ures.pipe(zlib.createInflate());
      else if (enc === 'br') stream = ures.pipe(zlib.createBrotliDecompress());
    } catch { }
    res.writeHead(200, { 'x-relay-meta': b64enc({ status: ures.statusCode, statusText: ures.statusMessage || '', headers: out }), 'cache-control': 'no-store', 'content-type': 'application/octet-stream' });
    if (meta.method === 'HEAD' || [101, 204, 205, 304].includes(ures.statusCode)) { ures.resume(); return res.end(); }
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
  up.on('timeout', () => up.destroy(new Error('upstream timed out')));
  up.on('error', e => fail(res, e.code === 'ENOTFOUND' ? 'could not find that site' : (e.message || 'upstream error')));
  res.on('close', () => up.destroy());
  up.end(body);
}

/* ---------- WebSocket relay: after both handshakes the bytes are piped straight through ---------- */
function relayWs(req, socket, head) {
  const bad = (code, msg) => { try { socket.end(`HTTP/1.1 ${code} ${msg}\r\nConnection: close\r\n\r\n`); } catch { } };
  if (!sameOrigin(req)) return bad(403, 'Forbidden');
  let meta, target;
  try {
    meta = b64dec(new URL(req.url, 'http://x').searchParams.get('m'));
    target = new URL(meta.url);
    if (target.protocol === 'wss:') target.protocol = 'https:'; else if (target.protocol === 'ws:') target.protocol = 'http:'; else throw new Error('bad scheme');
    checkTarget(target);
  } catch { return bad(400, 'Bad Request'); }
  const clientKey = req.headers['sec-websocket-key'];
  if (!clientKey) return bad(400, 'Bad Request');
  const protocols = (req.headers['sec-websocket-protocol'] || '').split(',').map(s => s.trim()).filter(Boolean);
  const headers = [];
  for (const [k, v] of meta.headers || []) {
    const l = k.toLowerCase();
    if (HOP.has(l) || l.startsWith('sec-websocket-') || l === 'accept-encoding') continue;
    headers.push(k, String(v));
  }
  headers.push('Host', target.host, 'Connection', 'Upgrade', 'Upgrade', 'websocket', 'Sec-WebSocket-Version', '13', 'Sec-WebSocket-Key', crypto.randomBytes(16).toString('base64'));
  if (protocols.length) headers.push('Sec-WebSocket-Protocol', protocols.join(', '));
  const lib = target.protocol === 'https:' ? https : http;
  const up = lib.request({ protocol: target.protocol, hostname: target.hostname.replace(/^\[|\]$/g, ''), port: target.port || undefined, path: target.pathname + target.search, method: 'GET', headers, lookup: safeLookup, timeout: 20000 });
  up.on('upgrade', (ures, usock, uhead) => {
    const accept = crypto.createHash('sha1').update(clientKey + GUID).digest('base64');
    const proto = ures.headers['sec-websocket-protocol'];
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + (proto ? '\r\nSec-WebSocket-Protocol: ' + proto : '') + '\r\n\r\n');
    if (uhead && uhead.length) socket.write(uhead);
    if (head && head.length) usock.write(head);
    usock.setTimeout(0); usock.pipe(socket); socket.pipe(usock);
    const end = () => { usock.destroy(); socket.destroy(); };
    usock.on('error', end); socket.on('error', end); usock.on('close', end); socket.on('close', end);
  });
  up.on('response', () => { bad(502, 'Bad Gateway'); up.destroy(); });
  up.on('timeout', () => up.destroy());
  up.on('error', () => bad(502, 'Bad Gateway'));
  up.end();
}

/* ---------- static files ---------- */
const BOOT_PAGE = `<!doctype html><meta charset="utf-8"><title>Loading…</title><body style="margin:0;background:#101729;color:#b9c0ce;font:15px system-ui;display:grid;place-items:center;height:100vh">Starting the proxy…<script>
// The service worker is not controlling this page yet. Register it, then reload so it can take over.
(async()=>{try{const b=new URL('../',location.href).href;const t=+sessionStorage.getItem('mwboot')||0;if(t>3){document.body.textContent='The proxy could not start. Open the main page first, then try again.';return}
sessionStorage.setItem('mwboot',t+1);await navigator.serviceWorker.register(b+'sw.js',{scope:b});await navigator.serviceWorker.ready;setTimeout(()=>location.reload(),250)}catch(e){document.body.textContent='This browser blocked the proxy service worker: '+e.message}})();
</script>`;

function serveStatic(req, res) {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT + path.sep) || /(^|[\\/])(server\.mjs|check\.mjs|package\.json|start\.(sh|command|bat)|node_modules)([\\/]|$)/.test(path.relative(ROOT, file))) { res.writeHead(404); return res.end('Not found'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found'); }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'content-length': st.size, 'cache-control': file.endsWith('sw.js') ? 'no-cache' : 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}


/* ---------- AI assistant backend: Groq by default (key stays on the server) ---------- */
// Set GROQ_API_KEY in the environment. The browser never sees it. Optional: GROQ_MODEL, AI_ACCESS_CODE.
const AI_PROVIDERS = {
  groq: { base: 'https://api.groq.com/openai/v1', env: 'GROQ_API_KEY', model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b' },
  openai: { base: 'https://api.openai.com/v1', env: null, model: 'gpt-4o-mini' },
  openrouter: { base: 'https://openrouter.ai/api/v1', env: null, model: 'openai/gpt-oss-120b' },
};
const AI_FALLBACK_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant', 'qwen/qwen3-32b'];
const aiHits = new Map(); // ip -> [timestamps] (simple rate limit: 30 requests per minute)
const aiLimited = ip => { const now = Date.now(), a = (aiHits.get(ip) || []).filter(t => now - t < 60000); a.push(now); aiHits.set(ip, a); if (aiHits.size > 5000) for (const [k, v] of aiHits) if (!v.some(t => now - t < 60000)) aiHits.delete(k); return a.length > 30; };
const jsonRes = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(obj)); };
const aiBody = (req, max) => new Promise((ok, no) => { let n = 0; const c = []; req.on('data', d => { n += d.length; if (n > max) { no(new Error('Request too large')); req.destroy(); } else c.push(d); }); req.on('end', () => ok(Buffer.concat(c).toString('utf8'))); req.on('error', no); });
let aiModelCache = { t: 0, list: AI_FALLBACK_MODELS };

async function aiModels(res) {
  const key = process.env.GROQ_API_KEY;
  if (key && Date.now() - aiModelCache.t > 600000) {
    try {
      const r = await fetch(AI_PROVIDERS.groq.base + '/models', { headers: { authorization: 'Bearer ' + key }, signal: AbortSignal.timeout(8000) });
      if (r.ok) {
        const j = await r.json();
        const list = (j.data || []).map(m => m.id).filter(id => id && !/whisper|tts|guard|playai|orpheus|llama-3\.3/i.test(id)).sort();
        if (list.length) aiModelCache = { t: Date.now(), list };
      }
    } catch (e) { }
  }
  jsonRes(res, 200, { models: aiModelCache.list, default: AI_PROVIDERS.groq.model });
}

async function aiChat(req, res) {
  const ip = req.socket.remoteAddress || '';
  if (aiLimited(ip)) return jsonRes(res, 429, { error: 'Too many requests. Wait a minute and try again.' });
  let b;
  try { b = JSON.parse(await aiBody(req, 300 * 1024)); } catch (e) { return jsonRes(res, 400, { error: 'Bad request.' }); }
  const prov = AI_PROVIDERS[b.provider || 'groq'];
  if (!prov) return jsonRes(res, 400, { error: 'Unknown AI provider.' });
  const need = process.env.AI_ACCESS_CODE;
  const userKey = typeof b.key === 'string' ? b.key.trim() : '';
  if (need && !userKey && b.code !== need) return jsonRes(res, 401, { error: 'This assistant needs an access code.' });
  const key = userKey || (prov.env && process.env[prov.env]) || '';
  if (!key) return jsonRes(res, 503, { error: prov.env ? 'The AI backend has no key yet. Set the GROQ_API_KEY environment variable on the server and restart it (or paste your own key in Settings > AI Assistant).' : 'This provider needs your own API key. Paste it in Settings > AI Assistant.' });
  const model = typeof b.model === 'string' && /^[\w.\-:\/]{1,100}$/.test(b.model) && !/llama-3\.3/i.test(b.model) ? b.model : prov.model;
  if (!Array.isArray(b.messages) || !b.messages.length || b.messages.length > 60) return jsonRes(res, 400, { error: 'Send between 1 and 60 messages.' });
  const messages = [];
  for (const m of b.messages) {
    if (!m || !['system', 'user', 'assistant'].includes(m.role) || typeof m.content !== 'string' || m.content.length > 24000) return jsonRes(res, 400, { error: 'Bad message.' });
    messages.push({ role: m.role, content: m.content });
  }
  const temperature = Math.min(2, Math.max(0, Number(b.temperature) || 0.7));
  const ctl = new AbortController();
  res.on('close', () => ctl.abort());
  let up;
  try {
    up = await fetch(prov.base + '/chat/completions', { method: 'POST', signal: ctl.signal, headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ model, messages, temperature, stream: true, max_tokens: 4096 }) });
  } catch (e) { return jsonRes(res, 502, { error: 'Could not reach the AI service.' }); }
  if (!up.ok) {
    let msg = 'The AI service returned an error (' + up.status + ').';
    try { const j = await up.json(); if (j && j.error && j.error.message) msg = String(j.error.message).slice(0, 400); } catch (e) { }
    return jsonRes(res, up.status === 401 ? 401 : up.status === 429 ? 429 : 502, { error: msg });
  }
  res.writeHead(200, { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' });
  try { for await (const chunk of up.body) { if (!res.write(chunk)) await new Promise(r => res.once('drain', r)); } } catch (e) { }
  res.end();
}

/* ---------- weather: the widget asks this site, and this site asks the weather services ---------- */
// Same-origin for the browser (so no filter or CORS rule can get in the way), cached 15 minutes, with a second geocoder and a stale-copy fallback.
const wxCache = new Map(); // key -> { t, v }
const wxGet = async url => { const r = await fetch(url, { headers: { 'user-agent': 'MacWeb/7 (weather widget)', accept: 'application/json' }, signal: AbortSignal.timeout(9000) }); if (!r.ok) throw new Error('http ' + r.status); return r.json(); };
const wxTry = async (fn, n = 2) => { let e; for (let i = 0; i < n; i++) { try { return await fn(); } catch (x) { e = x; await new Promise(r => setTimeout(r, 400)); } } throw e; };
async function wxPlace(city) {
  try {
    const g = await wxTry(() => wxGet('https://geocoding-api.open-meteo.com/v1/search?count=1&name=' + encodeURIComponent(city)));
    const r = g.results && g.results[0]; if (r) return { lat: r.latitude, lon: r.longitude, name: r.name };
    if (g && !g.error) { /* the service answered and knows no such place; double-check with a second geocoder below */ }
  } catch { }
  const n = await wxTry(() => wxGet('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(city)));
  if (Array.isArray(n) && n[0]) return { lat: +n[0].lat, lon: +n[0].lon, name: String(n[0].name || city).slice(0, 60) };
  return null;
}
async function weatherApi(req, res, u) {
  const ip = req.socket.remoteAddress || '';
  if (aiLimited('wx' + ip)) return jsonRes(res, 429, { error: 'busy' });
  const city = (u.searchParams.get('city') || '').trim().slice(0, 80), units = u.searchParams.get('units') === 'celsius' ? 'celsius' : 'fahrenheit';
  let lat = parseFloat(u.searchParams.get('lat')), lon = parseFloat(u.searchParams.get('lon'));
  const byGeo = !city && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
  if (!city && !byGeo) return jsonRes(res, 400, { error: 'bad request' });
  const key = (byGeo ? lat.toFixed(2) + ',' + lon.toFixed(2) : city.toLowerCase()) + '|' + units, hit = wxCache.get(key);
  if (hit && Date.now() - hit.t < 900000) return jsonRes(res, 200, hit.v);
  try {
    let name = 'My location';
    if (!byGeo) { const p = await wxPlace(city); if (!p) return jsonRes(res, 404, { error: 'nocity' }); ({ lat, lon, name } = p); }
    const f = await wxTry(() => wxGet('https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&temperature_unit=' + units + '&timezone=auto&forecast_days=1'));
    const v = { name, t: f.current.temperature_2m, c: f.current.weather_code, hi: f.daily.temperature_2m_max[0], lo: f.daily.temperature_2m_min[0] };
    wxCache.set(key, { t: Date.now(), v }); if (wxCache.size > 500) wxCache.delete(wxCache.keys().next().value);
    jsonRes(res, 200, v);
  } catch (e) {
    if (hit) return jsonRes(res, 200, hit.v); // an old answer beats none
    jsonRes(res, 502, { error: 'unavailable' });
  }
}

const server = http.createServer({ maxHeaderSize: 128 * 1024 }, (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/relay/ping') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }); return res.end('{"ok":true,"name":"macweb-relay"}'); }
  if (u.pathname === '/relay/fetch' && req.method === 'POST') return relayFetch(req, res).catch(e => fail(res, e.message));
  if (u.pathname === '/api/weather' && req.method === 'GET') return weatherApi(req, res, u).catch(() => jsonRes(res, 502, { error: 'unavailable' }));
  if (u.pathname === '/api/ai/status') return jsonRes(res, 200, { ok: true, groq: !!process.env.GROQ_API_KEY, model: AI_PROVIDERS.groq.model, code: !!process.env.AI_ACCESS_CODE });
  if (u.pathname === '/api/ai/models') return aiModels(res).catch(() => jsonRes(res, 200, { models: AI_FALLBACK_MODELS, default: AI_PROVIDERS.groq.model }));
  if (u.pathname === '/api/ai/chat' && req.method === 'POST') return aiChat(req, res).catch(e => { if (!res.headersSent) jsonRes(res, 500, { error: 'AI backend error.' }); else res.end(); });
  if (u.pathname.startsWith('/~sj/')) { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); return res.end(BOOT_PAGE); }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveStatic(req, res);
});
server.on('upgrade', (req, socket, head) => {
  socket.on('error', () => { });
  if (new URL(req.url, 'http://x').pathname === '/relay/ws') relayWs(req, socket, head); else socket.destroy();
});
server.listen(PORT, () => console.log('MacWeb running at http://localhost:' + PORT));

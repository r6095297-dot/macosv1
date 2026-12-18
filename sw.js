/* MacWeb service worker: caches the app's own files and runs the Scramjet proxy for /~sj/ addresses. */
/* Service workers have no URL.createObjectURL, but Scramjet captures it at load time. Only the huge data: URL path needs it. */
if (!URL.createObjectURL) { URL.createObjectURL = () => { throw new Error('createObjectURL is not available in a service worker'); }; URL.revokeObjectURL = () => { }; }
importScripts('scram/scramjet_bundled.js', 'scram/common.js', 'scram/adblock.js');
const V = 'macweb-v36', JARCACHE = 'mw-sj', SHELL = ['./', 'index.html', 'games.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const BASE = new URL('./', self.registration.scope).href, PREFIX = new URL('~sj/', BASE);
const P_AB = new URL('scram/adblock', BASE).pathname, ABKEY = BASE + 'scram/ab.json', P_COOKIES = new URL('scram/cookies.json', BASE).pathname, P_COOKIE = new URL('scram/cookie', BASE).pathname, P_CLEAR = new URL('scram/cookie-clear', BASE).pathname, P_INJECT = new URL('scram/inject.js', BASE).pathname;

/* cookies for proxied sites live here and are saved so they survive the worker being stopped */
const jar = new $scramjet.CookieJar(), JARKEY = BASE + 'scram/jar.json';
/* Google and YouTube show a full-page cookie-consent wall to a browser with no cookies. These two cookies are the "accepted" answer, put in the jar whenever it has none. */
const CONSENT = 'Path=/; Max-Age=31536000; Secure; SameSite=Lax', SOCS = 'SOCS=CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg';
const SEED = [['https://www.google.com/', SOCS + '; Domain=.google.com; ' + CONSENT], ['https://www.google.com/', 'CONSENT=YES+cb; Domain=.google.com; ' + CONSENT], ['https://www.youtube.com/', SOCS + '; Domain=.youtube.com; ' + CONSENT], ['https://www.youtube.com/', 'CONSENT=YES+cb; Domain=.youtube.com; ' + CONSENT]];
function seedJar() { let has = false; try { has = jar.dump().includes('SOCS'); } catch (e) { } if (!has) for (const [u, c] of SEED) { try { jar.setCookies(c, new URL(u)); } catch (e) { } } }
/* ad blocker: on by default; the page tells this worker when the setting changes, and the choice is saved so it survives the worker being stopped */
const adb = MW_SJ.adb;
const abReady = (async () => { adb.on = true; try { const c = await caches.open(JARCACHE), r = await c.match(ABKEY); if (r) adb.on = (await r.text()) === '1'; } catch (e) { } })();
let abPending = 0, abTimer = 0;
adb.onBlock = () => { abPending++; if (!abTimer) abTimer = setTimeout(async () => { const n = abPending; abPending = 0; abTimer = 0; try { (await self.clients.matchAll({ includeUncontrolled: true })).forEach(c => { if (c.frameType !== 'nested') c.postMessage({ sjAd: n }); }); } catch (e) { } }, 500); };
const jarReady = (async () => { try { const c = await caches.open(JARCACHE), r = await c.match(JARKEY); if (r) jar.load(await r.text()); } catch (e) { } seedJar(); })();
/* Saved straight away (no delay) so a worker that is stopped right after a sign-in step cannot lose the new cookies. */
let saveChain = Promise.resolve(); const saveJar = () => { saveChain = saveChain.then(async () => { try { const c = await caches.open(JARCACHE); await c.put(JARKEY, new Response(jar.dump())); } catch (e) { } }); return saveChain; };
async function broadcast(cookies, skipId) {
  const msg = { sjCookie: cookies.map(c => ({ url: String(c.url), cookie: c.cookie })) };
  (await self.clients.matchAll({ includeUncontrolled: true })).forEach(c => { if (c.id !== skipId) c.postMessage(msg); });
}

const handler = new $scramjet.ScramjetFetchHandler({
  transport: new MW_SJ.RelayTransport(BASE),
  context: { config: $scramjet.defaultConfig, prefix: PREFIX, interface: MW_SJ.makeInterface(BASE, jar), cookieJar: jar },
  crossOriginIsolated: false,
  sendSetCookie: async cookies => { await Promise.all([saveJar(), broadcast(cookies)]); },
  fetchDataUrl: u => fetch(u),
  fetchBlobUrl: u => fetch(u)
});

async function handleProxy(e) {
  try {
    await Promise.all([jarReady, abReady]);
    const req = e.request, rawUrl = new URL(req.url);
    let rawClientUrl; try { const c = e.clientId && await self.clients.get(e.clientId); if (c) { const cu = new URL(c.url); if (cu.pathname.startsWith(PREFIX.pathname)) rawClientUrl = cu; } } catch (_) { }
    const body = (req.method === 'GET' || req.method === 'HEAD') ? null : await req.arrayBuffer();
    const r = await handler.handleFetch({
      rawUrl, rawReferrer: req.referrer && req.referrer !== 'about:client' ? req.referrer : null, rawDestination: req.destination, mode: req.mode,
      referrer: req.referrer, method: req.method, body, cache: req.cache, initialHeaders: $scramjet.ScramjetHeaders.fromNativeHeaders(req.headers),
      rawClientUrl, clientId: e.clientId || e.resultingClientId
    });
    const empty = [204, 205, 304].includes(r.status);
    return new Response(empty ? null : r.body, { status: r.status, statusText: r.statusText, headers: r.headers.toNativeHeaders() });
  } catch (err) {
    const msg = 'Proxy error: ' + (err && err.message || err), esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    /* a styled page (not bare text) so the message is readable inside dark frames; the Games app also reads data-mw-error */
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Could not load</title><body data-mw-error="' + esc('This page could not load. ' + msg.slice(0, 200)) + '" style="margin:0;min-height:100vh;display:grid;place-items:center;background:#1d1f29;color:#e8eaf2;font:15px system-ui"><div style="max-width:460px;padding:24px;text-align:center"><div style="font-size:34px">⚠️</div><h2 style="margin:8px 0">This page could not load</h2><p style="color:#b6bccd;line-height:1.5;word-break:break-word">' + esc(msg) + '</p><p style="color:#8f97ab;font-size:13px">The site may be down, may block this server, or the address may be wrong.</p></div>', { status: 502, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  }
}

/* A missing shell file must never stop the proxy from installing, so each file is cached on its own and failures are ignored. */
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => { })))).catch(() => { }).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x != V && x != JARCACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (u.pathname === P_AB && (e.request.method === 'POST' || e.request.method === 'GET')) {
    e.respondWith((async () => {
      await abReady; const v = u.searchParams.get('v');
      if (e.request.method === 'POST' && (v === '0' || v === '1')) { adb.on = v === '1'; try { const c = await caches.open(JARCACHE); await c.put(ABKEY, new Response(v)); } catch (_) { } }
      return new Response(JSON.stringify({ on: adb.on }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    })());
    return;
  }
  /* inject.js is served with this site's cookies in front of it (see cookieQuery in common.js) */
  if (u.pathname === P_INJECT && e.request.method === 'GET') {
    e.respondWith((async () => {
      try {
        await jarReady; const host = u.searchParams.get('h') || '';
        const r = await fetch(u.origin + u.pathname, { cache: 'no-store' }); if (!r.ok) return fetch(e.request);
        const pre = host ? 'self.__mwc=' + JSON.stringify(MW_SJ.b64(JSON.stringify(MW_SJ.cookiesFor(jar, host)))) + ';\n' : '';
        return new Response(pre + await r.text(), { headers: { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' } });
      } catch (_) { return fetch(e.request); }
    })());
    return;
  }
  if (u.pathname === P_COOKIES) { e.respondWith(jarReady.then(() => new Response(jar.dump(), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }))); return; }
  if (u.pathname === P_COOKIE && e.request.method === 'POST') {
    e.respondWith((async () => { await jarReady; const list = await e.request.json(); for (const c of list) { try { jar.setCookies(c.cookie, new URL(c.url)); } catch (_) { } } await saveJar(); broadcast(list, e.clientId); return new Response('ok'); })());
    return;
  }
  if (u.pathname === P_CLEAR && e.request.method === 'POST') {
    e.respondWith((async () => { await jarReady; jar.clear(); seedJar(); saveJar(); (await self.clients.matchAll({ includeUncontrolled: true })).forEach(c => c.postMessage({ sjClear: true })); return new Response('ok'); })());
    return;
  }
  if (u.pathname.startsWith(PREFIX.pathname)) { e.respondWith(handleProxy(e)); return; }
  // Only this site's own files are cached. The relay and everything else always use the network.
  if (e.request.method != 'GET' || u.pathname.startsWith('/relay/') || u.pathname.startsWith('/api/') || (u.pathname.startsWith('/scram/') && u.search)) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});

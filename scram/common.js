/* Shared by the service worker, proxied pages and proxied workers. */
(function (g) {
  const b64 = s => { const bytes = new TextEncoder().encode(s); let r = ''; for (const x of bytes) r += String.fromCharCode(x); return btoa(r).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const r = atob(s), a = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return new TextDecoder().decode(a); };

  /* Hides the target address inside proxied URLs (/~sj/...) so filters that read the address bar or request
     URLs do not see the site name in plain text. Keep identical to encUrl in index.html. */
  const KEY = [77, 97, 99, 87, 101, 98, 33, 120, 74, 51, 107, 90];
  const encUrl = s => { const bytes = new TextEncoder().encode(s); let r = ''; for (let i = 0; i < bytes.length; i++) r += String.fromCharCode(bytes[i] ^ KEY[i % KEY.length]); return btoa(r).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const decUrl = s => {
    try { let t = s.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const r = atob(t), a = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) a[i] = r.charCodeAt(i) ^ KEY[i % KEY.length]; const out = new TextDecoder('utf-8', { fatal: true }).decode(a); if (/^[a-z][a-z0-9+.-]*:/i.test(out)) return out; } catch (e) { }
    try { return decodeURIComponent(s); } catch (e) { return s; }
  };

  /* Sends requests to this site's own /relay endpoints (see server.mjs). */
  class RelayTransport {
    constructor(base, natives) { this.base = base; this.ready = false; this.n = Object.assign({ fetch: g.fetch.bind(g), WebSocket: g.WebSocket }, natives || {}); }
    async init() { this.ready = true; }
    async request(remote, method, body, headers, signal) {
      /* ad blocker: a blocked address never leaves the browser; the page gets a harmless stand-in (see adblock.js) */
      const blocked = g.MW_SJ && g.MW_SJ.adb && g.MW_SJ.adb.intercept(remote, method, headers);
      if (blocked) return blocked;
      let payload;
      if (body != null && method !== 'GET' && method !== 'HEAD') payload = (typeof body === 'object' && typeof body.getReader === 'function') ? await new Response(body).arrayBuffer() : body;
      const meta = b64(JSON.stringify({ url: String(remote), method, headers: headers || [] }));
      let r;
      try { r = await this.n.fetch(this.base + 'relay/fetch', { method: 'POST', headers: { 'x-relay': meta }, body: payload, signal, cache: 'no-store', credentials: 'omit' }); }
      catch (e) { throw new TypeError('Failed to fetch'); }
      const err = r.headers.get('x-relay-error');
      if (err) throw new TypeError('Failed to fetch (' + decodeURIComponent(err) + ')');
      const m = JSON.parse(unb64(r.headers.get('x-relay-meta') || b64('{}')));
      const out = { status: m.status, statusText: m.statusText || '', headers: m.headers || [], body: r.body };
      /* ad blocker: YouTube's ad lists are renamed in its pages and data (see ytClean in adblock.js) */
      return g.MW_SJ && g.MW_SJ.adb && g.MW_SJ.adb.rewrite ? await g.MW_SJ.adb.rewrite(remote, out) : out;
    }
    connect(url, protocols, requestHeaders, onopen, onmessage, onclose, onerror) {
      if (g.MW_SJ && g.MW_SJ.adb && g.MW_SJ.adb.on && g.MW_SJ.adb.check(String(url).replace(/^ws/, 'http'))) { setTimeout(() => { try { onerror(); onclose(1006, ''); } catch (e) { } }, 0); return [() => { }, () => { }]; }
      const ws = new this.n.WebSocket(this.base.replace(/^http/, 'ws') + 'relay/ws?m=' + b64(JSON.stringify({ url: String(url), headers: requestHeaders || [] })), protocols && protocols.length ? protocols : undefined);
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => onopen(ws.protocol, '');
      ws.onmessage = e => onmessage(e.data);
      ws.onclose = e => onclose(e.code, e.reason);
      ws.onerror = () => onerror();
      return [d => ws.send(d), (c, r) => ws.close(c, r)];
    }
  }

  /* What Scramjet needs from the host: how to encode URLs and which scripts to inject into proxied pages/workers. */
  function makeInterface(base, jar) {
    const files = f => f.map(x => base + 'scram/' + x);
    const abOn = () => !!(g.MW_SJ && g.MW_SJ.adb && g.MW_SJ.adb.on);
    /* The page learns which site it is for from ?h=. The service worker (sw.js) puts that site's readable cookies in front of inject.js's body, so
       there is no size limit. (They used to travel in the address, and a full Google sign-in is too long for one: the page silently started
       with an empty jar and YouTube/Google saw no sign-in in document.cookie.) */
    const cookieQuery = meta => { try { return '?h=' + encodeURIComponent(meta.origin.hostname); } catch (e) { return ''; } };
    return {
      codecEncode: encUrl,
      codecDecode: decUrl,
      /* ab-on.js is added only while the ad blocker is on; adblock.js reads it when it loads */
      getInjectScripts: (meta, handler, htmlcontext, script) => files(['scramjet_bundled.js', 'common.js'].concat(abOn() ? ['ab-on.js'] : [], ['adblock.js', 'inject.js'])).map(u => script(u.endsWith('/inject.js') && jar ? u + cookieQuery(meta) : u)),
      getWorkerInjectScripts: (meta, isModule, script) => files(['scramjet_bundled.js', 'common.js'].concat(abOn() ? ['ab-on.js'] : [], ['adblock.js', 'worker-inject.js'])).map(script).join('')
    };
  }
  /* the cookies a script on this host may read (no HttpOnly ones), in the jar's own format */
  function cookiesFor(jar, host) {
    const all = JSON.parse(jar.dump()), out = {};
    for (const id in all) { const c = all[id], d = c.domain.slice(1); if (!c.httpOnly && (host === d || (!c.hostOnly && host.endsWith('.' + d)))) out[id] = { name: c.name, value: c.value, domain: c.domain, path: c.path, expires: c.expires, hostOnly: c.hostOnly, sameSite: c.sameSite, secure: c.secure }; }
    return out;
  }
  g.MW_SJ = { b64, unb64, encUrl, decUrl, RelayTransport, makeInterface, cookiesFor };
})(typeof self !== 'undefined' ? self : globalThis);

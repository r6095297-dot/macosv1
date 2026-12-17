/* Runs first inside every proxied page: starts the Scramjet client that rewrites what the page can see and do. */
(function () {
  const S = $scramjet;
  /* The proxy keeps its own cookie jar, so proxied pages must see cookies as enabled even when the real browser (a school policy, third-party cookie blocking) reports them off. Google checks this before it lets you sign in. It is applied to every frame the page creates as well. */
  const fixNav = win => { try { Object.defineProperty(win.Navigator.prototype, 'cookieEnabled', { configurable: true, enumerable: true, get: function cookieEnabled() { return true; } }); } catch (e) { } };
  fixNav(window);
  if (S.SCRAMJETCLIENT in window) return;
  const base = new URL('../', document.currentScript.src).href;
  const natives = { fetch: window.fetch.bind(window), WebSocket: window.WebSocket };
  const sw = navigator.serviceWorker;
  const prefix = new URL('~sj/', base);
  const jar = new S.CookieJar();
  try { const c = new URL(document.currentScript.src).searchParams.get('c'); if (c) jar.load(MW_SJ.unb64(c)); } catch (e) { }
  const transport = new MW_SJ.RelayTransport(base, natives);
  const context = { config: S.defaultConfig, prefix, interface: MW_SJ.makeInterface(base, jar), cookieJar: jar };
  const sendSetCookie = async cookies => {
    try { await natives.fetch(base + 'scram/cookie', { method: 'POST', body: JSON.stringify(cookies.map(c => ({ url: String(c.url), cookie: c.cookie }))) }); } catch (e) { }
  };
  const mk = win => new S.ScramjetClient(win, { context, transport, sendSetCookie, hookSubcontext, initHeaders: [], history: [] });
  function hookSubcontext(win) { fixNav(win); if (win[S.SCRAMJETCLIENT]) return win[S.SCRAMJETCLIENT]; const c = mk(win); c.hook(); try { MW_SJ.adb && MW_SJ.adb.page(win); } catch (e) { } return c; }
  const client = mk(window);
  if (sw) sw.addEventListener('message', e => { const d = e.data; if (d && d.sjClear) { try { jar.clear(); } catch (x) { } } if (d && d.sjCookie) for (const c of d.sjCookie) { try { jar.setCookies(c.cookie, new URL(c.url)); } catch (x) { } } });
  client.hook();
  /* ad blocker: hides leftover ad boxes, stops pop-ups, skips YouTube ads (only does anything when the blocker is on) */
  try { MW_SJ.adb && MW_SJ.adb.page(window); } catch (e) { }
})();

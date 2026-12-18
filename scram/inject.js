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
  /* sw.js puts the cookies this page may read in front of this file as self.__mwc; take them and remove the trace before any page script runs */
  try { if (self.__mwc) jar.load(MW_SJ.unb64(self.__mwc)); } catch (e) { } try { delete self.__mwc; } catch (e) { }
  const transport = new MW_SJ.RelayTransport(base, natives);
  const context = { config: S.defaultConfig, prefix, interface: MW_SJ.makeInterface(base, jar), cookieJar: jar };
  let pending = 0, lastSync = 0;
  const sendSetCookie = async cookies => {
    pending++;
    try { await natives.fetch(base + 'scram/cookie', { method: 'POST', body: JSON.stringify(cookies.map(c => ({ url: String(c.url), cookie: c.cookie }))) }); } catch (e) { } finally { pending--; }
  };
  /* The worker's jar is the real one. When the tab comes back into view, re-read it so a cookie rotation this page missed (Google re-issues its sign-in cookies often) cannot leave document.cookie out of date. */
  const resync = () => { const n = Date.now(); if (pending || n - lastSync < 5000) return; lastSync = n; natives.fetch(base + 'scram/cookies.json', { cache: 'no-store' }).then(r => r.ok ? r.text() : null).then(t => { if (t && !pending) jar.load(t); }).catch(() => { }); };
  try { document.addEventListener('visibilitychange', () => { if (!document.hidden) resync(); }); window.addEventListener('focus', resync); } catch (e) { }
  const mk = win => new S.ScramjetClient(win, { context, transport, sendSetCookie, hookSubcontext, initHeaders: [], history: [] });
  function hookSubcontext(win) { fixNav(win); if (win[S.SCRAMJETCLIENT]) return win[S.SCRAMJETCLIENT]; const c = mk(win); c.hook(); try { MW_SJ.adb && MW_SJ.adb.page(win); } catch (e) { } return c; }
  const client = mk(window);
  if (sw) sw.addEventListener('message', e => { const d = e.data; if (d && d.sjClear) { try { jar.clear(); } catch (x) { } } if (d && d.sjCookie) for (const c of d.sjCookie) { try { jar.setCookies(c.cookie, new URL(c.url)); } catch (x) { } } });
  client.hook();
  setTimeout(resync, 1500);
  /* ad blocker: hides leftover ad boxes, stops pop-ups, skips YouTube ads (only does anything when the blocker is on) */
  try { MW_SJ.adb && MW_SJ.adb.page(window); } catch (e) { }
})();

/* Runs first inside every proxied worker. */
(function () {
  const S = $scramjet;
  /* The proxy keeps its own cookie jar, so proxied pages must see cookies as enabled even when the real browser (a school policy, third-party cookie blocking) reports them off. Google checks this before it lets you sign in. */
  try { Object.defineProperty((typeof WorkerNavigator!=='undefined'?WorkerNavigator:Navigator).prototype, 'cookieEnabled', { configurable: true, enumerable: true, get: function cookieEnabled() { return true; } }); } catch (e) { }
  if (S.SCRAMJETCLIENT in self) return;
  const href = self.location.href, i = href.indexOf('~sj/'), base = i >= 0 ? href.slice(0, i) : self.location.origin + '/';
  const natives = { fetch: self.fetch.bind(self), WebSocket: self.WebSocket };
  const prefix = new URL('~sj/', base);
  const jar = new S.CookieJar();
  const transport = new MW_SJ.RelayTransport(base, natives);
  const context = { config: S.defaultConfig, prefix, interface: MW_SJ.makeInterface(base, jar), cookieJar: jar };
  const sendSetCookie = async cookies => { try { await natives.fetch(base + 'scram/cookie', { method: 'POST', body: JSON.stringify(cookies.map(c => ({ url: String(c.url), cookie: c.cookie }))) }); } catch (e) { } };
  const client = new S.ScramjetClient(self, { context, transport, sendSetCookie, hookSubcontext: () => { throw new Error('no subcontexts in workers'); }, initHeaders: [], history: [] });
  client.hook();
})();

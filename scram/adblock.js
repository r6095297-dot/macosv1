/* MacWeb ad blocker. Loaded by the service worker, by every proxied page and by proxied workers (after common.js).
   Layers:
   1. Network: RelayTransport (common.js) asks check() before it sends any request out. A blocked request gets a harmless
      stand-in from stub() (empty script, blank image, blank frame...) so the page keeps working. Every proxied request goes
      through that one place, so this covers Safari, Movies and Spotify, and ads loaded by scripts, iframes and workers.
   2. Cosmetic: page() hides ad containers that are left behind and, on YouTube, skips video ads.
   3. Pop-ups: page() stops pop-ups and pop-unders that no real click on a real control asked for.
   On/off: the service worker sets adb.on from the Safari setting. A page or worker is started with scram/ab-on.js first when it is on. */
(function (g) {
  'use strict';
  const MW = g.MW_SJ = g.MW_SJ || {};
  const adb = MW.adb = { on: !!g.MW_AB_ON, onBlock: null };

  /* ---------- 1. what to block ---------- */
  /* Whole sites (and all their sub-domains) that only serve ads, trackers or pop-ups. */
  const HOSTS = new Set(`
    doubleclick.net googlesyndication.com googleadservices.com googletagservices.com google-analytics.com 2mdn.net
    adnxs.com adnxs-simple.com taboola.com taboolasyndication.com outbrain.com zemanta.com
    popads.net popcash.net propellerads.com propu.sh oclasrv.com exoclick.com exosrv.com exdynsrv.com realsrv.com tsyndicate.com
    adsterra.com juicyads.com trafficjunky.net trafficfactory.biz ero-advertising.com plugrush.com
    clickadu.com hilltopads.net hilltopads.com onclickads.net adcash.com a-ads.com admaven.com ad-maven.com monetag.com
    profitableratecpm.com highperformanceformat.com effectivegatecpm.com adskeeper.com adsco.re bidvertiser.com betteradsystem.com
    mgid.com revcontent.com zedo.com criteo.com criteo.net pubmatic.com rubiconproject.com openx.net adsrvr.org
    amazon-adsystem.com smartadserver.com yieldmo.com casalemedia.com indexww.com bidswitch.net lijit.com sovrn.com
    33across.com sharethrough.com triplelift.com teads.tv smaato.net moatads.com adsafeprotected.com doubleverify.com
    serving-sys.com advertising.com adform.net contextweb.com media.net adroll.com rtbhouse.com bidgear.com
    adcolony.com applovin.com mopub.com inmobi.com adition.com adtechus.com tapad.com bluekai.com demdex.net krxd.net rlcdn.com
    agkn.com exelator.com eyeota.net crwdcntrl.net mathtag.com pippio.com liadm.com id5-sync.com
    quantserve.com quantcount.com scorecardresearch.com hotjar.com mouseflow.com crazyegg.com luckyorange.com clarity.ms
    ads-twitter.com analytics.twitter.com ads.linkedin.com px.ads.linkedin.com snap.licdn.com ads.tiktok.com analytics.tiktok.com
    ct.pinterest.com mc.yandex.ru an.yandex.ru yandexadexchange.net ads.yahoo.com bat.bing.com stats.g.doubleclick.net
    fundingchoicesmessages.google.com adblockanalytics.com
  `.split(/\s+/).filter(Boolean));
  /* Google's ad servers use a different country ending on each address (adservice.google.de, ...). */
  const HOST_RE = [/^adservice\.google\.[a-z.]+$/, /^pagead\d*\.googlesyndication\.com$/];
  /* Only these paths on these sites. The sites themselves must keep working. */
  const SCOPED = [
    [/(^|\.)spotify\.com$/, /^\/(ads|ad-logic|gabo-receiver-service)(\/|\?|$)/],
    [/(^|\.)youtube\.com$/, /^\/(pagead\/|api\/stats\/ads|ptracking|get_midroll_info)/],
    [/(^|\.)facebook\.com$/, /^\/tr\/?(\?|$)/],
    [/^connect\.facebook\.net$/, /\/(fbevents|signals\/)/],
    [/^(www\.)?google\.[a-z.]+$/, /^\/(pagead|adsense|ads\/ga-audiences)/]
  ];
  /* Paths that are ads on any site. Kept short and specific on purpose: a wrong match would break a real page. */
  const PATHS = [
    /\/pagead\//, /\/adsbygoogle/, /\/prebid[\w.\-]*\.js/, /\/ad[-_]?(?:server|frame)\b/, /\/(?:vast|vmap)\.(?:xml|php)$/, /\/pop(?:under|ads)\b/
  ];
  const NEVER = /^(localhost|127\.0\.0\.1|\[::1\])$/;

  function hostBlocked(h) {
    if (HOST_RE.some(r => r.test(h))) return true;
    for (let d = h; ; ) {
      if (HOSTS.has(d)) return true;
      const i = d.indexOf('.');
      if (i < 0) return false;
      d = d.slice(i + 1);
    }
  }
  /* Returns true when this address is an ad, tracker or pop-up address. */
  adb.check = function (url) {
    let u; try { u = url instanceof URL ? url : new URL(String(url)); } catch (e) { return false; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    const h = u.hostname.toLowerCase();
    if (NEVER.test(h)) return false;
    if (hostBlocked(h)) return true;
    const p = u.pathname + u.search;
    if (SCOPED.some(s => s[0].test(h) && s[1].test(p))) return true;
    return PATHS.some(r => r.test(u.pathname));
  };

  /* ---------- stand-ins for blocked requests ---------- */
  /* Many pages call these ad libraries without checking they loaded, so a few get a do-nothing version instead of an empty file. */
  const NOOP = 'function(){}';
  const STUBS = [
    [/google-analytics\.com\//, `(function(w){var f=${NOOP};f.q=[];f.loaded=true;w.ga=w.ga||f;w.gaGlobal=w.gaGlobal||{};w._gaq=w._gaq||{push:f}})(window)`],
    [/(googletagservices\.com|doubleclick\.net)\/tag\/js\/gpt\.js|\/pubads_impl/, `(function(w){var t={},n=function(){return t};['defineSlot','defineOutOfPageSlot','addService','pubads','enableServices','display','setTargeting','collapseEmptyDivs','enableSingleRequest','disableInitialLoad','refresh','destroySlots','setCentering','clearTargeting','addEventListener','removeEventListener','setPrivacySettings','set','get','sizeMapping','build','addSize','setForceSafeFrame','updateTargetingFromMap','setRequestNonPersonalizedAds','setPublisherProvidedId','getTargeting','setLocation','enableLazyLoad'].forEach(function(k){t[k]=n});t.getSlots=function(){return[]};t.cmd=[];t.cmd.push=function(f){try{f()}catch(e){}return 1};t.apiReady=t.pubadsReady=true;w.googletag=w.googletag&&w.googletag.apiReady?w.googletag:t})(window)`],
    [/\/adsbygoogle/, '(function(w){var a=w.adsbygoogle=w.adsbygoogle||[];a.loaded=true;a.push=function(){return 0}})(window)'],
    [/\/fbevents\.js/, `(function(w){var f=${NOOP};f.queue=[];f.loaded=true;f.version='2.0';f.push=f;w.fbq=w._fbq=f})(window)`],
    [/hotjar\.com\//, `window.hj=window.hj||${NOOP};window._hjSettings=window._hjSettings||{}`]
  ];
  const GIF = Uint8Array.from(atob('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'), c => c.charCodeAt(0));
  const reply = (status, type, body) => ({
    status, statusText: status === 200 ? 'OK' : status === 204 ? 'No Content' : 'Not Found',
    headers: [['content-type', type], ['cache-control', 'no-store'], ['access-control-allow-origin', '*'], ['x-macweb-adblock', '1']],
    body: new Response(body == null ? '' : body).body
  });
  const hget = (hs, name) => {
    if (!hs) return '';
    try {
      if (Array.isArray(hs)) { for (const p of hs) if (p && String(p[0]).toLowerCase() === name) return String(p[1]); return ''; }
      if (typeof hs.get === 'function') return String(hs.get(name) || '');
      for (const k in hs) if (k.toLowerCase() === name) return String(hs[k]);
    } catch (e) { }
    return '';
  };
  /* A transport response for a blocked request. What it contains depends on what the page asked for. */
  adb.stub = function (url, method, headers) {
    const u = url instanceof URL ? url : new URL(String(url)), key = u.hostname + u.pathname, accept = hget(headers, 'accept').toLowerCase();
    if (method && method !== 'GET' && method !== 'HEAD') return reply(204, 'text/plain', null);
    const js = 'text/javascript; charset=utf-8';
    for (const s of STUBS) if (s[0].test(key)) return reply(200, js, '/* MacWeb ad blocker */' + s[1]);
    if (/\.(mp4|webm|m3u8|mpd|mp3|m4a|ogg|ts|m4s)$/i.test(u.pathname)) return reply(404, 'text/plain', '');
    if (accept.includes('text/html')) return reply(200, 'text/html; charset=utf-8', '<!doctype html><meta charset="utf-8"><title></title><body style="margin:0;background:transparent"></body>');
    if (accept.includes('image/') && !accept.includes('text/') || /\.(gif|png|jpe?g|webp|svg|ico|avif)$/i.test(u.pathname)) return reply(200, 'image/gif', GIF);
    if (accept.includes('text/css') || /\.css$/i.test(u.pathname)) return reply(200, 'text/css; charset=utf-8', '');
    if (accept.includes('json') || /\.json$/i.test(u.pathname)) return reply(200, 'application/json', '{}');
    return reply(200, js, '/* MacWeb ad blocker */');
  };
  /* Called by RelayTransport. Returns a stand-in response when blocked, else null. */
  adb.intercept = function (url, method, headers) {
    if (!adb.on || !adb.check(url)) return null;
    try { adb.onBlock && adb.onBlock(String(url)); } catch (e) { }
    return adb.stub(url, method, headers);
  };

  /* YouTube serves most of its video ads inside its own data: the page's first HTML and the /youtubei/v1 answers carry the ad lists
     (adPlacements, playerAds, adSlots) and the in-feed ad items. Blocking addresses cannot stop those, so while the blocker is on the
     names are changed on the way in ("adPlacements" becomes "x_adPlacements"). YouTube's player then finds no ads to play and the feed
     finds no ad slots. Called by RelayTransport with the answer from the relay; returns it unchanged for everything else. */
  const YT_KEYS = 'adPlacements|playerAds|adSlots|adBreakParams|adSlotRenderer|promotedSparklesWebRenderer|compactPromotedVideoRenderer|promotedVideoRenderer|displayAdRenderer|bannerPromoRenderer|statementBannerRenderer|searchPyvRenderer';
  const YT_RE = [new RegExp('"(' + YT_KEYS + ')"', 'g'), new RegExp('\\\\x22(' + YT_KEYS + ')\\\\x22', 'g'), new RegExp('\\\\"(' + YT_KEYS + ')\\\\"', 'g')];
  adb.ytClean = function (text) {
    return text.replace(YT_RE[0], '"x_$1"').replace(YT_RE[1], '\\x22x_$1\\x22').replace(YT_RE[2], '\\"x_$1\\"');
  };
  adb.rewrite = async function (url, res) {
    try {
      if (!adb.on || !res || !res.body) return res;
      const u = new URL(String(url));
      if (!/(^|\.)youtube\.com$/.test(u.hostname) && !/(^|\.)youtube-nocookie\.com$/.test(u.hostname)) return res;
      let ct = ''; for (const h of res.headers || []) if (String(h[0]).toLowerCase() === 'content-type') ct = String(h[1]).toLowerCase();
      const json = /json/.test(ct) && /^\/youtubei\/v1\/(player|next|browse|search|reel|get_watch|get_transcript|guide)/.test(u.pathname);
      const html = /text\/html/.test(ct);
      if (!json && !html) return res;
      const text = await new Response(res.body).text();
      return Object.assign({}, res, { body: new Response(adb.ytClean(text)).body });
    } catch (e) { return res; }
  };

  /* ---------- 2 and 3. inside the page ---------- */
  const CSS_COMMON = [
    'ins.adsbygoogle', '.adsbygoogle', '[id^="google_ads_iframe"]', '[id^="google_ads_frame"]', 'iframe[id^="google_ads"]', 'iframe[name^="google_ads"]',
    '[id^="div-gpt-ad"]', '[id^="gpt-ad"]', '[data-google-query-id]', '[data-ad-slot]', '[data-adslot]', '[data-ad-client]',
    '.ad-slot', '.ad-unit', '.ad-banner', '.ad-container', '.ad-wrapper', '.ad-box', '.adunit', '.advert', '.advertisement', '.advertisment',
    '.ad-placement', '.ad-placeholder', '.ads-banner', '.banner-ads', '.banner-ad', '.banner_ad', '.top-ad', '.sidebar-ad', '.sponsored-ad', '.dfp-ad', '.dfp-slot', '.gpt-ad',
    '#ad-banner', '#ad-container', '#ad-slot', '#ad_banner', '#ad_container', '#advert', '#advertisement', '#google_ads',
    '.trc_rbox_container', '.trc-content-sponsored', '[id^="taboola-"]', '.OUTBRAIN', '[id^="outbrain-"]', '.ob-widget', '.revcontent', '[id^="rcjsload"]', '[id^="mgid_"]', '[data-mgid]'
  ].join(',') + '{display:none!important}';
  const CSS_YT = ['#player-ads', '#masthead-ad', 'ytd-ad-slot-renderer', 'ytd-in-feed-ad-layout-renderer', 'ytd-display-ad-renderer', 'ytd-promoted-sparkles-web-renderer',
    'ytd-promoted-video-renderer', 'ytd-banner-promo-renderer', 'ytd-statement-banner-renderer', 'ytd-primetime-promo-renderer', 'ytd-companion-slot-renderer',
    '.ytp-ad-overlay-container', '.ytp-ad-image-overlay', '.ytp-ad-text-overlay'].join(',') + '{display:none!important}';
  adb.css = CSS_COMMON;

  function cosmetic(win, yt) {
    const css = CSS_COMMON + (yt ? CSS_YT : ''), doc = win.document;
    try {
      if ('adoptedStyleSheets' in doc && win.CSSStyleSheet && win.CSSStyleSheet.prototype.replaceSync) {
        const s = new win.CSSStyleSheet(); s.replaceSync(css); doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, s]; return;
      }
    } catch (e) { }
    const el = doc.createElement('style'); el.textContent = css; (doc.head || doc.documentElement).appendChild(el);
  }

  /* A pop-up is allowed only straight after a real click (or tap) on something that looks like a control, once per click.
     Pop-unders usually come from a click anywhere on the page or from an invisible layer laid over it. */
  const CONTROL = 'a[href],button,input,select,textarea,label,summary,[role=button],[role=link],[role=menuitem],[onclick]';
  function guard(win) {
    let last = null;
    const looksInvisible = (el, cs) => parseFloat(cs.opacity) < 0.05 || cs.visibility === 'hidden' ||
      (!(el.textContent || '').trim() && !el.querySelector('img,svg,video,canvas') && cs.backgroundImage === 'none' && /rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor));
    const verdict = el => {
      try {
        if (!el || el.nodeType !== 1) return false;
        const cs = win.getComputedStyle(el), r = el.getBoundingClientRect();
        const covers = r.width >= win.innerWidth * 0.6 && r.height >= win.innerHeight * 0.6;
        if (covers && (cs.position === 'fixed' || cs.position === 'absolute') && looksInvisible(el, cs)) return false; /* invisible click-catcher */
        return !!(el.closest && el.closest(CONTROL)) || cs.cursor === 'pointer';
      } catch (e) { return false; }
    };
    const note = e => { if (e.isTrusted) last = { t: Date.now(), ok: verdict(e.target), used: false }; };
    ['pointerdown', 'mousedown', 'mouseup', 'click', 'touchend'].forEach(t => win.addEventListener(t, note, true));
    const allowed = () => {
      if (!last || last.used || !last.ok || Date.now() - last.t > 1500) return false;
      last.used = true; return true;
    };
    const open = win.open;
    if (typeof open === 'function') {
      win.open = function (url, target) {
        if (/^_(self|parent|top)$/.test(String(target || ''))) return open.apply(this, arguments);
        if (allowed()) return open.apply(this, arguments);
        return null;
      };
    }
    const AC = win.HTMLAnchorElement && win.HTMLAnchorElement.prototype, click = AC && AC.click;
    if (click) AC.click = function () {
      if (this.target && !/^_(self|parent|top)$/.test(this.target) && !allowed()) return;
      return click.apply(this, arguments);
    };
  }

  /* YouTube video ads: press Skip when it shows up and fast-forward the ad otherwise. It is a race with YouTube, so some ads can still get through. */
  function youtube(win) {
    const doc = win.document; let sped = null;
    const tick = () => {
      try {
        const p = doc.querySelector('.html5-video-player'), v = p && p.querySelector('video.html5-main-video, video');
        if (p && (p.classList.contains('ad-showing') || p.classList.contains('ad-interrupting'))) {
          const b = doc.querySelector('.ytp-skip-ad-button,.ytp-ad-skip-button,.ytp-ad-skip-button-modern');
          if (b) (b.closest('button') || b).click();
          if (v && isFinite(v.duration) && v.duration > 0) {
            if (!sped) sped = { m: v.muted, r: v.playbackRate };
            v.muted = true; v.playbackRate = 16; try { v.currentTime = v.duration; } catch (e) { }
          }
        } else if (sped && v) { v.muted = sped.m; v.playbackRate = sped.r || 1; sped = null; }
      } catch (e) { }
    };
    win.setInterval(tick, 400);
  }

  const started = new WeakSet();
  /* Called by inject.js once Scramjet is hooked in. Safe to call twice for the same window. */
  adb.page = function (win) {
    if (!adb.on || started.has(win)) return;
    started.add(win);
    let yt = false; try { yt = /(^|\.)youtube\.com$/.test(win.location.hostname); } catch (e) { }
    try { cosmetic(win, yt); } catch (e) { }
    try { guard(win); } catch (e) { }
    if (yt) try { youtube(win); } catch (e) { }
  };
})(typeof self !== 'undefined' ? self : globalThis);

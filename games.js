/* MacWeb Games: a game library plus cloud play. Every game opens in a frame that goes through the Scramjet proxy
   (Settings > Proxy > "Games through proxy"). Add or edit games in the LIST below. */
(() => {
const G = (id, name, cat, url, desc, hue, tag) => ({ id, name, cat, url, desc, hue, tag });
/* cat: cloud (streamed from a data centre) | arcade (open-source or free HTML5) | online (multiplayer, official sites) | portal (big free game sites) */
const LIST = [
  G('geforce', 'GeForce NOW', 'cloud', 'https://play.geforcenow.com/mall/', 'Stream PC games you own from Steam, Epic, Ubisoft and more. A free tier exists.', 100, 'NVIDIA account'),
  G('xcloud', 'Xbox Cloud Gaming', 'cloud', 'https://www.xbox.com/play', 'Stream Xbox games in the browser. Free-to-play titles need only a Microsoft account.', 135, 'Microsoft account'),
  G('luna', 'Amazon Luna', 'cloud', 'https://luna.amazon.com/', 'A rotating catalogue of streamed games, included with Prime.', 200, 'Amazon account'),
  G('boost', 'Boosteroid', 'cloud', 'https://cloud.boosteroid.com/', 'Browser-first cloud PC gaming that connects to your Steam and Epic libraries.', 15, 'Paid plan'),
  G('2048', '2048', 'arcade', 'https://play2048.co/', 'Slide tiles and merge them to reach 2048. Open source.', 38, 'Puzzle'),
  G('hextris', 'Hextris', 'arcade', 'https://hextris.github.io/hextris/', 'Fast Tetris-style puzzle on a rotating hexagon. Open source.', 260, 'Puzzle'),
  G('tetris', 'Custom Tetris', 'arcade', 'https://ondras.github.io/custom-tetris/', 'Tetris with rules and board size you can change. Open source.', 180, 'Puzzle'),
  G('clumsy', 'Clumsy Bird', 'arcade', 'https://ellisonleao.github.io/clumsy-bird/', 'A Flappy Bird clone made with melonJS. Open source.', 55, 'Arcade'),
  G('astray', 'Astray', 'arcade', 'https://wwwtyro.github.io/Astray/', 'Roll a ball through a 3D maze. Open source.', 215, 'Maze'),
  G('hexgl', 'HexGL', 'arcade', 'https://hexgl.bkcore.com/play/', 'Futuristic 3D racing in WebGL. Open source.', 330, 'Racing'),
  G('lichess', 'Lichess', 'online', 'https://lichess.org/', 'Free, open-source chess against people or the computer.', 30, 'Chess'),
  G('tetrio', 'TETR.IO', 'online', 'https://tetr.io/', 'Competitive multiplayer block stacking.', 285, 'Multiplayer'),
  G('slither', 'Slither.io', 'online', 'https://slither.io/', 'Grow your snake by eating glowing dots and trapping rivals.', 145, 'Multiplayer'),
  G('agar', 'Agar.io', 'online', 'https://agar.io/', 'Eat smaller cells, avoid bigger ones.', 165, 'Multiplayer'),
  G('skribbl', 'skribbl.io', 'online', 'https://skribbl.io/', 'Draw and guess with friends or strangers.', 320, 'Party'),
  G('shell', 'Shell Shockers', 'online', 'https://shellshock.io/', 'Egg-shaped first-person shooter.', 45, 'Shooter'),
  G('cookie', 'Cookie Clicker', 'online', 'https://orteil.dashnet.org/cookieclicker/', 'The original idle game. Bake cookies, buy grandmas.', 28, 'Idle'),
  G('alchemy', 'Little Alchemy 2', 'online', 'https://littlealchemy2.com/', 'Combine elements to discover 700 new ones.', 190, 'Puzzle'),
  G('itch', 'itch.io: browser games', 'portal', 'https://itch.io/games/html5/free', 'Thousands of free indie games that run in the browser.', 350, 'Indie'),
  G('poki', 'Poki', 'portal', 'https://poki.com/', 'Free browser games from many studios.', 205, 'Portal'),
  G('crazy', 'CrazyGames', 'portal', 'https://www.crazygames.com/', 'Free browser games, from casual to multiplayer.', 275, 'Portal'),
  G('ng', 'Newgrounds', 'portal', 'https://www.newgrounds.com/games', 'Community-made games and animations since 1995.', 25, 'Portal')
];
const CATS = [
  ['all', 'All Games', '#007aff', '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'],
  ['fav', 'Favorites', '#ff9f0a', '<path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>'],
  ['recent', 'Recent', '#5e5ce6', '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'],
  ['cloud', 'Cloud Play', '#32ade6', '<path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"/>'],
  ['arcade', 'Arcade and Puzzle', '#34c759', '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M8 10.5v4M6 12.5h4"/>'],
  ['online', 'Online', '#ff375f', '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.3 2.5 13.7 0 16M12 4c-2.5 2.3-2.5 13.7 0 16"/>'],
  ['portal', 'Game Sites', '#bf5af2', '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 9h16"/>'],
  ['mine', 'My Games', '#8e8e93', '<path d="M12 5v14M5 12h14"/>']
];
const ALLOW = 'autoplay; fullscreen; gamepad; microphone; camera; clipboard-read; clipboard-write; screen-wake-lock; encrypted-media; picture-in-picture; display-capture; accelerometer; gyroscope';
const KEY = 'macweb_games', CKEY = 'macweb_games_custom';
const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d } };
const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
const S = Object.assign({ fav: [], recent: [] }, jget(KEY, {}));
const save = () => jset(KEY, S);
const mine = () => jget(CKEY, []).map(g => Object.assign({ cat: 'mine', hue: 210, tag: 'Added by you' }, g));
const all = () => LIST.concat(mine());
const H = {}; // link check results: id -> true/false
let cat = 'all', q = '', cur = null, W = null;

if (!document.getElementById('gmCss')) {
  const s = document.createElement('style'); s.id = 'gmCss';
  s.textContent = `
.gm{display:flex;height:100%;min-height:0;background:#1d1f29}
.gm-rail{width:232px;flex:none;padding:12px;display:flex;flex-direction:column;gap:2px;overflow:auto;border-right:1px solid #ffffff14;background:#171922}
.gm-rail input[type=search]{width:100%;margin-bottom:10px;padding:7px 10px;font-size:13px}
.gm-rail .gm-cat{display:flex;align-items:center;gap:10px;width:100%;margin:0;padding:5px 8px;border:0;border-radius:9px;background:none;text-align:left;font-size:14px;color:var(--fg)}
.gm-rail .gm-cat:hover{background:#ffffff10}
.gm-rail .gm-cat.on{background:var(--accent);color:#0b1020;font-weight:600}
.gm-chip{width:26px;height:26px;flex:none;border-radius:7px;display:grid;place-items:center}
.gm-chip svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gm-foot{margin-top:auto;display:grid;gap:6px;padding-top:10px}
.gm-foot button,.gm-bar button,.gm-act{font-size:13px;padding:6px 11px}
.gm-main{flex:1;min-width:0;overflow:auto;padding:22px 26px 28px}
.gm-main h1{margin:0 0 14px;font-size:26px;font-weight:700}
.gm-sec{margin:18px 0 8px 12px;font-size:12px;font-weight:600;letter-spacing:.04em;color:var(--muted);text-transform:uppercase}
.gm-sec:first-of-type{margin-top:4px}
.gm-note{margin:0 0 14px;padding:11px 14px;border-radius:13px;border:1px solid var(--stroke);background:#ffffff0d;font-size:13px;line-height:1.5;color:var(--muted)}
.gm-note b{color:var(--fg)}
.gm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.gm-card{position:relative;display:flex;gap:13px;align-items:flex-start;padding:14px;border-radius:13px;border:1px solid var(--stroke);background:#ffffff0d;cursor:pointer;transition:background .12s,border-color .12s}
.gm-card:hover{background:#ffffff18}
.gm-card:focus-visible,.gm-rail button:focus-visible,.gm-bar button:focus-visible,.gm-star:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.gm-art{width:58px;height:58px;flex:none;border-radius:14px;display:grid;place-items:center;font-weight:700;font-size:20px;color:#fff;box-shadow:inset 0 1px 0 #ffffff55,0 4px 12px #0005;text-shadow:0 1px 4px #0006}
.gm-body{min-width:0;flex:1}
.gm-card h3{margin:1px 0 3px;font-size:15px;padding-right:26px}
.gm-card p{margin:0 0 6px;font-size:12px;line-height:1.45;color:var(--muted)}
.gm-tag{font-size:11.5px;color:var(--muted);display:flex;align-items:center;gap:6px}
.gm-dot{width:8px;height:8px;border-radius:50%;display:inline-block}
.gm-star,.gm-del{position:absolute;top:8px;width:24px;height:24px;padding:0;border:0;background:none;border-radius:50%;color:var(--muted);font-size:15px;line-height:1}
.gm-star{right:8px}.gm-star.on{color:#ffd60a}.gm-del{right:34px}
.gm-star:hover,.gm-del:hover{background:#ffffff1a;color:var(--fg)}
.gm-empty{padding:34px 10px;text-align:center;color:var(--muted);font-size:14px}
.gm-form{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.gm-form input{flex:1;min-width:150px}
.gm-bar{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid #ffffff14;flex:none}
.gm-bar .t{flex:1;min-width:0;font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gm-frame{flex:1;min-height:0;position:relative;background:#000}
.gm-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
@media(max-width:640px){.gm-rail{width:70px}.gm-rail input,.gm-foot{display:none}.gm-rail .gm-cat{flex-direction:column;gap:3px;font-size:10px;padding:6px 2px;text-align:center}.gm-main{padding:16px}}`;
  document.head.append(s);
}

const esc = s => escapeHTML(s);
const initials = n => n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase() || '?';
const root = () => W && W.querySelector('#gmRoot');

function library() {
  cur = null;
  const r = root(); if (!r) return;
  const lab = CATS.find(c => c[0] === cat)[1];
  r.innerHTML = `<div class="gm"><nav class="gm-rail" aria-label="Game categories"><input type="search" id="gmQ" placeholder="Search" aria-label="Search games" value="${esc(q)}">${CATS.map(c => `<button class="gm-cat${c[0] === cat ? ' on' : ''}" data-c="${c[0]}"><span class="gm-chip" style="background:${c[2]}"><svg viewBox="0 0 24 24">${c[3]}</svg></span>${c[1]}</button>`).join('')}
  <div class="gm-foot"><button id="gmChk" title="Test every game address through the proxy">Check links</button><button id="gmHide" title="Remove Games from the dock until you unlock it again in Settings > Dev">Hide this app</button></div></nav>
  <div class="gm-main" id="gmMain"><h1>${lab}</h1><div id="gmNote"></div>${cat === 'mine' ? '<div class="gm-form"><input id="gmName" placeholder="Game name" aria-label="Game name"><input id="gmUrl" placeholder="https://…" aria-label="Game address"><button class="gm-act" id="gmAdd">Add</button></div>' : ''}<div class="gm-grid" id="gmGrid"></div></div></div>`;
  r.querySelector('.gm-rail').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; library() } };
  r.querySelector('#gmQ').oninput = e => { q = e.target.value.trim().toLowerCase(); cards() };
  r.querySelector('#gmChk').onclick = check;
  r.querySelector('#gmHide').onclick = () => { setOn(false); toast('Games hidden. Unlock it again in Settings > Dev') };
  const a = r.querySelector('#gmAdd'); if (a) a.onclick = addMine;
  cards(); note();
}
function note() {
  const n = root() && root().querySelector('#gmNote'); if (!n) return;
  SJ.ready.then(() => {
    if (cur || !n.isConnected) return;
    const off = getSettings().proxyGames === '0';
    n.innerHTML = cat === 'cloud'
      ? `<div class="gm-note"><b>How cloud play works.</b> Sign-in, menus and the store go through the proxy. The game video is a live stream that goes straight from the service to this browser, so the network must allow that service. A controller works in the frame. If a stream will not start, use the ↗ button to open it in its own tab.</div>`
      : !SJ.ok ? `<div class="gm-note"><b>Proxy relay not found.</b> Games load directly, so sites that refuse to be framed will not open. Run <code>node server.mjs</code> or use a Node host (see the README).</div>`
      : off ? `<div class="gm-note">Games load without the proxy (Settings > Network &amp; Proxy > Games and cloud play through proxy).</div>` : '';
  });
}
function card(x) {
  const f = S.fav.includes(x.id);
  return `<div class="gm-card" role="button" tabindex="0" data-id="${esc(x.id)}" aria-label="Play ${esc(x.name)}">
    <div class="gm-art" style="background:linear-gradient(160deg,hsl(${x.hue} 75% 58%),hsl(${(x.hue + 35) % 360} 70% 36%))">${esc(initials(x.name))}</div>
    <div class="gm-body"><h3>${esc(x.name)}</h3><p>${esc(x.desc || x.url)}</p><div class="gm-tag">${x.id in H ? `<span class="gm-dot" title="${H[x.id] ? 'Reachable through the proxy' : 'Did not respond'}" style="background:${H[x.id] ? '#32d74b' : '#ff453a'}"></span>` : ''}${esc(x.tag || '')}</div></div>
    ${x.cat === 'mine' ? '<button class="gm-del" aria-label="Remove game">✕</button>' : ''}<button class="gm-star${f ? ' on' : ''}" aria-label="${f ? 'Remove from' : 'Add to'} favorites">${f ? '★' : '☆'}</button></div>`;
}
function cards() {
  const g = root() && root().querySelector('#gmGrid'); if (!g) return;
  let l = all().filter(x => cat === 'all' || (cat === 'fav' ? S.fav.includes(x.id) : cat === 'recent' ? S.recent.includes(x.id) : x.cat === cat));
  if (q) l = l.filter(x => (x.name + ' ' + x.desc + ' ' + (x.tag || '')).toLowerCase().includes(q));
  if (cat === 'recent') l.sort((a, b) => S.recent.indexOf(a.id) - S.recent.indexOf(b.id));
  if (!l.length) { g.outerHTML = `<div class="gm-empty" id="gmGrid">${cat === 'fav' ? 'Tap the star on a game to keep it here.' : cat === 'recent' ? 'Games you play show up here.' : cat === 'mine' ? 'Add a game with a name and a web address above.' : 'No games match that search.'}</div>`; return }
  if (cat === 'all' && !q) { /* grouped by category, like Settings */
    const names = { cloud: 'Cloud Play', arcade: 'Arcade and Puzzle', online: 'Online', portal: 'Game Sites', mine: 'My Games' };
    g.outerHTML = `<div id="gmGrid" class="gm-groups">${Object.keys(names).map(k => { const m = l.filter(x => x.cat === k); return m.length ? `<div class="gm-sec">${names[k]}</div><div class="gm-grid">${m.map(card).join('')}</div>` : '' }).join('')}</div>`;
  } else { g.className = 'gm-grid'; g.innerHTML = l.map(card).join('') }
  wireGrid();
}
function wireGrid() {
  const m = root().querySelector('#gmMain'); if (m._w) return; m._w = 1;
  m.addEventListener('click', e => {
    const c = e.target.closest('.gm-card'); if (!c) return;
    if (e.target.closest('.gm-star')) { star(c.dataset.id); return }
    if (e.target.closest('.gm-del')) { delMine(c.dataset.id); return }
    play(c.dataset.id);
  });
  m.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('gm-card')) { e.preventDefault(); play(e.target.dataset.id) } });
}
function star(id) { const i = S.fav.indexOf(id); i < 0 ? S.fav.push(id) : S.fav.splice(i, 1); save(); cards() }
function addMine() {
  const n = W.querySelector('#gmName').value.trim(); let u = W.querySelector('#gmUrl').value.trim();
  if (!n || !u) { toast('Enter a name and a web address'); return }
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { new URL(u) } catch (e) { toast('That web address is not valid'); return }
  const l = jget(CKEY, []); l.push({ id: 'my' + Date.now().toString(36), name: n.slice(0, 40), url: u, desc: u.replace(/^https?:\/\//, '').slice(0, 60) }); jset(CKEY, l);
  cat = 'mine'; library(); toast('Added ' + n);
}
function delMine(id) { jset(CKEY, jget(CKEY, []).filter(x => x.id !== id)); S.fav = S.fav.filter(x => x !== id); S.recent = S.recent.filter(x => x !== id); save(); cards() }

async function check() {
  await SJ.ready;
  const b = W.querySelector('#gmChk'), l = all(); let done = 0, i = 0;
  b.disabled = true;
  const one = async () => {
    while (i < l.length) {
      const x = l[i++];
      try { const r = await pfetch(x.url, { method: 'GET', signal: AbortSignal.timeout(12000) }); H[x.id] = r.status > 0 && r.status < 500; try { r.body && r.body.cancel() } catch (e) { } }
      catch (e) { H[x.id] = false }
      b.textContent = 'Checking ' + (++done) + '/' + l.length; if (W.isConnected && !cur) cards();
    }
  };
  await Promise.all([one(), one(), one(), one()]);
  const bad = l.filter(x => H[x.id] === false).length;
  b.disabled = false; b.textContent = 'Check links';
  toast(bad ? bad + ' of ' + l.length + ' did not respond (red dot). Some sites block data-centre addresses.' : 'All ' + l.length + ' reachable');
}

function play(id) {
  const g = all().find(x => x.id === id); if (!g) return;
  cur = g; S.recent = [id].concat(S.recent.filter(x => x !== id)).slice(0, 12); save();
  const r = root(), cloud = g.cat === 'cloud';
  r.innerHTML = `<div class="gm" style="flex-direction:column;height:100%"><div class="gm-bar"><button id="gmBack">← Library</button><div class="t">${esc(g.name)}</div>
    <button id="gmStar" title="Favorite">${S.fav.includes(id) ? '★' : '☆'}</button><button id="gmReload" title="Reload">⟳</button><button id="gmFs" title="Full screen the game">⛶</button><button id="gmOut" title="Open in its own tab (through the proxy)">↗</button></div>
    ${cloud ? `<div class="gm-note" style="margin:0;border-radius:0;border-width:0 0 1px;padding:8px 14px;font-size:12.5px">Sign in to ${esc(g.name)} in the frame, then pick a game. ${g.tag ? esc(g.tag) + ' needed.' : ''} If the stream stays black, try ↗.</div>` : ''}
    <div class="gm-frame"><iframe name="${frameName()}" id="gmFrame" title="${esc(g.name)}" allow="${ALLOW}" allowfullscreen referrerpolicy="no-referrer"></iframe></div></div>`;
  const f = r.querySelector('#gmFrame');
  f.addEventListener('load', () => { try { f.focus() } catch (e) { } });
  setSrc(f, g.url, 'proxyGames');
  r.querySelector('#gmBack').onclick = () => { f.src = 'about:blank'; library() };
  r.querySelector('#gmStar').onclick = e => { const i = S.fav.indexOf(id); i < 0 ? S.fav.push(id) : S.fav.splice(i, 1); save(); e.target.textContent = i < 0 ? '★' : '☆' };
  r.querySelector('#gmReload').onclick = () => { f.src = 'about:blank'; setTimeout(() => setSrc(f, g.url, 'proxyGames'), 60) };
  r.querySelector('#gmFs').onclick = () => { (f.requestFullscreen || f.webkitRequestFullscreen || (() => toast('Full screen is not available here'))).call(f) };
  r.querySelector('#gmOut').onclick = () => { SJ.ready.then(() => window.open(proxify(g.url, 'proxyGames'), '_blank', 'noopener')) };
}

/* ---------- wire into MacWeb ----------
   The app stays hidden until the Dev password (7401) is entered in Settings > Dev. The choice is saved in this browser. */
const ON = 'macweb_games_on';
const APP = { id: 'games', name: 'Games', symbol: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="15.5" cy="11.5" r=".9"/><circle cx="18" cy="14" r=".9"/>' };
const isOn = () => { try { return localStorage.getItem(ON) === '1' } catch (e) { return false } };
function setOn(v) {
  try { v ? localStorage.setItem(ON, '1') : localStorage.removeItem(ON) } catch (e) { }
  const i = apps.findIndex(a => a.id === 'games');
  if (v && i < 0) apps.splice(apps.length - 1, 0, APP);
  if (!v) { if (i >= 0) apps.splice(i, 1); const w = $('#win-games'); if (w) w.remove() }
  launchers();
}
if (isOn()) setOn(true);
const _open = window.openApp;
window.openApp = function (id) {
  if (id !== 'games') return _open.apply(this, arguments);
  if (!isOn()) return;
  $('#cc').classList.remove('show');
  const fresh = !$('#win-games');
  W = makeWindow('games', 'Games', '<div id="gmRoot" style="height:100%"></div>');
  if (fresh) { const b = W.querySelector('.winbody'); b.style.padding = '0'; b.style.overflow = 'hidden'; movieMax(W); library() }
  focusWin(W);
};
/* unlocking Dev with the password also switches Games on */
const _du = window.devUnlock;
if (_du) window.devUnlock = async function () {
  await _du.apply(this, arguments);
  let u = false; try { u = sessionStorage.getItem('macweb_dev') === '1' } catch (e) { }
  if (u && !isOn()) { setOn(true); toast('Games unlocked. Find it in the dock.') }
};
})();

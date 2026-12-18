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
  G('airgpu', 'AirGPU', 'cloud', 'https://airgpu.com/', 'Rent a cloud gaming PC and stream your own PC games. Availability and cost depend on the plan.', 220, 'Paid cloud PC'),
  G('shadow', 'Shadow PC', 'cloud', 'https://shadow.tech/', 'A full Windows gaming PC streamed to your browser or supported app. Subscription required.', 245, 'Paid cloud PC'),
  G('fortnite-cloud', 'Fortnite (Cloud)', 'cloud', 'https://www.xbox.com/play/games/fortnite/BT5P2X999VH2', 'Play Fortnite through Xbox Cloud Gaming where the service and school network allow it.', 48, 'Free-to-play · Microsoft account'),
  G('rocket-league-cloud', 'Rocket League (Cloud)', 'cloud', 'https://play.geforcenow.com/', 'Stream the PC version through GeForce NOW where supported; availability and account requirements vary.', 12, 'GeForce NOW'),
  G('minecraft-classic', 'Minecraft Classic', 'online', 'https://classic.minecraft.net/', 'A lightweight browser version of classic Minecraft. Best with a keyboard and mouse.', 115, 'Sandbox'),
  G('bloxd', 'Bloxd.io', 'online', 'https://bloxd.io/', 'Block-building, parkour and multiplayer modes that run in a browser.', 35, 'Sandbox · Multiplayer'),
  G('polytrack', 'PolyTrack', 'online', 'https://polytrack.com/', 'A fast low-poly time-trial racing game playable in a modern browser.', 195, 'Racing'),
  G('venge', 'Venge.io', 'online', 'https://venge.io/', 'Browser-based multiplayer arena shooter; performance depends on the Chromebook.', 5, 'Multiplayer'),
  G('1v1lol', '1v1.LOL', 'online', 'https://1v1.lol/', 'Browser-based building and arena practice modes.', 275, 'Action'),
  G('krunker', 'Krunker', 'online', 'https://krunker.io/', 'Fast browser FPS with low-detail graphics and customizable controls.', 45, 'Multiplayer'),
  G('gartic', 'Gartic Phone', 'online', 'https://garticphone.com/', 'A party drawing and guessing game that works in a browser.', 320, 'Party'),
  G('geo', 'GeoGuessr', 'online', 'https://www.geoguessr.com/', 'Explore geography guessing challenges; some modes require an account or subscription.', 155, 'Puzzle'),
  G('chess', 'Chess.com', 'online', 'https://www.chess.com/play', 'Play chess against friends or the computer in a browser.', 130, 'Strategy'),
  G('retrobowl', 'Retro Bowl', 'online', 'https://www.retrobowl.com/', 'A lightweight retro-style American football game.', 25, 'Sports'),
  G('moto', 'Moto X3M', 'portal', 'https://poki.com/en/g/moto-x3m', 'Physics-based motorcycle racing hosted on Poki.', 18, 'Racing'),
  G('subway', 'Subway Surfers', 'portal', 'https://poki.com/en/g/subway-surfers', 'A browser-hosted version of the endless runner on Poki.', 48, 'Arcade'),
  G('slope', 'Slope', 'portal', 'https://poki.com/en/g/slope', 'A fast 3D rolling-ball reflex game hosted on Poki.', 205, 'Arcade'),
  G('drift', 'Drift Hunters', 'portal', 'https://www.crazygames.com/game/drift-hunters', 'A browser-based 3D drifting game; lower graphics settings may help on Chromebooks.', 210, 'Racing'),
  G('basket', 'Basketball Stars', 'portal', 'https://www.crazygames.com/game/basketball-stars', 'A quick browser basketball game with one-on-one matches.', 15, 'Sports'),
  G('shell', 'Shell Shockers', 'online', 'https://shellshock.io/', 'Egg-shaped first-person shooter.', 45, 'Shooter'),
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
  G('cookie', 'Cookie Clicker', 'online', 'https://orteil.dashnet.org/cookieclicker/', 'The original idle game. Bake cookies, buy grandmas.', 28, 'Idle'),
  G('alchemy', 'Little Alchemy 2', 'online', 'https://littlealchemy2.com/', 'Combine elements to discover 700 new ones.', 190, 'Puzzle'),
  G('itch', 'itch.io: browser games', 'portal', 'https://itch.io/games/html5/free', 'Thousands of free indie games that run in the browser.', 350, 'Indie'),
  G('poki', 'Poki', 'portal', 'https://poki.com/', 'Free browser games from many studios.', 205, 'Portal'),
  G('crazy', 'CrazyGames', 'portal', 'https://www.crazygames.com/', 'Free browser games, from casual to multiplayer.', 275, 'Portal'),
  G('ng', 'Newgrounds', 'portal', 'https://www.newgrounds.com/games', 'Community-made games and animations since 1995.', 25, 'Portal')
];
const CATS = [
  ['home', 'Home', '#007aff', '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/>'],
  ['fav', 'Favorites', '#ff9f0a', '<path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>'],
  ['recent', 'Recent', '#5e5ce6', '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'],
  ['cloud', 'Cloud Play', '#32ade6', '<path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"/>'],
  ['feed', 'Browser Games', '#34c759', '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'],
  ['arcade', 'Open Source', '#ff375f', '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M8 10.5v4M6 12.5h4"/>'],
  ['online', 'Online', '#ff6482', '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.3 2.5 13.7 0 16M12 4c-2.5 2.3-2.5 13.7 0 16"/>'],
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
const FK = 'macweb_games_feed';
let FEED = (jget(FK, {}).l) || [];
const PK = 'macweb_games_posters';
let PO = jget(PK, {});
const withArt = x => (PO[x.id] && !x.thumb) ? Object.assign({}, x, { thumb: PO[x.id] }) : x;
const all = () => LIST.map(withArt).concat(FEED, mine().map(withArt));
const H = {}; // link check results: id -> true/false
let cat = 'home', q = '', cur = null, W = null, genre = '', heroT = 0, loading = false, feedErr = false;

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

.gm-card.gm-p{display:block;padding:0;border:0;background:none;transform:perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1));transition:transform .18s ease-out;will-change:transform}
.gm-card.gm-p:hover{background:none;--s:1.04}
.gm-pi{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;box-shadow:0 8px 22px #0007,inset 0 0 0 1px #ffffff22;display:grid;place-items:center}
.gm-pi img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.gm-ini{font-size:38px;font-weight:700;color:#ffffffd8;text-shadow:0 2px 10px #0006}
.gm-pi::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--mx,50%) var(--my,0%),#ffffff40,transparent 55%),linear-gradient(to top,#000c 0,#0000 52%);opacity:.9;pointer-events:none}
.gm-cap{position:absolute;left:0;right:0;bottom:0;padding:10px 11px;z-index:2;display:grid;gap:1px;text-align:left}
.gm-cap b{font-size:13px;line-height:1.2;color:#fff;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.gm-cap small{font-size:11px;color:#ffffffb8;display:flex;align-items:center;gap:5px}
.gm-p .gm-star,.gm-p .gm-del{z-index:3;top:7px;background:#0007;color:#fff}.gm-p .gm-star{right:7px}.gm-p .gm-del{right:34px}.gm-p .gm-star.on{color:#ffd60a}
.gm-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px}
.gm-shelf{position:relative}
.gm-row{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;padding:10px 6px 16px;scrollbar-width:none}
.gm-row::-webkit-scrollbar{display:none}
.gm-row .gm-card{flex:none;width:152px;scroll-snap-align:start}
.gm-ar{position:absolute;top:38%;z-index:5;width:34px;height:34px;padding:0;border-radius:50%;border:1px solid var(--stroke);background:#14161dcc;font-size:20px;line-height:1;opacity:0;transition:opacity .15s}
.gm-shelf:hover .gm-ar{opacity:1}.gm-ar.l{left:-8px}.gm-ar.r{right:-8px}
.gm-hero{position:relative;border-radius:20px;overflow:hidden;margin-bottom:6px;box-shadow:0 14px 40px #0006,inset 0 0 0 1px #ffffff1c}
.gm-track{display:flex;transition:transform .8s cubic-bezier(.65,0,.25,1)}
.gm-sl{position:relative;flex:0 0 100%;min-height:268px;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:30px 40px;overflow:hidden}
.gm-bg{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(26px) brightness(.55) saturate(1.3);transition:transform .25s ease-out}
.gm-sc{position:relative;z-index:2;max-width:430px;display:grid;gap:10px;justify-items:start}
.gm-sc small{font-size:12px;font-weight:600;color:#ffffffb0}
.gm-sc h2{margin:0;font-size:32px;line-height:1.08;font-weight:800;letter-spacing:-.01em}
.gm-sc p{margin:0;font-size:13.5px;line-height:1.5;color:#ffffffc8;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.gm-playbtn{border:0;background:var(--accent);color:#0b1020;font-weight:700;font-size:14px;padding:9px 22px;border-radius:999px}
.gm-hp{position:relative;z-index:2;width:150px;flex:none;transition:transform .25s ease-out;transform:perspective(700px) rotateY(-10deg) rotate(2deg)}
.gm-hp .gm-pi{box-shadow:0 18px 40px #000a,inset 0 0 0 1px #ffffff30}
.gm-dots{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:7px;z-index:4}
.gm-dots button{width:7px;height:7px;padding:0;border:0;border-radius:50%;background:#ffffff55;transition:width .25s,background .25s}
.gm-dots button.on{width:22px;border-radius:4px;background:#fff}
.gm-pills{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.gm-pill{padding:5px 13px;border-radius:999px;font-size:12.5px}.gm-pill.on{background:var(--accent);color:#0b1020;border-color:transparent;font-weight:600}
@media(prefers-reduced-motion:reduce){.gm-track,.gm-card.gm-p,.gm-bg,.gm-hp{transition:none}}
@media(max-width:640px){.gm-hp{display:none}.gm-sl{padding:22px}.gm-rail{width:70px}.gm-rail input,.gm-foot{display:none}.gm-rail .gm-cat{flex-direction:column;gap:3px;font-size:10px;padding:6px 2px;text-align:center}.gm-main{padding:16px}}`;
  document.head.append(s);
}

const esc = s => escapeHTML(s);
const initials = n => n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase() || '?';
const root = () => W && W.querySelector('#gmRoot');

const hue = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 360; return h };
const thumb = x => x.thumb ? (typeof pimg === 'function' ? pimg(x.thumb) : x.thumb) : '';
function poster(x) {
  const f = S.fav.includes(x.id), h = x.hue != null ? x.hue : hue(x.id);
  return `<div class="gm-card gm-p" role="button" tabindex="0" data-id="${esc(x.id)}" aria-label="Play ${esc(x.name)}">
    <div class="gm-pi" style="background:linear-gradient(160deg,hsl(${h} 75% 55%),hsl(${(h + 40) % 360} 70% 28%))"><span class="gm-ini">${esc(initials(x.name))}</span>${x.thumb ? `<img loading="lazy" alt="" referrerpolicy="no-referrer" src="${esc(thumb(x))}" onerror="this.remove()">` : ''}</div>
    <div class="gm-cap"><b>${esc(x.name)}</b><small>${x.id in H ? `<span class="gm-dot" title="${H[x.id] ? 'Reachable through the proxy' : 'Did not respond'}" style="background:${H[x.id] ? '#32d74b' : '#ff453a'}"></span>` : ''}${esc(x.tag || x.src || '')}</small></div>
    ${x.cat === 'mine' ? '<button class="gm-del" aria-label="Remove game">✕</button>' : ''}<button class="gm-star${f ? ' on' : ''}" aria-label="${f ? 'Remove from' : 'Add to'} favorites">${f ? '★' : '☆'}</button></div>`;
}
function shelf(title, list) {
  if (!list.length) return '';
  return `<div class="gm-sec">${title}</div><div class="gm-shelf"><button class="gm-ar l" data-d="-1" aria-label="Scroll left">‹</button><div class="gm-row">${list.map(poster).join('')}</div><button class="gm-ar r" data-d="1" aria-label="Scroll right">›</button></div>`;
}
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function hero() {
  const withArt = FEED.filter(x => x.thumb), pool = withArt.length >= 3 ? withArt : all().filter(x => x.cat === 'cloud' || x.cat === 'arcade');
  const d = Math.floor(Date.now() / 864e5) % pool.length, items = pool.slice(d).concat(pool.slice(0, d)).slice(0, 5), n = items.length;
  return `<div class="gm-hero" id="gmHero" data-n="${n}" data-i="0"><div class="gm-track" id="gmTrack" style="width:${n * 100}%">${items.map(x => {
    const h = x.hue != null ? x.hue : hue(x.id);
    return `<div class="gm-sl" style="flex:0 0 ${100 / n}%;background:linear-gradient(120deg,hsl(${h} 60% 30%),hsl(${(h + 50) % 360} 55% 16%))"><div class="gm-bg" style="${x.thumb ? `background-image:url('${esc(thumb(x))}')` : ''}"></div>
      <div class="gm-sc"><small>${esc(x.src || x.tag || 'Featured')}${x.tag && x.src ? ' · ' + esc(x.tag) : ''}</small><h2>${esc(x.name)}</h2><p>${esc(x.desc || '')}</p><button class="gm-playbtn" data-play="${esc(x.id)}">Play</button></div>
      <div class="gm-hp"><div class="gm-card gm-p" data-id="${esc(x.id)}" style="cursor:pointer"><div class="gm-pi" style="background:linear-gradient(160deg,hsl(${h} 75% 55%),hsl(${(h + 40) % 360} 70% 28%))"><span class="gm-ini">${esc(initials(x.name))}</span>${x.thumb ? `<img alt="" referrerpolicy="no-referrer" src="${esc(thumb(x))}" onerror="this.remove()">` : ''}</div></div></div></div>`;
  }).join('')}</div><div class="gm-dots">${items.map((_, i) => `<button data-dot="${i}" class="${i ? '' : 'on'}" aria-label="Show featured game ${i + 1}"></button>`).join('')}</div></div>`;
}
function heroGo(i) {
  const h = root() && root().querySelector('#gmHero'); if (!h) return;
  const n = +h.dataset.n; i = (i + n) % n; h.dataset.i = i;
  h.querySelector('#gmTrack').style.transform = `translateX(-${i * 100 / n}%)`;
  h.querySelectorAll('[data-dot]').forEach(b => b.classList.toggle('on', +b.dataset.dot === i));
}
function startHero() {
  clearInterval(heroT);
  if (calm()) return;
  heroT = setInterval(() => { const h = root() && root().querySelector('#gmHero'); if (!h) return clearInterval(heroT); if (!h.matches(':hover')) heroGo(+h.dataset.i + 1) }, 6000);
}
const genres = () => { const c = {}; FEED.forEach(x => { if (x.genre) c[x.genre] = (c[x.genre] || 0) + 1 }); return Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 8) };
function filtered() {
  let l = all().filter(x => cat === 'all' || (cat === 'fav' ? S.fav.includes(x.id) : cat === 'recent' ? S.recent.includes(x.id) : x.cat === cat));
  if (q) l = all().filter(x => (x.name + ' ' + (x.desc || '') + ' ' + (x.tag || '') + ' ' + (x.src || '')).toLowerCase().includes(q));
  if (cat === 'feed' && genre && !q) l = l.filter(x => x.genre === genre);
  if (cat === 'recent' && !q) l.sort((a, b) => S.recent.indexOf(a.id) - S.recent.indexOf(b.id));
  return l;
}
function body() {
  const m = root() && root().querySelector('#gmBody'); if (!m) return;
  clearInterval(heroT);
  const nt = root().querySelector('#gmNote');
  nt.innerHTML = loading && cat !== 'cloud' ? '<div class="gm-note">Loading game libraries from GameMonetize and itch.io…</div>'
    : feedErr && !FEED.length && (cat === 'home' || cat === 'feed') ? '<div class="gm-note"><b>Could not load the online libraries.</b> They load through the proxy relay (run <code>node server.mjs</code> or use a Node host). The built-in games still work. <button class="gm-act" id="gmRetry">Try again</button></div>'
    : cat === 'cloud' ? '<div class="gm-note"><b>How cloud play works.</b> Cloud services open in their own tab because sign-in, DRM and live video usually cannot run inside an embedded frame. The school network and Chromebook policy must allow the service.</div>' : '';
  if (!q && cat === 'home') {
    const rec = S.recent.map(id => all().find(x => x.id === id)).filter(Boolean);
    m.innerHTML = hero() + shelf('Continue Playing', rec) + shelf('Cloud Play', all().filter(x => x.cat === 'cloud')) + shelf('Trending Browser Games', FEED.slice(0, 16))
      + genres().slice(0, 3).map(g => shelf(g, FEED.filter(x => x.genre === g).slice(0, 14))).join('')
      + shelf('Open Source and Classics', all().filter(x => x.cat === 'arcade')) + shelf('Play Online', all().filter(x => x.cat === 'online')) + shelf('Game Sites', all().filter(x => x.cat === 'portal'));
    startHero(); return;
  }
  const l = filtered(), lab = q ? 'Search' : CATS.find(c => c[0] === cat)[1];
  m.innerHTML = `<h1>${lab}</h1>${cat === 'mine' && !q ? '<div class="gm-form"><input id="gmName" placeholder="Game name" aria-label="Game name"><input id="gmUrl" placeholder="https://…" aria-label="Game address"><button class="gm-act" id="gmAdd">Add</button></div>' : ''}${cat === 'feed' && !q && FEED.length ? `<div class="gm-pills"><button class="gm-pill${genre ? '' : ' on'}" data-g="">All</button>${genres().map(g => `<button class="gm-pill${g === genre ? ' on' : ''}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>` : ''}
    ${l.length ? `<div class="gm-grid">${l.map(poster).join('')}</div>` : `<div class="gm-empty">${cat === 'fav' ? 'Tap the star on a game to keep it here.' : cat === 'recent' ? 'Games you play show up here.' : cat === 'mine' ? 'Add a game with a name and a web address above.' : loading ? 'Loading…' : 'No games match.'}</div>`}`;
  const a = m.querySelector('#gmAdd'); if (a) a.onclick = addMine;
}
function library() {
  cur = null; clearInterval(heroT);
  const r = root(); if (!r) return;
  r.innerHTML = `<div class="gm"><nav class="gm-rail" aria-label="Game categories"><input type="search" id="gmQ" placeholder="Search" aria-label="Search games" value="${esc(q)}">${CATS.map(c => `<button class="gm-cat${c[0] === cat ? ' on' : ''}" data-c="${c[0]}"><span class="gm-chip" style="background:${c[2]}"><svg viewBox="0 0 24 24">${c[3]}</svg></span>${c[1]}</button>`).join('')}
  <div class="gm-foot"><button id="gmRef" title="Reload the game libraries from the sites">Refresh libraries</button><button id="gmChk" title="Test every built-in game address through the proxy">Check links</button><button id="gmHide" title="Remove Games from the dock until you unlock it again in Settings > Dev">Hide this app</button></div></nav>
  <div class="gm-main" id="gmMain"><div id="gmNote"></div><div id="gmBody"></div></div></div>`;
  r.querySelector('.gm-rail').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; genre = ''; q = ''; library() } };
  r.querySelector('#gmQ').oninput = e => { q = e.target.value.trim().toLowerCase(); body() };
  r.querySelector('#gmChk').onclick = check;
  r.querySelector('#gmRef').onclick = () => { PO = {}; jset(PK, PO); loadFeeds(true); loadPosters() };
  r.querySelector('#gmHide').onclick = () => { setOn(false); toast('Games hidden. Unlock it again in Settings > Dev') };
  wireMain(r.querySelector('#gmMain'));
  body();
}
function wireMain(m) {
  m.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('#gmRetry')) return loadFeeds(true);
    const ar = t.closest('.gm-ar'); if (ar) { const row = ar.parentElement.querySelector('.gm-row'); row.scrollBy({ left: +ar.dataset.d * row.clientWidth * .85, behavior: 'smooth' }); return }
    const pl = t.closest('.gm-pill'); if (pl) { genre = pl.dataset.g; body(); return }
    const dt = t.closest('[data-dot]'); if (dt) { heroGo(+dt.dataset.dot); startHero(); return }
    const pb = t.closest('[data-play]'); if (pb) return play(pb.dataset.play);
    const c = t.closest('.gm-card'); if (!c) return;
    if (t.closest('.gm-star')) return star(c.dataset.id);
    if (t.closest('.gm-del')) return delMine(c.dataset.id);
    play(c.dataset.id);
  });
  m.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('gm-card')) { e.preventDefault(); play(e.target.dataset.id) } });
  /* posters tilt toward the pointer; the hero artwork drifts the other way */
  m.addEventListener('pointermove', e => {
    if (calm() || e.pointerType === 'touch') return;
    const c = e.target.closest('.gm-p');
    if (c) { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--ry', ((x - .5) * 16) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 16) + 'deg'); c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%') }
    const h = e.target.closest('.gm-hero'); if (h) { const r = h.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; h.querySelectorAll('.gm-bg').forEach(b => b.style.transform = `translate(${-x * 26}px,${-y * 18}px)`); h.querySelectorAll('.gm-hp').forEach(b => b.style.transform = `perspective(700px) rotateY(${-10 + x * 8}deg) rotateX(${-y * 8}deg) rotate(2deg) translate(${x * 14}px,${y * 10}px)`) }
  });
  m.addEventListener('pointerout', e => { const c = e.target.closest('.gm-p'); if (c && !c.contains(e.relatedTarget)) { ['--rx', '--ry', '--mx', '--my'].forEach(k => c.style.removeProperty(k)) } });
}

/* ---------- posters: each built-in game's own preview image (og:image), found through the relay and remembered ---------- */
async function loadPosters() {
  await SJ.ready;
  const todo = LIST.concat(mine()).filter(x => !(x.id in PO)); let i = 0, got = 0;
  const one = async () => {
    while (i < todo.length) {
      const x = todo[i++];
      try {
        const r = await pfetch(x.url, { signal: AbortSignal.timeout(12000) }); if (!r.ok) continue;
        const d = new DOMParser().parseFromString((await r.text()).slice(0, 300000), 'text/html');
        const m = d.querySelector('meta[property="og:image"],meta[property="og:image:url"],meta[name="twitter:image"]');
        const u = m && m.getAttribute('content'); PO[x.id] = u ? new URL(u, x.url).href : ''; if (u) got++;
      } catch (e) { }
    }
  };
  await Promise.all([one(), one(), one()]);
  jset(PK, PO);
  if (got && !cur && W && W.isConnected) library();
}

/* ---------- game site libraries (loaded through the relay, cached 6 hours) ---------- */
const clean = t => String(t || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim().slice(0, 150);
async function gmFeed() {
  const out = [];
  for (const page of [1, 2]) {
    const r = await pfetch('https://gamemonetize.com/feed.php?format=0&num=50&page=' + page, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('gm ' + r.status);
    const j = await r.json(); if (!Array.isArray(j)) throw new Error('gm shape');
    j.forEach(x => { if (x && x.url && x.title) out.push({ id: 'gm' + x.id, name: String(x.title).slice(0, 60), cat: 'feed', src: 'GameMonetize', url: x.url, thumb: x.thumb, desc: clean(x.description), tag: x.category || 'Game', genre: x.category || 'Game' }) });
  }
  return out;
}
async function itchFeed() {
  const r = await pfetch('https://itch.io/games/html5.xml', { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('itch ' + r.status);
  const d = new DOMParser().parseFromString(await r.text(), 'text/xml'), out = [];
  d.querySelectorAll('item').forEach((it, i) => {
    const g = n => { const e = it.getElementsByTagName(n)[0]; return e ? e.textContent : '' };
    const link = g('link').trim(), title = g('title').trim(); if (!link || !title) return;
    const img = g('imageurl') || ((g('description').match(/<img[^>]+src=["']([^"']+)/i) || [])[1]) || '';
    out.push({ id: 'it' + (g('guid') || link).replace(/[^A-Za-z0-9]/g, '').slice(-24), name: title.slice(0, 60), cat: 'feed', src: 'itch.io', url: link, thumb: img.trim(), desc: clean(g('plainDescription') || g('description')) || 'Press Run game on the page that opens.', tag: 'Indie', genre: 'Indie' });
  });
  return out;
}
async function loadFeeds(force) {
  if (loading) return;
  const c = jget(FK, {});
  if (!force && c.l && c.l.length && Date.now() - c.t < 216e5) { FEED = c.l; return }
  loading = true; feedErr = false; if (!cur) body();
  await SJ.ready;
  const res = await Promise.allSettled([gmFeed(), itchFeed()]), out = [];
  res.forEach(x => { if (x.status === 'fulfilled') out.push(...x.value) });
  loading = false;
  if (out.length) { /* interleave so both sites show up near the top */
    const a = out.filter(x => x.src === 'GameMonetize'), b = out.filter(x => x.src !== 'GameMonetize'), mix = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) mix.push(a[i]); if (b[i]) mix.push(b[i]) }
    FEED = mix; jset(FK, { t: Date.now(), l: FEED });
  } else feedErr = true;
  if (!cur && W && W.isConnected) library();
}

function star(id) { const i = S.fav.indexOf(id); i < 0 ? S.fav.push(id) : S.fav.splice(i, 1); save(); const on = S.fav.includes(id); root().querySelectorAll('.gm-card[data-id="' + id + '"] .gm-star').forEach(b => { b.classList.toggle('on', on); b.textContent = on ? '★' : '☆' }); if (cat === 'fav') body() }
function addMine() {
  const n = W.querySelector('#gmName').value.trim(); let u = W.querySelector('#gmUrl').value.trim();
  if (!n || !u) { toast('Enter a name and a web address'); return }
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { new URL(u) } catch (e) { toast('That web address is not valid'); return }
  const l = jget(CKEY, []); l.push({ id: 'my' + Date.now().toString(36), name: n.slice(0, 40), url: u, desc: u.replace(/^https?:\/\//, '').slice(0, 60) }); jset(CKEY, l);
  cat = 'mine'; library(); toast('Added ' + n);
}
function delMine(id) { jset(CKEY, jget(CKEY, []).filter(x => x.id !== id)); S.fav = S.fav.filter(x => x !== id); S.recent = S.recent.filter(x => x !== id); save(); library() }

async function check() {
  await SJ.ready;
  const b = W.querySelector('#gmChk'), l = LIST.concat(mine()); let done = 0, i = 0;
  b.disabled = true;
  const one = async () => {
    while (i < l.length) {
      const x = l[i++];
      try { const r = await pfetch(x.url, { method: 'GET', signal: AbortSignal.timeout(12000) }); H[x.id] = r.status > 0 && r.status < 500; try { r.body && r.body.cancel() } catch (e) { } }
      catch (e) { H[x.id] = false }
      b.textContent = 'Checking ' + (++done) + '/' + l.length;
    }
  };
  await Promise.all([one(), one(), one(), one()]);
  const bad = l.filter(x => H[x.id] === false).length;
  b.disabled = false; b.textContent = 'Check links';
  if (!cur && W.isConnected) body();
  toast(bad ? bad + ' of ' + l.length + ' did not respond (red dot). Some sites block data-centre addresses.' : 'All ' + l.length + ' reachable');
}

function play(id) {
  const g = all().find(x => x.id === id); if (!g) return;
  cur = g; S.recent = [id].concat(S.recent.filter(x => x !== id)).slice(0, 12); save();
  const r = root(), cloud = g.cat === 'cloud';
  /* Cloud gaming providers generally block iframe embedding (and need their own
     cookies, DRM and WebRTC permissions). Open their official page directly from
     this click instead of showing a permanently black embedded frame. */
  if (cloud) {
    const tab = window.open(g.url, '_blank');
    r.innerHTML = `<div class="gm" style="height:100%;display:grid;place-items:center;padding:24px"><div style="max-width:620px;text-align:center"><div style="font-size:42px;margin-bottom:12px">☁️</div><h1 style="margin:0 0 10px">${esc(g.name)}</h1><p class="muted" style="line-height:1.6">Cloud gaming runs the PC game on a remote gaming computer and streams the video to this Chromebook. The service opened in a separate tab so its sign-in, video stream and controller permissions can work normally.</p><p class="muted" style="line-height:1.6">${esc(g.desc || '')}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px"><button id="gmBack">← Library</button><button id="gmCloudAgain">Open cloud service ↗</button></div><p class="muted" style="font-size:12px;margin-top:18px">If the tab did not open, allow pop-ups for this site. School-managed networks or devices may block gaming services; this portal does not bypass those controls.</p></div></div>`;
    r.querySelector('#gmBack').onclick = library;
    r.querySelector('#gmCloudAgain').onclick = () => window.open(g.url, '_blank');
    if (!tab) toast('Allow pop-ups to open the cloud gaming service');
    return;
  }
  r.innerHTML = `<div class="gm" style="flex-direction:column;height:100%"><div class="gm-bar"><button id="gmBack">← Library</button><div class="t">${esc(g.name)}</div>
    <button id="gmStar" title="Favorite">${S.fav.includes(id) ? '★' : '☆'}</button><button id="gmReload" title="Reload">⟳</button><button id="gmFs" title="Full screen the game">⛶</button><button id="gmOut" title="Open in its own tab (through the proxy)">↗</button></div>
    ${cloud ? `<div class="gm-note" style="margin:0;border-radius:0;border-width:0 0 1px;padding:8px 14px;font-size:12.5px">Cloud service opens separately; sign in there and choose a game. ${g.tag ? esc(g.tag) + ' needed.' : ''}</div>` : ''}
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
  if (fresh) { const b = W.querySelector('.winbody'); b.style.padding = '0'; b.style.overflow = 'hidden'; movieMax(W); library(); loadFeeds(); loadPosters() }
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

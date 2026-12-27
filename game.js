{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* ---------- Rajzok ---------- */
const BEDS = [
  ['eperágyás', '#f58a9b', 1], ['napraforgóágyás', '#ffd45e', 0], ['nefelejcságyás', '#7fc4f2', 0], ['levendulaágyás', '#b79be8', 0], ['mentaágyás', '#6fd6a4', 0],
  ['tökágyás', '#ffa95c', 0], ['margarétaágyás', '#f3efe2', 0], ['mályvaágyás', '#f2a8de', 0], ['káposztaágyás', '#c6d64f', 0]];
const petals = (k, r, l, w, f) => Array.from({ length: k }, (_, i) => `<ellipse cx="50" cy="${50 - r}" rx="${w}" ry="${l}" fill="${f}" transform="rotate(${i * 360 / k} 50 50)"/>`).join('');
const MOTIF = [
  '<path d="M50 82C26 66 24 38 38 36c6-1 9 2 12 4 3-2 6-5 12-4 14 2 12 30-12 46Z" fill="#c8213f"/><path d="M34 36c6-8 11-6 16-12 5 6 10 4 16 12-8 4-12 2-16 6-4-4-8-2-16-6Z" fill="#2f7d3b"/><g fill="#ffe08a"><circle cx="42" cy="50" r="2.500"/><circle cx="57" cy="50" r="2.500"/><circle cx="50" cy="62" r="2.500"/></g>',
  petals(12, 24, 12, 6, '#e08a00') + '<circle cx="50" cy="50" r="15" fill="#6b3d12"/>',
  petals(5, 16, 13, 11, '#2168b8') + '<circle cx="50" cy="50" r="7" fill="#ffe36b"/>',
  '<path d="M50 88V34" stroke="#3b7a45" stroke-width="5"/><g fill="#6a3fb5"><circle cx="50" cy="20" r="7"/><circle cx="42" cy="30" r="7"/><circle cx="58" cy="30" r="7"/><circle cx="41" cy="43" r="7"/><circle cx="59" cy="43" r="7"/><circle cx="43" cy="56" r="6"/><circle cx="57" cy="56" r="6"/></g>',
  '<path d="M50 86V50" stroke="#0d6b46" stroke-width="5"/><path d="M50 52C24 52 20 34 22 24c18 0 28 10 28 28ZM50 52c26 0 30-18 28-28-18 0-28 10-28 28ZM50 78c-18 0-22-10-22-18 12 0 22 6 22 18ZM50 78c18 0 22-10 22-18-12 0-22 6-22 18Z" fill="#13875a"/>',
  '<path d="M50 34c4-8 2-12 8-16" stroke="#3a6b2a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="58" rx="16" ry="23" fill="#d95d00"/><ellipse cx="66" cy="58" rx="16" ry="23" fill="#d95d00"/><ellipse cx="50" cy="58" rx="15" ry="25" fill="#f07a10"/>',
  petals(10, 22, 13, 6.5, '#a8a18a') + '<circle cx="50" cy="50" r="11" fill="#f0b400"/>',
  petals(5, 18, 15, 13, '#b32a8a') + '<circle cx="50" cy="50" r="8" fill="#ffe08a"/>',
  '<circle cx="50" cy="54" r="30" fill="#6d8a12"/><path d="M50 84C28 74 30 42 50 30c20 12 22 44 0 54Z" fill="#8fae22"/><path d="M50 82V40M50 60l-12-12M50 60l12-12" stroke="#eef5b0" stroke-width="3.500" fill="none" stroke-linecap="round"/>'];
const spikes = (k, rx, ry, cy, inn, off = 0) => 'M' + Array.from({ length: k * 2 }, (_, i) => { const a = (i + off) * Math.PI / k - Math.PI / 2, m = i % 2 ? inn : 1; return (50 + Math.cos(a) * rx * m).toFixed(1) + ' ' + (cy + Math.sin(a) * ry * m).toFixed(1); }).join('L') + 'Z';
const BODY = `<ellipse cx="50" cy="91" rx="31" ry="5" fill="#000" opacity=".18"/><ellipse cx="38" cy="89" rx="9" ry="5" fill="#e8b98c"/><ellipse cx="62" cy="89" rx="9" ry="5" fill="#e8b98c"/>
<path d="${spikes(21, 43, 40, 50, .83)}" fill="var(--sp2)" stroke="var(--sp2)" stroke-width="2" stroke-linejoin="round"/><path d="${spikes(17, 35, 32, 49, .8, 1)}" fill="var(--sp1)"/>
<circle cx="25" cy="41" r="8.500" fill="#ffe2c0"/><circle cx="75" cy="41" r="8.500" fill="#ffe2c0"/><circle cx="25" cy="41" r="4.500" fill="#f5a59a"/><circle cx="75" cy="41" r="4.500" fill="#f5a59a"/>
<path d="M21 64C18 47 33 38 42 46c4 4 5 1 8-4 3 5 4 8 8 4 9-8 24 1 21 18-2 16-15 24-29 24S23 80 21 64Z" fill="#ffe2c0"/><circle cx="30" cy="71" r="5.500" fill="#ff9d94" opacity=".75"/><circle cx="70" cy="71" r="5.500" fill="#ff9d94" opacity=".75"/>
<ellipse cx="50" cy="67" rx="5" ry="3.800" fill="#3a1d10"/><ellipse cx="48.500" cy="65.800" rx="1.500" ry="1" fill="#fff"/>`;
const ln = 'fill="none" stroke="#3a1d10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const FACE = {
  ok: `<circle cx="38" cy="60" r="5" fill="#2a140a"/><circle cx="62" cy="60" r="5" fill="#2a140a"/><circle cx="39.800" cy="58" r="1.800" fill="#fff"/><circle cx="63.800" cy="58" r="1.800" fill="#fff"/><path d="M45 74q5 5 10 0" ${ln}/>`,
  joy: `<path d="M33 61q5-7 10 0M57 61q5-7 10 0" ${ln}/><path d="M43 73h14q-1 9-7 9t-7-9Z" fill="#8c1f2f"/>`,
  ouch: `<path d="M34 56l8 4-8 4M66 56l-8 4 8 4" ${ln}/><ellipse cx="50" cy="77" rx="4" ry="4.500" fill="#8c1f2f"/>`};
// Ruhák: név, hány megoldott kert után jár, rajz
const WEAR = [
  ['Semmi', 0, ''],
  ['Masni', 0, '<path d="M50 24C36 8 26 12 28 24s14 10 22 0ZM50 24C64 8 74 12 72 24s-14 10-22 0Z" fill="#e8306f"/><circle cx="50" cy="23" r="6" fill="#a8144a"/>'],
  ['Virágkoszorú', 3, [[24, 30], [36, 20], [50, 16], [64, 20], [76, 30]].map(([x, y], i) => `<g transform="translate(${x - 12} ${y - 12}) scale(.24)">${petals(5, 22, 20, 17, ['#fff', '#ff9ec4', '#ffd23f', '#ff9ec4', '#fff'][i])}<circle cx="50" cy="50" r="13" fill="${i % 2 ? '#fff' : '#f08a00'}"/></g>`).join('')],
  ['Piros sál', 6, '<path d="M24 82q26 14 52 0l2 9q-28 13-56 0Z" fill="#d4222f"/><path d="M62 88l12-3 3 14-11 1Z" fill="#a8121f"/><path d="M34 87l1 8M46 90v8M58 90l-1 7" stroke="#fff" stroke-width="3"/>'],
  ['Eperkalap', 10, '<path d="M22 34C22 10 40 4 50 4s28 6 28 30q-28 9-56 0Z" fill="#e0304e"/><path d="M34 8q8 0 10-6h12q2 6 10 6-6 8-16 6-10 2-16-6Z" fill="#2f8a3f"/><g fill="#ffe08a"><circle cx="36" cy="24" r="2.300"/><circle cx="50" cy="28" r="2.300"/><circle cx="64" cy="24" r="2.300"/></g>'],
  ['Szemüveg', 15, '<g fill="#bfe9ff" fill-opacity=".45" stroke="#1d3f8f" stroke-width="4"><circle cx="37" cy="60" r="11"/><circle cx="63" cy="60" r="11"/></g><path d="M48 58q2-2 4 0M26 57l-6-3M74 57l6-3" stroke="#1d3f8f" stroke-width="4" fill="none"/>'],
  ['Télisapka', 21, '<path d="M22 32C22 10 36 6 50 6s28 4 28 26Z" fill="#2f7fd0"/><path d="M30 20l6-6 7 6 7-6 7 6 7-6 6 6" stroke="#fff" stroke-width="3.500" fill="none"/><rect x="17" y="28" width="66" height="11" rx="5.500" fill="#fff"/><circle cx="50" cy="5" r="7" fill="#fff"/>'],
  ['Szalmakalap', 28, '<ellipse cx="50" cy="31" rx="45" ry="9" fill="#e9b949"/><path d="M27 29C27 8 38 6 50 6s23 2 23 23q-23 7-46 0Z" fill="#f6d06a"/><path d="M27 23q23 7 46 0v7q-23 7-46 0Z" fill="#d4225f"/>'],
  ['Fejhallgató', 36, '<path d="M18 50C16 8 84 8 82 50" fill="none" stroke="#3b2a78" stroke-width="6"/><rect x="10" y="42" width="15" height="24" rx="7" fill="#7b4ee0"/><rect x="75" y="42" width="15" height="24" rx="7" fill="#7b4ee0"/>'],
  ['Gombakalap', 45, '<path d="M12 34C12 8 34 2 50 2s38 6 38 32q-38 11-76 0Z" fill="#d8262a"/><g fill="#fff"><ellipse cx="34" cy="16" rx="7" ry="5.500"/><ellipse cx="60" cy="12" rx="7" ry="5"/><ellipse cx="74" cy="26" rx="6" ry="5"/><ellipse cx="48" cy="28" rx="6" ry="4.500"/><ellipse cx="22" cy="29" rx="5" ry="4"/></g>'],
  ['Varázslósüveg', 55, '<path d="M24 32L52-6 76 32q-26 8-52 0Z" fill="#4b2fa8"/><ellipse cx="50" cy="32" rx="40" ry="7" fill="#37207f"/><path d="M46 14l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5ZM60 20l1.500 3 3 .5-2 2 .5 3-3-1.500-3 1.500.5-3-2-2 3-.5Z" fill="#ffd23f"/>'],
  ['Korona', 70, '<path d="M24 34L20 8l16 12L50 2l14 18L80 8l-4 26q-26 7-52 0Z" fill="#ffc928" stroke="#c98a00" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="26" r="4.500" fill="#d4225f"/><circle cx="34" cy="28" r="3.500" fill="#2f7fd0"/><circle cx="66" cy="28" r="3.500" fill="#2f7fd0"/>'],
  ['Bukósisak', 85, '<path d="M13 54C10 14 32 5 50 5s40 9 37 49l-10 2C78 40 66 36 50 36S22 40 23 56Z" fill="#e4491b"/><path d="M43 5.500h14L56 36H44Z" fill="#fff"/><path d="M22 47q28-20 56 0" fill="none" stroke="#1c2a33" stroke-width="5"/>'],
  ['Unikornisszarv', 100, '<path d="M50-8L60 27q-10 5-20 0Z" fill="#ffd23f"/><path d="M46 8l9 4M43 17l14 5" stroke="#e08a00" stroke-width="3"/><path d="M39 28c-14-6-20 2-22 14 8-6 12-2 18-6ZM61 28c14-6 20 2 22 14-8-6-12-2-18-6Z" fill="#ff8ac0"/><path d="M41 30q9 5 18 0l-3 8H44Z" fill="#9b6cf0"/>']];
const COLORS = [['#a86f42', '#6d4123', 'Barna'], ['#d9a441', '#9a6414', 'Mézszínű'], ['#a9b0b8', '#626b75', 'Ezüst'], ['#f08cb4', '#b23f72', 'Rózsaszín'], ['#a184dd', '#5f3fa6', 'Lila'], ['#5c3a2a', '#321c12', 'Csoki']];
const sym = (id, s) => `<symbol id="${id}" viewBox="0 0 100 100" overflow="visible">${s}</symbol>`;
$('defs').innerHTML = MOTIF.map((m, i) => sym('m' + i, m)).join('') + Object.entries(FACE).map(([k, f]) => sym('h-' + k, BODY + f)).join('') + WEAR.map((w, i) => sym('a' + i, w[2])).join('')
  + sym('tw', '<g fill="none" stroke="#2b1a0c" stroke-opacity=".55" stroke-linecap="round"><path d="M31 33L69 70M68 31L33 70" stroke-width="15"/><path d="M40 42l-1-11M60 61l10-1M60 40l10 3" stroke-width="11"/></g><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M31 33L69 70M68 31L33 70" stroke-width="9"/><path d="M40 42l-1-11M60 61l10-1M60 40l10 3" stroke-width="5"/></g>')
  + sym('fl', petals(6, 24, 19, 14, '#f58fc0') + '<circle cx="50" cy="50" r="15" fill="#fff3b0"/>') + sym('flg', petals(8, 26, 19, 12, '#ffb400') + '<circle cx="50" cy="50" r="16" fill="#a85b00"/>');
const APPLE = '<ellipse cx="50" cy="90" rx="24" ry="4" fill="#000" opacity=".2"/><path d="M50 34C36 22 14 28 14 54c0 22 16 36 27 36 4 0 6-2 9-2s5 2 9 2c11 0 27-14 27-36 0-26-22-32-36-20Z" fill="#d8262a" stroke="#fff" stroke-width="5" paint-order="stroke"/><path d="M26 44q5-8 13-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>',
  STEM = '<path d="M50 36q-1-12 6-20" stroke="#5b3a1e" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M57 24c4-13 18-15 26-12-4 12-15 17-26 12Z" fill="#2f8a3f"/>';
$('defs').innerHTML += sym('ap', APPLE + STEM) + sym('apb', APPLE + '<path d="M90 36c-9-3-15 2-15 9-8 0-11 7-8 13-6 4-4 13 3 15 1 6 8 9 14 6 6-9 10-30 6-43Z" fill="#fff3cf"/>' + STEM);
const col = p => `--sp1:${COLORS[p.col][0]};--sp2:${COLORS[p.col][1]}`;
const hog = (p, face = 'ok') => `<g style="${col(p)}"><use href="#h-${face}" class="f" width="100" height="100"/><use href="#a${p.hat}" width="100" height="100"/></g>`;
const hogSvg = (p, face, vb = '0 -8 100 106') => `<svg viewBox="${vb}" aria-hidden="true">${hog(p, face)}</svg>`;

const openD = id => { const d = $(id); d.showModal(); d.scrollTop = 0; };

/* ---------- Mentés ---------- */
const KEY = 'sundoku-v1', WIP = 'sundoku-wip-v1';
const newP = (id, name) => ({ id, name, t: 0, hat: 1, col: 0, auto: 1, warn: 0, done: {}, end: {}, seen: 0 });
let S = { players: [newP('p1', '1. játékos')], gone: {} }, D = { cur: 'p1', sound: 1, wip: {} };
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const okSave = s => s && Array.isArray(s.players) && s.players.length;
// Két mentés egyesítése: megoldott kert sosem vész el, a név és a ruha a frissebből jön
function merge(a, b) {
  const gone = { ...a.gone, ...b.gone }, out = new Map();
  for (const raw of [...a.players, ...b.players]) {
    if (!raw || gone[raw.id]) continue;
    const p = { ...newP(raw.id, raw.name), ...raw }, q = out.get(p.id);
    if (!q) { out.set(p.id, p); continue; }
    const m = { ...(p.t > q.t ? p : q), done: { ...q.done }, end: { ...q.end }, seen: Math.max(p.seen, q.seen) };
    for (const [k, v] of Object.entries(p.done)) { const w = m.done[k]; m.done[k] = w ? { t: Math.min(w.t, v.t), g: Math.max(w.g, v.g) } : v; }
    for (const [k, v] of Object.entries(p.end)) m.end[k] = Math.max(m.end[k] || 0, v);
    out.set(p.id, m);
  }
  return { players: out.size ? [...out.values()] : [newP('p1', '1. játékos')], gone };
}
const stable = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a < b ? -1 : 1)) : x);
const canon = s => stable({ ...s, players: [...s.players].sort((a, b) => a.id < b.id ? -1 : 1) });
const me = () => S.players.find(p => p.id === D.cur) || S.players[0];
let cloud = null, cloudHas = '', cloudT = 0;
function save() { put(KEY, S); put(WIP, D); if (cloud) { clearTimeout(cloudT); cloudT = setTimeout(push, 1500); } }
async function push() { const c = canon(S); if (c === cloudHas) return; try { await cloud.set(JSON.parse(c)); cloudHas = c; } catch {} }
async function sync() {   // bejelentkezve a haladás a fiókhoz is mentődik; nélküle a telefonon marad
  try {
    const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/main');
    ref.onSnapshot(s => {
      if (s.exists && okSave(s.data())) { const r = JSON.parse(JSON.stringify(s.data())); cloudHas = canon(r); const m = merge(S, r); if (canon(m) !== canon(S)) { S = m; put(KEY, S); if (view !== 'game') show(view); } }
      if (!s.metadata?.fromCache) { cloud = ref; save(); }
    }, () => {});
  } catch {}
}
const total = p => Object.keys(p.done).length + Object.values(p.end).reduce((a, b) => a + b, 0);

/* ---------- Hang ---------- */
let AC = null, OUT = null;
// iPhone-on a webes hang alapból a némító kapcsolót követi; a 'playback' mód ettől függetlenül megszólal
function wake() {
  if (!D.sound) return false;
  try {
    if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback';
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createGain(); OUT.gain.value = .9;
      const c = AC.createDynamicsCompressor(); OUT.connect(c); c.connect(AC.destination);
    }
    if (AC.state !== 'running') AC.resume();   // zárolás vagy hívás után is újraéled
    return true;
  } catch { return false; }
}
function hush() { try { AC?.suspend(); if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} }
for (const e of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(e, wake, true);
// egy hang: alaphang, rövid csilingelő felhang, opcionális csúszás
function note(f, at = 0, len = .5, vol = .4, type = 'sine', to = 0, ring = .3) {
  if (!wake()) return;
  try {
    const t = AC.currentTime + at + .005;
    for (const [m, v, l] of ring ? [[1, vol, len], [3.93, vol * ring, len * .3]] : [[1, vol, len]]) {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f * m, t); if (to) o.frequency.exponentialRampToValueAtTime(to * m, t + l);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + l);
      o.connect(g); g.connect(OUT); o.start(t); o.stop(t + l + .05);
    }
  } catch {}
}
function noise(at, len, f, vol) {
  if (!wake()) return;
  try {
    const t = AC.currentTime + at, n = Math.floor(AC.sampleRate * len), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .8; g.gain.value = vol; s.connect(q); q.connect(g); g.connect(OUT); s.start(t);
  } catch {}
}
const PENTA = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568];
const sfx = {
  mark: () => note(1100, 0, .07, .28, 'triangle', 620, 0), off: () => note(620, 0, .09, .25, 'triangle', 380, 0), tap: () => note(760, 0, .06, .2, 'triangle', 560, 0),
  hog: k => { note(PENTA[k % 9], 0, .55, .5); note(PENTA[k % 9] * 1.5, .07, .4, .22); }, crunch: () => [0, .11, .2].forEach((t, i) => noise(.12 + t, .09, 1900 - i * 350, 1.1)),
  bad: () => { note(392, 0, .18, .4, 'triangle', 311, 0); note(294, .16, .3, .4, 'triangle', 196, 0); }, help: () => { note(784, 0, .35, .32); note(1174.7, .1, .45, .32); },
  win: () => { [0, 2, 3, 5, 3, 5, 7, 8].forEach((k, i) => { note(PENTA[k], i * .13, .75, .42); if (i % 2 === 0) note(PENTA[k] / 2, i * .13, .9, .25, 'triangle', 0, 0); }); [5, 7, 8].forEach(k => note(PENTA[k], 1.12, 1.4, .25)); }
};
// minden gombnyomás ad egy kis hangot; ahol külön hang szól, ott nem
document.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.closest('#tools,#win,#dcol,#dwear,#plist,#slist') && b.id !== 'snd') sfx.tap(); });

/* ---------- Pályák ---------- */
const WORLDS = [['Tanulókert', 'Pici kertek, itt minden kiderül.'], ['Virágoskert', '6 süni, bemelegítés az agynak.'], ['Gyümölcsös', '7 süni, itt már figyelni kell.'], ['Erdőszél', '8 süni, igazi fejtörők.'], ['Varázserdő', '9 süni, a legravaszabb kertek.'], ['Almáskert', 'Új szabály: minden alma mellett ül egy süni.']];
const ENDLESS = [['k', 'Könnyű', '6 süni'], ['m', 'Közepes', '7 süni'], ['h', 'Nehéz', '8 süni'], ['x', 'Agytörő', '9 süni']];
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const dayNo = s => { const [y, m, d] = s.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5); };
const fromPool = (key, k) => { const a = POOLS[key], L = a.length * 8, i = ((k % L) + L) % L, p = Engine.parse(a[i % a.length]); return { n: p.n, reg: Engine.turn(p.n, p.reg, i / a.length | 0) }; };
// azonosítók: w0-3 (kert), dk-2026-12-27 / dh-… (napi), ek-12 (végtelen)
function level(id) {
  const [a, b] = [id.slice(0, 2), id.slice(3)];
  if (a[0] === 'w') { const w = +a[1], i = +b; return { ...Engine.parse(WORLD_LEVELS[w][i]), name: WORLDS[w][0] + ' ' + (i + 1) + '.', w, i }; }
  if (a[0] === 'd') return { ...fromPool(a[1], dayNo(b) * 1123 + 311), name: a[1] === 'k' ? 'Mai kis kert' : 'Mai nagy kert' };
  return { ...fromPool(a[1], +b * 787 + 5), name: ENDLESS.find(e => e[0] === a[1])[1] + ' ' + (+b + 1) + '.' };
}
const nextIn = (p, w) => { const i = WORLD_LEVELS[w].findIndex((_, i) => !p.done[`w${w}-${i}`]); return i < 0 ? null : `w${w}-${i}`; };
const nextWorld = p => { for (let w = 0; w < 5; w++) for (let i = 0; i < WORLD_LEVELS[w].length; i++) if (!p.done[`w${w}-${i}`]) return `w${w}-${i}`; return null; };
const wipKey = id => me().id + '|' + id;

/* ---------- Nézetek ---------- */
let view = 'home', G = null;
const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
document.querySelectorAll('.back').forEach(b => { b.innerHTML = BACK; b.onclick = () => { if (view === 'game') { tick(); save(); show(G.from); } else show('home'); }; });
function show(v) {
  document.querySelectorAll('.petal').forEach(e => e.remove());
  view = v; document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === v));
  if (v === 'home') { home(); $('home').scrollTop = 0; } if (v === 'worlds') worlds(); if (v === 'endless') endless(); if (v === 'dress') dress();
}
function home() {
  const p = me();
  $('who').innerHTML = hogSvg(p) + '<span>' + esc(p.name) + '</span>';
  $('sceneSvg').innerHTML = `<g class="night"><path d="M344 92a21 21 0 1 0 17 33 18 18 0 0 1-17-33Z" fill="#fff4c2"/>${[[40, 90], [90, 60], [150, 100], [230, 50], [280, 110], [370, 120], [20, 140]].map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y}" r="1.800" fill="#fff"/>`).join('')}</g>
  <g class="day"><circle cx="342" cy="112" r="23" fill="#ffd23f"/><g fill="#fff" opacity=".9"><path d="M30 118q2-16 18-14 8-14 22-4 16-2 16 18Z"/><path d="M262 138q2-12 14-10 6-10 18-3 12 0 12 13Z"/></g></g>
  <g id="bgS"><path d="M0 190L60 140q14-10 28 2l40 32 50-46q16-12 32 2l60 52 44-34q14-8 26 2l60 40v110H0Z" fill="var(--hill1)"/><path d="M0 215q90-50 190-16t210-14v115H0Z" fill="var(--hill2)"/>
  <g fill="#fff" opacity=".85">${Array.from({ length: 15 }, (_, i) => `<path d="M${i * 28 + 2} 252v-34l7-8 7 8v34Z"/>`).join('')}<path d="M0 224h400v6H0zM0 240h400v6H0z"/></g>
  <path d="M0 246q200-14 400 0v60H0Z" fill="var(--bg)"/></g>
  ${[0, 800, -800, 1600].map(x => `<use href="#bgS" transform="translate(${x}) scale(-1 1)"/>`).join('')}${[800, -800].map(x => `<use href="#bgS" x="${x}"/>`).join('')}
  ${[[18, 200, 1, 62], [66, 222, 0, 40], [318, 214, 2, 42], [346, 194, 1, 64], [290, 232, 7, 32], [98, 236, 6, 30]].map(([x, y, m, s]) => `<path d="M${x + s / 2} ${y + s * .6}V${y + s + 14}" stroke="#2f7d3b" stroke-width="4"/><use href="#m${m}" x="${x}" y="${y}" width="${s}" height="${s}"/>`).join('')}
  <g transform="translate(128 134) scale(1.440)"><g class="sway">${hog(p, 'joy')}</g></g>
  <g class="night">${[[60, 190], [120, 170], [290, 180], [350, 170], [250, 270]].map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y}" r="3" fill="#e8ff7a"/>`).join('')}</g>`;
  const nx = nextWorld(p); $('cont').dataset.id = nx || 'e';
  $('cont').innerHTML = nx ? `${total(p) ? 'Folytatás' : 'Kezdjük!'}<small>${S.players.length > 1 ? esc(p.name) + ': ' : ''}${level(nx).name}</small>` : 'Végtelen kert<small>Mind a 100 kert kész!</small>';
  for (const [k, n, s] of [['dk', 'Kis kert', '6 süni'], ['dh', 'Nagy kert', '8 süni']]) { const d = p.done[k + '-' + today()]; $(k).innerHTML = n + '<small>' + (d ? 'Kész, ' + clock(d.t) : s) + '</small>'; }
}
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const flower = d => d ? `<svg viewBox="0 0 100 100"><use href="#${d.g ? 'flg' : 'fl'}"/></svg>` : '';
function worlds() {
  const p = me(), nx = nextWorld(p), na = nextIn(p, 5);
  $('wlist').innerHTML = WORLDS.map(([n, d], w) => `<section class="world"><div class="wrap"><h3>${n}</h3><p>${d}</p><div class="lv">${WORLD_LEVELS[w].map((_, i) => { const id = `w${w}-${i}`, x = p.done[id]; return `<button data-id="${id}" class="${x ? 'ok' : ''} ${id === nx || id === na ? 'next' : ''}" aria-label="${n} ${i + 1}${x ? ', kész' : ''}">${i + 1}${flower(x)}</button>`; }).join('')}</div></div></section>`).join('');
}
$('wlist').onclick = e => { const b = e.target.closest('[data-id]'); if (b) play(b.dataset.id, 'worlds'); };
function endless() { const p = me(); $('ehog').innerHTML = hogSvg(p, 'joy'); $('elist').innerHTML = ENDLESS.map(([k, n, s]) => `<button class="btn e${k}" data-k="${k}"><span><b>${n}</b><small>${s}</small></span><em>${p.end[k] ? p.end[k] + ' kész' : 'Kezdjük!'}</em></button>`).join(''); }
$('elist').onclick = e => { const b = e.target.closest('[data-k]'); if (b) play('e' + b.dataset.k + '-' + (me().end[b.dataset.k] || 0), 'endless'); };
function dress() {
  const p = me(), T = total(p);
  $('dbig').innerHTML = hogSvg(p, 'joy');
  $('dcol').innerHTML = COLORS.map((c, i) => `<button data-c="${i}" aria-label="${c[2]}" aria-pressed="${p.col === i}" style="background:${c[0]}"></button>`).join('');
  $('dwear').innerHTML = WEAR.map(([n, k], i) => `<button data-h="${i}" class="${T < k ? 'no' : ''}" aria-pressed="${p.hat === i}">${hogSvg({ ...p, hat: i })}${n}${T < k ? `<small>${k - T} kert múlva</small>` : ''}</button>`).join('');
}
$('dcol').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { me().col = +b.dataset.c; me().t = Date.now(); sfx.mark(); save(); dress(); } };
$('dwear').onclick = e => { const b = e.target.closest('[data-h]'); if (!b) return; const i = +b.dataset.h; if (total(me()) < WEAR[i][1]) return sfx.off(); me().hat = i; me().t = Date.now(); sfx.hog(i); save(); dress(); };

/* ---------- Játék ---------- */
const az = w => /^[aáeéiíoóöőuúüű]/i.test(w) ? 'az ' : 'a ', azN = k => (k === 1 || k === 5 ? 'az ' : 'a ') + k + '.', Cap = s => s[0].toUpperCase() + s.slice(1);
const bed = g => BEDS[G.pal[g]][0];
const list = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' és ' + a.at(-1);
const unitName = u => u.kind === 'apple' ? 'az alma' : u.kind === 'reg' ? az(bed(u.i)) + bed(u.i) : azN(u.i + 1) + (u.kind === 'row' ? ' sor' : ' oszlop');
const unitIn = u => u.kind === 'apple' ? (G.P.apples.length > 1 ? 'a kiemelt alma mellett' : 'az alma mellett') : u.kind === 'reg' ? az(bed(u.i)) + bed(u.i) + 'ban' : azN(u.i + 1) + (u.kind === 'row' ? ' sorban' : ' oszlopban');

function play(id, from) {
  const L = level(id), A = L.apples || [], P = Engine.prep(L.n, L.reg, A), sol = Engine.solve(L.n, L.reg, 1, A)[0].map((c, r) => r * L.n + c);
  let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;   // az ágyások színe pályánként más
  const pal = BEDS.map((_, i) => i); for (let i = 8; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [pal[i], pal[j]] = [pal[j], pal[i]]; }
  const w = D.wip[wipKey(id)], good = w && w.st.length === P.N;
  G = { id, from, L, P, sol, pal, st: good ? [...w.st].map(Number) : Array(P.N).fill(0), undo: [], sec: good ? w.sec : 0, helped: good ? w.helped : 0, t0: Date.now(), won: false, hint: null, cur: -1, msg: null };
  show('game'); $('gname').textContent = L.name; $('play').hidden = false; $('win').hidden = true;
  build(); paint(); intro();
  rules(A.length > 0); const need = A.length ? 2 : 1; if (me().seen < need) { me().seen = need; save(); openD('dRules'); }
}
function intro() {
  if (coach()) return autoHint();
  const t = G.id === 'w0-1' ? 'Ügyes vagy! Most te jössz egyedül. Ha elakadsz, koppints a Segíts! gombra, és elmondom, mit látok.'
    : G.id === 'w0-3' ? 'Nagyobb a kert, öt süni keres helyet. Azzal az ágyással kezdd, ahol a legkevesebb hely van!'
    : G.L.w === 5 ? (G.L.i ? 'Ne feledd: minden alma fölött, alatt vagy mellette pontosan egy süni ül.' : 'Az alma elárul valamit: fölötte, alatta vagy mellette ül egy süni. Kezdd ott a keresést!')
    : G.L.i === 0 ? `${WORLDS[G.L.w][0]}: ${G.L.n} süni keresi a helyét. Itt is mindig ki lehet találni, sosem kell tippelni.`
    : 'Minden ágyásba, sorba és oszlopba egy süni kerül, és nem érhetnek össze.';
  say(t);
}
const coach = () => G.id === 'w0-0' && !me().done['w0-0'];
const P1 = k => G.P.apples.includes(k);
function build() {
  const { n, reg, N } = { ...G.L, N: G.P.N }, W = n * 100, p = me(); let thin = '', thick = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const k = r * n + c, x = c * 100, y = r * 100;
    if (c < n - 1) { const s = `M${x + 100} ${y}v100`; reg[k] === reg[k + 1] ? thin += s : thick += s; }
    if (r < n - 1) { const s = `M${x} ${y + 100}h100`; reg[k] === reg[k + n] ? thin += s : thick += s; }
  }
  const cells = Array.from({ length: N }, (_, k) => { const g = G.pal[reg[k]]; return `<g class="c" transform="translate(${k % n * 100} ${(k / n | 0) * 100})"><rect class="r" width="100" height="100" fill="${BEDS[g][1]}"/> ${P1(k) ? '<use class="ap" href="#ap" x="12" y="10" width="76" height="76"/>' : `<use class="m" href="#m${g}" x="26" y="26" width="48" height="48"/>`}<use class="x" href="#tw" x="20" y="20" width="60" height="60"/></g>`; }).join('');
  const tops = Array.from({ length: N }, (_, k) => `<g class="c" transform="translate(${k % n * 100} ${(k / n | 0) * 100})"><g class="h" transform="translate(7 9) scale(.86)">${hog(p)}</g><rect class="hl" x="7" y="7" width="86" height="86" rx="16"/></g>`).join('');
  $('board').innerHTML = `<svg viewBox="0 0 ${W} ${W}" aria-hidden="true"><g>${cells}</g><path d="${thin}" stroke="#fff" stroke-opacity=".45" stroke-width="3"/><path d="${thick}" stroke="#5b3a1e" stroke-width="9" stroke-linecap="round"/><g>${tops}</g></svg>`;
  const gs = $('board').querySelectorAll('.c'); G.el = Array.from({ length: N }, (_, k) => [gs[k], gs[N + k]]);
  G.face = Array(N).fill('ok'); $('board').classList.remove('won');
  $('count').innerHTML = Array(n).fill(hogSvg(p)).join(''); fit();
}
function fit() { const s = $('stage'); if (!G || !s.clientWidth) return; const k = Math.floor(Math.min(s.clientWidth - 24, s.clientHeight - 18, 600)); $('board').style.width = $('board').style.height = k + 'px'; }
const stageRO = new ResizeObserver(fit); stageRO.observe($('stage'));

const hogs = () => G.st.flatMap((v, i) => v === 2 ? [i] : []);
const blocker = c => hogs().find(h => h !== c && G.P.sees[h][c]);
function clash() { const H = hogs(), out = []; H.forEach((a, i) => H.slice(i + 1).forEach(b => { if (G.P.sees[a][b]) out.push([a, b]); })); return out; }
const why = (a, b) => { const { n, reg } = G.L; return reg[a] === reg[b] ? 'bed' : (a / n | 0) === (b / n | 0) ? 'row' : a % n === b % n ? 'col' : 'near'; };
const cls = (k, name, on) => G.el[k].forEach(e => e.classList.toggle(name, on));
function paint(fresh = -1) {
  const bad = new Set(clash().flat()), H = hogs(), auto = me().auto, h = G.hint;
  for (let k = 0; k < G.P.N; k++) {
    const v = G.st[k], isAuto = v === 0 && auto && !P1(k) && H.some(x => G.P.sees[x][k]);
    cls(k, 'mark', v === 1); cls(k, 'auto', isAuto); cls(k, 'hog', v === 2); cls(k, 'new', k === fresh); cls(k, 'ouch', bad.has(k)); cls(k, 'cur', k === G.cur);
    cls(k, 'cause', !!h && h.cause.includes(k)); cls(k, 'bad', !!h && h.bad.includes(k)); cls(k, 'good', !!h && h.good.includes(k));
    const f = G.won ? 'joy' : bad.has(k) ? 'ouch' : 'ok'; if (G.face[k] !== f) { G.face[k] = f; G.el[k][1].querySelector('.f').setAttribute('href', '#h-' + f); }
  }
  G.P.units.forEach(u => { if (u.kind === 'apple') G.el[u.i][0].querySelector('.ap').setAttribute('href', u.cells.some(c => G.st[c] === 2) ? '#apb' : '#ap'); });
  $('board').classList.toggle('dim', !!h && !h.soft);
  [...$('count').children].forEach((e, i) => e.classList.toggle('in', i < H.length));
}
function say(t, face = 'ok', btn = null) {
  $('talk').innerHTML = hogSvg(me(), face) + '<div></div>'; const d = $('talk').lastChild, s = document.createElement('span'); s.textContent = t; d.append(s);
  $('doit').hidden = !btn; for (const id of ['undo', 'hint', 'again']) $(id).hidden = !!btn; if (btn) { $('doit').textContent = btn[0]; $('doit').onclick = btn[1]; }
}
function nudge(k) { G.el[k][1].classList.remove('nudge'); void G.el[k][1].getBoundingClientRect(); G.el[k][1].classList.add('nudge'); setTimeout(() => G && G.el[k]?.[1].classList.remove('nudge'), 450); }
function snap() { G.undo.push(G.st.join('')); if (G.undo.length > 300) G.undo.shift(); }
function tick() { if (!G || G.won) return; const d = (Date.now() - G.t0) / 1000; G.t0 = Date.now(); if (d < 120 && !document.hidden) G.sec += d; }
function keep() {
  tick(); const k = wipKey(G.id); delete D.wip[k]; if (!G.won && G.st.some(Boolean)) D.wip[k] = { st: G.st.join(''), sec: Math.round(G.sec), helped: G.helped };
  const ks = Object.keys(D.wip); while (ks.length > 24) delete D.wip[ks.shift()]; put(WIP, D);
}
function after(fresh = -1) {   // minden lépés után
  const stale = G.hint || G.alert; G.hint = null; G.alert = false; const bad = clash(), H = hogs();
  if (H.length === G.L.n && !bad.length && G.P.units.every(u => u.cells.some(c => G.st[c] === 2))) return win();
  paint(fresh); keep();
  if (bad.length) { const [a, b] = bad.find(x => x.includes(fresh)) || bad[0]; sfx.bad(); G.alert = true; return say(clashText(a, b), 'ouch'); }
  if (fresh >= 0 && (me().warn || G.L.w === 0) && !G.sol.includes(fresh)) { sfx.bad(); nudge(fresh); G.alert = true; return say('Hm, ez a süni nem érzi itt jól magát. Próbáld máshol!', 'ouch'); }
  // elfogyott-e valahol a hely?
  const open = G.P.units.find(u => !u.cells.some(c => G.st[c] === 2) && u.cells.every(c => P1(c) || G.st[c] === 1 || H.some(h => G.P.sees[h][c])));
  if (open) { G.alert = true; return say(Cap(unitIn(open)) + ' elfogyott a hely, pedig ott is lakik egy süni. Valami nem jó helyen van.', 'ouch'); }
  if (coach()) return autoHint();
  if (fresh >= 0) { const left = G.L.n - H.length; say(left === 1 ? 'Már csak egy süni keresi a helyét!' : `Szuper, még ${left} süni keresi a helyét.`); }
  else if (stale) say('Így már jó. Nézd meg, hol maradt a legkevesebb hely!');
}
const clashText = (a, b) => { const w = why(a, b); return w === 'near' ? 'Aú! Ez a két süni összeér, és szúrják egymást. Hagyj köztük egy kocka helyet!' : 'Aú! Két süni került ugyanabba ' + { bed: 'az ágyásba', row: 'a sorba', col: 'az oszlopba' }[w] + '. Oda csak egy fér!'; };
const bite = k => { if (G.P.units.some(u => u.kind === 'apple' && u.cells.includes(k))) sfx.crunch(); };
function set(k, v) { snap(); G.st[k] = v; if (v === 2) { sfx.hog(hogs().length - 1); bite(k); } else v ? sfx.mark() : sfx.off(); after(v === 2 ? k : -1); }
function tap(k) {
  if (G.won) return;
  if (P1(k)) { sfx.mark(); return say('Ez az alma helye. Süni csak fölé, alá vagy mellé ülhet, sarkosan nem számít.'); }
  const v = G.st[k], b = blocker(k);
  if (v !== 2 && me().auto && b !== undefined) { sfx.off(); nudge(b); return say(`Itt nem lehet süni, mert ${blockWhy(k, b)}.`); }
  set(k, (v + 1) % 3);
}
const blockWhy = (k, b) => ({ near: 'a szomszédja megszúrná', bed: 'ebben az ágyásban már lakik egy', row: 'ebben a sorban már lakik egy', col: 'ebben az oszlopban már lakik egy' })[why(k, b)];

/* --- érintés: koppintás és húzás --- */
let drag = null; const B = $('board');
const cellAt = e => { const r = B.firstElementChild.getBoundingClientRect(), n = G.L.n, x = Math.floor((e.clientX - r.left) / r.width * n), y = Math.floor((e.clientY - r.top) / r.height * n); return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x; };
B.addEventListener('pointerdown', e => { if (!G || G.won || drag || e.button > 0) return; const k = cellAt(e); if (k < 0) return; G.cur = -1; drag = { id: e.pointerId, k, last: k, mode: null }; try { B.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); });
B.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return; const k = cellAt(e); if (k < 0 || k === drag.last) return;
  if (!drag.mode) { drag.mode = G.st[drag.k] === 0 ? 'on' : G.st[drag.k] === 1 ? 'off' : 'no'; if (drag.mode !== 'no') { snap(); brush(drag.k); } }
  // gyors húzásnál a kihagyott kockák is kellenek
  const n = G.L.n, [r0, c0, r1, c1] = [drag.last / n | 0, drag.last % n, k / n | 0, k % n], m = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0));
  for (let i = 1; i <= m; i++) brush(Math.round(r0 + (r1 - r0) * i / m) * n + Math.round(c0 + (c1 - c0) * i / m));
  drag.last = k;
});
function brush(k) { if (P1(k)) return; if (drag.mode === 'on' && G.st[k] === 0) G.st[k] = 1; else if (drag.mode === 'off' && G.st[k] === 1) G.st[k] = 0; else return; sfx.mark(); if (G.hint) { G.hint = null; say('Ügyes, haladj tovább!'); } paint(); }
const endDrag = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (d.mode === null) { if (e.type === 'pointerup') tap(d.k); } else if (d.mode !== 'no') after(); };
B.addEventListener('pointerup', endDrag); B.addEventListener('pointercancel', endDrag);
B.addEventListener('keydown', e => {
  if (!G || G.won) return; const n = G.L.n, d = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (d) { e.preventDefault(); if (G.cur < 0) G.cur = 0; else { const t = G.cur + d; if (t >= 0 && t < G.P.N && !(Math.abs(d) === 1 && (t / n | 0) !== (G.cur / n | 0))) G.cur = t; } paint(); }
  else if ((e.key === ' ' || e.key === 'Enter') && G.cur >= 0) { e.preventDefault(); tap(G.cur); }
});

/* --- segítség: mindig megindokolja --- */
function findHint() {
  const wrong = hogs().find(h => !G.sol.includes(h));
  if (wrong !== undefined) return { cause: [], bad: [wrong], good: [], face: 'ouch', text: 'Ez a süni nem jó helyen ül. Keressünk neki másikat!', btn: 'Vedd le', act: () => { G.st[wrong] = 0; } };
  const wm = G.sol.filter(c => G.st[c] === 1);
  if (wm.length) return { cause: [], bad: [], good: wm, text: wm.length > 1 ? 'Ezekre a kockákra ágacska került, pedig kellenek még.' : 'Erre a kockára ágacska került, pedig kell még.', btn: 'Vedd le', act: () => wm.forEach(c => G.st[c] = 0) };
  const H = hogs(), cand = Uint8Array.from(G.st, (v, k) => v || P1(k) || H.some(h => G.P.sees[h][k]) ? 0 : 1), s = Engine.step(G.P, cand, H); if (!s) return null;
  const many = s.elim && s.elim.length > 1, base = { bad: s.elim || [], good: s.type === 1 ? [s.place] : [], cause: s.type === 1 ? s.cause.filter(c => c !== s.place) : s.cause, btn: s.type === 1 ? 'Tedd oda' : 'Tegyél oda ágacskát', act: () => s.type === 1 ? G.st[s.place] = 2 : s.elim.forEach(c => G.st[c] = 1), fresh: s.type === 1 ? s.place : -1 };
  if (s.type === 1) base.text = `${Cap(unitIn(s.unit))} már csak egy szabad kocka maradt. Oda süni kell!`;
  else if (s.type === 2) base.text = `${s.unit.kind === 'apple' ? Cap(unitIn(s.unit)) + ' ülő süni' : Cap(unitName(s.unit)) + ' sünije'} csak ${unitIn(s.into)} férhet el. ${{ row: 'A sor többi kockája', col: 'Az oszlop többi kockája', reg: 'Az ágyás többi kockája', apple: 'Az alma többi szomszédja' }[s.into.kind]} ezért kiesik.`;
  else if (s.type === 3) base.text = `Ha ${many ? 'valamelyik' : 'a'} piros keretes kockán ülne süni, ${unitIn(s.unit)} egy hely sem maradna. Oda tehát nem kerülhet.`;
  else {
    const num = s.set.length === 2 ? 'két' : 'három', sing = s.lines === 'row' ? 'sor' : 'oszlop', ls = i => list([...i].sort((a, b) => a - b).map(x => azN(x + 1))) + ' ' + sing;
    base.text = s.lineIdx ? `${Cap(list(s.set.map(unitName)))} sünijei csak ${ls(s.lineIdx).replace(/ (sor|oszlop)$/, s.lines === 'row' ? ' sorban' : ' oszlopban')} férnek el. Ez a ${num} ${sing} betelt, más ágyás sünije nem jöhet ide.`
      : `${Cap(ls(s.set.map(u => u.i)))} sünijei csak ${list(s.regs.map(g => az(bed(g)) + bed(g) + 'ban'))} férnek el. Ezek az ágyások máshol már nem kaphatnak sünit.`;
  }
  for (const u of [s.unit, s.into]) if (u?.kind === 'apple') base.cause = [...base.cause, u.i];   // az almát is kiemeljük
  return base;
}
function showHint(soft) {
  const h = findHint(); if (!h) return; G.hint = { ...h, soft }; paint();
  say(soft ? h.text + (h.good.length ? ' Koppints rá kétszer!' : ' Koppints rá egyszer!') : h.text, h.face || 'ok', soft ? null : [h.btn, () => { snap(); h.act(); if (h.fresh >= 0) { sfx.hog(hogs().length - 1); bite(h.fresh); } else sfx.mark(); after(h.fresh ?? -1); }]);
}
const autoHint = () => showHint(true);
$('hint').onclick = () => { if (G.won) return; G.helped++; sfx.help(); showHint(false); };
$('undo').onclick = () => { if (G.won || !G.undo.length) return sfx.off(); G.st = [...G.undo.pop()].map(Number); sfx.off(); after(); if (!G.hint && !G.alert) say('Visszaléptünk egyet.'); };
$('again').onclick = () => { if (G.won || !G.st.some(Boolean)) return; snap(); G.st.fill(0); sfx.off(); after(); if (!coach()) say('Tiszta lappal! Ha meggondoltad magad, a Vissza gomb mindent visszahoz.'); };

function win() {
  tick(); G.won = true; G.hint = null; G.cur = -1; const p = me(), before = total(p), t = Math.max(1, Math.round(G.sec)), g = G.helped || G.id === 'w0-0' && !p.done['w0-0'] ? 0 : 1, a = G.id.slice(0, 2);
  if (a[0] === 'e') p.end[a[1]] = Math.max(p.end[a[1]] || 0, +G.id.slice(3) + 1);
  else { const o = p.done[G.id]; p.done[G.id] = o ? { t: Math.min(o.t, t), g: Math.max(o.g, g) } : { t, g }; }
  delete D.wip[wipKey(G.id)]; save(); B.classList.add('won'); paint(); setTimeout(sfx.win, 180);
  const now = total(p), gift = WEAR.findIndex(w => w[1] > before && w[1] <= now);
  let next = null, lab = 'Következő kert';
  if (a[0] === 'w') { const k = `w${G.L.w}-${G.L.i + 1}`; next = WORLD_LEVELS[G.L.w][G.L.i + 1] ? k : G.L.w < 4 ? `w${G.L.w + 1}-0` : null; if (next && next[1] !== G.id[1]) lab = 'Irány: ' + WORLDS[+next[1]][0]; }
  else if (a[0] === 'e') next = 'e' + a[1] + '-' + (p.end[a[1]]);
  else { const o = (a === 'dk' ? 'dh' : 'dk') + G.id.slice(2); if (!p.done[o]) { next = o; lab = a === 'dk' ? 'Jöhet a nagy kert' : 'Jöhet a kis kert'; } }
  const cheer = ['Mindenki hazatalált!', 'Ez az, remek munka!', 'Boldog az egész kert!', 'Ezt jól kigondoltad!'][now % 4];
  $('win').innerHTML = `<h2>${cheer}</h2><p>Idő: ${clock(t)}${g ? '. Segítség nélkül, jár az aranyvirág!' : ''}</p>${gift > 0 ? `<button id="gift">${hogSvg({ ...p, hat: gift }, 'joy')}<span>Új ruha: ${WEAR[gift][0]}<br>Felveszem!</span></button>` : ''}<div class="row"><button class="btn" id="wBack">Vissza</button>${next ? `<button class="btn go" id="wNext">${lab}</button>` : '<button class="btn go" id="wHome">Kezdőlap</button>'}</div>`;
  $('play').hidden = true; $('win').hidden = false;
  $('wBack').onclick = () => show(G.from); if (next) $('wNext').onclick = () => play(next, G.from); else $('wHome').onclick = () => show('home');
  if (gift > 0) $('gift').onclick = () => { p.hat = gift; p.t = Date.now(); save(); sfx.hog(5); B.querySelectorAll('.h>g use:last-child').forEach(u => u.setAttribute('href', '#a' + gift)); $('gift').querySelector('span').textContent = 'Jól áll neki!'; };
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) for (let i = 0; i < 16; i++) { const d = document.createElement('div'); d.className = 'petal'; d.style.left = (i * 6.1 + 1) + 'vw'; d.style.animationDelay = (i * 7 % 16) * .09 + 's'; d.innerHTML = `<svg viewBox="0 0 100 100"><use href="#${i % 3 ? 'fl' : 'flg'}"/></svg>`; document.body.append(d); setTimeout(() => d.remove(), 5200); }
}

/* ---------- Ablakok ---------- */
let rules;
{ // szabályok, kis táblákkal
  const mini = (cells, hg, x) => `<svg viewBox="0 0 300 300" aria-hidden="true">${cells.map((g, i) => `<rect x="${i % 3 * 100 + 2}" y="${(i / 3 | 0) * 100 + 2}" width="96" height="96" rx="10" fill="${BEDS[g][1]}"/>`).join('')}${x.map(i => `<use href="#tw" x="${i % 3 * 100 + 22}" y="${(i / 3 | 0) * 100 + 22}" width="56" height="56"/>`).join('')}${hg.map(i => `<use href="#h-ok" x="${i % 3 * 100 + 6}" y="${(i / 3 | 0) * 100 + 5}" width="88" height="88"/>`).join('')}</svg>`;
  const A = [0, 0, 1, 0, 1, 1, 2, 2, 1];
  const ap = `<div class="apr"><svg viewBox="0 0 300 300" aria-hidden="true">${[0, 1, 1, 0, 0, 1, 2, 2, 2].map((g, i) => `<rect x="${i % 3 * 100 + 2}" y="${(i / 3 | 0) * 100 + 2}" width="96" height="96" rx="10" fill="${BEDS[[4, 1, 3][g]][1]}"/>`).join('')}<use href="#apb" x="110" y="108" width="80" height="80"/><use href="#h-ok" x="206" y="105" width="88" height="88"/>${[[1, 0], [0, 1], [1, 2]].map(([x, y]) => `<rect x="${x * 100 + 14}" y="${y * 100 + 14}" width="72" height="72" rx="14" fill="none" stroke="#17351f" stroke-width="6" stroke-dasharray="12 10"/>`).join('')}</svg><p><b>Az alma szabálya</b><br>Minden alma fölött, alatt vagy közvetlenül mellette ül egy süni. Sarkosan nem számít. Az alma kockájára nem ülhet senki.</p></div>`;
  rules = on => { $('rlist').innerHTML = (on ? ap : '') + [['Minden ágyásban egy süni lakik.', A, [3], [0, 1]], ['Minden sorban csak egy süni lehet.', A, [3], [4, 5]], ['Minden oszlopban csak egy süni lehet.', A, [1], [4, 7]], ['A süni szúr! Még sarkosan sem érhetnek össze.', A, [4], [0, 1, 2, 3, 5, 6, 7, 8]]].map(([t, c, h, x]) => `<div>${mini(c, h, x)}<p>${t}</p></div>`).join(''); }; rules(false);
}
document.querySelectorAll('dialog').forEach(d => { d.querySelector('.close').onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); }); });
function sndIcon() { $('snd').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/>${D.sound ? '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`; $('snd').setAttribute('aria-pressed', !!D.sound); }
function settings() {
  const p = me(); $('slist').innerHTML = [['sound', D.sound, 'Hangok', 'Némított telefonon is szólhat. Kikapcsolva nem zavarja a zenédet.'], ['auto', p.auto, 'Automatikus ágacskák', 'A letett süni kizárt kockáit megjelöli.'], ['warn', p.warn, 'Szóljon, ha tévedek', 'A Tanulókertben mindig szól.']].map(([k, v, t, s]) => `<button class="sw" role="switch" data-s="${k}" aria-checked="${!!v}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><i></i></button>`).join('') + '<button class="btn" id="setRules" style="width:100%;margin-top:10px;background:var(--bg)">Szabályok</button>';
  $('setRules').onclick = () => { rules(true); $('dSet').close(); openD('dRules'); };
}
$('slist').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const k = b.dataset.s; if (k === 'sound') { D.sound = D.sound ? 0 : 1; if (!D.sound) hush(); } else { me()[k] = me()[k] ? 0 : 1; me().t = Date.now(); } save(); settings(); sndIcon(); k === 'sound' ? sfx.help() : sfx.mark(); };
$('gear').onclick = () => { settings(); openD('dSet'); };
$('snd').onclick = () => { D.sound = D.sound ? 0 : 1; if (!D.sound) hush(); save(); sndIcon(); sfx.help(); };
$('rulesB').onclick = () => openD('dRules');
let delArm = '', renaming = false; const MAXP = 8;
const freeName = n => { const base = n.replace(/ \d+$/, '').slice(0, 11), has = new Set(S.players.map(p => p.name)); if (!has.has(n)) return n; let i = 2; while (has.has(base + ' ' + i)) i++; return base + ' ' + i; };
function addPlayer(name, like) {   // új mentés; a többi érintetlen marad
  const p = newP('p' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), freeName(name)); p.t = Date.now(); p.col = like ? like.col : S.players.length % COLORS.length;
  if (like) { p.auto = like.auto; p.warn = like.warn; } S.players.push(p); D.cur = p.id; save(); return p;
}
function people() {
  const full = S.players.length >= MAXP;
  $('plist').innerHTML = S.players.map(p => { const on = p.id === me().id, w = nextWorld(p); return `<div class="pl ${on ? 'on' : ''}"><button class="pick1" data-p="${esc(p.id)}">${hogSvg(p)}<span>${esc(p.name)}<small>${total(p)} kert kész${w ? ', most: ' + level(w).name : ''}</small></span></button><div class="acts">${on ? `<button data-ren="1">Átnevezem</button>${full || !total(p) ? '' : '<button data-new="1">Elölről kezdem</button>'}` : `<button data-del="${esc(p.id)}">${delArm === p.id ? 'Biztosan törlöd?' : 'Törlés'}</button>`}</div></div>`; }).join('');
  $('addF').hidden = full && !renaming; $('addT').textContent = renaming ? 'Mi legyen a neved?' : full ? 'Megtelt a nyolc hely. Új játékhoz törölj egyet.' : 'Más játszana? Új játék saját néven:'; $('addB').textContent = renaming ? 'Mentés' : 'Új játék'; $('addN').placeholder = 'Név';
}
const openWho = () => { delArm = ''; renaming = false; people(); openD('dWho'); };
$('who').onclick = openWho; $('toWho').onclick = openWho;
$('plist').onclick = e => {
  const a = e.target.closest('[data-p]'), d = e.target.closest('[data-del]');
  if (a) { D.cur = a.dataset.p; delArm = ''; renaming = false; sfx.hog(3); save(); people(); home(); }
  else if (d) { const id = d.dataset.del; sfx.off(); if (delArm !== id) { delArm = id; return people(); } delArm = ''; S.gone[id] = 1; S.players = S.players.filter(p => p.id !== id); save(); people(); home(); }
  else if (e.target.closest('[data-ren]')) { sfx.tap(); renaming = !renaming; people(); if (renaming) { $('addN').value = me().name; $('addN').focus(); } }
  else if (e.target.closest('[data-new]')) { addPlayer(me().name, me()); sfx.hog(5); people(); home(); }
};
$('addF').onsubmit = e => {
  e.preventDefault(); const n = $('addN').value.trim(); if (!n) return $('addN').focus();
  if (renaming) { if (n !== me().name) { me().name = freeName(n); me().t = Date.now(); } renaming = false; save(); }
  else { addPlayer(n); sfx.hog(5); }
  $('addN').value = ''; $('addN').blur(); people(); home();
};
$('cont').onclick = () => $('cont').dataset.id === 'e' ? show('endless') : play($('cont').dataset.id, 'home');
$('dk').onclick = () => play('dk-' + today(), 'home'); $('dh').onclick = () => play('dh-' + today(), 'home');
$('toWorlds').onclick = () => show('worlds'); $('toApple').onclick = () => { const n = nextIn(me(), 5); n ? play(n, 'home') : show('worlds'); }; $('toEndless').onclick = () => show('endless'); $('toDress').onclick = () => show('dress');
document.addEventListener('visibilitychange', () => { if (!G || G.won) return; if (document.hidden) { const d = (Date.now() - G.t0) / 1000; if (view === 'game' && d < 120) G.sec += d; keep(); } G.t0 = Date.now(); if (!document.hidden && view === 'home') home(); });

/* ---------- Indulás ---------- */
function start(d) {
  const s = get(KEY), w = get(WIP); if (okSave(s)) S = merge(s, { players: [], gone: {} }); if (w) D = { ...D, ...w, wip: w.wip || {} };
  if (okSave(d?.S)) { S = merge(S, d.S); if (d.D) D = d.D; }
  sndIcon(); show('home'); if (d?.id) { try { play(d.id, d.from || 'home'); } catch { show('home'); } }
  sync();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => { if (G && view === 'game') keep(); return { S, D, id: view === 'game' && !G.won ? G.id : null, from: G?.from || 'home' }; });
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
window.__sun = { get G() { return G; }, get audio() { return { AC, OUT }; }, level, play, show, findHint };
}

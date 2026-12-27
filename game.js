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
const CUT = BODY.indexOf('<circle cx="25" cy="41"'), BACKP = BODY.slice(0, CUT), FRONT = BODY.slice(CUT);
const RAINBOW = BACKP.slice(0, BACKP.indexOf('<path')) + Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12 - Math.PI / 2, p = (o, m) => (50 + Math.cos(a + o) * 43 * m).toFixed(1) + ' ' + (50 + Math.sin(a + o) * 40 * m).toFixed(1); return `<path d="M50 50L${p(-.15, .82)}L${p(0, 1.02)}L${p(.15, .82)}Z" fill="hsl(${i * 15} 82% 58%)" stroke="hsl(${i * 15} 82% 58%)" stroke-width="1.500" stroke-linejoin="round"/>`; }).join('');
const ln = 'fill="none" stroke="#3a1d10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const FACE = {
  ok: `<circle cx="38" cy="60" r="5" fill="#2a140a"/><circle cx="62" cy="60" r="5" fill="#2a140a"/><circle cx="39.800" cy="58" r="1.800" fill="#fff"/><circle cx="63.800" cy="58" r="1.800" fill="#fff"/><path d="M45 74q5 5 10 0" ${ln}/>`,
  joy: `<path d="M33 61q5-7 10 0M57 61q5-7 10 0" ${ln}/><path d="M43 73h14q-1 9-7 9t-7-9Z" fill="#8c1f2f"/>`,
  ouch: `<path d="M34 56l8 4-8 4M66 56l-8 4 8 4" ${ln}/><ellipse cx="50" cy="77" rx="4" ry="4.500" fill="#8c1f2f"/>`};
// Ruhák: név, hány megoldott kert után jár, rajz
const star = (x, y, k, f) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, m = i % 2 ? k * .45 : k; return (x + Math.cos(a) * m).toFixed(1) + ' ' + (y + Math.sin(a) * m).toFixed(1); }).join('L')}Z" fill="${f}" stroke="${f}" stroke-width="1.5" stroke-linejoin="round"/>`;
const heart = (x, y, k, f) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 9C-13 0-10-9-4.500-9-1.500-9 0-6.500 0-5c0-1.500 1.500-4 4.500-4C10-9 13 0 0 9Z" fill="${f}"/>`;
const both = t => t + `<g transform="translate(100) scale(-1 1)">${t}</g>`;   // bal oldal tükrözve jobbra
const flow = (x, y, k, f, c) => `<g transform="translate(${x - 50 * k} ${y - 50 * k}) scale(${k})">${petals(5, 22, 20, 17, f)}<circle cx="50" cy="50" r="13" fill="${c}"/></g>`;
const PAW = '<circle cx="83" cy="80" r="6.500" fill="#e8b98c"/>';
const SLOTS = [['h', 'Fej'], ['e', 'Szem'], ['a', 'Arc'], ['n', 'Nyak'], ['b', 'Hát'], ['k', 'Kéz'], ['c', 'Szín']];
// Ruhák: azonosító, hely, név, szám, rajz. A 0 jelű rögtön jár, a többi ajándékból jön (a szám csak a régi mentések átvételéhez kell). Az azonosítók a mentésben vannak, ne változzanak.
const WEAR = [
  ['masni', 'h', 'Masni', 0, '<path d="M50 24C36 8 26 12 28 24s14 10 22 0ZM50 24C64 8 74 12 72 24s-14 10-22 0Z" fill="#e8306f"/><circle cx="50" cy="23" r="6" fill="#a8144a"/>'],
  ['nyuszi', 'h', 'Nyuszifül', 0, both('<g transform="rotate(-10 36 24)"><ellipse cx="36" cy="10" rx="8" ry="19" fill="#fff" stroke="#e3d3da" stroke-width="1.500"/><ellipse cx="36" cy="11" rx="4" ry="13" fill="#ffb3cf"/></g>')],
  ['napszem', 'e', 'Napszemüveg', 0, '<path d="M23 53h23q2 17-11 18-12 0-12-18ZM54 53h23q0 18-12 18-13-1-11-18Z" fill="#1c1c28"/><path d="M44 56q6-3 12 0" stroke="#1c1c28" stroke-width="4" fill="none"/><path d="M28 57l6 0M59 57l6 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>'],
  ['pir', 'a', 'Szívecskék', 0, heart(29, 72, .62, '#ff3f7f') + heart(71, 72, .62, '#ff3f7f')],
  ['csokor', 'n', 'Csokor\u00adnyakkendő', 0, '<path d="M50 89L34 81q-3 8 0 16ZM50 89l16-8q3 8 0 16Z" fill="#7b2fd0"/><circle cx="50" cy="89" r="4.500" fill="#ffd23f"/>'],
  ['kopeny', 'b', 'Hősköpeny', 0, '<path d="M24 36C8 50-2 74-8 97q14-5 24 1 16-6 34 0 18-6 34 0 10-6 24-1C102 74 92 50 76 36Z" fill="#d4222f"/><path d="M8 62Q2 78-1 93M92 62q6 16 9 31" stroke="#8f0f1c" stroke-width="3" fill="none"/>'],
  ['lufi', 'k', 'Lufi', 0, '<path d="M84 80Q98 60 92 34" stroke="#5b3a1e" stroke-width="2" fill="none"/><ellipse cx="92" cy="14" rx="14" ry="17" fill="#ff4f8b"/><path d="M88 34l4-4 4 4Z" fill="#c92c63"/><path d="M84 9q2-6 7-7" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>' + PAW],
  ['szeplo', 'a', 'Szeplők', 1, both('<g fill="#b8683a"><circle cx="27" cy="69" r="1.700"/><circle cx="33" cy="71" r="1.700"/><circle cx="29" cy="75" r="1.700"/><circle cx="36" cy="76" r="1.500"/></g>')],
  ['pillango', 'b', 'Pillangó\u00adszárny', 2, both('<path d="M30 50C16 10-12 8-11 30c0 16 14 24 41 24Z" fill="#8f5cf0"/><path d="M30 54C6 54-10 66-6 82c4 14 26 10 38-20Z" fill="#ff7ac0"/><circle cx="4" cy="30" r="6" fill="#ffe36b"/><circle cx="6" cy="76" r="5" fill="#fff"/>')],
  ['koszoru', 'h', 'Virágkoszorú', 3, [[24, 30], [36, 20], [50, 16], [64, 20], [76, 30]].map(([x, y], i) => `<g transform="translate(${x - 12} ${y - 12}) scale(.24)">${petals(5, 22, 20, 17, ['#fff', '#ff9ec4', '#ffd23f', '#ff9ec4', '#fff'][i])}<circle cx="50" cy="50" r="13" fill="${i % 2 ? '#fff' : '#f08a00'}"/></g>`).join('')],
  ['nyaloka', 'k', 'Nyalóka', 4, '<path d="M84 90L92 56" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="94" cy="44" r="14" fill="#ff5f9e"/><path d="M94 44c0-4 6-4 6 1s-11 7-12-1 12-13 17-3" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>' + PAW],
  ['cica', 'h', 'Cicafül', 5, both('<path d="M19 34L20 2 45 18Z" fill="#3a3a48" stroke="#3a3a48" stroke-width="3" stroke-linejoin="round"/><path d="M25 25l0-14 11 8Z" fill="#ff9ec4"/>')],
  ['sal', 'n', 'Piros sál', 6, '<path d="M24 82q26 14 52 0l2 9q-28 13-56 0Z" fill="#d4222f"/><path d="M62 88l12-3 3 14-11 1Z" fill="#a8121f"/><path d="M34 87l1 8M46 90v8M58 90l-1 7" stroke="#fff" stroke-width="3"/>'],
  ['szivszem', 'e', 'Szívszemüveg', 7, heart(36, 61, 1.25, '#ff2f74') + heart(64, 61, 1.25, '#ff2f74') + '<path d="M45 57q5-3 10 0" stroke="#ff2f74" stroke-width="4" fill="none"/><path d="M29 57l3-2M57 57l3-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'],
  ['bajuszc', 'a', 'Cicabajusz', 8, both('<path d="M32 68L10 63M32 72L9 73M33 76L12 83" stroke="#3a1d10" stroke-width="2.200" stroke-linecap="round"/>')],
  ['csap', 'h', 'Katicacsáp', 9, both('<path d="M42 16Q38 4 30-1" stroke="#22222c" stroke-width="3.500" fill="none"/><circle cx="29" cy="-2" r="6" fill="#e5202c"/>') + '<path d="M30 20q20-10 40 0" stroke="#22222c" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  ['eper', 'h', 'Eperkalap', 10, '<path d="M22 34C22 10 40 4 50 4s28 6 28 30q-28 9-56 0Z" fill="#e0304e"/><path d="M34 8q8 0 10-6h12q2 6 10 6-6 8-16 6-10 2-16-6Z" fill="#2f8a3f"/><g fill="#ffe08a"><circle cx="36" cy="24" r="2.300"/><circle cx="50" cy="28" r="2.300"/><circle cx="64" cy="24" r="2.300"/></g>'],
  ['palca', 'k', 'Varázspálca', 11, '<path d="M81 92L93 56" stroke="#7b4ee0" stroke-width="4.500" stroke-linecap="round"/>' + star(95, 47, 14, '#ffd23f') + '<circle cx="80" cy="50" r="2" fill="#fff"/><circle cx="106" cy="66" r="2" fill="#fff"/>' + PAW],
  ['gyongy', 'n', 'Gyöngysor', 12, Array.from({ length: 9 }, (_, i) => `<circle cx="${26 + i * 6}" cy="${(83 + 8 * Math.sin(i / 8 * Math.PI)).toFixed(1)}" r="3.600" fill="${i === 4 ? '#ff7ac0' : '#fff'}" stroke="#d9c6ce"/>`).join('')],
  ['angyal', 'b', 'Angyalszárny', 13, both('<path d="M32 60C24 20-4 10-11 14c0 8 2 12 5 16-4 0-6 0-7 1 2 8 5 11 9 14-3 1-5 2-6 3 6 11 20 15 42 12Z" fill="#fff" stroke="#c9dcee" stroke-width="2"/>') + '<ellipse cx="50" cy="-3" rx="17" ry="4.500" fill="none" stroke="#ffd23f" stroke-width="4"/>'],
  ['csillag', 'a', 'Csillagok', 14, star(28, 72, 7, '#ffc400') + star(72, 72, 7, '#ffc400')],
  ['szemuveg', 'e', 'Szemüveg', 15, '<g fill="#bfe9ff" fill-opacity=".45" stroke="#1d3f8f" stroke-width="4"><circle cx="37" cy="60" r="11"/><circle cx="63" cy="60" r="11"/></g><path d="M48 58q2-2 4 0M26 57l-6-3M74 57l6-3" stroke="#1d3f8f" stroke-width="4" fill="none"/>'],
  ['parti', 'h', 'Partisüveg', 16, '<path d="M29 25L50-10 71 25q-21 8-42 0Z" fill="#17b3a6"/><path d="M41 5l16 7M35 15l27 11" stroke="#ffe36b" stroke-width="4.500"/><circle cx="50" cy="-9" r="6" fill="#ff4f8b"/>'],
  ['fagyi', 'k', 'Fagyi', 17, '<path d="M83 62h22L94 92Z" fill="#e3a24e"/><path d="M88 66l10 14M100 66l-9 14" stroke="#b9772a" stroke-width="2"/><circle cx="88" cy="56" r="9" fill="#ff9ec4"/><circle cx="101" cy="56" r="9" fill="#8a5a36"/><circle cx="94" cy="45" r="9" fill="#fff3cf"/><circle cx="94" cy="35" r="3.500" fill="#d4222f"/>' + PAW],
  ['szivar', 'h', 'Szivárvány', 18, [['#e5383b', 40], ['#ff9f1c', 35], ['#ffd23f', 30], ['#3fb950', 25], ['#4d8df5', 20]].map(([c, k]) => `<path d="M${50 - k} 30A${k} ${k * .9} 0 0 1 ${50 + k} 30" stroke="${c}" stroke-width="5.500" fill="none"/>`).join('') + both('<g fill="#fff"><circle cx="8" cy="31" r="7"/><circle cx="17" cy="28" r="8"/><circle cx="26" cy="32" r="7"/></g>')],
  ['korona', 'h', 'Korona', 20, '<path d="M24 34L20 8l16 12L50 2l14 18L80 8l-4 26q-26 7-52 0Z" fill="#ffc928" stroke="#c98a00" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="26" r="4.500" fill="#d4225f"/><circle cx="34" cy="28" r="3.500" fill="#2f7fd0"/><circle cx="66" cy="28" r="3.500" fill="#2f7fd0"/>'],
  ['telisapka', 'h', 'Télisapka', 21, '<path d="M22 32C22 10 36 6 50 6s28 4 28 26Z" fill="#2f7fd0"/><path d="M30 20l6-6 7 6 7-6 7 6 7-6 6 6" stroke="#fff" stroke-width="3.500" fill="none"/><rect x="17" y="28" width="66" height="11" rx="5.500" fill="#fff"/><circle cx="50" cy="5" r="7" fill="#fff"/>'],
  ['csillagszem', 'e', 'Csillag\u00adszemüveg', 23, star(36, 61, 15, '#ffc400') + star(64, 61, 15, '#ffc400') + '<circle cx="36" cy="61" r="5.500" fill="#2a2140"/><circle cx="64" cy="61" r="5.500" fill="#2a2140"/><path d="M47 60h6" stroke="#ffc400" stroke-width="4"/>'],
  ['katica', 'b', 'Katicaszárny', 25, both('<path d="M34 34C4 20-14 44-8 70c4 18 26 16 42 8Z" fill="#e5202c" stroke="#22222c" stroke-width="3"/><g fill="#22222c"><circle cx="4" cy="44" r="5"/><circle cx="0" cy="62" r="4.500"/><circle cx="10" cy="74" r="4"/></g>')],
  ['fuzer', 'n', 'Virágfüzér', 27, [[24, 82, '#ff7ac0'], [35, 88, '#fff'], [50, 91, '#ffd23f'], [65, 88, '#fff'], [76, 82, '#ff7ac0']].map(([x, y, f]) => flow(x, y, .17, f, '#f08a00')).join('')],
  ['szalma', 'h', 'Szalmakalap', 28, '<ellipse cx="50" cy="31" rx="45" ry="9" fill="#e9b949"/><path d="M27 29C27 8 38 6 50 6s23 2 23 23q-23 7-46 0Z" fill="#f6d06a"/><path d="M27 23q23 7 46 0v7q-23 7-46 0Z" fill="#d4225f"/>'],
  ['unikornis', 'h', 'Unikornis\u00adszarv', 30, '<path d="M50-8L60 27q-10 5-20 0Z" fill="#ffd23f"/><path d="M46 8l9 4M43 17l14 5" stroke="#e08a00" stroke-width="3"/><path d="M39 28c-14-6-20 2-22 14 8-6 12-2 18-6ZM61 28c14-6 20 2 22 14-8-6-12-2-18-6Z" fill="#ff8ac0"/><path d="M41 30q9 5 18 0l-3 8H44Z" fill="#9b6cf0"/>'],
  ['bajusz', 'a', 'Pödrött bajusz', 32, both('<path d="M50 74c-5-5-12-3-15 1-3 3-7 3-10-1 0 8 8 11 14 9 6-1 10-4 11-7Z" fill="#3a1d10"/>')],
  ['beka', 'h', 'Békasapka', 34, '<path d="M18 36C18 12 34 6 50 6s32 6 32 30q-32 9-64 0Z" fill="#4fae4a"/><path d="M36 27q14 8 28 0" stroke="#1f5e2a" stroke-width="3" fill="none" stroke-linecap="round"/>' + both('<circle cx="32" cy="6" r="10" fill="#4fae4a"/><circle cx="32" cy="5" r="6.500" fill="#fff"/><circle cx="33" cy="6" r="3.500" fill="#17351f"/>')],
  ['fejhallgato', 'h', 'Fejhallgató', 36, '<path d="M18 50C16 8 84 8 82 50" fill="none" stroke="#3b2a78" stroke-width="6"/><rect x="10" y="42" width="15" height="24" rx="7" fill="#7b4ee0"/><rect x="75" y="42" width="15" height="24" rx="7" fill="#7b4ee0"/>'],
  ['erem', 'n', 'Aranyérem', 38, '<path d="M34 78L48 92M66 78L52 92" stroke="#2f6fd0" stroke-width="6"/><circle cx="50" cy="93" r="8.500" fill="#ffc928" stroke="#c98a00" stroke-width="2"/>' + star(50, 93, 5, '#fff7d0')],
  ['mikulas', 'h', 'Mikulássapka', 40, '<path d="M22 32C24 6 44-4 62-2 82 0 94 14 95 30 84 20 80 20 78 32Z" fill="#d4222f"/><rect x="16" y="28" width="68" height="11" rx="5.500" fill="#fff"/><circle cx="95" cy="33" r="7" fill="#fff"/>'],
  ['szemkoto', 'e', 'Szemkötő', 42, '<path d="M14 44L86 66" stroke="#1c1c28" stroke-width="3.500"/><path d="M27 52q13-4 21 6-1 13-10 13-11-1-11-19Z" fill="#1c1c28"/>'],
  ['gomba', 'h', 'Gombakalap', 45, '<path d="M12 34C12 8 34 2 50 2s38 6 38 32q-38 11-76 0Z" fill="#d8262a"/><g fill="#fff"><ellipse cx="34" cy="16" rx="7" ry="5.500"/><ellipse cx="60" cy="12" rx="7" ry="5"/><ellipse cx="74" cy="26" rx="6" ry="5"/><ellipse cx="48" cy="28" rx="6" ry="4.500"/><ellipse cx="22" cy="29" rx="5" ry="4"/></g>'],
  ['sarkany', 'b', 'Sárkány\u00adszárny', 48, both('<path d="M32 58L6 8Q-6 18-12 40q8-3 11 4-7 4-9 14 9-3 13 5-5 3-7 9 18 2 36-6Z" fill="#2f9e6b" stroke="#17603f" stroke-width="2.500" stroke-linejoin="round"/><path d="M6 10L0 42M7 14L4 62" stroke="#17603f" stroke-width="2"/>')],
  ['szakacs', 'h', 'Szakács\u00adsapka', 51, '<g fill="#fff" stroke="#d6dde2" stroke-width="2"><circle cx="32" cy="10" r="12"/><circle cx="68" cy="10" r="12"/><circle cx="50" cy="4" r="14"/></g><path d="M28 14h44v18q-22 7-44 0Z" fill="#fff"/><path d="M28 27q22 7 44 0v6q-22 7-44 0Z" fill="#d6dde2"/>'],
  ['varazslo', 'h', 'Varázsló\u00adsüveg', 55, '<path d="M24 32L52-6 76 32q-26 8-52 0Z" fill="#4b2fa8"/><ellipse cx="50" cy="32" rx="40" ry="7" fill="#37207f"/><path d="M46 14l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5ZM60 20l1.500 3 3 .5-2 2 .5 3-3-1.500-3 1.500.5-3-2-2 3-.5Z" fill="#ffd23f"/>'],
  ['kaloz', 'h', 'Kalózkalap', 60, '<path d="M8 32C14 26 20 6 50 6s36 20 42 26q-42 12-84 0Z" fill="#22222c"/><path d="M10 32q40 11 80 0" stroke="#ffc928" stroke-width="3" fill="none"/><circle cx="50" cy="19" r="7" fill="#fff"/><rect x="46" y="23" width="8" height="6" rx="2" fill="#fff"/><circle cx="47.500" cy="19" r="1.800"/><circle cx="52.500" cy="19" r="1.800"/>'],
  ['bukosisak', 'h', 'Bukósisak', 65, '<path d="M13 54C10 14 32 5 50 5s40 9 37 49l-10 2C78 40 66 36 50 36S22 40 23 56Z" fill="#e4491b"/><path d="M43 5.500h14L56 36H44Z" fill="#fff"/><path d="M22 47q28-20 56 0" fill="none" stroke="#1c2a33" stroke-width="5"/>'],
  // Csak jótettért: a hatodik adat, hányadik jótett után jár
  ['level', 'h', 'Levélkorona', 0, [[14, 38, -62], [18, 26, -48], [26, 16, -32], [37, 10, -14]].map(([x, y, a]) => both(`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 9C-8 4-7-7 0-11 7-7 8 4 0 9Z" fill="#4fae4a" stroke="#2c7a34" stroke-width="1.500"/>`)).join('') + '<circle cx="50" cy="9" r="4.500" fill="#e5383b"/>', 1],
  ['madar', 'k', 'Kismadár', 0, '<path d="M72 74q14-6 30-2" stroke="#7a4a22" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M80 62c0-12 8-19 17-18 7 1 10 6 10 11 0 10-9 16-18 16-5 0-9-4-9-9Z" fill="#3f9ee8"/><path d="M84 66c6 4 14 2 18-5-4-4-14-4-18 5Z" fill="#ffd9a0"/><path d="M106 51l8 2-7 4Z" fill="#ff9f1c"/><circle cx="101" cy="51" r="2.200" fill="#17202a"/><path d="M82 64l-12 4 10-10Z" fill="#2b78b8"/>', 2],
  ['szivnyak', 'n', 'Szívmedál', 0, '<path d="M26 80q24 16 48 0" stroke="#ffc928" stroke-width="3" fill="none"/>' + heart(50, 92, 1.05, '#ff2f74'), 4],
  ['fold', 'k', 'Földgolyó', 0, '<circle cx="93" cy="66" r="15" fill="#3f8fe0"/><path d="M83 58c4-6 12-7 14-3 1 4-5 4-6 8-1 3-7 2-8-5ZM95 68c5-3 11 0 10 4-2 5-7 7-9 5-3-2-3-7-1-9Z" fill="#4fb35a"/><path d="M83 57q3-4 7-5" stroke="#fff" stroke-width="2.500" stroke-linecap="round" fill="none" opacity=".7"/>' + PAW, 6],
  ['nap', 'b', 'Napsugár', 0, Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5} 50 50)" d="M44 8L50-${i % 2 ? 6 : 13} 56 8Z" fill="${i % 2 ? '#ffb400' : '#ffd23f'}"/>`).join('') + '<circle cx="50" cy="50" r="46" fill="#ffe27a"/>', 9],
  ['szivarc', 'a', 'Szivárványarc', 0, both([['#e5383b', 0], ['#ffd23f', 3.5], ['#3fb950', 7], ['#4d8df5', 10.5]].map(([c, d]) => `<path d="M${22 + d} 76a${13 - d} ${13 - d} 0 0 1 ${26 - 2 * d} 0" transform="translate(4.7 18) scale(.75)" stroke="${c}" stroke-width="2.800" fill="none"/>`).join('')), 12],
  ['feszek', 'h', 'Madárfészek', 0, '<g fill="#e8f3ff" stroke="#b9d3ea" stroke-width="1.500"><ellipse cx="38" cy="13" rx="8" ry="10"/><ellipse cx="62" cy="13" rx="8" ry="10"/><ellipse cx="50" cy="10" rx="8.500" ry="11"/></g><path d="M20 18q30 12 60 0-1 20-30 20T20 18Z" fill="#9a6a38"/><path d="M22 23q28 12 56 0M26 30q24 8 48 0M18 20l-6-5M82 20l7-4M30 34l-7 4" stroke="#6b4520" stroke-width="2.500" fill="none" stroke-linecap="round"/>', 16],
  ['tunder', 'b', 'Tündérszárny', 0, both('<path d="M32 52C22 8-8-6-11 18c0 18 16 32 43 34Z" fill="#7ff0d4" stroke="#fff" stroke-width="2"/><path d="M32 54C8 54-12 70-6 86c6 12 28 6 40-24Z" fill="#b9a4ff" stroke="#fff" stroke-width="2"/>' + star(4, 22, 5, '#fff') + star(8, 74, 4, '#fff')), 20]];
const QEVERY = 20;   // ennyi jó kvízválaszonként is jár egy ruha
const EVERY = 5;   // ennyi megoldott kertenként jár egy véletlen ruha
const COLORS = [['#a86f42', '#6d4123', 'Barna'], ['#d9a441', '#9a6414', 'Mézszínű'], ['#a9b0b8', '#626b75', 'Ezüst'], ['#f08cb4', '#b23f72', 'Rózsaszín'], ['#a184dd', '#5f3fa6', 'Lila'], ['#5c3a2a', '#321c12', 'Csoki'], ['#f2ede4', '#b9ad9c', 'Hófehér'], ['#f0803c', '#a8430f', 'Narancs'], ['#7fd6b4', '#2c8a67', 'Menta'], ['#d8435a', '#7c1226', 'Cseresznye'], ['#ff8a5c', '#7b2fd0', 'Naplemente'], ['', '', 'Szivárvány']];
const sym = (id, s) => `<symbol id="${id}" viewBox="0 0 100 100" overflow="visible">${s}</symbol>`;
$('defs').innerHTML = MOTIF.map((m, i) => sym('m' + i, m)).join('') + Object.entries(FACE).map(([k, f]) => sym('h-' + k, BODY + f) + sym('f-' + k, FRONT + f)).join('') + sym('bk', BACKP) + sym('bkr', RAINBOW) + WEAR.map(w => sym('a-' + w[0], w[4])).join('')
  + sym('tw', '<g fill="none" stroke="#2b1a0c" stroke-opacity=".55" stroke-linecap="round"><path d="M31 33L69 70M68 31L33 70" stroke-width="15"/><path d="M40 42l-1-11M60 61l10-1M60 40l10 3" stroke-width="11"/></g><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M31 33L69 70M68 31L33 70" stroke-width="9"/><path d="M40 42l-1-11M60 61l10-1M60 40l10 3" stroke-width="5"/></g>')
  + sym('fl', petals(6, 24, 19, 14, '#f58fc0') + '<circle cx="50" cy="50" r="15" fill="#fff3b0"/>') + sym('flg', petals(8, 26, 19, 12, '#ffb400') + '<circle cx="50" cy="50" r="16" fill="#a85b00"/>');
const APPLE = '<ellipse cx="50" cy="90" rx="24" ry="4" fill="#000" opacity=".2"/><path d="M50 34C36 22 14 28 14 54c0 22 16 36 27 36 4 0 6-2 9-2s5 2 9 2c11 0 27-14 27-36 0-26-22-32-36-20Z" fill="#d8262a" stroke="#fff" stroke-width="5" paint-order="stroke"/><path d="M26 44q5-8 13-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>',
  STEM = '<path d="M50 36q-1-12 6-20" stroke="#5b3a1e" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M57 24c4-13 18-15 26-12-4 12-15 17-26 12Z" fill="#2f8a3f"/>';
$('defs').innerHTML += sym('owl', '<ellipse cx="50" cy="93" rx="28" ry="4" fill="#000" opacity=".18"/><path d="M20 20L34 26Q50 18 66 26L80 20Q86 40 84 60 82 92 50 92T16 60Q14 40 20 20Z" fill="#7a5a9e"/><path d="M17 50Q6 66 18 84 28 74 26 54ZM83 50q11 16-1 34-10-10-8-30Z" fill="#5d4180"/><path d="M50 56c16 0 22 12 20 24-3 9-11 12-20 12s-17-3-20-12c-2-12 4-24 20-24Z" fill="#e9dcf5"/><path d="M40 68q3 4 6 0M54 68q3 4 6 0M47 77q3 4 6 0M37 80q3 4 6 0M57 80q3 4 6 0" stroke="#7a5a9e" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="35" cy="42" r="15" fill="#fff"/><circle cx="65" cy="42" r="15" fill="#fff"/><circle cx="36" cy="43" r="7.500" fill="#2a1840"/><circle cx="64" cy="43" r="7.500" fill="#2a1840"/><circle cx="38.500" cy="40" r="2.500" fill="#fff"/><circle cx="66.500" cy="40" r="2.500" fill="#fff"/><g fill="none" stroke="#ffc928" stroke-width="3.500"><circle cx="35" cy="42" r="16"/><circle cx="65" cy="42" r="16"/><path d="M50 41h1"/></g><path d="M44 51L50 62 56 51Z" fill="#ffa62b"/><path d="M38 92v4M43 92v4M57 92v4M62 92v4" stroke="#ffa62b" stroke-width="4" stroke-linecap="round"/>') + sym('box', '<rect x="14" y="42" width="72" height="48" rx="6" fill="#7b4ee0"/><rect x="8" y="30" width="84" height="20" rx="6" fill="#9b72f2"/><path d="M42 30h16v60H42Z" fill="#ffd23f"/><path d="M50 30C38 6 18 10 24 22c4 8 16 8 26 8ZM50 30C62 6 82 10 76 22c-4 8-16 8-26 8Z" fill="#ffd23f" stroke="#d99a00" stroke-width="2.500"/>') + sym('jel', '<path d="M43 60h14v36H43Z" fill="#8a5a2c"/><ellipse cx="50" cy="95" rx="22" ry="4" fill="#000" opacity=".2"/><rect x="9" y="5" width="82" height="70" rx="14" fill="#8a5a2c"/><rect x="14" y="10" width="72" height="60" rx="10" fill="#fff3cf"/>') + sym('nyil', '<path d="M50 14L74 40H60V66H40V40H26Z" stroke-linejoin="round" stroke-width="4"/>') + sym('kav', '<ellipse cx="50" cy="88" rx="40" ry="6" fill="#000" opacity=".2"/><path d="M12 62C6 34 24 12 50 11c28 0 44 22 38 52-3 18-18 25-39 25S16 80 12 62Z" stroke-width="4"/><path d="M26 34q8-12 22-13" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>') + sym('ap', APPLE + STEM) + sym('apb', APPLE + '<path d="M90 36c-9-3-15 2-15 9-8 0-11 7-8 13-6 4-4 13 3 15 1 6 8 9 14 6 6-9 10-30 6-43Z" fill="#fff3cf"/>' + STEM);
const OLD = [null, 'masni', 'koszoru', 'sal', 'eper', 'szemuveg', 'telisapka', 'szalma', 'fejhallgato', 'gomba', 'varazslo', 'korona', 'bukosisak', 'unikornis'];   // 1.1 előtti mentések ruhái
const item = id => WEAR.find(w => w[0] === id);
const outfit = p => { if (p.w) return p.w; const o = item(OLD[p.hat]); return o ? { [o[1]]: o[0] } : {}; };
const hog = (p, face = 'ok') => { const w = outfit(p), u = (id, c = '') => `<use href="#${id}" ${c} width="100" height="100"/>`, it = k => w[k] && item(w[k]) ? u('a-' + w[k]) : '', c = COLORS[p.col] || COLORS[0];
  return `<g style="--sp1:${c[0]};--sp2:${c[1]}">${it('b')}${u(c[0] ? 'bk' : 'bkr')}${u('f-' + face, 'class="f"')}${it('a')}${it('e')}${it('n')}${it('h')}${it('k')}</g>`; };
const hogSvg = (p, face, vb = '-10 -14 120 114') => `<svg viewBox="${vb}" aria-hidden="true">${hog(p, face)}</svg>`;

const openD = id => { const d = $(id); d.tabIndex = -1; d.showModal(); d.focus({ preventScroll: true }); d.scrollTop = 0; };

/* ---------- Mentés ---------- */
const KEY = 'sundoku-v1', WIP = 'sundoku-wip-v1';
const newP = (id, name) => ({ id, name, t: 0, hat: 1, w: null, own: [], col: 0, auto: 1, warn: 0, done: {}, end: {}, seen: 0, quiz: 1, lvl: 1, qz: 0, deeds: [], take: null, saw: [], rest: 1 });
let S = { players: [newP('p1', '1. játékos')], gone: {} }, D = { cur: 'p1', sound: 1, wip: {} };
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const okSave = s => s && Array.isArray(s.players) && s.players.length;
// Régi mentésnél ami már megvolt, az megmarad: 1.2-ben a saját küszöbök, előtte az eredeti kalapok szerint
const FIRST = { koszoru: 3, sal: 6, eper: 10, szemuveg: 15, telisapka: 21, szalma: 28, fejhallgato: 36, gomba: 45, varazslo: 55, korona: 70, bukosisak: 85, unikornis: 100 };
const legacy = p => { const T = total({ done: p.done || {}, end: p.end || {} }); return WEAR.filter(w => w[3] && (p.w ? w[3] <= T || Object.values(p.w).includes(w[0]) : FIRST[w[0]] <= T)).map(w => w[0]); };
// Két mentés egyesítése: megoldott kert sosem vész el, a név és a ruha a frissebből jön
function merge(a, b) {
  const gone = { ...a.gone, ...b.gone }, out = new Map();
  for (const raw of [...a.players, ...b.players]) {
    if (!raw || gone[raw.id]) continue;
    const p = { ...newP(raw.id, raw.name), ...raw, own: Array.isArray(raw.own) ? raw.own : legacy(raw) }, q = out.get(p.id);
    if (!q) { out.set(p.id, p); continue; }
    const m = { ...(p.t > q.t ? p : q), done: { ...q.done }, end: { ...q.end }, seen: Math.max(p.seen, q.seen), saw: [...new Set([...q.saw, ...p.saw])].sort(), qz: Math.max(p.qz, q.qz), deeds: [...new Map([...q.deeds, ...p.deeds].map(d => [d.k + d.d, d])).values()].sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.k < b.k ? -1 : 1), own: [...new Set([...q.own, ...p.own])].sort() };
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
/* Két lejátszó van. 'file': előre kiszámolt hangfájlok <audio> elemmel – iPhone-on ez a biztos, a némító kapcsoló sem fogja meg.
   'web': Web Audio – gépen, Androidon gyorsabb. Egy hang = hangjegyek listája: [hangmagasság, kezdés, hossz, hangerő, hullám, csúszás vége, csengés] vagy ['zaj', kezdés, hossz, szín, hangerő]. */
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1;
const P9 = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568];
const TUNES = {
  // két faág összekoccan: egyetlen rövid, tompa koppanás
  mark: [[560, 0, .06, .2, 's'], [1380, 0, .028, .04, 's'], ['zaj', 0, .012, 1400, .14]],
  off: [[620, 0, .09, .25, 't', 380]], tap: [[760, 0, .06, .2, 't', 560]],
  crunch: [0, .11, .2].map((t, i) => ['zaj', .12 + t, .09, 1900 - i * 350, 1]),
  bad: [[392, 0, .18, .4, 't', 311], [294, .16, .3, .4, 't', 196]], help: [[784, 0, .35, .32, 's', 0, .3], [1174.7, .1, .45, .32, 's', 0, .3]],
  win: [...[0, 2, 3, 5, 3, 5, 7, 8].flatMap((k, i) => [[P9[k], .18 + i * .13, .75, .42, 's', 0, .3], ...(i % 2 ? [] : [[P9[k] / 2, .18 + i * .13, .9, .25, 't']])]), ...[5, 7, 8].map(k => [P9[k], 1.3, 1.4, .25, 's', 0, .3])]
};
P9.forEach((f, k) => TUNES['hog' + k] = [[f, 0, .55, .5, 's', 0, .3], [f * 1.5, .07, .4, .22, 's', 0, .3]]);
const split = ([f, at, len, v, w, to, ring]) => [[f, at, len, v, w, to], ...(ring ? [[f * 3.93, at, len * .3, v * ring, w, to * 3.93]] : [])];
// --- hangfájl
const RATE = 22050, bank = new Map();
function wav(tune) {
  const T = Math.max(...tune.map(n => n[1] + n[2])) + .06, N = Math.ceil(T * RATE), x = new Float32Array(N);
  for (const n of tune) {
    if (n[0] === 'zaj') { const a = Math.floor(n[1] * RATE), m = Math.floor(n[2] * RATE), c = Math.min(.9, n[3] * 2 * Math.PI / RATE); let lo = 0, hi = 0; for (let i = 0; i < m && a + i < N; i++) { const z = (Math.random() * 2 - 1) * (1 - i / m) ** 2; lo += c * (z - lo); hi += c * .4 * (lo - hi); x[a + i] += (lo - hi) * n[4]; } continue; }
    for (const [f, at, len, v, w, to] of split(n)) {
      const a = Math.floor(at * RATE), m = Math.floor(len * RATE); let ph = 0;
      for (let i = 0; i < m && a + i < N; i++) { const t = i / RATE; ph += (to ? f * (to / f) ** (i / m) : f) / RATE; const q = ph % 1, o = w === 't' ? 1 - 4 * Math.abs(q - .5) : Math.sin(2 * Math.PI * ph), env = t < .008 ? t / .008 : Math.exp(-7 * (t - .008) / len); x[a + i] += o * v * env; }
    }
  }
  let top = .001; for (const v of x) top = Math.max(top, Math.abs(v)); const g = Math.min(1.7, .92 / top), d = new DataView(new ArrayBuffer(44 + N * 2)), str = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); d.setUint32(4, 36 + N * 2, true); str(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, RATE, true); d.setUint32(28, RATE * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); str(36, 'data'); d.setUint32(40, N * 2, true);
  for (let i = 0; i < N; i++) d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i] * g)) * 32767, true);
  return URL.createObjectURL(new Blob([d], { type: 'audio/wav' }));
}
const urls = {};
function playFile(name) {
  const els = bank.get(name) || []; let a = els.find(e => e.paused || e.ended);
  if (!a) { if (els.length > 5) { a = els.shift(); els.push(a); } else { a = new Audio(urls[name] ??= wav(TUNES[name])); a.preload = 'auto'; els.push(a); bank.set(name, els); } }
  try { a.currentTime = 0; } catch {}
  return a.play();
}
// --- Web Audio
let AC = null, OUT = null;
function wake() {
  try {
    if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createGain(); OUT.gain.value = .9; const c = AC.createDynamicsCompressor(); OUT.connect(c); c.connect(AC.destination); }
    if (AC.state !== 'running') AC.resume();
    return true;
  } catch { return false; }
}
function playWeb(name) {
  if (!wake()) return;
  for (const n of TUNES[name]) {
    if (n[0] === 'zaj') { const t = AC.currentTime + n[1], N = Math.floor(AC.sampleRate * n[2]), b = AC.createBuffer(1, N, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < N; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / N) ** 2; const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = n[3]; q.Q.value = .8; g.gain.value = n[4]; s.connect(q); q.connect(g); g.connect(OUT); s.start(t); continue; }
    for (const [f, at, len, v, w, to] of split(n)) {
      const t = AC.currentTime + at + .005, o = AC.createOscillator(), g = AC.createGain(); o.type = w === 't' ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(OUT); o.start(t); o.stop(t + len + .05);
    }
  }
}
const engine = () => D.eng || (IOS ? 'file' : 'web');
function sound(name, eng = engine()) {
  if (!D.sound) return;
  try {
    if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback';
    if (eng === 'file') playFile(name)?.catch?.(() => { try { playWeb(name); } catch {} }); else playWeb(name);
  } catch {}
}
function hush() { try { bank.forEach(l => l.forEach(a => a.pause())); AC?.suspend(); if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} }
// háttérből visszatérve a régi lejátszók néha némák maradnak: újakat készítünk
document.addEventListener('visibilitychange', () => { if (!document.hidden) return; hush(); bank.clear(); try { AC?.close(); } catch {} AC = null; });
for (const e of ['touchend', 'click', 'keydown']) addEventListener(e, () => { if (D.sound && engine() === 'web') wake(); }, true);
const sfx = Object.fromEntries(['mark', 'off', 'tap', 'crunch', 'bad', 'help', 'win'].map(k => [k, () => sound(k)])); sfx.hog = k => sound('hog' + (k % 9));
// minden gombnyomás ad egy kis hangot; ahol külön hang szól, ott nem
document.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.closest('#tools,#win,#dwear,#plist,#slist,.qopts,.gift') && b.id !== 'snd' && b.id !== 'drnd') sfx.tap(); });

/* ---------- Pályák ---------- */
const WORLDS = [['Tanulókert', 'Pici kertek, itt minden kiderül.'], ['Virágoskert', '6 süni, bemelegítés az agynak.'], ['Gyümölcsös', '7 süni, itt már figyelni kell.'], ['Erdőszél', '8 süni, igazi fejtörők.'], ['Varázserdő', '9 süni, a legravaszabb kertek.'], ['Almáskert', 'Minden alma mellett ül egy süni.'], ['Mesterkert', '9 süni, almák, a legnehezebb fejtörők. Csak bátraknak!'], ['Ösvénykert', 'Amerre a tábla mutat, ott lakik valahol egy süni.'], ['Kavicskert', 'A kavics száma megsúgja, hány süni ül körülötte.'], ['Kalandkert', 'Almák, táblák és kavicsok egyszerre!']];
// Ebben a sorrendben követik egymást: egyszerre csak egy új szabály, köztük ismerős kertekkel. Az azonosítók nem változnak, a mentések miatt.
const PATH = [0, 1, 5, 2, 7, 3, 8, 4, 9, 6], RULEW = [5, 7, 8, 9], ICON = { 5: 'a', 6: 'a', 7: 'j', 8: 'k', 9: 'ajk' };
const ENDLESS = [['k', 'Könnyű', '6 süni'], ['m', 'Közepes', '7 süni'], ['h', 'Nehéz', '8 süni'], ['x', 'Agytörő', '9 süni'], ['v', 'Vegyes', 'Almák, táblák, kavicsok']];
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const dayNo = s => { const [y, m, d] = s.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5); };
const fromPool = (key, k) => { const a = POOLS[key], L = a.length * 8, i = ((k % L) + L) % L, p = Engine.parse(a[i % a.length]); return Engine.turnAll(p, i / a.length | 0); };
// azonosítók: w0-3 (kert), dk-2026-12-27 / dh-… (napi), ek-12 (végtelen)
function level(id) {
  const [a, b] = [id.slice(0, 2), id.slice(3)];
  if (a[0] === 'w') { const w = +a[1], i = +b; return { ...Engine.parse(WORLD_LEVELS[w][i]), name: WORLDS[w][0] + ' ' + (i + 1) + '.', w, i }; }
  if (a[0] === 'd') return { ...fromPool(a[1], dayNo(b) * 1123 + 311), name: a[1] === 'k' ? 'Mai kis kert' : 'Mai nagy kert' };
  return { ...fromPool(a[1], +b * 787 + 5), name: ENDLESS.find(e => e[0] === a[1])[1] + ' ' + (+b + 1) + '.' };
}
const nextIn = (p, w) => { const i = WORLD_LEVELS[w].findIndex((_, i) => !p.done[`w${w}-${i}`]); return i < 0 ? null : `w${w}-${i}`; };
const begun = (p, w) => WORLD_LEVELS[w].some((_, i) => p.done[`w${w}-${i}`]);
// Folytatás: ahol legutóbb játszott; ha az kész, akkor ahol már tart valahol; végül az első érintetlen kert
const nextWorld = p => { const o = PATH.filter(w => nextIn(p, w)), l = D.last?.[p.id], w = o.includes(l) ? l : o.filter(w => begun(p, w)).at(-1) ?? o[0]; return w === undefined ? null : nextIn(p, w); };
const newRule = p => RULEW.find(w => !begun(p, w)) ?? RULEW.find(w => nextIn(p, w));
// kis kép egy jelről: alma, útjelző (irány), kavics (szám); done: teljesült-e már
const clue = (t, v = 1, done) => t === 'a' ? `<use href="#${done ? 'apb' : 'ap'}" width="100" height="100"/>` : t === 'j' ? `<use href="#jel" width="100" height="100"/><g transform="translate(12 2) rotate(${v * 90} 38 38) scale(.76)" fill="${done ? '#4caf50' : '#c2185b'}" stroke="${done ? '#1f6b2c' : '#7c0f3a'}"><use href="#nyil" width="100" height="100"/></g>` : `<g fill="${done ? '#8fd07f' : '#d9d5cc'}" stroke="${done ? '#2f7d3b' : '#77716a'}"><use href="#kav" width="100" height="100"/></g><text x="50" y="72" text-anchor="middle" font-size="60" font-weight="800" fill="#1f2a22">${v}</text>`;
const pic = (t, v) => `<svg viewBox="0 0 100 100" aria-hidden="true">${clue(t, v)}</svg>`;
const wipKey = id => me().id + '|' + id;

/* ---------- Nézetek ---------- */
let view = 'home', G = null;
const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
document.querySelectorAll('.back').forEach(b => { b.innerHTML = BACK; b.onclick = () => { if (view === 'game') { tick(); save(); show(G.from); } else if (view === 'dress' && (dressFrom === 'quiz' || dressFrom === 'deeds')) show(dressFrom); else if (view === 'dress' && dressFrom === 'game' && G) { show('game'); G.t0 = Date.now(); redress(); fit(); } else show('home'); }; });
function show(v) {
  document.querySelectorAll('.petal').forEach(e => e.remove());
  clearTimeout(qTimer); view = v; document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === v));
  if (v === 'home') { home(); $('home').scrollTop = 0; } if (v === 'worlds') { worlds(); const p = me(), id = G?.L.w !== undefined ? G.L.w : +(nextWorld(p) || 'w0')[1], e = $('wlist').querySelector('.w' + id); $('wlist').scrollTop += e.getBoundingClientRect().top - $('wlist').getBoundingClientRect().top; } if (v === 'endless') endless(); if (v === 'dress') dress(); if (v === 'deeds') deedsView();
}
function home() {
  const p = me();
  $('who').innerHTML = hogSvg(p) + '<span>' + esc(p.name) + '</span>';
  $('sceneSvg').innerHTML = `<g class="night"><path d="M344 92a21 21 0 1 0 17 33 18 18 0 0 1-17-33Z" fill="#fff4c2"/>${[[40, 90], [90, 60], [150, 100], [230, 50], [280, 110], [370, 120], [20, 140]].map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y}" r="1.800" fill="#fff"/>`).join('')}</g>
  <g class="day"><circle cx="342" cy="112" r="23" fill="#ffd23f"/><g fill="#fff" opacity=".9"><path d="M30 118q2-16 18-14 8-14 22-4 16-2 16 18Z"/><path d="M262 138q2-12 14-10 6-10 18-3 12 0 12 13Z"/></g></g>
  <g id="bgS"><path d="M0 190L60 140q14-10 28 2l40 32 50-46q16-12 32 2l60 52 44-34q14-8 26 2l60 40v110H0Z" fill="var(--hill1)"/><path d="M0 215q90-50 190-16t210-14v115H0Z" fill="var(--hill2)"/>
  <g fill="#fff" opacity=".85">${Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 28.571 + 8.286).toFixed(1)} 252v-34l7-8 7 8v34Z"/>`).join('')}<path d="M0 224h400v6H0zM0 240h400v6H0z"/></g>
  <path d="M0 246q200-14 400 0v60H0Z" fill="var(--bg)"/></g>
  ${[0, 800, -800, 1600].map(x => `<use href="#bgS" transform="translate(${x}) scale(-1 1)"/>`).join('')}${[800, -800].map(x => `<use href="#bgS" x="${x}"/>`).join('')}
  ${[[18, 200, 1, 62], [66, 222, 0, 40], [318, 214, 2, 42], [346, 194, 1, 64], [290, 232, 7, 32], [98, 236, 6, 30]].map(([x, y, m, s]) => `<path d="M${x + s / 2} ${y + s * .6}V${y + s + 14}" stroke="#2f7d3b" stroke-width="4"/><use href="#m${m}" x="${x}" y="${y}" width="${s}" height="${s}"/>`).join('')}
  <g transform="translate(128 134) scale(1.440)"><g class="sway">${hog(p, 'joy')}</g></g>
  <g class="night">${[[60, 190], [120, 170], [290, 180], [350, 170], [250, 270]].map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y}" r="3" fill="#e8ff7a"/>`).join('')}</g>`;
  const nx = nextWorld(p); $('cont').dataset.id = nx || 'e';
  { const g = giftIn(p); $('dhint').textContent = g ? `Ajándék: ${g} kert` : 'Minden ruha megvan'; }
  { const w = newRule(p); $('toNew').hidden = w === undefined; $('toEndless').classList.toggle('wide', w === undefined); if (w !== undefined) { $('toNew').dataset.w = w; $('toNew').innerHTML = pic(ICON[w][0], w === 8 ? 2 : 1) + `<span>${WORLDS[w][0]}<small>${begun(p, w) ? 'Folytasd!' : 'Új szabály!'}</small></span>`; } }
  $('khint').textContent = qLeftText(p); { const dn = doneNow(p).length, tk = taken(p); $('jhint').textContent = tk ? 'Vállaltad: ' + Deeds.get(tk.k)[2] : dn ? `Ezen a héten ${dn} kész` : 'E heti feladat: válassz egyet!'; }
  $('cont').innerHTML = nx ? `${total(p) ? 'Folytatás' : 'Kezdjük!'}<small>${S.players.length > 1 ? esc(p.name) + ': ' : ''}${level(nx).name}</small>` : 'Végtelen kert<small>Minden kert kész, bajnok!</small>';
  for (const [k, n, s] of [['dk', 'Kis kert', '6 süni'], ['dh', 'Nagy kert', '8 süni']]) { const d = p.done[k + '-' + today()]; $(k).innerHTML = n + '<small>' + (d ? 'Kész, ' + clock(d.t) : s) + '</small>'; }
}
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const flower = d => d ? `<svg viewBox="0 0 100 100"><use href="#${d.g ? 'flg' : 'fl'}"/></svg>` : '';
function worlds() {
  const p = me(), nx = nextWorld(p);
  $('wlist').innerHTML = PATH.map(w => [...WORLDS[w], w, nextIn(p, w)]).map(([n, d, w, na]) => `<section class="world w${w}"><div class="wrap"><h3>${n}${[...(ICON[w] || '')].map((t, i) => pic(t, t === 'k' ? 2 : 1)).join('')}</h3><p>${d}</p><div class="lv">${WORLD_LEVELS[w].map((_, i) => { const id = `w${w}-${i}`, x = p.done[id]; return `<button data-id="${id}" class="${x ? 'ok' : ''} ${id === nx || RULEW.includes(w) && id === na ? 'next' : ''}" aria-label="${n} ${i + 1}${x ? ', kész' : ''}">${i + 1}${flower(x)}</button>`; }).join('')}</div></div></section>`).join('');
}
$('wlist').onclick = e => { const b = e.target.closest('[data-id]'); if (b) play(b.dataset.id, 'worlds'); };
function endless() { const p = me(); $('ehog').innerHTML = hogSvg(p, 'joy'); $('elist').innerHTML = ENDLESS.map(([k, n, s]) => `<button class="btn e${k}" data-k="${k}"><span><b>${n}</b><small>${s}</small></span><em>${p.end[k] ? p.end[k] + ' kész' : 'Kezdjük!'}</em></button>`).join(''); }
$('elist').onclick = e => { const b = e.target.closest('[data-k]'); if (b) play('e' + b.dataset.k + '-' + (me().end[b.dataset.k] || 0), 'endless'); };
const has = (p, w) => w[5] ? p.deeds.length >= w[5] : !w[3] || p.own.includes(w[0]);
const missing = p => WEAR.filter(w => !w[5] && !has(p, w));   // ami még ajándékdobozból jöhet
const grant = p => { const l = missing(p), g = l[Math.floor(Math.random() * l.length)]; if (g) { p.own = [...p.own, g[0]].sort(); save(); } return g; };
// ajándékdoboz: kibontás → felvétel → öltöztető
function giftBox(btn, p, gift, from) {
  let stage = 0; btn.className = 'gift'; btn.innerHTML = '<svg viewBox="0 0 100 100" class="wob"><use href="#box"/></svg><span>Ajándékod jött!<br>Bontsd ki!</span>';
  btn.onclick = () => {
    if (stage === 0) { stage = 1; sound('win'); btn.innerHTML = hogSvg({ ...p, w: { ...outfit(p), [gift[1]]: gift[0] } }, 'joy') + `<span>Új ruhád: ${gift[2]}<br>Felveszem!</span>`; }
    else if (stage === 1) { stage = 2; p.w = { ...outfit(p), [gift[1]]: gift[0] }; p.t = Date.now(); save(); sfx.hog(5); if (from === 'game') redress(); btn.querySelector('span').innerHTML = 'Jól áll neki!<br>Öltöztetem tovább'; }
    else { document.querySelectorAll('dialog[open]').forEach(d => d.close()); openDress(from, gift[1]); }
  };
}
const giftIn = p => missing(p).length ? EVERY - total(p) % EVERY : 0;
const dots = n => `<span class="dots" aria-hidden="true">${Array.from({ length: EVERY }, (_, i) => `<svg viewBox="0 0 100 100" class="${i < n ? 'in' : ''}"><use href="#flg"/></svg>`).join('')}<svg viewBox="0 0 100 100" class="${n >= EVERY ? 'in' : ''} box"><use href="#box"/></svg></span>`;
let tab = 'h', dressFrom = 'home';
function openDress(from, slot) { if (from === 'game') { tick(); keep(); } dressFrom = from; if (slot) tab = slot; show('dress'); $('dscroll').scrollTop = 0; }
function dress() {
  const p = me(), w = outfit(p), g = giftIn(p);
  $('dbig').innerHTML = hogSvg(p, 'joy');
  $('dtabs').innerHTML = SLOTS.map(([k, n]) => `<button data-t="${k}" aria-pressed="${tab === k}">${n}</button>`).join('');
  const show1 = o => hogSvg({ ...p, w: { [tab]: o[0] } });
  $('dwear').innerHTML = tab === 'c' ? COLORS.map((c, i) => `<button data-c="${i}" aria-pressed="${p.col === i}">${hogSvg({ ...p, col: i, w: {} })}${c[2]}</button>`).join('')
    : `<button data-h="" aria-pressed="${!w[tab]}">${hogSvg({ ...p, w: {} })}Semmi</button>` + WEAR.filter(o => o[1] === tab).map(o => { const ok = has(p, o); return `<button data-h="${o[0]}" class="${ok ? '' : 'no'}" aria-pressed="${w[tab] === o[0]}">${show1(o)}${o[2]}</button>`; }).join('');
  $('dnext').textContent = g ? `${WEAR.filter(o => has(p, o)).length} ruhád van a ${WEAR.length}-ből. Ajándék ${g} kert múlva!` : 'Minden ruha a tiéd!';
}
function wearIt(change) { const p = me(); change(p); p.t = Date.now(); save(); dress(); const b = $('dbig'); b.classList.remove('hopp'); void b.offsetWidth; b.classList.add('hopp'); }
$('dtabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { tab = b.dataset.t; dress(); b.scrollIntoView?.({ block: 'nearest', inline: 'center' }); } };
$('dwear').onclick = e => {
  const c = e.target.closest('[data-c]'), b = e.target.closest('[data-h]');
  if (c) { sfx.hog(+c.dataset.c % 9); wearIt(p => p.col = +c.dataset.c); }
  else if (b) {
    const id = b.dataset.h, o = item(id); if (o && !has(me(), o)) { sfx.off(); $('dnext').textContent = o[5] ? `Ezt jótettért kapod, a(z) ${o[5]}. után. Eddig ${me().deeds.length} van.`.replace('a(z)', o[5] === 1 || o[5] === 5 ? 'az' : 'a') : `Ezt ajándékból kaphatod meg. A következő ${giftIn(me())} kert múlva jön!`; return; }
    const on = id && outfit(me())[tab] !== id; on ? sfx.hog(WEAR.indexOf(o) % 9) : sfx.off();
    wearIt(p => { const w = { ...outfit(p) }; if (on) w[tab] = id; else delete w[tab]; p.w = w; });   // újabb koppintásra lekerül
  }
};
$('drnd').onclick = () => {
  sfx.help(); wearIt(p => { const w = {}; for (const [k] of SLOTS) if (k !== 'c') { const l = WEAR.filter(o => o[1] === k && has(p, o)); if (l.length && Math.random() < (k === 'h' ? .95 : .6)) w[k] = l[Math.floor(Math.random() * l.length)][0]; } p.w = w; p.col = Math.floor(Math.random() * COLORS.length); });
};
// a táblán ülő sünik is átöltöznek
function redress() { const p = me(); G.el.forEach((e, k) => { e[1].querySelector('.h').innerHTML = hog(p, G.face[k]); }); [...$('count').children].forEach(e => { e.innerHTML = hog(p); }); $('talk').querySelector('svg')?.replaceChildren(); const t = $('talk').querySelector('svg'); if (t) t.innerHTML = hog(p); }

/* ---------- Játék ---------- */
const az = w => /^[aáeéiíoóöőuúüű]/i.test(w) ? 'az ' : 'a ', azN = k => (k === 1 || k === 5 ? 'az ' : 'a ') + k + '.', Cap = s => s[0].toUpperCase() + s.slice(1);
const bed = g => BEDS[G.pal[g]][0];
const list = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' és ' + a.at(-1);
const unitName = u => u.kind === 'apple' ? 'az alma' : u.kind === 'sign' ? 'a tábla' : u.kind === 'reg' ? az(bed(u.i)) + bed(u.i) : azN(u.i + 1) + (u.kind === 'row' ? ' sor' : ' oszlop');
const unitIn = u => u.kind === 'apple' ? (G.L.apples.length > 1 ? 'a kiemelt alma mellett' : 'az alma mellett') : u.kind === 'sign' ? (G.L.signs.length > 1 ? 'a kiemelt nyíl útján' : 'a nyíl útján') : u.kind === 'reg' ? az(bed(u.i)) + bed(u.i) + 'ban' : azN(u.i + 1) + (u.kind === 'row' ? ' sorban' : ' oszlopban');

function play(id, from) {
  const L = level(id), P = Engine.prep(L.n, L.reg, L), sol = Engine.solve(L.n, L.reg, 1, L)[0].map((c, r) => r * L.n + c);
  let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;   // az ágyások színe pályánként más
  const pal = BEDS.map((_, i) => i); for (let i = 8; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [pal[i], pal[j]] = [pal[j], pal[i]]; }
  const w = D.wip[wipKey(id)], good = w && w.st.length === P.N;
  G = { id, from, L, P, sol, pal, st: good ? [...w.st].map(Number) : Array(P.N).fill(0), undo: [], sec: good ? w.sec : 0, helped: good ? w.helped : 0, t0: Date.now(), won: false, hint: null, cur: -1, msg: null };
  show('game'); $('gname').textContent = L.name; $('play').hidden = false; $('win').hidden = true;
  build(); paint(); intro();
  if (L.w !== undefined) D.last = { ...D.last, [me().id]: L.w };
  // új jelnél egyszer megmutatjuk a szabályát
  const p = me(), kinds = [L.apples.length && 'a', L.signs.length && 'j', L.stones.length && 'k'].filter(Boolean), fresh = kinds.filter(k => !p.saw.includes(k) && !(k === 'a' && p.seen > 1));
  rules(kinds); if (!p.seen || fresh.length) { if (p.seen && fresh.length) rules(fresh, true); p.seen = Math.max(p.seen, 1); p.saw = [...new Set([...p.saw, ...kinds])].sort(); save(); openD('dRules'); }
}
function intro() {
  if (coach()) return autoHint();
  const t = G.id === 'w0-1' ? 'Ügyes vagy! Most te jössz egyedül. Ha elakadsz, a Segíts! gomb megmutatja, hol nézelődj.'
    : G.id === 'w0-3' ? 'Nagyobb a kert, öt süni keres helyet. Azzal az ágyással kezdd, ahol a legkevesebb hely van!'
    : G.L.w === 5 ? (G.L.i ? 'Ne feledd: minden alma fölött, alatt vagy mellette pontosan egy süni ül.' : 'Az alma elárul valamit: fölötte, alatta vagy mellette ül egy süni. Kezdd ott a keresést!')
    : G.L.w === 7 ? (G.L.i ? 'Ne feledd: a nyíl irányában, a kert széléig pontosan egy süni ül. Koppints a táblára, és megmutatja az útját!' : 'A tábla utat mutat: a nyíl irányában, a kert széléig valahol ül egy süni. Koppints rá, és meglátod, hol keresd!')
    : G.L.w === 8 ? (G.L.i ? 'Ne feledd: a kavics száma megmondja, hány süni ül a körülötte lévő nyolc kockán. Sarkosan is számít!' : 'A kavics számol: ennyi süni ül körülötte, sarkosan is. Koppints rá, és meglátod, melyik kockákról van szó!')
    : G.L.stones.length + G.L.signs.length ? 'Itt többféle jel is segít. Ha nem tudod, melyik mit jelent, koppints rá!'
    : G.L.i === 0 ? `${WORLDS[G.L.w][0]}: ${G.L.n} süni keresi a helyét. Itt is mindig ki lehet találni, sosem kell tippelni.`
    : 'Minden ágyásba, sorba és oszlopba egy süni kerül, és nem érhetnek össze.';
  say(t);
}
const coach = () => G.id === 'w0-0' && !me().done['w0-0'];
const P1 = k => G.P.items.includes(k);
function build() {
  const { n, reg, N } = { ...G.L, N: G.P.N }, W = n * 100, p = me(); let thin = '', thick = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const k = r * n + c, x = c * 100, y = r * 100;
    if (c < n - 1) { const s = `M${x + 100} ${y}v100`; reg[k] === reg[k + 1] ? thin += s : thick += s; }
    if (r < n - 1) { const s = `M${x} ${y + 100}h100`; reg[k] === reg[k + n] ? thin += s : thick += s; }
  }
  const cells = Array.from({ length: N }, (_, k) => { const g = G.pal[reg[k]]; return `<g class="c" transform="translate(${k % n * 100} ${(k / n | 0) * 100})"><rect class="r" width="100" height="100" fill="${BEDS[g][1]}"/> ${P1(k) ? '<g class="ap" transform="translate(12 10) scale(.76)"></g>' : `<use class="m" href="#m${g}" x="26" y="26" width="48" height="48"/>`}<use class="x" href="#tw" x="20" y="20" width="60" height="60"/></g>`; }).join('');
  const tops = Array.from({ length: N }, (_, k) => `<g class="c" transform="translate(${k % n * 100} ${(k / n | 0) * 100})"><g class="h" transform="translate(7 9) scale(.86)">${hog(p)}</g><rect class="hl" x="7" y="7" width="86" height="86" rx="16"/></g>`).join('');
  $('board').innerHTML = `<svg viewBox="0 0 ${W} ${W}" aria-hidden="true"><g>${cells}</g><path d="${thin}" stroke="#fff" stroke-opacity=".45" stroke-width="3"/><path d="${thick}" stroke="#5b3a1e" stroke-width="9" stroke-linecap="round"/><g>${tops}</g></svg>`;
  const gs = $('board').querySelectorAll('.c'); G.el = Array.from({ length: N }, (_, k) => [gs[k], gs[N + k]]);
  G.clues = [...G.L.apples.map(k => ({ k, t: 'a', u: G.P.units.find(u => u.kind === 'apple' && u.i === k) })), ...G.L.signs.map(([k, v]) => ({ k, t: 'j', v, u: G.P.units.find(u => u.kind === 'sign' && u.i === k) })), ...G.L.stones.map(([k, v]) => ({ k, t: 'k', v, u: G.P.stones.find(u => u.i === k) }))];
  G.face = Array(N).fill('ok'); $('board').classList.remove('won');
  $('count').innerHTML = Array(n).fill(hogSvg(p)).join(''); fit();
}
function fit() { const s = $('stage'); if (!G || !s.clientWidth) return; const k = Math.floor(Math.min(s.clientWidth - 24, s.clientHeight - 18, 600)); $('board').style.width = $('board').style.height = k + 'px'; }
const stageRO = new ResizeObserver(fit); stageRO.observe($('stage'));

const around = c => c.u.cells.filter(x => G.st[x] === 2).length;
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
    const f = G.won ? 'joy' : bad.has(k) ? 'ouch' : 'ok'; if (G.face[k] !== f) { G.face[k] = f; G.el[k][1].querySelector('.f').setAttribute('href', '#f-' + f); }
  }
  // a kavics akkor zöld, ha megvan a száma, és a nullásnál is ki van zárva minden kocka körülötte
  G.clues.forEach(c => { const m = around(c), done = c.t !== 'k' ? m > 0 : m === c.v && (m > 0 || G.won || c.u.cells.every(x => G.st[x] === 1 || H.some(h => G.P.sees[h][x]))); if (c.done !== done) { c.done = done; G.el[c.k][0].querySelector('.ap').innerHTML = clue(c.t, c.v, done); } });
  $('board').classList.toggle('dim', !!h && !h.soft);
  [...$('count').children].forEach((e, i) => e.classList.toggle('in', i < H.length));
}
function say(t, face = 'ok', btn = null) {
  $('talk').innerHTML = hogSvg(me(), face) + '<div></div>'; const d = $('talk').lastChild, s = document.createElement('span'); s.textContent = t; d.append(s);
  hintLabel(false); $('doit').hidden = !btn; for (const id of ['undo', 'hint', 'again']) $(id).hidden = !!btn; if (btn) { $('doit').textContent = btn[0]; $('doit').onclick = btn[1]; }
}
function nudge(k) { G.el[k][1].classList.remove('nudge'); void G.el[k][1].getBoundingClientRect(); G.el[k][1].classList.add('nudge'); setTimeout(() => G && G.el[k]?.[1].classList.remove('nudge'), 450); }
function snap() { G.undo.push(G.st.join('')); if (G.undo.length > 300) G.undo.shift(); }
function tick() { if (!G || G.won) return; const d = (Date.now() - G.t0) / 1000; G.t0 = Date.now(); if (d < 120 && !document.hidden) { G.sec += d; D.brk = Date.now() - (D.brk?.t || 0) > BREAK.gap ? { s: d, t: Date.now() } : { s: D.brk.s + d, t: Date.now() }; } }
// Húsz perc játék után a süni ásít egyet, és szünetet javasol. Semmit nem zár le, a beállításokban kikapcsolható.
const BREAK = { every: 1200, gap: 6e5 };
function keep() {
  tick(); const k = wipKey(G.id); delete D.wip[k]; if (!G.won && G.st.some(Boolean)) D.wip[k] = { st: G.st.join(''), sec: Math.round(G.sec), helped: G.helped };
  const ks = Object.keys(D.wip); while (ks.length > 24) delete D.wip[ks.shift()]; put(WIP, D);
}
function after(fresh = -1) {   // minden lépés után
  const stale = G.hint || G.alert; G.hint = null; G.alert = false; const bad = clash(), H = hogs();
  if (H.length === G.L.n && !bad.length && G.P.units.every(u => u.cells.some(c => G.st[c] === 2)) && G.P.stones.every(u => around({ u }) === u.k)) return win();
  paint(fresh); keep();
  if (bad.length) { const [a, b] = bad.find(x => x.includes(fresh)) || bad[0]; sfx.bad(); G.alert = true; return say(clashText(a, b), 'ouch'); }
  if (fresh >= 0 && (me().warn || G.L.w === 0) && !G.sol.includes(fresh)) { sfx.bad(); nudge(fresh); G.alert = true; return say('Hm, ez a süni nem érzi itt jól magát. Próbáld máshol!', 'ouch'); }
  // kavicsok: túl sok a süni, vagy már nem fér oda elég
  const free = c => !P1(c) && !G.st[c] && !H.some(h => G.P.sees[h][c]), over = G.P.stones.find(u => around({ u }) > u.k), few = G.P.stones.find(u => around({ u }) + u.cells.filter(free).length < u.k);
  if (over) { sfx.bad(); nudge(over.i); G.alert = true; return say(over.k ? `A kavicson ${over.k} áll, de már ${around({ u: over })} süni ül körülötte. Valamelyik nem oda való.` : 'A nullás kavics körül nem lakhat senki. Ez a süni máshová való!', 'ouch'); }
  // elfogyott-e valahol a hely?
  const open = G.P.units.find(u => !u.cells.some(c => G.st[c] === 2) && u.cells.every(c => P1(c) || G.st[c] === 1 || H.some(h => G.P.sees[h][c])));
  if (open) { G.alert = true; return say(Cap(unitIn(open)) + ' elfogyott a hely, pedig ott is lakik egy süni. Valami nem jó helyen van.', 'ouch'); }
  if (few) { G.alert = true; return say(`Az egyik kavicson ${few.k} áll, de már nem fér köré ennyi süni. Valami nem jó helyen van.`, 'ouch'); }
  if (coach()) return autoHint();
  if (fresh >= 0) { const left = G.L.n - H.length; say(left === 1 ? 'Már csak egy süni keresi a helyét!' : `Szuper, még ${left} süni keresi a helyét.`); }
  else if (stale) say('Így már jó. Nézd meg, hol maradt a legkevesebb hely!');
}
const clashText = (a, b) => { const w = why(a, b); return w === 'near' ? 'Aú! Ez a két süni összeér, és szúrják egymást. Hagyj köztük egy kocka helyet!' : 'Aú! Két süni került ugyanabba ' + { bed: 'az ágyásba', row: 'a sorba', col: 'az oszlopba' }[w] + '. Oda csak egy fér!'; };
const bite = k => { if (G.P.units.some(u => u.kind === 'apple' && u.cells.includes(k))) sfx.crunch(); };
function set(k, v) { snap(); G.st[k] = v; if (v === 2) { sfx.hog(hogs().length - 1); bite(k); } else v ? sfx.mark() : sfx.off(); after(v === 2 ? k : -1); }
function tap(k) {
  if (G.won) return;
  if (P1(k)) {   // a jel elmondja, mit tud, és megmutatja a hozzá tartozó kockákat
    const c = G.clues.find(c => c.k === k), n = c.t === 'k' ? c.v - around(c) : 0; sfx.mark(); G.hint = { cause: [...c.u.cells, k], bad: [], good: [], soft: true }; paint();
    return say(c.t === 'a' ? 'Az alma mellett pontosan egy süni ül: fölötte, alatta vagy mellette. Sarkosan nem számít.' : c.t === 'j' ? 'A nyíl útján, a kert széléig pontosan egy süni ül valahol. A táblán túl, visszafelé nem számít.'
      : c.v ? `Körülötte pontosan ${c.v} süni ül, sarkosan is számít.${n > 0 && n < c.v ? ` Még ${n} hiányzik.` : n === 0 ? ' Már megvan mind!' : ''}` : 'Nulla! A körülötte lévő kockákon egyetlen süni sem ülhet.');
  }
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
function brush(k) { if (P1(k)) return; if (drag.mode === 'on' && G.st[k] === 0) G.st[k] = 1; else if (drag.mode === 'off' && G.st[k] === 1) G.st[k] = 0; else return; sfx.mark(); if (G.hint) { G.hint = null; if (!G.L.stones.length) say('Ügyes, haladj tovább!'); } paint(); }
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
  const put = s.place !== undefined, many = s.elim && s.elim.length > 1, base = { bad: s.elim || [], good: put ? [s.place] : [], cause: put ? s.cause.filter(c => c !== s.place) : s.cause, btn: put ? 'Tedd oda' : 'Tegyél oda ágacskát', act: () => put ? G.st[s.place] = 2 : s.elim.forEach(c => G.st[c] = 1), fresh: put ? s.place : -1 };
  if (s.stone) { const k = s.stone.k, v = G.L.stones.length > 1 ? 'a kiemelt kavics' : 'a kavics', oda = many ? 'Ezekre' : 'Erre';
    base.cause = [...base.cause.filter(c => !base.bad.includes(c)), s.stone.i];
    base.text = s.why === 'full' ? (k ? `${Cap(v)} körül már megvan ${k === 1 ? 'az az egy' : 'mind a ' + k} süni, amennyit a száma kér. A többi kocka körülötte üres marad.` : `${Cap(v)}on 0 áll: körülötte egyetlen süni sem lakhat.`)
      : s.why === 'must' ? `${Cap(v)} körül még ${s.need === 1 ? "egy" : "két"} süninek kell ülnie. Ez csak úgy jön ki, ha ide is kerül egy!`
      : s.why === 'fit' ? `Ha ${many ? 'valamelyik' : 'a'} piros keretes kockán ülne süni, ${v} körül nem férne el ${k} süni. Oda tehát nem kerülhet.`
      : `Bárhogy ülnek le a sünik ${v} köré, ${many ? 'ezeket a kockákat' : 'ezt a kockát'} mindenképp kizárják. ${oda} ágacska való.`;
  }
  else if (s.type === 1) base.text = `${Cap(unitIn(s.unit))} már csak egy szabad kocka maradt. Oda süni kell!`;
  else if (s.type === 2) base.text = `${s.unit.kind === 'apple' || s.unit.kind === 'sign' ? Cap(unitIn(s.unit)) + ' ülő süni' : Cap(unitName(s.unit)) + ' sünije'} csak ${unitIn(s.into)} férhet el. ${{ row: 'A sor többi kockája', col: 'Az oszlop többi kockája', reg: 'Az ágyás többi kockája', apple: 'Az alma többi szomszédja', sign: 'A nyíl útjának többi kockája' }[s.into.kind]} ezért kiesik.`;
  else if (s.type === 3) base.text = `Ha ${many ? 'valamelyik' : 'a'} piros keretes kockán ülne süni, ${unitIn(s.unit)} egy hely sem maradna. Oda tehát nem kerülhet.`;
  else {
    const num = s.set.length === 2 ? 'két' : 'három', sing = s.lines === 'row' ? 'sor' : 'oszlop', ls = i => list([...i].sort((a, b) => a - b).map(x => azN(x + 1))) + ' ' + sing;
    base.text = s.lineIdx ? `${Cap(list(s.set.map(unitName)))} sünijei csak ${ls(s.lineIdx).replace(/ (sor|oszlop)$/, s.lines === 'row' ? ' sorban' : ' oszlopban')} férnek el. Ez a ${num} ${sing} betelt, más ágyás sünije nem jöhet ide.`
      : `${Cap(ls(s.set.map(u => u.i)))} sünijei csak ${list(s.regs.map(g => az(bed(g)) + bed(g) + 'ban'))} férnek el. Ezek az ágyások máshol már nem kaphatnak sünit.`;
  }
  for (const u of [s.unit, s.into]) if (u?.kind === 'apple' || u?.kind === 'sign') base.cause = [...base.cause, u.i];   // a jelet is kiemeljük
  return base;
}
function showHint(soft) {
  const h = findHint(); if (!h) return; G.hint = { ...h, soft }; paint();
  say(soft ? h.text + (h.good.length ? ' Koppints rá kétszer!' : ' Koppints rá egyszer!') : h.text, h.face || 'ok', soft ? null : [h.btn, () => { snap(); h.act(); if (h.fresh >= 0) { sfx.hog(hogs().length - 1); bite(h.fresh); } else sfx.mark(); after(h.fresh ?? -1); }]);
}
const autoHint = () => showHint(true);
/* Két lépcső: 1. rávezetés – megmutatja, hol érdemes nézelődni, de a megoldást nem; ingyen van, és nem viszi el az aranyvirágot.
   2. teljes segítség – a Bagoly-próba három jó válaszáért. A beállításokban ki lehet kapcsolni. */
function nudgeHint() {
  const wrong = hogs().some(x => !G.sol.includes(x)), wm = G.sol.some(c => G.st[c] === 1), H = hogs(), W = { row: 'ezt a sort', col: 'ezt az oszlopot', reg: 'ezt az ágyást', apple: 'az alma körüli kockákat', sign: 'a nyíl útját' };
  const base = { bad: [], good: [], cause: [], tip: true, soft: true };
  if (wrong) return { ...base, face: 'ouch', text: 'Valamelyik süni nem jó helyen ül. Nézd végig őket egyesével!' };
  if (wm) return { ...base, text: 'Valahová ágacska került, pedig ott süni lakik. Melyik lehet az?' };
  const cand = Uint8Array.from(G.st, (v, k) => v || P1(k) || H.some(x => G.P.sees[x][k]) ? 0 : 1), s = Engine.step(G.P, cand, H); if (!s) return null;
  if (s.stone) return { ...base, cause: [...s.stone.cells, s.stone.i], text: s.stone.k ? 'Számolj a kiemelt kavics körül! Hány süni hiányzik még, és hol férnek el úgy, hogy ne szúrják egymást?' : 'Nézd meg a nullás kavicsot! Mit árul el a körülötte lévő kockákról?' };
  if (s.type === 1) return { ...base, cause: s.unit.kind === 'sign' || s.unit.kind === 'apple' ? [...s.unit.cells, s.unit.i] : s.unit.cells, text: `Nézd meg jól ${W[s.unit.kind]}! Hány kocka maradt még szabadon?` };
  if (s.type < 4) return { ...base, cause: s.unit.kind === 'apple' || s.unit.kind === 'sign' ? [...s.cause, s.unit.i] : s.cause, text: 'A kiemelt kockák egyikén biztosan süni lakik. Hová nem kerülhet emiatt másik süni?' };
  return { ...base, cause: s.cause, text: s.lineIdx ? `Nézd együtt a kiemelt ágyásokat! Hány ${s.lines === 'row' ? 'sorban' : 'oszlopban'} férnek el a sünijeik?` : `Nézd együtt a kiemelt ${s.lines === 'row' ? 'sorokat' : 'oszlopokat'}! Hány ágyásban férnek el a sünijeik?` };
}
const hintLabel = on => { $('hint').querySelector('span').textContent = on ? 'Bagoly-próba' : 'Segíts!'; $('hint').classList.toggle('owl', on); };
function askHelp() {
  if (G.won) return;
  if (!me().quiz) { G.helped++; sfx.help(); return showHint(false); }
  if (G.hint?.tip) return openQuiz();
  const n = nudgeHint(); if (!n) return; sfx.help(); G.hint = n; paint(); say(n.text + ' Ha így sem megy, a Bagoly-próbáért elmondom.', n.face || 'ok'); hintLabel(true);
}
/* --- Bagoly-próba --- */
const FLOWER = ['Eper', 'Napraforgó', 'Nefelejcs', 'Levendula', 'Menta', 'Tök', 'Margaréta', 'Mályva', 'Káposzta'];
const qdraw = { names: FLOWER, motif: i => `<svg viewBox="8 8 84 84" class="qm" style="background:${BEDS[i][1]}"><use href="#m${i}" width="100" height="100"/></svg>`, hog: w => hog({ col: me().col, w: w || outfit(me()) }) };
let Q = null, qTimer = 0;
/* Egy kérdés megjelenítése egy dobozban. answered(jó-e) adja a visszajelzést és a gomb feliratát, next(jó-e) lép tovább. */
function askIn(box, kind, answered, next) {
  clearTimeout(qTimer); const q = Q = Quiz.make(kind, me().lvl, qdraw); D.qseen = Quiz.seen.slice(); put(WIP, D); let lock = false;
  const draw = (t, pic, opts) => { box.innerHTML = `<p class="qq"></p><div class="qpic">${pic || ''}</div><div class="qopts ${opts.length === 3 ? 'three' : ''}">${opts.map((o, i) => `<button data-o="${i}">${o}</button>`).join('')}</div><p class="qmsg" aria-live="polite"></p><button class="btn go qnext" hidden></button>`; box.querySelector('.qq').textContent = t; };
  const face = () => {
    draw(q.q, q.pic, q.opts); const opts = box.querySelector('.qopts'), nx = box.querySelector('.qnext');
    opts.onclick = e => {
      const b = e.target.closest('[data-o]'); if (!b || lock) return; lock = true; const good = +b.dataset.o === q.ok;
      opts.querySelectorAll('button').forEach((x, i) => x.classList.add(i === q.ok ? 'yes' : x === b ? 'nope' : 'rest'));
      if (!good) sfx.bad(); const [msg, label] = answered(good); box.querySelector('.qmsg').textContent = msg + ' ' + q.why; nx.textContent = label; nx.onclick = () => next(good);
      // rossz válasznál előbb legyen idő elolvasni a magyarázatot
      qTimer = setTimeout(() => { nx.hidden = false; nx.scrollIntoView({ block: 'nearest' }); }, good ? 250 : 1800);
    };
  };
  if (q.peek) { draw(q.peek.q, q.peek.pic, []); qTimer = setTimeout(face, q.peek.ms); } else face();
}
function openQuiz() { G.q = G.q || { good: 0, kinds: Quiz.mix(Quiz.KINDS) }; openD('dQuiz'); ask(); }
const stars = () => { $('qstars').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 100 100" class="${i < G.q.good ? 'in' : ''}"><use href="#flg"/></svg>`).join(''); };
function ask() {
  stars(); $('dQuiz').scrollTop = 0;
  askIn($('qbox'), G.q.kinds[G.q.good], good => {
    if (good) { G.q.good++; sound('hog' + (2 + G.q.good * 2)); } stars(); const done = G.q.good === 3;
    return good ? done ? ['Huhú, mindhárom megvan!', 'Kérem a segítséget!'] : ['Huhú, ez az!', 'Jöhet a következő'] : ['Majdnem!', 'Kérek másikat'];
  }, () => { if (G.q.good < 3) return ask(); G.q = null; $('dQuiz').close(); G.helped++; sfx.help(); showHint(false); });
}
$('dQuiz').addEventListener('close', () => clearTimeout(qTimer));
/* --- Bagoly-kvíz a kezdőlapról: tízkérdéses körök, választható témával; minden 20. jó válasz ruhát ér --- */
const TOPICS = [['', 'Vegyes'], ['a', 'Állatok'], ['t', 'Természet és űr'], ['m', 'Mesék és könyvek'], ['z', 'Zene'], ['o', 'Ország és világ'], ['szam', 'Számolás'], ['logika', 'Logika']], ROUND = 10;
let K = null;
const qLeft = p => missing(p).length ? QEVERY - p.qz % QEVERY : 0;
const qLeftText = p => { const l = qLeft(p); return l ? `Ajándék ${l} jó válasz múlva!` : 'Minden ruha a tiéd!'; };
function quizHome() {   // témaválasztó
  clearTimeout(qTimer); K = null; const p = me();
  $('kbar').hidden = true; $('kbox').innerHTML = `<div class="ktop"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#owl"/></svg><p><b>Miről kérdezzek?</b><br>${p.qz ? `Eddig ${p.qz} jó válaszod van. ` : ''}${qLeftText(p)}</p></div><div class="ktopics">${TOPICS.map(([k, n], i) => `<button class="btn ${i ? '' : 'go'}" data-t="${k}">${n}</button>`).join('')}</div>`;
  $('kbox').querySelector('.ktopics').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { K = { t: b.dataset.t, n: 0, good: 0, gift: null }; quizAsk(); } };
}
function quizBar() { $('kbar').hidden = false; $('kbar').innerHTML = `<span>${Math.min(K.n + 1, ROUND)}. kérdés a ${ROUND}-ből</span><span>${K.good} jó</span><i><b style="width:${K.n / ROUND * 100}%"></b></i>`; }
function quizAsk() {
  quizBar(); $('quiz').scrollTop = 0; const x = Math.random(), kind = K.t || (x < .6 ? 'tudas' : x < .8 ? 'szam' : 'logika');
  askIn($('kbox'), kind, good => {
    K.n++; const p = me(); if (good) { K.good++; p.qz++; sound('hog' + (K.good % 9)); if (p.qz % QEVERY === 0) K.gift = grant(p); save(); } quizBar(); $('kbar').firstChild.textContent = `${K.n}. kérdés a ${ROUND}-ből`;
    return [good ? pickOf(['Huhú, ez az!', 'Pontosan!', 'Nagyon ügyes!', 'Így van!']) : 'Majdnem!', K.gift ? 'Ajándékod jött!' : K.n < ROUND ? 'Következő kérdés' : 'Lássuk az eredményt!'];
  }, () => K.gift || K.n >= ROUND ? quizBreak() : quizAsk());
}
const pickOf = a => a[Math.floor(Math.random() * a.length)];
function quizBreak() {   // ajándék vagy a kör vége
  const p = me(), end = K.n >= ROUND, g = K.gift; K.gift = null; if (end && !g) sfx.win(); $('kbar').hidden = end;
  $('kbox').innerHTML = `<div class="kend"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#owl"/></svg><h2>${end ? `${K.good} jó válasz a ${ROUND}-ből!` : `Megvan a ${p.qz}. jó válasz!`}</h2><p>${end ? (K.good === ROUND ? 'Hibátlan! Bölcs vagy, mint egy bagoly.' : K.good >= 7 ? 'Huhú, ez nagyon szép!' : K.good >= 4 ? 'Szép munka, legközelebb még több lesz.' : 'Minden kérdésből tanultál valamit. Próbáld újra!') + ' ' + qLeftText(p) : ''}</p>${g ? '<button id="kgift"></button>' : ''}<button class="btn go" id="kgo">${end ? 'Új kör' : 'Folytatom a kvízt'}</button>${end ? '<button class="btn" id="ktop">Más témát kérek</button>' : ''}</div>`;
  if (g) giftBox($('kgift'), p, g, 'quiz');
  $('kgo').onclick = () => { if (end) K = { t: K.t, n: 0, good: 0, gift: null }; quizAsk(); }; if (end) $('ktop').onclick = quizHome;
}
/* --- Jótett-kártyák: hetente három lap; vállalni kell, megcsinálni, aztán becsületszóra jelezni --- */
const KIND = { a: ['Állatok és kert', '#7fc4f2', 7], b: ['Bolygónk', '#8fd673', 4], e: ['Emberek', '#f58a9b', 0] }, WAIT = 10 * 60e3;
let dMsg = '';
const doneNow = p => { const w = Deeds.week(today()); return p.deeds.filter(d => Deeds.week(d.d) === w).map(d => d.k); };
const taken = p => p.take && p.take.w === Deeds.week(today()) && !doneNow(p).includes(p.take.k) ? p.take : null;
const nextDeedWear = p => WEAR.filter(o => o[5] && !has(p, o)).sort((a, b) => a[5] - b[5])[0];
function deedsView() {
  const p = me(), dn = doneNow(p), tk = taken(p), nx = nextDeedWear(p), n = p.deeds.length;
  $('jtop').textContent = dMsg || (n ? `${n} jótettnél tartasz. ${nx ? `Következő ruha: ${nx[2].replace(/\u00ad/g, '')}, még ${nx[5] - n} jótett.` : 'Minden jótett-ruha a tiéd!'}` : 'Válassz egy lapot, csináld meg igazából, és gyere vissza! Az első jótettért már ruha jár.');
  $('jcards').innerHTML = Deeds.cards(today()).map(c => {
    const [t, col, m] = KIND[c[1]], ok = dn.includes(c[0]), my = tk?.k === c[0];
    return `<article class="deed ${ok ? 'ok' : my ? 'my' : ''}" style="--k:${col}"><header><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#${ok ? 'flg' : 'm' + m}"/></svg><span>${t}</span>${c[6] ? '<em>Felnőttel közösen</em>' : ''}</header><h3>${c[2]}</h3><p>${c[3]}</p><p class="whyd">${c[4]}</p>${ok ? '<b class="fin">Megcsináltad!</b>' : my ? `<div class="two"><button class="btn go" data-done="${c[0]}">Megcsináltam!</button><button class="btn" data-drop="1">Mégsem</button></div>` : `<button class="btn" data-take="${c[0]}" ${tk ? 'disabled' : ''}>Vállalom!</button>`}</article>`;
  }).join('');
  $('jgarden').innerHTML = n ? p.deeds.map((d, i) => `<button data-i="${i}" aria-label="${Deeds.get(d.k)?.[2] || 'Jótett'}"><svg viewBox="0 0 100 100"><use href="#m${(i * 4 + 7) % 9}"/></svg></button>`).join('') : '<p>Minden jótettedből itt nő egy virág.</p>';
}
function deedDone(k) {
  const p = me(), left = p.take.t + WAIT - Date.now();
  if (left > 0) { sfx.off(); dMsg = `Hű, de gyors vagy! Előbb csináld meg igazából. ${Math.ceil(left / 60e3)} perc múlva jelezheted.`; deedsView(); $('deeds').scrollTop = 0; return; }
  $('jq').textContent = Deeds.get(k)[2]; $('jyes').onclick = () => {
    const before = p.deeds.length; p.deeds = [...p.deeds, { k, d: today() }]; p.take = null; p.t = Date.now(); save(); dMsg = ''; const g = WEAR.find(o => o[5] === before + 1);
    $('jask').hidden = true; $('jend').hidden = false; sfx.win(); $('jgift').hidden = !g; if (g) giftBox($('jgift'), p, g, 'deeds'); $('jbye').textContent = pickOf(['Ettől ma egy kicsit jobb lett a világ.', 'A sünik büszkék rád!', 'Ez igazi hőstett volt.', 'Köszönjük! Kinyílt egy új virágod.']); deedsView();
  };
  $('jask').hidden = false; $('jend').hidden = true; openD('dDeed');
}
$('jcards').onclick = e => {
  const t = e.target.closest('[data-take]'), d = e.target.closest('[data-done]'), x = e.target.closest('[data-drop]'), p = me(); dMsg = '';
  if (t && !t.disabled) { p.take = { k: t.dataset.take, w: Deeds.week(today()), t: Date.now() }; p.t = Date.now(); save(); sound('hog4'); dMsg = 'Szuper! Tedd le a telefont, csináld meg, és utána gyere vissza.'; deedsView(); $('deeds').scrollTop = 0; }
  else if (d) deedDone(d.dataset.done); else if (x) { p.take = null; p.t = Date.now(); save(); deedsView(); }
};
$('jgarden').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const d = me().deeds[+b.dataset.i], c = Deeds.get(d.k); $('jwhat').textContent = `${d.d.split('-').map(Number).join('. ')}. – ${c ? c[2] : 'Jótett'}`; };
$('jok').onclick = () => $('dDeed').close();
$('toDeeds').onclick = () => { dMsg = ''; $('jwhat').textContent = ''; show('deeds'); $('deeds').scrollTop = 0; };
$('toQuiz').onclick = () => { show('quiz'); quizHome(); };
$('hint').onclick = askHelp;
$('undo').onclick = () => { if (G.won || !G.undo.length) return sfx.off(); G.st = [...G.undo.pop()].map(Number); sfx.off(); after(); if (!G.hint && !G.alert) say('Visszaléptünk egyet.'); };
$('again').onclick = () => { if (G.won || !G.st.some(Boolean)) return; snap(); G.st.fill(0); sfx.off(); after(); if (!coach()) say('Tiszta lappal! Ha meggondoltad magad, a Vissza gomb mindent visszahoz.'); };

function win() {
  tick(); G.won = true; G.hint = null; G.cur = -1; const p = me(), before = total(p), t = Math.max(1, Math.round(G.sec)), g = G.helped || G.id === 'w0-0' && !p.done['w0-0'] ? 0 : 1, a = G.id.slice(0, 2);
  if (a[0] === 'e') p.end[a[1]] = Math.max(p.end[a[1]] || 0, +G.id.slice(3) + 1);
  else { const o = p.done[G.id]; p.done[G.id] = o ? { t: Math.min(o.t, t), g: Math.max(o.g, g) } : { t, g }; }
  delete D.wip[wipKey(G.id)]; save(); B.classList.add('won'); paint(); sfx.win();
  const now = total(p), gift = Math.floor(now / EVERY) > Math.floor(before / EVERY) ? grant(p) : null;
  const left = giftIn(p);
  let next = null, lab = 'Következő kert';
  if (a[0] === 'w') { const k = `w${G.L.w}-${G.L.i + 1}`; next = WORLD_LEVELS[G.L.w][G.L.i + 1] ? k : nextIn(p, PATH[PATH.indexOf(G.L.w) + 1] ?? G.L.w) || nextWorld(p); if (next && next[1] !== G.id[1]) lab = 'Irány: ' + WORLDS[+next[1]][0]; }
  else if (a[0] === 'e') next = 'e' + a[1] + '-' + (p.end[a[1]]);
  else { const o = (a === 'dk' ? 'dh' : 'dk') + G.id.slice(2); if (!p.done[o]) { next = o; lab = a === 'dk' ? 'Jöhet a nagy kert' : 'Jöhet a kis kert'; } }
  const rest = p.rest && !gift && D.brk?.s >= BREAK.every ? Math.round(D.brk.s / 60) : 0; if (rest) { D.brk.s = 0; put(WIP, D); }
  const cheer = ['Mindenki hazatalált!', 'Ez az, remek munka!', 'Boldog az egész kert!', 'Ezt jól kigondoltad!'][now % 4];
  $('win').innerHTML = `<h2>${cheer}</h2><p>Idő: ${clock(t)}${g ? '. Segítség nélkül, jár az aranyvirág!' : ''}</p>${gift ? '<button id="gift"></button>' : rest ? `<p class="rest">${hogSvg(p, 'joy')}<span><b>Ááá, elálmosodtam!</b> Már ${rest} perce játszunk. Nyújtózz egyet, igyál egy pohár vizet, nézz ki az ablakon! A kertek megvárnak.</span></p>` : left ? `<p class="prog">${dots(EVERY - left)}<span>${left === 1 ? 'Már csak egy kert az ajándékig!' : `Még ${left} kert az ajándékig`}</span></p>` : ''}<div class="row"><button class="btn" id="wBack">Vissza</button>${next ? `<button class="btn go" id="wNext">${lab}</button>` : '<button class="btn go" id="wHome">Kezdőlap</button>'}</div>`;
  $('play').hidden = true; $('win').hidden = false;
  $('wBack').onclick = () => show(G.from); if (next) $('wNext').onclick = () => play(next, G.from); else $('wHome').onclick = () => show('home');
  if (gift) giftBox($('gift'), p, gift, 'game');
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) for (let i = 0; i < 16; i++) { const d = document.createElement('div'); d.className = 'petal'; d.style.left = (i * 6.1 + 1) + 'vw'; d.style.animationDelay = (i * 7 % 16) * .09 + 's'; d.innerHTML = `<svg viewBox="0 0 100 100"><use href="#${i % 3 ? 'fl' : 'flg'}"/></svg>`; document.body.append(d); setTimeout(() => d.remove(), 5200); }
}

/* ---------- Ablakok ---------- */
let rules;
{ // szabályok, kis táblákkal
  const mini = (cells, hg, x) => `<svg viewBox="0 0 300 300" aria-hidden="true">${cells.map((g, i) => `<rect x="${i % 3 * 100 + 2}" y="${(i / 3 | 0) * 100 + 2}" width="96" height="96" rx="10" fill="${BEDS[g][1]}"/>`).join('')}${x.map(i => `<use href="#tw" x="${i % 3 * 100 + 22}" y="${(i / 3 | 0) * 100 + 22}" width="56" height="56"/>`).join('')}${hg.map(i => `<use href="#h-ok" x="${i % 3 * 100 + 6}" y="${(i / 3 | 0) * 100 + 5}" width="88" height="88"/>`).join('')}</svg>`;
  const A = [0, 0, 1, 0, 1, 1, 2, 2, 1];
  const card = (t, regs, item, hg, ring, title, text) => `<div class="apr"><svg viewBox="0 0 300 300" aria-hidden="true">${regs.map((g, i) => `<rect x="${i % 3 * 100 + 2}" y="${(i / 3 | 0) * 100 + 2}" width="96" height="96" rx="10" fill="${BEDS[g][1]}"/>`).join('')}<g transform="translate(${item[0] % 3 * 100 + 10} ${(item[0] / 3 | 0) * 100 + 8}) scale(.8)">${clue(t, item[1], true)}</g>${hg.map(i => `<use href="#h-ok" x="${i % 3 * 100 + 6}" y="${(i / 3 | 0) * 100 + 5}" width="88" height="88"/>`).join('')}${ring.map(i => `<rect x="${i % 3 * 100 + 14}" y="${(i / 3 | 0) * 100 + 14}" width="72" height="72" rx="14" fill="none" stroke="#17351f" stroke-width="6" stroke-dasharray="12 10"/>`).join('')}</svg><p><b>${title}</b><br>${text}</p></div>`;
  const CARDS = {
    a: card('a', [4, 1, 1, 4, 4, 1, 3, 3, 3], [4], [5], [1, 3, 7], 'Az alma szabálya', 'Minden alma fölött, alatt vagy közvetlenül mellette ül egy süni. Sarkosan nem számít.'),
    j: card('j', [2, 2, 1, 2, 5, 1, 5, 5, 1], [3, 1], [5], [4], 'Az útjelző szabálya', 'Amerre a nyíl mutat, ott a kert széléig pontosan egy süni ül. Lehet közel, lehet messze is.'),
    k: card('k', [4, 4, 1, 4, 3, 1, 3, 3, 1], [4, 2], [0, 5], [1, 2, 3, 6, 7, 8], 'A kavics szabálya', 'A szám megmondja, hány süni ül a körülötte lévő nyolc kockán. Itt a sarkok is számítanak!') };
  const BASE = [['Minden ágyásban egy süni lakik.', A, [3], [0, 1]], ['Minden sorban csak egy süni lehet.', A, [3], [4, 5]], ['Minden oszlopban csak egy süni lehet.', A, [1], [4, 7]], ['A süni szúr! Még sarkosan sem érhetnek össze.', A, [4], [0, 1, 2, 3, 5, 6, 7, 8]]];
  rules = (kinds, only) => { $('rlist').innerHTML = kinds.map(k => CARDS[k]).join('') + (only ? '<p class="only">A jelek kockájára nem ülhet süni. Ha elfelejted, mit tud egy jel, koppints rá a táblán! A többi szabály marad a régi.</p>' : BASE.map(([t, c, h, x]) => `<div>${mini(c, h, x)}<p>${t}</p></div>`).join('')); $('dRules').querySelector('h2').textContent = only ? 'Új szabály!' : 'Hogyan lakjanak a sünik?'; $('dRules').querySelector('.how').hidden = !!only; }; rules([]);
}
document.querySelectorAll('dialog').forEach(d => { d.querySelector('.close').onclick = () => { if (d.id === 'dGate') gate = null; d.close(); }; if (d.id !== 'dQuiz') d.addEventListener('click', e => { if (e.target === d) d.close(); }); });
function sndIcon() { $('snd').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/>${D.sound ? '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`; $('snd').setAttribute('aria-pressed', !!D.sound); }
function settings() {
  const p = me(); $('slist').innerHTML = [['sound', D.sound, 'Hangok', 'Némított telefonon is szólhat. Kikapcsolva nem zavarja a zenédet.'], ['auto', p.auto, 'Automatikus ágacskák', 'A letett süni kizárt kockáit megjelöli.'], ['warn', p.warn, 'Szóljon, ha tévedek', 'A Tanulókertben mindig szól.'], ['rest', p.rest, 'Szünetet javasoljon', 'Húsz perc játék után a süni elálmosodik.']].map(([k, v, t, s]) => `<button class="sw" role="switch" data-s="${k}" aria-checked="${!!v}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><i></i></button>`).join('') + `<div class="seg"><p>Segítség: ${esc(p.name)}</p>${[['1', 'Bagoly-próbával'], ['0', 'Szabadon']].map(([v, t]) => `<button data-g="quiz:${v}" aria-pressed="${!!p.quiz === (v === '1')}">${t}</button>`).join('')}</div>${p.quiz ? `<div class="seg"><p>Kérdések nehézsége</p>${[[1, '7–9 év'], [2, '10–12 év'], [3, 'Nagyoknak']].map(([v, t]) => `<button data-g="lvl:${v}" aria-pressed="${p.lvl === v}">${t}</button>`).join('')}</div>` : ''}` + `<div class="try" ${D.sound ? '' : 'hidden'}><p>Nem hallod? Koppints mindkettőre, és maradj annál, amelyik szól. A hangerőt közben a telefon oldalán állítsd.</p><button data-e="file" aria-pressed="${engine() === 'file'}">1. hang</button><button data-e="web" aria-pressed="${engine() === 'web'}">2. hang</button></div>` + '<button class="btn" id="setRules" style="width:100%;margin-top:10px;background:var(--bg)">Szabályok</button>';
  $('setRules').onclick = () => { rules(['a', 'j', 'k']); $('dSet').close(); openD('dRules'); };
}
let gate = null;   // a segítség beállítását felnőtt-kérdés védi, különben az első dolguk lenne kikapcsolni
function openGate(k, v) { const a = 12 + Math.floor(Math.random() * 7), n = 6 + Math.floor(Math.random() * 4); gate = { k, v, ok: a * n }; $('gq').textContent = `Mennyi ${a} · ${n}?`; $('gin').value = ''; $('gmsg').textContent = ''; openD('dGate'); }
$('gform').onsubmit = e => { e.preventDefault(); if (!gate) return; if (+$('gin').value !== gate.ok) { sfx.bad(); const g = gate; openGate2(g); return; } me()[gate.k] = gate.v; me().t = Date.now(); gate = null; save(); sfx.help(); $('dGate').close(); settings(); };
const openGate2 = g => { $('dGate').close(); openGate(g.k, g.v); $('gmsg').textContent = 'Ez nem jó, itt egy másik.'; };
$('slist').onclick = e => { const gb = e.target.closest('[data-g]'); if (gb) { const [k, v] = gb.dataset.g.split(':'); if (+me()[k] !== +v) { sfx.tap(); openGate(k, +v); } return; } const t = e.target.closest('[data-e]'); if (t) { D.eng = t.dataset.e; save(); sound('win'); return settings(); } const b = e.target.closest('[data-s]'); if (!b) return; const k = b.dataset.s; if (k === 'sound') { D.sound = D.sound ? 0 : 1; if (!D.sound) hush(); } else { me()[k] = me()[k] ? 0 : 1; me().t = Date.now(); } save(); settings(); sndIcon(); k === 'sound' ? sfx.help() : sfx.mark(); };
$('gear').onclick = () => { settings(); openD('dSet'); };
$('snd').onclick = () => { D.sound = D.sound ? 0 : 1; if (!D.sound) hush(); save(); sndIcon(); sfx.help(); };
$('rulesB').onclick = () => { rules([G.L.apples.length && 'a', G.L.signs.length && 'j', G.L.stones.length && 'k'].filter(Boolean)); openD('dRules'); };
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
$('toWorlds').onclick = () => show('worlds'); $('toNew').onclick = () => play(nextIn(me(), +$('toNew').dataset.w), 'home'); $('toEndless').onclick = () => show('endless'); $('toDress').onclick = () => openDress('home'); $('sceneSvg').onclick = e => { if (e.target.closest('.sway')) { sfx.hog(4); openDress('home'); } }; $('gdress').onclick = () => openDress('game'); $('talk').onclick = e => { if (e.target.closest('svg')) { sfx.tap(); openDress('game'); } };
document.addEventListener('visibilitychange', () => { if (!G || G.won) return; if (document.hidden) { const d = (Date.now() - G.t0) / 1000; if (view === 'game' && d < 120) G.sec += d; keep(); } G.t0 = Date.now(); if (!document.hidden && view === 'home') home(); });

/* ---------- Indulás ---------- */
function start(d) {
  const s = get(KEY), w = get(WIP); if (Array.isArray(w?.qseen)) Quiz.seen.push(...w.qseen); if (okSave(s)) S = merge(s, { players: [], gone: {} }); if (w) D = { ...D, ...w, wip: w.wip || {} };
  if (okSave(d?.S)) { S = merge(S, d.S); if (d.D) D = d.D; }
  sndIcon(); show('home'); if (d?.id) { try { play(d.id, d.from || 'home'); } catch { show('home'); } }
  sync();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => { if (G && view === 'game') keep(); return { S, D, id: view === 'game' && !G.won ? G.id : null, from: G?.from || 'home' }; });
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
window.__sun = { get G() { return G; }, get Q() { return Q; }, nudgeHint, get K() { return K; }, deedsView, me, get audio() { return { AC, OUT, bank, wav, TUNES }; }, level, play, show, findHint };
}

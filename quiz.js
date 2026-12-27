/* Bagoly-próba: rövid kérdések, amelyekkel a teljes segítség kiérdemelhető.
   Három fajta: 'logika' (képes), 'szam' (számolás), 'tudas' (ismeret, nyelv). Szintek: 1 kb. 7–9 év, 2 kb. 10–12 év, 3 nagyoknak.
   make(fajta, szint, rajz) → { q, pic, opts, ok, why, peek? }. A rajz adja a süniket és a virágokat (game.js). */
const Quiz = (() => {
  const R = n => Math.floor(Math.random() * n), B = (a, b) => a + R(b - a + 1), pick = a => a[R(a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const some = (a, n) => mix(a).slice(0, n);
  const pack = (q, good, bad, why, more = {}) => { const o = mix([good, ...bad]); return { q, opts: o, ok: o.indexOf(good), why, ...more }; };
  const seen = [];   // a legutóbbi ismeretkérdések, hogy ne ismétlődjenek
  const fresh = (list, key) => { const free = list.filter(x => !seen.includes(key(x))), x = pick(free.length ? free : list); seen.push(key(x)); if (seen.length > 24) seen.shift(); return x; };

  // ---- számolás
  const num = (q, v, why, near = []) => {
    const s = new Set(); for (const x of mix(near)) if (x !== v && x >= 0 && s.size < 3) s.add(x);
    for (let d = 1; s.size < 3; d++) for (const x of mix([v + d, v - d])) if (x >= 0 && x !== v && s.size < 3) s.add(x);
    return pack(q, String(v), [...s].map(String), why);
  };
  const MATH = {
    1: [
      () => { const a = B(6, 48), b = B(4, 40); return num(`Mennyi ${a} + ${b}?`, a + b, `${a} + ${b} = ${a + b}`, [a + b + 10, a + b - 10, a + b + 1]); },
      () => { const b = B(3, 19), v = B(3, 40), a = b + v; return num(`Mennyi ${a} − ${b}?`, v, `${a} − ${b} = ${v}`, [v + 10, v + 2, v - 1]); },
      () => { const a = pick([2, 3, 4, 5, 10]), b = B(2, 9); return num(`Mennyi ${a} · ${b}?`, a * b, `${a} · ${b} = ${a * b}`, [a * b + a, a * b - a, a + b]); },
      () => { const v = B(3, 12), b = B(4, 12); return num(`Melyik szám hiányzik?  ? + ${b} = ${v + b}`, v, `${v} + ${b} = ${v + b}`, [v + 1, v - 1, v + 2]); },
      () => { const s = B(2, 5), k = B(2, 5); return num(`${s} süni fejenként ${k} almát visz haza. Hány alma ez összesen?`, s * k, `${s} · ${k} = ${s * k} alma`, [s + k, s * k + s, s * k - 1]); },
      () => { const v = B(3, 9), e = B(2, 6); return num(`${v + e} süniből ${e} elment aludni. Hányan maradtak ébren?`, v, `${v + e} − ${e} = ${v}`, [v + 1, v - 1, e]); }],
    2: [
      () => { const a = B(6, 12), b = B(6, 12); return num(`Mennyi ${a} · ${b}?`, a * b, `${a} · ${b} = ${a * b}`, [a * b + a, a * b - b, a * b + 10]); },
      () => { const a = B(3, 9), v = B(4, 12); return num(`Mennyi ${a * v} : ${a}?`, v, `${a * v} : ${a} = ${v}, mert ${a} · ${v} = ${a * v}`, [v + 1, v - 1, v + 2]); },
      () => { const a = B(2, 9), b = B(3, 9), c = B(3, 9); return num(`Mennyi ${a} + ${b} · ${c}?`, a + b * c, `Előbb a szorzás: ${b} · ${c} = ${b * c}, aztán + ${a} = ${a + b * c}`, [(a + b) * c, a + b * c + c, a + b + c]); },
      () => { const a = B(130, 580), b = B(45, 290); return num(`Mennyi ${a} + ${b}?`, a + b, `${a} + ${b} = ${a + b}`, [a + b + 10, a + b - 10, a + b + 100]); },
      () => { const v = B(4, 15), t = v * 4; return num(`Mennyi a ${t} negyede?`, v, `${t} : 4 = ${v}`, [v * 2, v + 1, v - 1]); }],
    3: [
      () => { const a = B(13, 49), b = B(6, 9); return num(`Mennyi ${a} · ${b}?`, a * b, `${a} · ${b} = ${a * b}`, [a * b + b, a * b - 10, a * b + 10]); },
      () => { const p = pick([5, 15, 20, 25, 30, 40]), t = pick([40, 60, 80, 120, 160, 200, 240]); return num(`Mennyi a ${t} ${p}%-a?`, t * p / 100, `${t} · ${p} : 100 = ${t * p / 100}`, [t * p / 50, t * p / 200, t * p / 100 + 4].map(Math.round)); },
      () => { const a = B(12, 25); return num(`Mennyi ${a} négyzete?`, a * a, `${a} · ${a} = ${a * a}`, [a * a + a, a * a - 10, a * a + 10]); },
      () => { const x = B(3, 12), a = B(2, 6), b = B(3, 15); return num(`Mennyi x, ha ${a}x + ${b} = ${a * x + b}?`, x, `${a * x + b} − ${b} = ${a * x}, és ${a * x} : ${a} = ${x}`, [x + 1, x - 1, x + 2]); }]
  };
  const SEQ = {
    1: () => { const d = pick([2, 3, 5, 10]), a = B(1, 9), up = Math.random() < .7, s = Array.from({ length: 5 }, (_, i) => up ? a + i * d : a + (4 - i) * d + d); return [s, `Mindig ${d}-${{ 2: 'vel', 3: 'mal', 5: 'tel', 10: 'zel' }[d]} ${up ? 'nő' : 'csökken'}.`]; },
    2: () => pick([() => { const a = B(1, 4); return [[a, a * 2, a * 4, a * 8, a * 16], 'Mindig a duplája jön.']; }, () => { const a = B(2, 9); return [[a, a + 1, a + 3, a + 6, a + 10], 'Először 1-gyel nő, aztán 2-vel, 3-mal, 4-gyel.']; }, () => { const a = B(3, 9), d = B(6, 9); return [[0, 1, 2, 3, 4].map(i => a + i * d), `Mindig ${d} a különbség.`]; }])(),
    3: () => pick([() => { const a = B(2, 6); return [[0, 1, 2, 3, 4].map(i => (a + i) ** 2), 'Négyzetszámok egymás után.']; }, () => { const s = [B(1, 4), B(2, 6)]; while (s.length < 6) s.push(s.at(-1) + s.at(-2)); return [s, 'Minden szám az előző kettő összege.']; }, () => { const s = [B(1, 4)]; while (s.length < 5) s.push(s.at(-1) * 2 + 1); return [s, 'Mindig a duplája, meg még egy.']; }])()
  };
  function szam(l) {
    if (Math.random() < .32) { const [s, w] = SEQ[l](), v = s.at(-1), d = Math.abs(v - s.at(-2)); return num(`Mi a következő szám?  ${s.slice(0, -1).join(', ')}, …`, v, `${v}. ${w}`, [v + d, v + 1, v - 1, v + 2]); }
    return pick(MATH[l])();
  }

  // ---- ismeret és nyelv: [kérdés, jó, rosszak, magyarázat]
  const FACT = {
    1: [
      ['Mit csinál a süni télen?', 'Téli álmot alszik', ['Délre repül', 'Hóembert épít', 'Kivirágzik'], 'A süni télen avarkupacban alszik, tavasszal ébred.'],
      ['Mikor jár élelem után a süni?', 'Este és éjjel', ['Pontban délben', 'Csak reggel', 'Csak vasárnap'], 'A süni éjszakai állat.'],
      ['Hány lába van a póknak?', '8', ['4', '6', '10'], 'A póknak nyolc lába van, a rovaroknak hat.'],
      ['Hány lába van a katicának?', '6', ['4', '8', '10'], 'A katica rovar, a rovaroknak hat lábuk van.'],
      ['Melyik hónapban van karácsony?', 'Decemberben', ['Januárban', 'Novemberben', 'Augusztusban'], 'A karácsony december végén van.'],
      ['Hány hónapból áll egy év?', '12', ['10', '7', '24'], 'Januártól decemberig tizenkettő.'],
      ['Melyik évszak jön a tél után?', 'Tavasz', ['Nyár', 'Ősz', 'Megint tél'], 'Tél, tavasz, nyár, ősz.'],
      ['Mi Magyarország fővárosa?', 'Budapest', ['Debrecen', 'Szeged', 'Bécs'], 'Budapest a főváros. Bécs Ausztriáé.'],
      ['Melyik folyó folyik át Budapesten?', 'A Duna', ['A Tisza', 'A Dráva', 'A Rába'], 'A Duna választja el Budát és Pestet.'],
      ['Hogy hívják a ló kicsinyét?', 'Csikó', ['Borjú', 'Gida', 'Bárány'], 'A borjú a tehéné, a gida a kecskéé, a bárány a juhé.'],
      ['Hogy hívják a tehén kicsinyét?', 'Borjú', ['Csikó', 'Malac', 'Gida'], 'A csikó a lóé, a malac a disznóé, a gida a kecskéé.'],
      ['Melyik állat rak tojást?', 'A tyúk', ['A macska', 'A ló', 'A nyúl'], 'A madarak tojást raknak.'],
      ['Miből lesz a pillangó?', 'Hernyóból', ['Levélből', 'Pókból', 'Virágból'], 'A hernyó bebábozódik, és pillangóként bújik elő.'],
      ['Mit készít a méh?', 'Mézet', ['Tejet', 'Lekvárt', 'Vajat'], 'A méhek a virágok nektárjából mézet készítenek.'],
      ['Hány perc egy óra?', '60', ['24', '100', '30'], 'Egy óra hatvan perc.'],
      ['Melyik a legnagyobb tó Magyarországon?', 'A Balaton', ['A Velencei-tó', 'A Tisza-tó', 'A Fertő tó'], 'A Balatont magyar tengernek is hívják.'],
      ['Miből van a hó?', 'Fagyott vízből', ['Cukorból', 'Felhőporból', 'Sóból'], 'A hópelyhek apró jégkristályok.'],
      ['Melyik állat tud repülni?', 'A denevér', ['A pingvin', 'A strucc', 'A süni'], 'A pingvin és a strucc madár, de nem repül.'],
      ['Hány vonalra írjuk a kottát?', '5', ['3', '4', '7'], 'A hangjegyek öt vonalra és a közeikbe kerülnek.'],
      ['Mit szív fel a növény a gyökerével?', 'Vizet', ['Napfényt', 'Szelet', 'Színeket'], 'A gyökér a földből vizet és tápanyagot vesz fel.']],
    2: [
      ['Melyik bolygó van legközelebb a Naphoz?', 'A Merkúr', ['A Föld', 'A Mars', 'A Vénusz'], 'Sorban: Merkúr, Vénusz, Föld, Mars.'],
      ['Melyik a Naprendszer legnagyobb bolygója?', 'A Jupiter', ['A Szaturnusz', 'A Föld', 'A Neptunusz'], 'A Jupiter nagyobb, mint a többi bolygó együtt.'],
      ['Melyik hegységben van a Kékes?', 'A Mátrában', ['A Bükkben', 'A Bakonyban', 'A Mecsekben'], 'A Kékes Magyarország legmagasabb pontja.'],
      ['Ki írta a Himnusz szövegét?', 'Kölcsey Ferenc', ['Petőfi Sándor', 'Vörösmarty Mihály', 'Arany János'], 'A zenéjét Erkel Ferenc szerezte.'],
      ['Ki írta a János vitézt?', 'Petőfi Sándor', ['Arany János', 'Jókai Mór', 'Móra Ferenc'], 'Petőfi Sándor verses meséje.'],
      ['Melyik gázra van szükségünk a levegőből?', 'Oxigénre', ['Héliumra', 'Szén-dioxidra', 'Hidrogénre'], 'A szén-dioxidot kilélegezzük.'],
      ['Hány fokon fagy meg a víz?', '0 °C-on', ['10 °C-on', '−10 °C-on', '100 °C-on'], '0 fokon fagy, 100 fokon forr.'],
      ['Hány fok egy háromszög szögeinek összege?', '180', ['90', '270', '360'], 'A négyszögé 360 fok.'],
      ['Melyik a világ legnagyobb állata?', 'A kék bálna', ['Az elefánt', 'A nagy fehér cápa', 'A zsiráf'], 'A kék bálna 30 méter körülire is megnőhet.'],
      ['Melyik állat emlős?', 'A delfin', ['A cápa', 'A ponty', 'A béka'], 'A delfin levegőt lélegzik, és tejjel szoptat.'],
      ['Mivel lélegzik a hal?', 'Kopoltyúval', ['Tüdővel', 'Az uszonyával', 'A pikkelyével'], 'A kopoltyú a vízből veszi ki az oxigént.'],
      ['Hány billentyűje van egy zongorának?', '88', ['66', '78', '100'], '52 fehér és 36 fekete.'],
      ['Merre kel fel a Nap?', 'Keleten', ['Nyugaton', 'Északon', 'Délen'], 'Keleten kel, nyugaton nyugszik.'],
      ['Melyik a legrövidebb hónap?', 'A február', ['A január', 'Az április', 'A november'], 'A február 28 vagy 29 napos.'],
      ['Melyik csoportba tartozik a süni?', 'Emlősök', ['Hüllők', 'Rovarok', 'Kétéltűek'], 'A süni tejjel szoptatja a kicsinyeit.'],
      ['Hány másodperc 5 perc?', '300', ['50', '500', '150'], '5 · 60 = 300']],
    3: [
      ['Mi az arany vegyjele?', 'Au', ['Ag', 'Ar', 'Fe'], 'Latinul aurum. Az Ag az ezüst.'],
      ['Melyik évben volt a mohácsi csata?', '1526', ['1456', '1552', '1686'], '1456 Nándorfehérvár, 1552 Eger, 1686 Buda visszafoglalása.'],
      ['Mi Ausztrália fővárosa?', 'Canberra', ['Sydney', 'Melbourne', 'Perth'], 'Sydney a legnagyobb város, de nem főváros.'],
      ['Mi Kanada fővárosa?', 'Ottawa', ['Toronto', 'Montréal', 'Vancouver'], 'Ottawa a főváros.'],
      ['Mi Törökország fővárosa?', 'Ankara', ['Isztambul', 'Izmir', 'Antalya'], 'Isztambul nagyobb, de Ankara a főváros.'],
      ['Melyik a Naprendszer legforróbb bolygója?', 'A Vénusz', ['A Merkúr', 'A Mars', 'A Jupiter'], 'Sűrű légköre bent tartja a hőt.'],
      ['Ki írta Az ember tragédiáját?', 'Madách Imre', ['Katona József', 'Vörösmarty Mihály', 'Mikszáth Kálmán'], 'Madách Imre drámai költeménye.'],
      ['Melyik a legkisebb prímszám?', '2', ['0', '1', '3'], 'Az 1 nem prím, a 2 az egyetlen páros prím.'],
      ['Hány lapja van a dodekaédernek?', '12', ['8', '10', '20'], 'Tizenkét szabályos ötszög határolja.'],
      ['Kb. hány csontja van egy felnőttnek?', '206', ['106', '156', '306'], 'Születéskor több van, sok összenő.'],
      ['Melyik bolygó holdja a Titán?', 'A Szaturnuszé', ['A Jupiteré', 'A Marsé', 'Az Uránuszé'], 'A Titán a Szaturnusz legnagyobb holdja.'],
      ['Melyik elem jele a K?', 'Kálium', ['Kalcium', 'Króm', 'Kobalt'], 'Kalcium: Ca, króm: Cr, kobalt: Co.'],
      ['Mekkora kb. a fény sebessége?', '300 000 km/s', ['30 000 km/s', '3 000 km/s', '3 millió km/s'], 'Másodpercenként kb. hét és félszer érné körbe a Földet.'],
      ['Ki tárta fel a C-vitamin titkát?', 'Szent-Györgyi Albert', ['Semmelweis Ignác', 'Bay Zoltán', 'Eötvös Loránd'], 'Szent-Györgyi Albert 1937-ben kapott Nobel-díjat.']]
  };
  const GROUP = { 'gyümölcs': ['alma', 'körte', 'szilva', 'barack', 'málna', 'cseresznye'], 'zöldség': ['répa', 'káposzta', 'karalábé', 'retek', 'hagyma'], 'madár': ['gólya', 'veréb', 'cinege', 'fecske', 'bagoly', 'rigó'], 'emlős': ['róka', 'nyúl', 'őz', 'mókus', 'farkas', 'süni'], 'rovar': ['méh', 'hangya', 'lepke', 'katica', 'szúnyog', 'szöcske'], 'ruhadarab': ['sapka', 'kesztyű', 'sál', 'zokni', 'kabát'], 'hangszer': ['zongora', 'hegedű', 'gitár', 'furulya', 'dob', 'trombita'], 'jármű': ['busz', 'vonat', 'villamos', 'kerékpár', 'hajó'], 'bútor': ['asztal', 'szék', 'ágy', 'szekrény', 'polc'], 'tanszer': ['ceruza', 'radír', 'füzet', 'vonalzó', 'hegyező'], 'szín': ['piros', 'kék', 'zöld', 'sárga', 'lila'] };
  const HARDODD = [['hatszög', ['négyzet', 'téglalap', 'rombusz'], 'A többi négyszög.'], ['9', ['5', '7', '11'], 'A többi prímszám, a 9 = 3 · 3.'], ['cápa', ['bálna', 'delfin', 'fóka'], 'A cápa hal, a többi emlős.'], ['15', ['16', '25', '36'], 'A többi négyzetszám.'], ['Hold', ['Mars', 'Vénusz', 'Szaturnusz'], 'A többi bolygó.'], ['pók', ['méh', 'hangya', 'katica'], 'A pók nem rovar: nyolc lába van.'], ['Bécs', ['Szeged', 'Pécs', 'Győr'], 'A többi magyar város.'], ['denevér', ['fecske', 'gólya', 'veréb'], 'A denevér emlős, a többi madár.'], ['27', ['14', '32', '50'], 'A többi páros szám.'], ['Tisza', ['Balaton', 'Velencei-tó', 'Fertő tó'], 'A Tisza folyó, a többi tó.']];
  const LY = ['_uk', 'gó_a', 'kirá_', 'bago_', 'fo_ó', 'pá_a', 'ká_ha', 'sú_', 'mé_', 'he_', 'go_ó', 'szabá_', 'tava_', 'i_en', 'ga_'], LYW = { 'ga_': 'gally' }, J = ['va_', 'te_', 'ha_', 'fe_', 'sa_t', 'ba_usz', 'to_ás', 'ma_om', 'ola_', 'za_', '_ég', 'papagá_', 'í_', 'ka_ak'];
  LY.splice(LY.indexOf('ga_'), 1);
  function tudas(l) {
    const x = Math.random();
    if (l < 3 && x < .28) { const ly = Math.random() < .5, [a, b, h] = ly ? [LY, J, 'ly'] : [J, LY, 'j'], g = fresh(a, w => w); return pack(`Melyik szóba kell ${h.toUpperCase()}?`, g, some(b, 3), `${g.replace('_', h)}`); }
    if (l === 1 && x < .58) { const [a, b] = some(Object.keys(GROUP), 2), g = pick(GROUP[b]); return pack('Melyik a kakukktojás?', g, some(GROUP[a], 3), `${g[0].toUpperCase() + g.slice(1)}: ${b}, a többi ${a}.`); }
    if (l > 1 && x > .72) { const o = fresh(HARDODD, w => w[0]); return pack('Melyik a kakukktojás?', o[0], o[1], o[2]); }
    const f = fresh(FACT[l], w => w[0]); return pack(f[0], f[1], f[2], f[3]);
  }

  // ---- képes logika; d = { hog(ruhák), motif(i), names }
  function logika(l, d) {
    const cell = (x, y, f) => `<rect x="${x * 50 + 1.5}" y="${y * 50 + 1.5}" width="47" height="47" rx="7" fill="${f}"/>`;
    return pick([
      () => { // hova ülhet a második süni?
        const n = l === 1 ? 4 : 5, h = [R(n), R(n)], free = [], hit = [];
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (x === h[0] && y === h[1]) continue; (x === h[0] || y === h[1] || Math.abs(x - h[0]) < 2 && Math.abs(y - h[1]) < 2 ? hit : free).push([x, y]); }
        const g = pick(free), bad = some(hit, 3), at = mix([g, ...bad]), L = 'ABCD';
        const pic = `<svg viewBox="0 0 ${n * 50} ${n * 50}" class="qb">${Array.from({ length: n * n }, (_, i) => cell(i % n, i / n | 0, (i % n + (i / n | 0)) % 2 ? '#b9e08a' : '#cdeca3')).join('')}<g transform="translate(${h[0] * 50 + 3} ${h[1] * 50 + 3}) scale(.44)">${d.hog()}</g>${at.map(([x, y], i) => `<circle cx="${x * 50 + 25}" cy="${y * 50 + 25}" r="15" fill="#fff"/><text x="${x * 50 + 25}" y="${y * 50 + 32}" text-anchor="middle" font-size="20" font-weight="800" fill="#17351f">${L[i]}</text>`).join('')}</svg>`;
        return { q: 'Melyik betűre ülhet még egy süni?', pic, opts: [...L], ok: at.indexOf(g), why: 'A többi egy sorban vagy oszlopban van vele, vagy összeérnek.' };
      },
      () => { // hogyan folytatódik a minta?
        const [a, b, c] = some(d.names.map((_, i) => i), 3), T = pick(l === 1 ? [[a, b], [a, a, b], [a, b, c]] : [[a, b, b], [a, b, a, c], [a, a, b, c], [a, b, c, b]]), n = T.length * 2 + R(T.length), s = Array.from({ length: n }, (_, i) => T[i % T.length]), g = T[n % T.length];
        const o = mix([a, b, c]); return { q: 'Mi jön ezután?', pic: `<div class="qr">${s.map(i => d.motif(i)).join('')}<b>?</b></div>`, opts: o.map(i => d.motif(i) + d.names[i]), ok: o.indexOf(g), why: `${d.names[g]} jön, mert ez ismétlődik: ${T.map(i => d.names[i].toLowerCase()).join(', ')}.` };
      },
      () => { // memória: mi tűnt el?
        const k = 3 + l, all = some(d.names.map((_, i) => i), Math.min(k + 0, d.names.length)), g = pick(all), rest = mix(all.filter(i => i !== g)), o = mix([g, ...some(rest, 3)]);
        return { q: 'Melyik tűnt el?', peek: { q: 'Jegyezd meg őket!', pic: `<div class="qr big">${all.map(i => d.motif(i)).join('')}</div>`, ms: 2600 + l * 500 }, pic: `<div class="qr big">${rest.map(i => d.motif(i)).join('')}<b>?</b></div>`, opts: o.map(i => d.motif(i) + d.names[i]), ok: o.indexOf(g), why: `${d.names[g]} hiányzik.` };
      },
      () => { // számlálás
        const what = pick([['korona', 'koronát'], ['eper', 'eperkalapot'], ['nyuszi', 'nyuszifület'], ['szalma', 'szalmakalapot']]), oth = ['masni', 'gomba', 'cica', 'telisapka', null], N = [0, 8, 12, 15][l], v = B(2, N - 4), list = mix([...Array(v).fill(what[0]), ...Array.from({ length: N - v }, () => pick(oth))]);
        const r = num(`Hány süni visel ${what[1]}?`, v, `Összesen ${v} süni visel ${what[1]}.`, [v + 1, v - 1, v + 2]); r.pic = `<div class="qh">${list.map(i => `<svg viewBox="-6 -10 112 106">${d.hog(i ? { h: i } : {})}</svg>`).join('')}</div>`; return r;
      }])();
  }
  return { make: (kind, l, d) => ({ logika, szam, tudas })[kind](l, d), KINDS: ['logika', 'szam', 'tudas'], mix, FACT, HARDODD, GROUP, LY, J };
})();
if (typeof module !== 'undefined') module.exports = Quiz;

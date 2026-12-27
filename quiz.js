/* Bagoly-próba: rövid kérdések, amelyekkel a teljes segítség kiérdemelhető.
   Három fajta: 'logika' (képes), 'szam' (számolás), 'tudas' (ismeret, nyelv). Szintek: 1 kb. 7–9 év, 2 kb. 10–12 év, 3 nagyoknak.
   make(fajta, szint, rajz) → { q, pic, opts, ok, why, peek? }. A rajz adja a süniket és a virágokat (game.js). */
const Quiz = (() => {
  const R = n => Math.floor(Math.random() * n), B = (a, b) => a + R(b - a + 1), pick = a => a[R(a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const some = (a, n) => mix(a).slice(0, n);
  const pack = (q, good, bad, why, more = {}) => { const o = mix([good, ...bad]); return { q, opts: o, ok: o.indexOf(good), why, ...more }; };
  const seen = [];   // a legutóbbi ismeretkérdések (game.js el is menti), hogy sokáig ne ismétlődjenek
  const fresh = (list, key) => {   // előbb a még nem látottak, ha elfogytak, a legrégebbiek
    const free = list.filter(x => !seen.includes(key(x))), old = [...list].sort((a, b) => seen.lastIndexOf(key(a)) - seen.lastIndexOf(key(b)));
    const x = pick(free.length ? free : old.slice(0, Math.ceil(list.length / 3))), k = key(x), at = seen.indexOf(k); if (at >= 0) seen.splice(at, 1); seen.push(k); if (seen.length > 150) seen.shift(); return x;
  };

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
  // [kérdés, jó, rosszak, magyarázat, téma]; témák: a állatok, t természet és űr, z zene, m mesék és könyvek, o ország és világ, e egyéb
  const FACT = {
    1: [
      ['Mit csinál a süni télen?', 'Téli álmot alszik', ['Délre repül', 'Hóembert épít', 'Kivirágzik'], 'A süni télen avarkupacban alszik, tavasszal ébred.', 'a'],
      ['Mikor jár élelem után a süni?', 'Este és éjjel', ['Pontban délben', 'Csak reggel', 'Csak vasárnap'], 'A süni éjszakai állat.', 'a'],
      ['Hány lába van a póknak?', '8', ['4', '6', '10'], 'A póknak nyolc lába van, a rovaroknak hat.', 'a'],
      ['Hány lába van a katicának?', '6', ['4', '8', '10'], 'A katica rovar, a rovaroknak hat lábuk van.', 'a'],
      ['Melyik hónapban van karácsony?', 'Decemberben', ['Januárban', 'Novemberben', 'Augusztusban'], 'A karácsony december végén van.', 'e'],
      ['Hány hónapból áll egy év?', '12', ['10', '7', '24'], 'Januártól decemberig tizenkettő.', 'e'],
      ['Melyik évszak jön a tél után?', 'Tavasz', ['Nyár', 'Ősz', 'Megint tél'], 'Tél, tavasz, nyár, ősz.', 't'],
      ['Mi Magyarország fővárosa?', 'Budapest', ['Debrecen', 'Szeged', 'Bécs'], 'Budapest a főváros. Bécs Ausztriáé.', 'o'],
      ['Melyik folyó folyik át Budapesten?', 'A Duna', ['A Tisza', 'A Dráva', 'A Rába'], 'A Duna választja el Budát és Pestet.', 'o'],
      ['Hogy hívják a ló kicsinyét?', 'Csikó', ['Borjú', 'Gida', 'Bárány'], 'A borjú a tehéné, a gida a kecskéé, a bárány a juhé.', 'a'],
      ['Hogy hívják a tehén kicsinyét?', 'Borjú', ['Csikó', 'Malac', 'Gida'], 'A csikó a lóé, a malac a disznóé, a gida a kecskéé.', 'a'],
      ['Melyik állat rak tojást?', 'A tyúk', ['A macska', 'A ló', 'A nyúl'], 'A madarak tojást raknak.', 'a'],
      ['Miből lesz a pillangó?', 'Hernyóból', ['Levélből', 'Pókból', 'Virágból'], 'A hernyó bebábozódik, és pillangóként bújik elő.', 'a'],
      ['Mit készít a méh?', 'Mézet', ['Tejet', 'Lekvárt', 'Vajat'], 'A méhek a virágok nektárjából mézet készítenek.', 'a'],
      ['Hány perc egy óra?', '60', ['24', '100', '30'], 'Egy óra hatvan perc.', 'e'],
      ['Melyik a legnagyobb tó Magyarországon?', 'A Balaton', ['A Velencei-tó', 'A Tisza-tó', 'A Fertő tó'], 'A Balatont magyar tengernek is hívják.', 'o'],
      ['Miből van a hó?', 'Fagyott vízből', ['Cukorból', 'Felhőporból', 'Sóból'], 'A hópelyhek apró jégkristályok.', 't'],
      ['Melyik állat tud repülni?', 'A denevér', ['A pingvin', 'A strucc', 'A süni'], 'A pingvin és a strucc madár, de nem repül.', 'a'],
      ['Hány vonalra írjuk a kottát?', '5', ['3', '4', '7'], 'A hangjegyek öt vonalra és a közeikbe kerülnek.', 'z'],
      ['Mit szív fel a növény a gyökerével?', 'Vizet', ['Napfényt', 'Szelet', 'Színeket'], 'A gyökér a földből vizet és tápanyagot vesz fel.', 't'],
      ['Hogy hívják a juh kicsinyét?', 'Bárány', ['Gida', 'Csikó', 'Borjú'], 'A gida a kecskéé, a csikó a lóé, a borjú a tehéné.', 'a'],
      ['Hogy hívják a kecske kicsinyét?', 'Gida', ['Bárány', 'Malac', 'Csikó'], 'A bárány a juhé, a malac a disznóé, a csikó a lóé.', 'a'],
      ['Hogy hívják a disznó kicsinyét?', 'Malac', ['Borjú', 'Csikó', 'Gida'], 'A borjú a tehéné, a csikó a lóé, a gida a kecskéé.', 'a'],
      ['Mit gyűjt télire a mókus?', 'Diót és mogyorót', ['Halat', 'Kavicsot', 'Tollakat'], 'Elrejti, és télen abból eszik.', 'a'],
      ['Melyik madár huhog?', 'A bagoly', ['A gólya', 'A veréb', 'A kacsa'], 'Huhú! Ez én vagyok.', 'a'],
      ['Melyik madár kelepel?', 'A gólya', ['A bagoly', 'A cinege', 'A galamb'], 'A gólya a csőrével kelepel.', 'a'],
      ['Mit eszik a nyúl?', 'Füvet', ['Egeret', 'Halat', 'Csontot'], 'A nyúl növényevő.', 'a'],
      ['Mi van a csiga hátán?', 'A háza', ['A szárnya', 'A púpja', 'A bundája'], 'Veszély esetén behúzódik a házába.', 'a'],
      ['Melyik a leggyorsabb szárazföldi állat?', 'A gepárd', ['A ló', 'A nyúl', 'Az oroszlán'], 'Rövid távon kb. száz kilométeres sebességgel fut.', 'a'],
      ['Melyik állatnak van a leghosszabb nyaka?', 'A zsiráfnak', ['A tevének', 'A lónak', 'A struccnak'], 'Így éri el a fák magas ágait.', 'a'],
      ['Melyik állatnak van ormánya?', 'Az elefántnak', ['A tevének', 'A medvének', 'A zebrának'], 'Az ormányával iszik, fogdos és szagol is.', 'a'],
      ['Melyik állat híres arról, hogy változtatja a színét?', 'A kaméleon', ['A teknős', 'A zebra', 'A mókus'], 'A kaméleon bőre színt tud váltani.', 'a'],
      ['Milyen a zebra?', 'Csíkos', ['Pöttyös', 'Kockás', 'Egyszínű'], 'Minden zebra csíkozása más.', 'a'],
      ['Hogyan védi magát a süni?', 'Összegömbölyödik', ['Kiabál', 'Felmászik a fára', 'Elrepül'], 'Ilyenkor minden irányba a tüskéi állnak.', 'a'],
      ['Hová repül télre a fecske?', 'Afrikába', ['Grönlandra', 'Az Északi-sarkra', 'A padlásra'], 'Költöző madár, tavasszal tér vissza.', 'a'],
      ['Mi lesz az ebihalból?', 'Béka', ['Hal', 'Gyík', 'Csiga'], 'Lábai nőnek, a farka eltűnik, és béka lesz.', 'a'],
      ['Hol tartja a méhész a méheket?', 'Kaptárban', ['Akváriumban', 'Ketrecben', 'Kosárban'], 'A kaptárban gyűlik a méz.', 'a'],
      ['Melyik állat ad tejet?', 'A tehén', ['A tyúk', 'A kacsa', 'A ponty'], 'A tehén emlős, a borját tejjel eteti.', 'a'],
      ['Melyik égitest világít nappal?', 'A Nap', ['A Hold', 'A Mars', 'A Sarkcsillag'], 'A Nap a mi csillagunk.', 't'],
      ['Melyik égitest kering a Föld körül?', 'A Hold', ['A Nap', 'A Mars', 'A Jupiter'], 'A Hold kb. egy hónap alatt kerüli meg a Földet.', 't'],
      ['Milyen színű a szivárvány legfelső csíkja?', 'Piros', ['Kék', 'Zöld', 'Lila'], 'Fent a piros, legalul az ibolya.', 't'],
      ['Mikor látunk szivárványt?', 'Ha esik, és süt a nap', ['Ha köd van', 'Csak éjfélkor', 'Ha havazik'], 'A napfény az esőcseppekben színekre bomlik.', 't'],
      ['Mi a tölgyfa termése?', 'A makk', ['A dió', 'A toboz', 'A gesztenye'], 'A makkot a vaddisznó is szereti.', 't'],
      ['Melyik fának van tűlevele?', 'A fenyőnek', ['A tölgynek', 'Az almafának', 'A diófának'], 'A legtöbb fenyő télen is zöld.', 't'],
      ['Melyik bolygón élünk?', 'A Földön', ['A Marson', 'A Vénuszon', 'A Holdon'], 'A Hold nem is bolygó.', 't'],
      ['Melyik évszakban hullanak le a levelek?', 'Ősszel', ['Tavasszal', 'Nyáron', 'Mindig'], 'Ősszel előbb megsárgulnak, aztán lehullanak.', 't'],
      ['Miből fejlődik az alma?', 'A fa virágából', ['A fa gyökeréből', 'A kéregből', 'A levélből'], 'A beporzott virágból lesz a gyümölcs.', 't'],
      ['Mi történik a jéggel a melegben?', 'Elolvad', ['Megnő', 'Megkeményedik', 'Kigyullad'], 'A jégből víz lesz.', 't'],
      ['Mivel szagolunk?', 'Az orrunkkal', ['A fülünkkel', 'A szemünkkel', 'A könyökünkkel'], 'A fülünkkel hallunk, a szemünkkel látunk.', 't'],
      ['Mi dobog a mellkasodban?', 'A szív', ['A gyomor', 'A tüdő', 'A térd'], 'A szív pumpálja a vért.', 't'],
      ['Milyen festéket kapsz, ha kéket és sárgát keversz?', 'Zöldet', ['Lilát', 'Narancssárgát', 'Feketét'], 'Kék és sárga együtt zöld.', 't'],
      ['Milyen festéket kapsz, ha pirosat és sárgát keversz?', 'Narancssárgát', ['Zöldet', 'Lilát', 'Kéket'], 'Piros és sárga együtt narancssárga.', 't'],
      ['Hány húrja van a hegedűnek?', '4', ['3', '5', '6'], 'A hegedűnek négy, a gitárnak általában hat húrja van.', 'z'],
      ['Melyik hangszeren vannak fekete és fehér billentyűk?', 'A zongorán', ['A hegedűn', 'A dobon', 'A gitáron'], 'Összesen 88 billentyűje van.', 'z'],
      ['Melyik hangszert kell fújni?', 'A furulyát', ['A hegedűt', 'A dobot', 'A zongorát'], 'A furulya fúvós hangszer.', 'z'],
      ['Melyik hangszert kell ütni?', 'A dobot', ['A furulyát', 'A hegedűt', 'A trombitát'], 'A dob ütőhangszer.', 'z'],
      ['Melyik hang jön a dó után?', 'Ré', ['Mi', 'Fá', 'Szó'], 'Dó, ré, mi, fá, szó, lá, ti, dó.', 'z'],
      ['Melyik hang jön a mi után?', 'Fá', ['Szó', 'Lá', 'Ré'], 'Dó, ré, mi, fá, szó, lá, ti, dó.', 'z'],
      ['Mivel szólal meg a hegedű?', 'Vonóval', ['Dobverővel', 'Fújással', 'Kalapáccsal'], 'A vonó rezgeti meg a húrokat.', 'z'],
      ['Ki vezeti a zenekart?', 'A karmester', ['A bíró', 'Az edző', 'A postás'], 'Pálcával mutatja az ütemet.', 'z'],
      ['Mi az a kórus?', 'Sokan énekelnek együtt', ['Egy nagy dob', 'Egy kotta', 'Egy táncos cipő'], 'Énekkarnak is hívják.', 'z'],
      ['Hány törpe él Hófehérke meséjében?', '7', ['5', '6', '12'], 'Hét törpe lakik a kis házban.', 'm'],
      ['Kihez indul Piroska?', 'A nagymamájához', ['A boltba', 'A királyhoz', 'Az iskolába'], 'Kosárban ennivalót visz neki.', 'm'],
      ['Miből épült a legerősebb kismalacház?', 'Téglából', ['Szalmából', 'Fából', 'Papírból'], 'A téglaházat a farkas nem tudta elfújni.', 'm'],
      ['Mit hagyott el Hamupipőke a bálban?', 'A cipellőjét', ['A koronáját', 'A táskáját', 'A kesztyűjét'], 'A cipellő alapján találta meg a királyfi.', 'm'],
      ['Milyen állat Vuk?', 'Róka', ['Farkas', 'Kutya', 'Medve'], 'Fekete István regényének kis rókája.', 'm'],
      ['Miből faragták Pinokkiót?', 'Fából', ['Kőből', 'Jégből', 'Sajtból'], 'Dzsepettó faragta egy fadarabból.', 'm'],
      ['Mi nő meg Pinokkiónak, ha hazudik?', 'Az orra', ['A füle', 'A lába', 'A haja'], 'Minden hazugságnál hosszabb lesz.', 'm'],
      ['Miből van a boszorkány háza Jancsi és Juliska meséjében?', 'Mézeskalácsból', ['Téglából', 'Jégből', 'Falevélből'], 'Ezzel csalogatta oda a gyerekeket.', 'm'],
      ['Hány évig aludt Csipkerózsika?', '100', ['10', '7', '1000'], 'Száz év múlva ébredt fel.', 'm'],
      ['Hogyan kezdődik sok népmese?', 'Egyszer volt, hol nem volt', ['Kedves naplóm', 'Tisztelt hölgyem', 'Jó étvágyat'], 'Hetedhét országon is túl!', 'm'],
      ['Mit talált a kiskakas a mesében?', 'Gyémánt félkrajcárt', ['Aranykardot', 'Koronát', 'Varázspálcát'], 'A török császár vette el tőle, de visszaszerezte.', 'm'],
      ['Milyen állat a Csizmás Kandúr?', 'Macska', ['Egér', 'Róka', 'Kakas'], 'A kandúr a hím macska.', 'm'],
      ['Mi lett a rút kiskacsából?', 'Hattyú', ['Gólya', 'Sas', 'Páva'], 'A végén gyönyörű hattyú lett.', 'm'],
      ['Milyen színű a magyar zászló?', 'Piros, fehér, zöld', ['Kék, fehér, piros', 'Piros, sárga, zöld', 'Zöld, fehér, kék'], 'Felül a piros, középen a fehér, alul a zöld.', 'o'],
      ['Mikor jön a Mikulás?', 'December 6-án', ['December 24-én', 'Január 1-jén', 'Március 15-én'], 'Előző este kell kitenni a csizmát.', 'o'],
      ['Melyik városban van a Lánchíd?', 'Budapesten', ['Szegeden', 'Győrben', 'Pécsen'], 'Budát és Pestet köti össze a Dunán.', 'o'],
      ['Melyik ország Magyarország szomszédja?', 'Ausztria', ['Spanyolország', 'Anglia', 'Görögország'], 'Ausztria nyugat felé van tőlünk.', 'o'],
      ['Kire emlékezünk augusztus 20-án?', 'Szent István királyra', ['A Mikulásra', 'Petőfi Sándorra', 'Mátyás királyra'], 'Ő volt az első magyar király.', 'o'],
      ['Hány nap van egy héten?', '7', ['5', '6', '10'], 'Hétfőtől vasárnapig hét nap.', 'e'],
      ['Melyik nap jön szerda után?', 'Csütörtök', ['Kedd', 'Péntek', 'Szombat'], 'Hétfő, kedd, szerda, csütörtök, péntek.', 'e'],
      ['Melyik hónap jön május után?', 'Június', ['Április', 'Július', 'Augusztus'], 'Április, május, június, július.', 'e'],
      ['Hány sarka van a négyzetnek?', '4', ['3', '5', '6'], 'Négy sarka és négy egyforma oldala van.', 'e'],
      ['Melyik betű magánhangzó?', 'E', ['B', 'K', 'T'], 'Magánhangzók: a, e, i, o, ö, u, ü és a hosszú párjaik.', 'e'],
      ['Mennyi egy tucat?', '12', ['6', '10', '20'], 'Egy tucat tojás tizenkét tojás.', 'e'],
      ['Hány centiméter egy méter?', '100', ['10', '1000', '50'], 'Egy méter száz centiméter.', 'e'],
      ['Hány deka egy kiló?', '100', ['10', '1000', '50'], 'Egy kiló száz deka.', 'e'],
      ['Mi a „hideg” ellentéte?', 'Meleg', ['Jeges', 'Nedves', 'Hűvös'], 'Hideg és meleg.', 'e'],
      ['Hány órából áll egy nap?', '24', ['12', '60', '7'], 'Egy nap huszonnégy óra.', 'e']],
    2: [
      ['Melyik bolygó van legközelebb a Naphoz?', 'A Merkúr', ['A Föld', 'A Mars', 'A Vénusz'], 'Sorban: Merkúr, Vénusz, Föld, Mars.', 't'],
      ['Melyik a Naprendszer legnagyobb bolygója?', 'A Jupiter', ['A Szaturnusz', 'A Föld', 'A Neptunusz'], 'A Jupiter nagyobb, mint a többi bolygó együtt.', 't'],
      ['Melyik hegységben van a Kékes?', 'A Mátrában', ['A Bükkben', 'A Bakonyban', 'A Mecsekben'], 'A Kékes Magyarország legmagasabb pontja.', 'o'],
      ['Ki írta a Himnusz szövegét?', 'Kölcsey Ferenc', ['Petőfi Sándor', 'Vörösmarty Mihály', 'Arany János'], 'A zenéjét Erkel Ferenc szerezte.', 'o'],
      ['Ki írta a János vitézt?', 'Petőfi Sándor', ['Arany János', 'Jókai Mór', 'Móra Ferenc'], 'Petőfi Sándor verses meséje.', 'm'],
      ['Melyik gázra van szükségünk a levegőből?', 'Oxigénre', ['Héliumra', 'Szén-dioxidra', 'Hidrogénre'], 'A szén-dioxidot kilélegezzük.', 't'],
      ['Hány fokon fagy meg a víz?', '0 °C-on', ['10 °C-on', '−10 °C-on', '100 °C-on'], '0 fokon fagy, 100 fokon forr.', 't'],
      ['Hány fok egy háromszög szögeinek összege?', '180', ['90', '270', '360'], 'A négyszögé 360 fok.', 'e'],
      ['Melyik a világ legnagyobb állata?', 'A kék bálna', ['Az elefánt', 'A nagy fehér cápa', 'A zsiráf'], 'A kék bálna 30 méter körülire is megnőhet.', 'a'],
      ['Melyik állat emlős?', 'A delfin', ['A cápa', 'A ponty', 'A béka'], 'A delfin levegőt lélegzik, és tejjel szoptat.', 'a'],
      ['Mivel lélegzik a hal?', 'Kopoltyúval', ['Tüdővel', 'Az uszonyával', 'A pikkelyével'], 'A kopoltyú a vízből veszi ki az oxigént.', 'a'],
      ['Hány billentyűje van egy zongorának?', '88', ['66', '78', '100'], '52 fehér és 36 fekete.', 'z'],
      ['Merre kel fel a Nap?', 'Keleten', ['Nyugaton', 'Északon', 'Délen'], 'Keleten kel, nyugaton nyugszik.', 't'],
      ['Melyik a legrövidebb hónap?', 'A február', ['A január', 'Az április', 'A november'], 'A február 28 vagy 29 napos.', 'e'],
      ['Melyik csoportba tartozik a süni?', 'Emlősök', ['Hüllők', 'Rovarok', 'Kétéltűek'], 'A süni tejjel szoptatja a kicsinyeit.', 'a'],
      ['Hány másodperc 5 perc?', '300', ['50', '500', '150'], '5 · 60 = 300', 'e'],
      ['Melyik emlős tud igazán repülni?', 'A denevér', ['A repülőmókus', 'A sün', 'A cickány'], 'A repülőmókus csak siklik.', 'a'],
      ['Hány szíve van a polipnak?', '3', ['1', '2', '8'], 'Három szíve és nyolc karja van.', 'a'],
      ['Melyik a legnagyobb madár?', 'A strucc', ['A sas', 'A hattyú', 'Az emu'], 'Két méternél is magasabbra nőhet.', 'a'],
      ['Hol élnek a jegesmedvék?', 'Az Északi-sarkvidéken', ['Az Antarktiszon', 'A Himalájában', 'Afrikában'], 'Pingvinnel a természetben nem találkoznak.', 'a'],
      ['Hol élnek vadon pingvinek?', 'Az Antarktiszon', ['Grönlandon', 'Alaszkában', 'Izlandon'], 'A pingvinek szinte mind a déli féltekén élnek.', 'a'],
      ['Melyik állat kérődzik?', 'A tehén', ['A ló', 'A disznó', 'A nyúl'], 'A lenyelt füvet később újra megrágja.', 'a'],
      ['Mit eszik leginkább az óriáspanda?', 'Bambuszt', ['Halat', 'Banánt', 'Mézet'], 'Naponta akár tíz kilónál is többet.', 'a'],
      ['Melyiket hívják vörös bolygónak?', 'A Marsot', ['A Vénuszt', 'A Jupitert', 'A Neptunuszt'], 'A vas-oxidos, rozsdás portól vörös.', 't'],
      ['Hány bolygó kering a Nap körül?', '8', ['7', '9', '12'], 'A Plútó 2006 óta törpebolygó.', 't'],
      ['Mennyi idő alatt kerüli meg a Föld a Napot?', 'Egy év', ['Egy nap', 'Egy hónap', 'Egy hét'], 'A saját tengelye körül egy nap alatt fordul meg.', 't'],
      ['Milyen égitest a Nap?', 'Csillag', ['Bolygó', 'Hold', 'Üstökös'], 'Azért látszik ekkorának, mert közel van.', 't'],
      ['Ki lépett először a Holdra?', 'Neil Armstrong', ['Jurij Gagarin', 'Farkas Bertalan', 'Buzz Aldrin'], '1969-ben, Buzz Aldrin követte.', 't'],
      ['Ki volt az első ember az űrben?', 'Jurij Gagarin', ['Neil Armstrong', 'Farkas Bertalan', 'Buzz Aldrin'], '1961-ben kerülte meg a Földet.', 't'],
      ['Ki volt az első magyar űrhajós?', 'Farkas Bertalan', ['Kapu Tibor', 'Puskás Tivadar', 'Rubik Ernő'], '1980-ban járt az űrben. Kapu Tibor 2025-ben követte.', 't'],
      ['Melyik bolygó a látványos gyűrűiről híres?', 'A Szaturnusz', ['A Mars', 'A Merkúr', 'A Vénusz'], 'A gyűrűk főleg jégdarabokból állnak.', 't'],
      ['Mit bocsátanak ki a növények a fényben?', 'Oxigént', ['Héliumot', 'Füstöt', 'Metánt'], 'Ez a fotoszintézis.', 't'],
      ['Melyik a legkeményebb természetes anyag ezek közül?', 'A gyémánt', ['A vas', 'Az arany', 'A márvány'], 'Üveget is lehet vágni vele.', 't'],
      ['Mit jelent a kottában a forte?', 'Hangosan', ['Halkan', 'Lassan', 'Gyorsan'], 'Az f betű jelöli.', 'z'],
      ['Mit jelent a kottában a piano?', 'Halkan', ['Hangosan', 'Gyorsan', 'Ismételve'], 'A p betű jelöli.', 'z'],
      ['Hány negyed hang tesz ki egy egész hangot?', '4', ['2', '3', '8'], '4 · ¼ = 1', 'z'],
      ['Mit csinál a kereszt a hang előtt?', 'Fél hanggal emeli', ['Fél hanggal leszállítja', 'Elnémítja', 'Megismétli'], 'A leszállítás jele a bé.', 'z'],
      ['Ki szerezte a Für Elise-t?', 'Beethoven', ['Mozart', 'Bach', 'Liszt Ferenc'], 'Minden zongorista ismeri.', 'z'],
      ['Ki volt világhírű magyar zongoraművész?', 'Liszt Ferenc', ['Mozart', 'Chopin', 'Vivaldi'], 'A Magyar rapszódiák szerzője.', 'z'],
      ['Ki gyűjtött népdalokat Bartók Bélával?', 'Kodály Zoltán', ['Liszt Ferenc', 'Erkel Ferenc', 'Lehár Ferenc'], 'Falvakat jártak végig.', 'z'],
      ['Ki szerezte A négy évszakot?', 'Vivaldi', ['Bach', 'Mozart', 'Beethoven'], 'Négy hegedűverseny, évszakonként egy.', 'z'],
      ['Ki írta A Pál utcai fiúkat?', 'Molnár Ferenc', ['Móricz Zsigmond', 'Jókai Mór', 'Fekete István'], 'A grundért folyó küzdelem regénye.', 'm'],
      ['Ki írta a Vukot?', 'Fekete István', ['Molnár Ferenc', 'Móra Ferenc', 'Gárdonyi Géza'], 'A Tüskevár is az ő regénye.', 'm'],
      ['Ki írta A kis herceget?', 'Saint-Exupéry', ['Verne', 'Andersen', 'Kästner'], 'Pilóta volt, a rajzokat is ő készítette.', 'm'],
      ['Ki írta A kis hableányt?', 'Andersen', ['A Grimm testvérek', 'Benedek Elek', 'Verne'], 'Dán meseíró volt.', 'm'],
      ['Ki gyűjtött magyar népmeséket?', 'Benedek Elek', ['Andersen', 'Verne', 'Kästner'], 'A nagy mesemondónak hívják.', 'm'],
      ['Hogy hívják János vitéz szerelmét?', 'Iluska', ['Juliska', 'Piroska', 'Böske'], 'Tündérországban találnak újra egymásra.', 'm'],
      ['Ki írta a Nyolcvan nap alatt a Föld körült?', 'Jules Verne', ['Mark Twain', 'Andersen', 'Saint-Exupéry'], 'A Nemo kapitány is az ő regénye.', 'm'],
      ['Mi Nemecsek rangja A Pál utcai fiúk elején?', 'Közlegény', ['Tábornok', 'Kapitány', 'Hadnagy'], 'A grundon ő az egyetlen közlegény.', 'm'],
      ['Melyik folyó folyik át Szegeden?', 'A Tisza', ['A Duna', 'A Dráva', 'A Zagyva'], 'Szegednél ömlik bele a Maros.', 'o'],
      ['Melyik város jelképe a református Nagytemplom?', 'Debrecen', ['Pécs', 'Sopron', 'Eger'], 'A Kossuth téren áll.', 'o'],
      ['Ki volt az első magyar király?', 'Szent István', ['Szent László', 'Mátyás', 'Árpád'], 'Árpád fejedelem volt, nem király.', 'o'],
      ['Melyik várat védte Dobó István?', 'Egert', ['Budát', 'Szigetvárt', 'Drégelyt'], '1552-ben, erről szól az Egri csillagok.', 'o'],
      ['Hány országgal szomszédos Magyarország?', '7', ['5', '6', '8'], 'Szlovákia, Ukrajna, Románia, Szerbia, Horvátország, Szlovénia, Ausztria.', 'o'],
      ['Melyik város fekszik a Mátra lábánál?', 'Gyöngyös', ['Pécs', 'Szombathely', 'Kecskemét'], 'A Mátra kapujának is hívják.', 'o'],
      ['Mi Franciaország fővárosa?', 'Párizs', ['Lyon', 'Róma', 'Madrid'], 'Ott áll az Eiffel-torony.', 'o'],
      ['Mi Olaszország fővárosa?', 'Róma', ['Milánó', 'Velence', 'Athén'], 'Ott van a Colosseum.', 'o'],
      ['Melyik a legnagyobb óceán?', 'A Csendes-óceán', ['Az Atlanti-óceán', 'Az Indiai-óceán', 'A Jeges-tenger'], 'A Föld felszínének csaknem harmadát borítja.', 'o'],
      ['Melyik földrészen van Egyiptom?', 'Afrikában', ['Európában', 'Amerikában', 'Ausztráliában'], 'Ott állnak a piramisok.', 'o'],
      ['Melyik a világ legmagasabb hegye?', 'A Mount Everest', ['A Mont Blanc', 'A Kilimandzsáró', 'A Matterhorn'], 'A csúcsa 8849 méter magas.', 'o'],
      ['Kinek a találmánya a golyóstoll?', 'Bíró Lászlóé', ['Rubik Ernőé', 'Jedlik Ányosé', 'Puskás Tivadaré'], 'Angolul ma is sokan biro-nak hívják.', 'o'],
      ['Hány óra két nap?', '48', ['24', '36', '72'], '2 · 24 = 48', 'e'],
      ['Hány gramm egy kilogramm?', '1000', ['100', '10', '500'], 'A kilo ezret jelent.', 'e'],
      ['Hány év egy évszázad?', '100', ['10', '50', '1000'], 'Száz év. Az évezred ezer.', 'e'],
      ['Melyik szám páros?', '48', ['37', '51', '63'], 'A páros szám osztható kettővel.', 'e'],
      ['Hány oldala van a hatszögnek?', '6', ['5', '7', '8'], 'A méhek lépe is hatszögekből áll.', 'e'],
      ['Melyik szám római számmal XIV?', '14', ['16', '9', '15'], 'X = 10, IV = 4.', 'e']],
    3: [
      ['Mi az arany vegyjele?', 'Au', ['Ag', 'Ar', 'Fe'], 'Latinul aurum. Az Ag az ezüst.', 't'],
      ['Melyik évben volt a mohácsi csata?', '1526', ['1456', '1552', '1686'], '1456 Nándorfehérvár, 1552 Eger, 1686 Buda visszafoglalása.', 'o'],
      ['Mi Ausztrália fővárosa?', 'Canberra', ['Sydney', 'Melbourne', 'Perth'], 'Sydney a legnagyobb város, de nem főváros.', 'o'],
      ['Mi Kanada fővárosa?', 'Ottawa', ['Toronto', 'Montréal', 'Vancouver'], 'Ottawa a főváros.', 'o'],
      ['Mi Törökország fővárosa?', 'Ankara', ['Isztambul', 'Izmir', 'Antalya'], 'Isztambul nagyobb, de Ankara a főváros.', 'o'],
      ['Melyik a Naprendszer legforróbb bolygója?', 'A Vénusz', ['A Merkúr', 'A Mars', 'A Jupiter'], 'Sűrű légköre bent tartja a hőt.', 't'],
      ['Ki írta Az ember tragédiáját?', 'Madách Imre', ['Katona József', 'Vörösmarty Mihály', 'Mikszáth Kálmán'], 'Madách Imre drámai költeménye.', 'm'],
      ['Melyik a legkisebb prímszám?', '2', ['0', '1', '3'], 'Az 1 nem prím, a 2 az egyetlen páros prím.', 'e'],
      ['Hány lapja van a dodekaédernek?', '12', ['8', '10', '20'], 'Tizenkét szabályos ötszög határolja.', 'e'],
      ['Kb. hány csontja van egy felnőttnek?', '206', ['106', '156', '306'], 'Születéskor több van, sok összenő.', 't'],
      ['Melyik bolygó holdja a Titán?', 'A Szaturnuszé', ['A Jupiteré', 'A Marsé', 'Az Uránuszé'], 'A Titán a Szaturnusz legnagyobb holdja.', 't'],
      ['Melyik elem jele a K?', 'Kálium', ['Kalcium', 'Króm', 'Kobalt'], 'Kalcium: Ca, króm: Cr, kobalt: Co.', 't'],
      ['Mekkora kb. a fény sebessége?', '300 000 km/s', ['30 000 km/s', '3 000 km/s', '3 millió km/s'], 'Másodpercenként kb. hét és félszer érné körbe a Földet.', 't'],
      ['Ki tárta fel a C-vitamin titkát?', 'Szent-Györgyi Albert', ['Semmelweis Ignác', 'Bay Zoltán', 'Eötvös Loránd'], 'Szent-Györgyi Albert 1937-ben kapott Nobel-díjat.', 'o'],
      ['Melyik emlős rak tojást?', 'A kacsacsőrű emlős', ['A koala', 'A vombat', 'A lajhár'], 'A hangyászsünnel együtt kivétel.', 'a'],
      ['Hány részből áll a szarvasmarha gyomra?', '4', ['2', '3', '6'], 'Bendő, recés, százrétű, oltó.', 'a'],
      ['Melyik madár tud hátrafelé is repülni?', 'A kolibri', ['A fecske', 'A sólyom', 'A jégmadár'], 'Egy helyben lebegni is tud.', 'a'],
      ['Melyik gázból van a legtöbb a levegőben?', 'Nitrogénből', ['Oxigénből', 'Szén-dioxidból', 'Argonból'], 'Kb. 78% nitrogén, 21% oxigén.', 't'],
      ['Mi az ólom vegyjele?', 'Pb', ['Pt', 'Po', 'Pu'], 'Latinul plumbum.', 't'],
      ['Melyik évben járt először ember a Holdon?', '1969', ['1957', '1961', '1972'], 'Az Apollo–11 repülésén.', 't'],
      ['Kb. mennyi idő alatt ér ide a Nap fénye?', '8 perc', ['8 másodperc', '8 óra', '1 nap'], 'Kb. 150 millió kilométert tesz meg.', 't'],
      ['Mi a nyomaték mértékegysége?', 'Nm', ['N/m', 'W', 'Pa'], 'Erő szorozva erőkarral.', 't'],
      ['Mi a teljesítmény mértékegysége?', 'Watt', ['Joule', 'Newton', 'Pascal'], '1 W = 1 J/s', 't'],
      ['Kb. hány kilowatt egy lóerő?', '0,74', ['1,36', '0,5', '1,0'], '1 kW kb. 1,36 LE.', 't'],
      ['Hány szimfóniát fejezett be Beethoven?', '9', ['5', '12', '41'], 'A kilencedikben hangzik el az Örömóda.', 'z'],
      ['Ki szerezte A varázsfuvolát?', 'Mozart', ['Verdi', 'Haydn', 'Beethoven'], '1791-ben mutatták be Bécsben.', 'z'],
      ['Ki szerezte A kékszakállú herceg várát?', 'Bartók Béla', ['Kodály Zoltán', 'Erkel Ferenc', 'Liszt Ferenc'], 'Bartók egyetlen operája.', 'z'],
      ['Hány félhangból áll egy oktáv?', '12', ['7', '8', '10'], 'Hét fehér és öt fekete billentyű.', 'z'],
      ['Ki írta a Toldit?', 'Arany János', ['Petőfi Sándor', 'Vörösmarty Mihály', 'Kölcsey Ferenc'], '1846-ban írta.', 'm'],
      ['Ki írta a Szigeti veszedelmet?', 'Zrínyi Miklós', ['Balassi Bálint', 'Arany János', 'Katona József'], 'A dédapjáról, a szigetvári hősről szól.', 'm'],
      ['Ki írta az Egri csillagokat?', 'Gárdonyi Géza', ['Jókai Mór', 'Mikszáth Kálmán', 'Móricz Zsigmond'], 'Egerben is élt.', 'm'],
      ['Ki írta a Bánk bánt?', 'Katona József', ['Madách Imre', 'Vörösmarty Mihály', 'Örkény István'], 'Az operát Erkel Ferenc szerezte belőle.', 'm'],
      ['Ki írta az 1984 című regényt?', 'George Orwell', ['Aldous Huxley', 'Ray Bradbury', 'Ernest Hemingway'], 'Az Állatfarm is az övé.', 'm'],
      ['Mi Svájc fővárosa?', 'Bern', ['Zürich', 'Genf', 'Basel'], 'Zürich a legnagyobb város.', 'o'],
      ['Mi Új-Zéland fővárosa?', 'Wellington', ['Auckland', 'Christchurch', 'Canberra'], 'Auckland a legnagyobb város.', 'o'],
      ['Melyik évben adták át a Lánchidat?', '1849', ['1873', '1896', '1903'], 'Clark Ádám irányította az építését.', 'o'],
      ['Melyik évben egyesült Pest, Buda és Óbuda?', '1873', ['1848', '1867', '1896'], 'Így született meg Budapest.', 'o'],
      ['Melyik a legnagyobb területű ország?', 'Oroszország', ['Kanada', 'Kína', 'Egyesült Államok'], 'Kb. 17 millió négyzetkilométer.', 'o'],
      ['Mennyi 2 a tizediken?', '1024', ['1000', '512', '2048'], '512 · 2 = 1024', 'e'],
      ['Hány átlója van egy ötszögnek?', '5', ['4', '6', '10'], '5 · 2 : 2 = 5', 'e'],
      ['Melyik év az MMXXVI?', '2026', ['2024', '2016', '2006'], 'MM = 2000, XX = 20, VI = 6.', 'e'],
      ['Hány bit egy bájt?', '8', ['4', '10', '16'], 'Nyolc bit.', 'e']]
  };
  const GROUP = { 'gyümölcs': ['alma', 'körte', 'szilva', 'barack', 'málna', 'cseresznye'], 'zöldség': ['répa', 'káposzta', 'karalábé', 'retek', 'hagyma'], 'madár': ['gólya', 'veréb', 'cinege', 'fecske', 'bagoly', 'rigó'], 'emlős': ['róka', 'nyúl', 'őz', 'mókus', 'farkas', 'süni'], 'rovar': ['méh', 'hangya', 'lepke', 'katica', 'szúnyog', 'szöcske'], 'ruhadarab': ['sapka', 'kesztyű', 'sál', 'zokni', 'kabát'], 'hangszer': ['zongora', 'hegedű', 'gitár', 'furulya', 'dob', 'trombita'], 'jármű': ['busz', 'vonat', 'villamos', 'kerékpár', 'hajó'], 'bútor': ['asztal', 'szék', 'ágy', 'szekrény', 'polc'], 'tanszer': ['ceruza', 'radír', 'füzet', 'vonalzó', 'hegyező'], 'szín': ['piros', 'kék', 'zöld', 'sárga', 'lila'] };
  const HARDODD = [['hatszög', ['négyzet', 'téglalap', 'rombusz'], 'A többi négyszög.'], ['9', ['5', '7', '11'], 'A többi prímszám, a 9 = 3 · 3.'], ['cápa', ['bálna', 'delfin', 'fóka'], 'A cápa hal, a többi emlős.'], ['15', ['16', '25', '36'], 'A többi négyzetszám.'], ['Hold', ['Mars', 'Vénusz', 'Szaturnusz'], 'A többi bolygó.'], ['pók', ['méh', 'hangya', 'katica'], 'A pók nem rovar: nyolc lába van.'], ['Bécs', ['Szeged', 'Pécs', 'Győr'], 'A többi magyar város.'], ['denevér', ['fecske', 'gólya', 'veréb'], 'A denevér emlős, a többi madár.'], ['27', ['14', '32', '50'], 'A többi páros szám.'], ['Tisza', ['Balaton', 'Velencei-tó', 'Fertő tó'], 'A Tisza folyó, a többi tó.']];
  const LY = ['_uk', 'gó_a', 'kirá_', 'bago_', 'fo_ó', 'pá_a', 'ká_ha', 'sú_', 'mé_', 'he_', 'go_ó', 'szabá_', 'tava_', 'i_en', 'ga_'], LYW = { 'ga_': 'gally' }, J = ['va_', 'te_', 'ha_', 'fe_', 'sa_t', 'ba_usz', 'to_ás', 'ma_om', 'ola_', 'za_', '_ég', 'papagá_', 'í_', 'ka_ak'];
  LY.splice(LY.indexOf('ga_'), 1);
  function tudas(l) {
    const x = Math.random();
    if (l < 3 && x < .16) { const ly = Math.random() < .5, [a, b, h] = ly ? [LY, J, 'ly'] : [J, LY, 'j'], g = fresh(a, w => w); return pack(`Melyik szóba kell ${h.toUpperCase()}?`, g, some(b, 3), `${g.replace('_', h)}`); }
    if (l === 1 && x < .32) { const [a, b] = some(Object.keys(GROUP), 2), g = pick(GROUP[b]); return pack('Melyik a kakukktojás?', g, some(GROUP[a], 3), `${g[0].toUpperCase() + g.slice(1)}: ${b}, a többi ${a}.`); }
    if (l > 1 && x > .86) { const o = fresh(HARDODD, w => w[0]); return pack('Melyik a kakukktojás?', o[0], o[1], o[2]); }
    return fact(l);
  }
  // egy téma kérdése; ha a szinten kevés van belőle, az eggyel könnyebbekből is vesz
  function fact(l, topic) { let a = FACT[l]; if (topic) { a = a.filter(f => f[4] === topic); if (a.length < 12 && l > 1) a = [...a, ...FACT[l - 1].filter(f => f[4] === topic)]; } const f = fresh(a, w => w[0]); return pack(f[0], f[1], f[2], f[3]); }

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
  return { make: (kind, l, d) => kind.length === 1 ? fact(l, kind) : ({ logika, szam, tudas })[kind](l, d), seen, KINDS: ['logika', 'szam', 'tudas'], mix, FACT, HARDODD, GROUP, LY, J };
})();
if (typeof module !== 'undefined') module.exports = Quiz;

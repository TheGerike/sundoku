/* Jótett-kártyák: valódi, biztonságos kis feladatok gyerekeknek.
   [azonosító, fajta, cím, hogyan, miért, évszak, felnőttel?]  fajta: a állatok és kert, b bolygó, e emberek
   évszak: '' egész évben, különben t tél, v tavasz, n nyár, o ősz (több is lehet). Az azonosítók a mentésben vannak, ne változzanak. */
const DEEDS = [
  ['madarviz', 'a', 'Vizet a madaraknak', 'Tegyél ki egy lapos tálkában friss vizet az udvarra vagy az erkélyre.', 'Fagyban a madarak nehezen találnak ivóvizet.', 't', 0],
  ['madareteto', 'a', 'Madáretetés', 'Tegyetek ki sózatlan napraforgómagot. Kenyeret ne, az nem tesz jót nekik!', 'Ha télen elkezditek, etessétek őket végig, mert számítanak rátok.', 't', 1],
  ['avar', 'a', 'Sünikuckó', 'Hagyjatok a kert egy csendes sarkában egy kupac avart és gallyat.', 'A sünik ilyen kupacban alszanak téli álmot.', 'to', 1],
  ['nezzala', 'a', 'Nézz a kupac alá', 'Mielőtt bárki gallyat vagy avart égetne, vagy elvinné a kupacot, nézzétek meg, nem alszik-e benne süni.', 'A süni nem fut el, hanem összegömbölyödik.', 'tov', 1],
  ['madarles', 'a', 'Tízperces madárles', 'Figyeld az ablakból tíz percig a madarakat. Hányfélét látsz? Rajzold le az egyiket!', 'Amit megismerünk, arra jobban vigyázunk.', '', 0],
  ['mehitato', 'a', 'Méhitató', 'Tegyél ki lapos tálkában vizet, és rakj bele kavicsokat, hogy a méhek meg tudjanak állni rajta.', 'A méhek is szomjasak, és könnyen belefulladnak a mély vízbe.', 'vn', 0],
  ['viragmag', 'a', 'Virág a méheknek', 'Vessetek virágmagot cserépbe vagy a kertbe.', 'A méhek porozzák be a gyümölcsfák nagy részét.', 'v', 1],
  ['suniviz', 'a', 'Víz a süninek', 'Tegyél ki estére egy lapos tál vizet a kertbe. Tejet soha!', 'A tejtől a süni beteg lesz.', 'vno', 0],
  ['gondoz', 'a', 'Gazdinap', 'Gondoskodj ma te egy állatról vagy egy szobanövényről: etesd, itasd, locsold meg.', 'Egy élőlénynek minden nap szüksége van ránk.', '', 0],
  ['fuves', 'a', 'Vadvirágos sarok', 'Kérd meg a szüleidet, hogy a kert egy sarkát most ne nyírják le.', 'A magas fűben lepkék, bogarak és sünik laknak.', 'vn', 1],
  ['csap', 'b', 'Elzárt csap', 'Fogmosás közben zárd el a csapot, három napon át minden alkalommal.', 'Nyitott csapnál percenként több liter ivóvíz folyik el.', '', 0],
  ['lampa', 'b', 'Lámpaőr', 'Ma te vagy a lámpaőr: kapcsold le a villanyt, ahol senki sincs.', 'A legtisztább áram az, amit el sem használunk.', '', 0],
  ['tanyer', 'b', 'Üres tányér nap', 'Szedj ma keveset, és edd meg mind. Ha éhes vagy, szedj még!', 'Rengeteg jó étel végzi a kukában.', '', 0],
  ['maradek', 'b', 'Maradékmentő', 'Találjatok ki a tegnapi maradékból valami újat vacsorára.', 'Amit megeszünk, azt nem hiába termelték meg.', '', 1],
  ['szemet', 'b', 'Szemétvadász', 'Szedjetek össze egy zacskó szemetet séta közben, kesztyűben. Szúrós, éles dologhoz ne nyúlj!', 'Az eldobott műanyag nagyon sokáig megmarad a természetben.', '', 1],
  ['valogat', 'b', 'Szelektív mester', 'Válogasd szét ma a szemetet: papír, műanyag, üveg.', 'A papírból újra papír lehet, az üvegből újra üveg.', '', 0],
  ['gyalog', 'b', 'Gyalog megyünk', 'Egy rövid útra autó helyett menjetek gyalog vagy biciklivel.', 'Nincs füst, és jót tesz a szívednek is.', '', 1],
  ['javit', 'b', 'Megjavítom', 'Keress valami elromlottat vagy elszakadtat, és javítsátok meg, ahelyett hogy kidobnátok.', 'A megjavított dolog helyett nem kell újat gyártani.', '', 1],
  ['palack', 'b', 'Vigyük vissza', 'Gyűjtsétek össze és vigyétek vissza a betétdíjas palackokat.', 'Az üres palack nyersanyag, nem szemét.', '', 1],
  ['rajzpapir', 'b', 'A papír másik oldala', 'Rajzolj ma olyan papírra, aminek az egyik oldala már használt.', 'Kevesebb papírhoz kevesebb fa kell.', '', 0],
  ['zoldnap', 'b', 'Zöldségvacsora', 'Segíts összeállítani egy finom vacsorát, amelyben a zöldség a főszereplő.', 'Zöldséget termeszteni kevesebb vízzel és földdel lehet, mint húst.', '', 1],
  ['pulcsi', 'b', 'Pulcsinap', 'Ha fázol, először vegyél fel egy pulcsit, és csak utána kérd, hogy tekerjék feljebb a fűtést.', 'Egy fok is számít a fűtésnél.', 't', 0],
  ['koszonom', 'e', 'Köszönöm-cetli', 'Írj vagy rajzolj egy köszönő cetlit valakinek, aki sokat segít neked.', 'Sokan ritkán hallják, hogy köszönjük.', '', 0],
  ['nagyszulo', 'e', 'Hívd fel!', 'Hívj fel egy nagyszülőt vagy rokont, és kérdezd meg, mit játszott gyerekkorában.', 'Egy telefon egész napra felvidíthat valakit.', '', 0],
  ['felolvas', 'e', 'Mesemondó', 'Olvass fel egy mesét valakinek a családban.', 'Annak is jó, aki olvas, és annak is, aki hallgatja.', '', 0],
  ['jatek', 'e', 'Továbbadom', 'Válassz ki egy játékot vagy könyvet, amit már nem használsz, és adjátok oda valakinek, aki örülne neki.', 'Ami neked már régi, másnak új kincs.', '', 1],
  ['segit', 'e', 'Titkos segítő', 'Csinálj meg egy házimunkát úgy, hogy senki sem kért rá.', 'Meglepetést szerezni jó érzés.', '', 0],
  ['bok', 'e', 'Három kedves mondat', 'Mondj ma három embernek valami kedveset, amit komolyan is gondolsz.', 'Egy jó szó nem kerül semmibe, mégis sokat ér.', '', 0],
  ['bevonas', 'e', 'Gyere, játssz velünk!', 'Hívj be a játékba valakit, aki egyedül van.', 'Mindenki emlékszik arra, aki odahívta.', '', 0],
  ['teritek', 'e', 'Asztalfőnök', 'Teríts meg ma vacsorához, és a végén segíts leszedni.', 'Együtt gyorsabb, és marad idő játszani.', '', 0],
  ['kepernyo', 'e', 'Képernyő nélkül', 'Tegyétek le egy órára az összes telefont, és társasozzatok vagy beszélgessetek.', 'Ezt a játékot is! A sünik megvárnak.', '', 1],
  ['szomszed', 'e', 'Kedves szomszéd', 'Vigyetek át valami apróságot egy szomszédnak: egy rajzot, egy szelet sütit.', 'Jó tudni, hogy van a közelben valaki.', '', 1],
  ['bocsanat', 'e', 'Békekötés', 'Ha összevesztél valakivel, lépj te először, és béküljetek ki.', 'Elsőnek bocsánatot kérni bátorság.', '', 0],
  ['tanitok', 'e', 'Megtanítom', 'Taníts meg valakinek valamit, amit te már tudsz. Akár a Sündokut!', 'Aki tanít, maga is jobban megérti.', '', 0]
];
const Deeds = (() => {
  const day = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  const week = s => Math.floor((day(s) + 3) / 7);   // hétfőtől vasárnapig
  const season = s => 'ttvvvnnnooot'[+s.split('-')[1] - 1];
  // a hét három lapja: fajtánként egy, mindenkinek ugyanaz; az évszakhoz illik. A hét hétfője dönti el az évszakot.
  function cards(s) {
    const w = week(s), mon = new Date((w * 7 - 3) * 864e5).toISOString().slice(0, 10), se = season(mon);
    return ['a', 'b', 'e'].map((k, i) => { const l = DEEDS.filter(d => d[1] === k && (!d[5] || d[5].includes(se))); return l[(w + i * 3) % l.length]; });
  }
  return { week, season, cards, get: id => DEEDS.find(d => d[0] === id) };
})();
if (typeof module !== 'undefined') module.exports = { DEEDS, Deeds };

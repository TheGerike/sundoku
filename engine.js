/* Sündoku – pályalogika. Ugyanez a kód osztályozza a pályákat és ez adja a segítséget játék közben.
   Egy pálya: n×n-es tömb, minden kocka értéke az ágyás sorszáma (0..n-1).
   Alma: a kockáján nem ülhet süni, de a négy oldalszomszédja egyikén pontosan egy ül.
   Útjelző: a nyíl irányában, a tábla széléig pontosan egy süni ül. Irány: 0 fel, 1 jobbra, 2 le, 3 balra.
   Kavics: a körülötte lévő nyolc kockán pontosan annyi süni ül, amennyi rajta áll. Jelek kockájára nem ülhet süni.
   A függvények C paramétere: { apples: [kocka], signs: [[kocka, irány]], stones: [[kocka, szám]] }. */
const Engine = (() => {
  const near = (n, a, b) => Math.abs((a / n | 0) - (b / n | 0)) <= 1 && Math.abs(a % n - b % n) <= 1;

  // Pálya előkészítése: sorok, oszlopok, ágyások, és hogy egy süni mely kockákat zárja ki.
  const beside = (n, c) => [c >= n ? c - n : -1, c < n * n - n ? c + n : -1, c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1].filter(x => x >= 0);
  const NONE = { apples: [], signs: [], stones: [] };
  const items = C => [...(C.apples || []), ...(C.signs || []).map(x => x[0]), ...(C.stones || []).map(x => x[0])];
  const ray = (n, c, d) => { const o = []; let y = c / n | 0, x = c % n; for (;;) { y += [-1, 0, 1, 0][d]; x += [0, 1, 0, -1][d]; if (y < 0 || x < 0 || y >= n || x >= n) return o; o.push(y * n + x); } };
  const around = (n, c) => { const o = []; for (let k = 0; k < n * n; k++) if (k !== c && near(n, c, k)) o.push(k); return o; };
  function prep(n, reg, C = NONE) {
    const its = items(C), free = l => l.filter(c => !its.includes(c));
    const N = n * n, units = [];
    for (let i = 0; i < n; i++) units.push({ kind: 'row', i, cells: [] });
    for (let i = 0; i < n; i++) units.push({ kind: 'col', i, cells: [] });
    for (let i = 0; i < n; i++) units.push({ kind: 'reg', i, cells: [] });
    for (let c = 0; c < N; c++) {
      units[c / n | 0].cells.push(c); units[n + c % n].cells.push(c); units[2 * n + reg[c]].cells.push(c);
    }
    (C.apples || []).forEach(a => units.push({ kind: 'apple', i: a, cells: free(beside(n, a)) }));
    (C.signs || []).forEach(([c, d]) => units.push({ kind: 'sign', i: c, dir: d, cells: free(ray(n, c, d)) }));
    const stones = (C.stones || []).map(([c, k]) => ({ kind: 'stone', i: c, k, cells: free(around(n, c)) }));
    const sees = [];
    for (let a = 0; a < N; a++) {
      const s = new Uint8Array(N);
      for (let b = 0; b < N; b++) if (a !== b && ((a / n | 0) === (b / n | 0) || a % n === b % n || reg[a] === reg[b] || near(n, a, b))) s[b] = 1;
      sees.push(s);
    }
    return { n, N, reg, units, sees, stones, items: its };
  }

  // Összes megoldás keresése (legfeljebb max darab). Egy megoldás: soronként az oszlop.
  function solve(n, reg, max = 2, C = NONE) {
    const out = [], cur = [], its = items(C), on = c => cur[c / n | 0] === c % n;
    const one = [...(C.apples || []).map(a => beside(n, a)), ...(C.signs || []).map(([c, d]) => ray(n, c, d))], cnt = (C.stones || []).map(([c, k]) => [around(n, c), k]);
    (function go(r, cols, regs, prev) {
      if (r === n) { if (one.every(b => b.some(on)) && cnt.every(([b, k]) => b.filter(on).length === k)) out.push(cur.slice()); return; }
      for (let c = 0; c < n && out.length < max; c++) {
        if (cols >> c & 1 || Math.abs(c - prev) < 2 || its.includes(r * n + c)) continue;
        const g = reg[r * n + c]; if (regs >> g & 1) continue;
        cur[r] = c; go(r + 1, cols | 1 << c, regs | 1 << g, c);
      }
    })(0, 0, 0, -9);
    return out;
  }

  const combos = (arr, k) => k === 0 ? [[]] : arr.flatMap((x, i) => combos(arr.slice(i + 1), k - 1).map(r => [x, ...r]));

  /* A következő legegyszerűbb emberi lépés.
     cand[c]=1: ide még kerülhet süni; put: a már letett sünik.
     Visszaad: {type, place|elim, cause, unit(s)} vagy null. */
  function step(P, cand, put, maxType = 5) {
    const { n, N, reg, units, sees, stones } = P;
    const done = u => put.some(c => u.cells.includes(c));
    const open = units.filter(u => !done(u));
    const cs = new Map(open.map(u => [u, u.cells.filter(c => cand[c])]));
    const regsFirst = [...open.filter(u => u.kind === 'apple' || u.kind === 'sign'), ...open.filter(u => u.kind === 'reg'), ...open.filter(u => u.kind === 'row' || u.kind === 'col')];
    // 1. egyetlen hely maradt
    for (const u of regsFirst) if (cs.get(u).length === 1) return { type: 1, place: cs.get(u)[0], cause: u.cells, unit: u };
    if (maxType < 2) return null;
    // 2. az ágyás egy sorba/oszlopba szorult, vagy a sor/oszlop egy ágyásba
    for (const u of regsFirst) {
      const k = cs.get(u); if (!k.length) continue;
      for (const v of open) {
        const clue = x => x.kind === 'apple' || x.kind === 'sign';
        if (v === u || !(clue(u) || clue(v)) && (v.kind === u.kind || (u.kind !== 'reg' && v.kind !== 'reg'))) continue;
        if (!k.every(c => v.cells.includes(c))) continue;
        const elim = cs.get(v).filter(c => !k.includes(c));
        if (elim.length) return { type: 2, elim, cause: k, unit: u, into: v };
      }
    }
    if (maxType < 3) return null;
    // 3/a. kavicsok: hogyan férhet el körülöttük a hiányzó süni?
    for (const s of stones) {
      const c = s.cells.filter(x => cand[x]), need = s.k - s.cells.filter(x => put.includes(x)).length; if (!c.length) continue;
      const base = { type: 3, stone: s, need, cause: c };
      if (need === 0) return { ...base, elim: c, why: 'full' };
      if (need < 0) continue;
      const ways = combos(c, need).filter(w => w.every((a, i) => w.slice(i + 1).every(b => !sees[a][b]))); if (!ways.length) continue;
      const must = c.find(x => ways.every(w => w.includes(x))); if (must !== undefined) return { ...base, place: must, why: 'must' };
      const no = c.filter(x => !ways.some(w => w.includes(x))); if (no.length) return { ...base, elim: no, why: 'fit' };
      if (ways.length > 3) continue;
      const out = []; for (let x = 0; x < N; x++) if (cand[x] && !c.includes(x) && ways.every(w => w.some(a => sees[a][x]))) out.push(x);
      if (out.length) return { ...base, elim: out, why: 'seen' };
    }
    // 3. ha ide ülne süni, valakinek nem maradna hely (a legkevesebb helyet használó magyarázat az első)
    for (const u of regsFirst.slice().sort((a, b) => cs.get(a).length - cs.get(b).length)) {
      const k = cs.get(u); if (!k.length || k.length > 6) continue;
      const elim = [];
      for (let c = 0; c < N; c++) if (cand[c] && !k.includes(c) && k.every(d => sees[c][d])) elim.push(c);
      if (elim.length) return { type: 3, elim, cause: k, unit: u };
    }
    // 4–5. két (három) ágyás osztozik két (három) soron, és fordítva
    for (let k = 2; k <= 3 && k + 2 <= maxType; k++) for (const kind of ['row', 'col']) {
      const R = open.filter(u => u.kind === 'reg'), L = open.filter(u => u.kind === kind);
      const line = c => kind === 'row' ? c / n | 0 : c % n;
      if (R.length <= k) continue;
      for (const set of combos(R, k)) {
        const cells = set.flatMap(u => cs.get(u)), ls = new Set(cells.map(line));
        if (ls.size !== k) continue;
        const elim = L.filter(l => ls.has(l.i)).flatMap(l => cs.get(l)).filter(c => !cells.includes(c));
        if (elim.length) return { type: k + 2, elim, cause: cells, set, lines: kind, lineIdx: [...ls] };
      }
      for (const set of combos(L, k)) {
        const cells = set.flatMap(u => cs.get(u)), rs = new Set(cells.map(c => reg[c]));
        if (rs.size !== k) continue;
        const elim = R.filter(r => rs.has(r.i)).flatMap(r => cs.get(r)).filter(c => !cells.includes(c));
        if (elim.length) return { type: k + 2, elim, cause: cells, set, lines: kind, regs: [...rs] };
      }
    }
    return null;
  }

  const WEIGHT = [0, 1, 2, 3, 7, 12];
  // Végigoldja a pályát emberi lépésekkel. null, ha tippelni kellene.
  function grade(n, reg, maxType = 5, C = NONE) {
    const P = prep(n, reg, C), cand = new Uint8Array(n * n).fill(1), put = []; P.items.forEach(a => cand[a] = 0);
    let top = 0, score = 0; const cnt = [0, 0, 0, 0, 0, 0];
    while (put.length < n) {
      const s = step(P, cand, put, maxType); if (!s) return null;
      top = Math.max(top, s.type); score += WEIGHT[s.type]; cnt[s.type]++;
      if (s.place !== undefined) { put.push(s.place); for (let c = 0; c < P.N; c++) if (P.sees[s.place][c] || c === s.place) cand[c] = 0; }
      else s.elim.forEach(c => cand[c] = 0);
    }
    return { top, score, cnt, put };
  }

  // 8 tükrözés/forgatás
  function turn(n, reg, t) {
    const out = new Array(n * n);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      let a = r, b = c; if (t & 1) b = n - 1 - b; if (t & 2) a = n - 1 - a; if (t & 4) [a, b] = [b, a];
      out[r * n + c] = reg[a * n + b];
    }
    return out;
  }
  // 'aabb…' vagy jelekkel: 'aabb…|5,12' (almák) vagy 'aabb…|a5,12;j20>1,33>2;k14=2' (alma, útjelző>irány, kavics=szám)
  const parse = t => {
    const [s, m] = t.split('|'), L = { n: Math.sqrt(s.length), reg: [...s].map(ch => ch.charCodeAt(0) - 97), apples: [], signs: [], stones: [] };
    for (const p of m ? m.split(';') : []) { if (/^\d/.test(p)) L.apples = p.split(',').map(Number); else { const l = p.slice(1).split(','); if (p[0] === 'a') L.apples = l.map(Number); if (p[0] === 'j') L.signs = l.map(x => x.split('>').map(Number)); if (p[0] === 'k') L.stones = l.map(x => x.split('=').map(Number)); } }
    return L;
  };
  // egy egész pálya tükrözése/forgatása a jelekkel együtt
  function turnAll(L, t) {
    const { n } = L, to = turn(n, Array.from({ length: n * n }, (_, i) => i), t), at = []; to.forEach((old, now) => at[old] = now);
    const dir = ([c, d]) => { const x = at[c], y = at[ray(n, c, d)[0]]; return [x, y === x - n ? 0 : y === x + 1 ? 1 : y === x + n ? 2 : 3]; };
    return { n, reg: turn(n, L.reg, t), apples: L.apples.map(c => at[c]), signs: L.signs.map(dir), stones: L.stones.map(([c, k]) => [at[c], k]) };
  }
  return { near, prep, solve, step, grade, turn, turnAll, parse, beside, ray, around };
})();
if (typeof module !== 'undefined') module.exports = Engine;

/* Sündoku – pályalogika. Ugyanez a kód osztályozza a pályákat és ez adja a segítséget játék közben.
   Egy pálya: n×n-es tömb, minden kocka értéke az ágyás sorszáma (0..n-1).
   Alma: a kockáján nem ülhet süni, de a négy oldalszomszédja egyikén pontosan egy ül. */
const Engine = (() => {
  const near = (n, a, b) => Math.abs((a / n | 0) - (b / n | 0)) <= 1 && Math.abs(a % n - b % n) <= 1;

  // Pálya előkészítése: sorok, oszlopok, ágyások, és hogy egy süni mely kockákat zárja ki.
  const beside = (n, c) => [c >= n ? c - n : -1, c < n * n - n ? c + n : -1, c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1].filter(x => x >= 0);
  function prep(n, reg, apples = []) {
    const N = n * n, units = [];
    for (let i = 0; i < n; i++) units.push({ kind: 'row', i, cells: [] });
    for (let i = 0; i < n; i++) units.push({ kind: 'col', i, cells: [] });
    for (let i = 0; i < n; i++) units.push({ kind: 'reg', i, cells: [] });
    for (let c = 0; c < N; c++) {
      units[c / n | 0].cells.push(c); units[n + c % n].cells.push(c); units[2 * n + reg[c]].cells.push(c);
    }
    apples.forEach(a => units.push({ kind: 'apple', i: a, cells: beside(n, a).filter(c => !apples.includes(c)) }));
    const sees = [];
    for (let a = 0; a < N; a++) {
      const s = new Uint8Array(N);
      for (let b = 0; b < N; b++) if (a !== b && ((a / n | 0) === (b / n | 0) || a % n === b % n || reg[a] === reg[b] || near(n, a, b))) s[b] = 1;
      sees.push(s);
    }
    return { n, N, reg, units, sees, apples };
  }

  // Összes megoldás keresése (legfeljebb max darab). Egy megoldás: soronként az oszlop.
  function solve(n, reg, max = 2, apples = []) {
    const out = [], cur = [], near4 = apples.map(a => beside(n, a));
    (function go(r, cols, regs, prev) {
      if (r === n) { if (near4.every(b => b.some(c => cur[c / n | 0] === c % n))) out.push(cur.slice()); return; }
      for (let c = 0; c < n && out.length < max; c++) {
        if (cols >> c & 1 || Math.abs(c - prev) < 2 || apples.includes(r * n + c)) continue;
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
    const { n, N, reg, units, sees } = P;
    const done = u => put.some(c => u.cells.includes(c));
    const open = units.filter(u => !done(u));
    const cs = new Map(open.map(u => [u, u.cells.filter(c => cand[c])]));
    const regsFirst = [...open.filter(u => u.kind === 'apple'), ...open.filter(u => u.kind === 'reg'), ...open.filter(u => u.kind === 'row' || u.kind === 'col')];
    // 1. egyetlen hely maradt
    for (const u of regsFirst) if (cs.get(u).length === 1) return { type: 1, place: cs.get(u)[0], cause: u.cells, unit: u };
    if (maxType < 2) return null;
    // 2. az ágyás egy sorba/oszlopba szorult, vagy a sor/oszlop egy ágyásba
    for (const u of regsFirst) {
      const k = cs.get(u); if (!k.length) continue;
      for (const v of open) {
        if (v === u || !(u.kind === 'apple' || v.kind === 'apple') && (v.kind === u.kind || (u.kind !== 'reg' && v.kind !== 'reg'))) continue;
        if (!k.every(c => v.cells.includes(c))) continue;
        const elim = cs.get(v).filter(c => !k.includes(c));
        if (elim.length) return { type: 2, elim, cause: k, unit: u, into: v };
      }
    }
    if (maxType < 3) return null;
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
  function grade(n, reg, maxType = 5, apples = []) {
    const P = prep(n, reg, apples), cand = new Uint8Array(n * n).fill(1), put = []; apples.forEach(a => cand[a] = 0);
    let top = 0, score = 0; const cnt = [0, 0, 0, 0, 0, 0];
    while (put.length < n) {
      const s = step(P, cand, put, maxType); if (!s) return null;
      top = Math.max(top, s.type); score += WEIGHT[s.type]; cnt[s.type]++;
      if (s.type === 1) { put.push(s.place); for (let c = 0; c < P.N; c++) if (P.sees[s.place][c] || c === s.place) cand[c] = 0; }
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
  // 'aabb…' vagy almákkal: 'aabb…|5,12'
  const parse = t => { const [s, a] = t.split('|'); return { n: Math.sqrt(s.length), reg: [...s].map(ch => ch.charCodeAt(0) - 97), apples: a ? a.split(',').map(Number) : [] }; };
  return { near, prep, solve, step, grade, turn, parse };
})();
if (typeof module !== 'undefined') module.exports = Engine;

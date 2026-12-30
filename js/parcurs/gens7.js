/* ============================================================
   Parcurs: generatoare pentru tema 12 a clasei a 7-a, Operații cu mulțimi (ordinea și noțiunile din manual, exerciții proprii).
   Se adaugă în același obiect G din gens.js. În texte: ⟨1, 2⟩ = o mulțime, ∣ = „astfel încât”.
   Tipuri cu desen (visuals.js, inter.js):
     venn {q, op, a, m, b, target: [0 doar A, 1 amândouă, 2 doar B], ans}
     cart {q, A, B, cond, target: ['linie,coloană'], ans}
   Câmpurile sets, op, desc, cond sunt pentru scripts/check-parcurs.mjs, care recalculează răspunsul separat.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? (require('./gens.js'), require('./gens2.js'), require('./gens3.js'), require('./gens4.js'), require('./gens5.js'), require('./gens6.js')) : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, F = PM.F;
  var asc = function (L) { return L.slice().sort(function (x, y) { return x - y; }); };
  var S = function (L) { return L.length ? '⟨' + L.join(', ') + '⟩' : '∅'; };
  var has = function (L, x) { return L.indexOf(x) >= 0; };
  var I = function (n) { return (n < 0 ? '−' : '') + Math.abs(n); };
  var elem = function (n) { return PM.pl(n, 'element', 'elemente'); };
  var OPS = { 'A ∪ B': [0, 1, 2], 'A ∩ B': [1], 'A \\ B': [0], 'B \\ A': [2] };
  var SAY = { 'A ∪ B': 'toate elementele, luate o singură dată', 'A ∩ B': 'elementele care sunt și în A, și în B', 'A \\ B': 'elementele din A care nu sunt în B', 'B \\ A': 'elementele din B care nu sunt în A' };
  var HINT = { 'A ∪ B': 'Reuniunea adună tot, fără repetări.', 'A ∩ B': 'Caută numerele care apar în ambele mulțimi.', 'A \\ B': 'Pornește de la A și taie ce este și în B.', 'B \\ A': 'Pornește de la B și taie ce este și în A.' };
  /* două mulțimi cu parte comună */
  function pair(R, lvl) {
    var max = tier(lvl, 9, 12, 15), L = [], n = [R.int(1, 3), R.int(1, tier(lvl, 2, 3, 3)), R.int(1, 3)]; while (L.length < n[0] + n[1] + n[2]) { var x = R.int(1, max); if (!has(L, x)) L.push(x); }
    var a = asc(L.slice(0, n[0])), m = asc(L.slice(n[0], n[0] + n[1])), b = asc(L.slice(n[0] + n[1])), P = [a, m, b];
    return { a: a, m: m, b: b, A: asc(a.concat(m)), B: asc(m.concat(b)), op: function (o) { return asc([].concat.apply([], OPS[o].map(function (i) { return P[i]; }))); } };
  }
  var both = function (p) { return 'A = ' + S(p.A) + ' și B = ' + S(p.B); };
  function listWrongs(right, L) { var o = [], k = function (x) { return asc(x).join(); }; L.forEach(function (x) { if (k(x) !== k(right) && !o.some(function (y) { return k(y) === k(x); })) o.push(x); }); return o; }
  var divs = function (n) { var o = []; for (var i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };

  /* ================= 12.1 Elemente, submulțimi, cardinal ================= */
  G.setRel = function (R, lvl) {
    var p = pair(R, 1), A = p.A.length > 2 ? p.A : asc(p.A.concat([16, 17]).slice(0, 4)), out = R.pick([18, 19, 20]), x = R.pick(A), two = asc(R.shuffle(A).slice(0, 2));
    var T = [x + ' ∈ A', out + ' ∉ A', S(two) + ' ⊂ A', '∅ ⊂ A'], W = [out + ' ∈ A', x + ' ∉ A', S([two[0], out]) + ' ⊂ A', S([out]) + ' ⊂ A'];
    var k = R.int(0, lvl === 0 ? 1 : 3), Y = [x + ' este în lista lui A, deci ' + x + ' ∈ A.', out + ' nu este în lista lui A, deci ' + out + ' ∉ A.', 'Ambele elemente din ' + S(two) + ' sunt în A, deci este o submulțime.', 'Mulțimea vidă, ∅, este submulțime a oricărei mulțimi.'];
    return mcS(R, 'Fie A = ' + S(A) + '. Care afirmație este adevărată?', T[k], R.shuffle(W), { kind: 'setrel', sets: { A: A }, why: Y[k] + ' Numărul ' + out + ' nu este în A.', hint: 'Caută fiecare număr în lista lui A.' });
  };
  var WORDS = ['MATEMATICA', 'RADICAL', 'PARALELA', 'NUMERE', 'BANANA', 'TABLA', 'LECTIE', 'MULTIME'];
  function describe(R, lvl) {
    var k = R.int(0, tier(lvl, 1, 2, 3)), n, a, L;
    if (k === 0) { n = R.int(3, 7); var le = R.bool(); L = []; for (a = 0; le ? a <= n : a < n; a++) L.push(a); return { t: 'A = ⟨x ∈ ℕ ∣ x ' + (le ? '≤ ' : '< ') + n + '⟩', L: L, d: { set: 'ℕ', cond: 'x ' + (le ? '≤ ' : '< ') + n }, tip: 'Numerele naturale încep cu 0.' + (le ? '' : ' Numărul ' + n + ' nu intră.') }; }
    if (k === 1) { n = R.pick(lvl === 0 ? [6, 8, 10, 15] : [12, 16, 18, 20, 28]); return { t: 'A este mulțimea divizorilor naturali ai lui ' + n, L: divs(n), d: { div: n }, tip: 'Divizorii vin în perechi: 1 cu ' + n + ', ' + divs(n)[1] + ' cu ' + n / divs(n)[1] + ' și tot așa.' }; }
    if (k === 2) { a = -R.int(1, 4); n = R.int(1, 4); L = []; for (var i = a; i < n; i++) L.push(i); return { t: 'A = ⟨x ∈ ℤ ∣ ' + I(a) + ' ≤ x < ' + n + '⟩', L: L, d: { set: 'ℤ', cond: I(a) + ' ≤ x < ' + n }, tip: I(a) + ' intră, ' + n + ' nu intră.' }; }
    var w = R.pick(WORDS); L = w.split('').filter(function (c, i, z) { return z.indexOf(c) === i; }); return { t: 'A este mulțimea literelor din cuvântul ' + w, L: L, d: { word: w }, tip: 'O literă care se repetă se scrie o singură dată.' };
  }
  G.setCard = function (R, lvl) {
    var x = describe(R, lvl), n = x.L.length;
    return { t: 'num', kind: 'setcard', desc: x.d, q: x.t + '. Cât este card\u00a0A?', a: F(n), form: 'int', why: 'Cardinalul este numărul de elemente. A = ' + S(x.L.map(function (y) { return typeof y === 'number' ? I(y) : y; })) + ', deci are ' + elem(n) + '. ' + x.tip, hint: 'Scrie elementele unul câte unul, apoi numără-le.' };
  };
  G.setDesc = function (R, lvl) {
    var x; do { x = describe(R, lvl); } while (x.d.word); var L = x.L, W = [];
    if (x.d.div) W = [L.filter(function (y) { return y !== 1; }), L.filter(function (y) { return y !== x.d.div; }), L.slice(1, -1), L.concat([2 * x.d.div])]; else W = [L.slice(1), L.concat([L[L.length - 1] + 1]), L.slice(1).concat([L[L.length - 1] + 1]), L.slice(0, -1)];
    return mcS(R, x.t + '. Care sunt elementele ei?', S(L.map(I)), listWrongs(L, W).slice(0, 3).map(function (z) { return S(z.map(I)); }), { kind: 'setdesc', desc: x.d, why: 'A = ' + S(L.map(I)) + '. ' + x.tip, hint: 'Verifică cu grijă primul și ultimul număr.' });
  };
  G.subMulti = function (R, lvl) {
    var p; do { p = pair(R, 1); } while (p.A.length < 4); var A = p.A.slice(0, 5), o = [18, 19], sub = function (k) { return asc(R.shuffle(A).slice(0, k)); }, opts = [], good = [], seen = {}, add = function (L, g) { var t = S(L); if (seen[t]) return; seen[t] = 1; opts.push(t); good.push(g); };
    add(sub(2), 1); add(lvl === 0 ? sub(1) : R.pick([[], A]), 1); add(asc(sub(2).concat([o[0]])), 0); add(asc(sub(1).concat([o[1]])), 0); if (lvl > 0) add(sub(3), 1);
    var ix = R.shuffle(opts.map(function (_, i) { return i; }));
    return { t: 'multi', kind: 'subset', sets: { A: A }, q: 'Fie A = ' + S(A) + '. Care sunt submulțimi ale lui A?', opts: ix.map(function (i) { return opts[i]; }), ans: ix.map(function (i, k) { return good[i] ? k : -1; }).filter(function (k) { return k >= 0; }), why: 'O submulțime are doar elemente din A. Și ∅, și A sunt submulțimi ale lui A. Numerele 18 și 19 nu sunt în A.', hint: 'Dacă găsești un singur număr care nu este în A, nu este submulțime.' };
  };

  /* ================= 12.2 Reuniunea și intersecția, 12.3 Diferența ================= */
  function opMc(R, lvl, ops) {
    var p = pair(R, lvl), o = R.pick(ops), r = p.op(o), W = listWrongs(r, [p.op('A ∪ B'), p.op('A ∩ B'), p.op('A \\ B'), p.op('B \\ A'), p.A, p.B]);
    W = R.shuffle(W.slice(0, 4)).slice(0, 3);
    return mcS(R, 'Fie ' + both(p) + '. Cât este ' + o + '?', S(r), W.map(S), { kind: 'setop', sets: { A: p.A, B: p.B }, op: o, why: o + ' cuprinde ' + SAY[o] + ': ' + o + ' = ' + S(r) + '.', hint: HINT[o] });
  }
  G.setUI = function (R, lvl) { return opMc(R, lvl, ['A ∪ B', 'A ∩ B']); };
  G.setDif = function (R, lvl) { return opMc(R, lvl, ['A \\ B', 'B \\ A']); };
  function opVenn(R, lvl, ops) {
    var p = pair(R, lvl), o = R.pick(ops);
    return { t: 'venn', op: o, q: R.pick(['Colorează ' + o + '.', 'Atinge părțile care formează ' + o + '.']), a: p.a, m: p.m, b: p.b, target: OPS[o].slice(), ans: o + ' = ' + S(p.op(o)), why: o + ' cuprinde ' + SAY[o] + '.', hint: HINT[o] };
  }
  G.vennUI = function (R, lvl) { return opVenn(R, lvl, ['A ∪ B', 'A ∩ B']); };
  G.vennDif = function (R, lvl) { return opVenn(R, lvl, ['A \\ B', 'B \\ A']); };
  function opMulti(R, lvl, ops) {
    var p, o, r, L; do { p = pair(R, lvl); o = R.pick(ops); r = p.op(o); L = R.shuffle(p.a.concat(p.m, p.b)); } while (r.length > 5 || L.length < 4 || L.length > 6 || (o === 'A ∪ B'));
    var a = []; L.forEach(function (x, i) { if (has(r, x)) a.push(i); });
    return { t: 'multi', kind: 'setel', sets: { A: p.A, B: p.B }, op: o, q: 'Fie ' + both(p) + '. Alege toate elementele lui ' + o + '.', opts: L.map(String), ans: a, why: o + ' cuprinde ' + SAY[o] + ': ' + S(r) + '.', hint: HINT[o] };
  }
  G.setElInt = function (R, lvl) { return opMulti(R, lvl, ['A ∩ B']); };
  G.setElDif = function (R, lvl) { return opMulti(R, lvl, ['A \\ B', 'B \\ A']); };
  G.setWhere = function (R, lvl) {
    var p; do { p = pair(R, lvl); } while (p.a.length < 2 || p.b.length < 2 || p.m.length < 1 || p.a.length + p.b.length + p.m.length > 7);
    var it = []; [p.a, p.m, p.b].forEach(function (L, b) { L.forEach(function (x) { it.push({ t: String(x), b: b }); }); });
    return { t: 'bins', kind: 'where', sets: { A: p.A, B: p.B }, q: 'Fie ' + both(p) + '. Unde merge fiecare număr?', bins: [{ l: 'A \\ B', s: 'doar în A' }, { l: 'A ∩ B', s: 'în amândouă' }, { l: 'B \\ A', s: 'doar în B' }], items: R.shuffle(it), why: 'A ∩ B = ' + S(p.m) + '. A \\ B = ' + S(p.a) + '. B \\ A = ' + S(p.b) + '.', hint: 'Caută întâi numerele care apar în ambele mulțimi.' };
  };
  G.setBug = function (R, lvl) {
    var p; do { p = pair(R, 0); } while (p.a.length === p.m.length || p.a.length < 2); var k = R.int(0, 1);
    return { t: 'bug', q: 'Fie ' + both(p) + '. Care linie conține greșeala?', kind: 'setbug', sets: { A: p.A, B: p.B }, lines: k ? ['A ∪ B = ' + S(p.op('A ∪ B')), 'A ∩ B = ' + S(p.m), 'A \\ B = ' + S(p.b)] : ['A ∪ B = ' + S(p.op('A ∪ B')), 'A ∩ B = ' + S(p.a), 'A \\ B = ' + S(p.a)], bad: k ? 2 : 1, why: k ? 'În A \\ B rămân elementele din A care nu sunt în B: A \\ B = ' + S(p.a) + '. Ordinea contează.' : 'În A ∩ B sunt doar elementele comune: A ∩ B = ' + S(p.m) + '.', hint: 'Verifică pe rând fiecare operație.' };
  };
  G.divSets = function (R, lvl) {
    var t = R.pick(lvl === 2 ? [[12, 18], [18, 24], [20, 30], [16, 24]] : [[6, 8], [6, 9], [8, 12], [10, 15], [9, 12]]), A = divs(t[0]), B = divs(t[1]), M = A.filter(function (x) { return has(B, x); }), only = A.filter(function (x) { return !has(B, x); }), U = asc(A.concat(B.filter(function (x) { return !has(A, x); })));
    var o = lvl === 0 ? 'A ∩ B' : R.pick(['A ∩ B', 'A \\ B']), r = o === 'A ∩ B' ? M : only, W = listWrongs(r, [M, only, M.slice(1), U, A]).slice(0, 3);
    return mcS(R, 'A este mulțimea divizorilor naturali ai lui ' + t[0] + ', iar B a divizorilor naturali ai lui ' + t[1] + '. Cât este ' + o + '?', S(r), W.map(S), { kind: 'setop', sets: { A: A, B: B }, op: o, divs: t, why: 'A = ' + S(A) + ' și B = ' + S(B) + ', deci ' + o + ' = ' + S(r) + '.' + (o === 'A ∩ B' ? ' Cel mai mare element comun, ' + M[M.length - 1] + ', este cel mai mare divizor comun.' : ''), hint: 'Scrie întâi divizorii fiecărui număr.' });
  };
  G.setTrue = function (R, lvl) {
    var p; do { p = pair(R, 1); } while (p.a.length === p.b.length || p.m.length === p.a.length || p.m.length === p.b.length); var sets = { A: p.A, B: p.B };
    return mcS(R, 'Fie ' + both(p) + '. Care afirmație este adevărată?', R.pick(['A ∩ B ⊂ A', 'A \\ B ⊂ A', 'A ⊂ A ∪ B', 'A ∩ B = B ∩ A', 'A ∪ B = B ∪ A']), R.shuffle(['A ∪ B ⊂ A', 'A \\ B = B \\ A', 'A ⊂ A ∩ B', 'B \\ A ⊂ A', 'A ∪ B = A ∩ B']).slice(0, 3), { kind: 'setrel', sets: sets, why: 'A ∩ B și A \\ B sunt părți ale lui A, iar A este o parte a lui A ∪ B. La reuniune și la intersecție ordinea nu contează, la diferență contează.', hint: 'Desenează două cercuri care se suprapun.' });
  };

  /* ================= 12.4 Cardinalul reuniunii ================= */
  G.unionCard = function (R, lvl) {
    var m = R.int(1, 6), a = m + R.int(2, 9), b = m + R.int(2, 9), u = a + b - m, k = R.int(0, tier(lvl, 0, 1, 2)), f = 'card(A ∪ B) = card A + card B − card(A ∩ B)';
    if (k === 0) return { t: 'num', eq2: a + ' + ' + b + ' − ' + m, q: 'card A = ' + a + ', card B = ' + b + ' și card(A ∩ B) = ' + m + '. Cât este card(A ∪ B)?', a: F(u), form: 'int', why: 'Adunăm și scădem elementele comune, numărate de două ori: ' + a + ' + ' + b + ' − ' + m + ' = ' + u + '.', hint: f + '.' };
    if (k === 1) return { t: 'num', eq2: a + ' + ' + b + ' − ' + u, q: 'card A = ' + a + ', card B = ' + b + ' și card(A ∪ B) = ' + u + '. Cât este card(A ∩ B)?', a: F(m), form: 'int', why: 'Suma ' + a + ' + ' + b + ' = ' + (a + b) + ' numără de două ori elementele comune. Diferența este răspunsul: ' + (a + b) + ' − ' + u + ' = ' + m + '.', hint: 'Cu cât este suma mai mare decât cardinalul reuniunii?' };
    return { t: 'num', eq2: u + ' − ' + a + ' + ' + m, q: 'card A = ' + a + ', card(A ∩ B) = ' + m + ' și card(A ∪ B) = ' + u + '. Cât este card B?', a: F(b), form: 'int', why: 'Doar în B sunt ' + u + ' − ' + a + ' = ' + (u - a) + '. Adăugăm elementele comune: ' + (u - a) + ' + ' + m + ' = ' + b + '.', hint: 'Câte elemente sunt doar în B?' };
  };
  var CTX = [
    { where: 'Într-o clasă', who: 'elevi', a: 'merg la cercul de matematică', b: 'merg la cel de engleză', both: 'merg la amândouă', any: 'Câți elevi merg la cel puțin un cerc?', only: 'Câți elevi merg doar la matematică?', none: 'nu merg la niciun cerc', ask: 'Câți merg la amândouă?' },
    { where: 'Într-o tabără', who: 'copii', a: 'înoată', b: 'joacă tenis', both: 'fac ambele sporturi', any: 'Câți copii fac cel puțin un sport?', only: 'Câți copii doar înoată?', none: 'nu fac niciun sport', ask: 'Câți fac ambele sporturi?' },
    { where: 'Într-un bloc', who: 'familii', a: 'au câine', b: 'au pisică', both: 'au și câine, și pisică', any: 'Câte familii au cel puțin un animal?', only: 'Câte familii au doar câine?', none: 'nu au niciun animal', ask: 'Câte au și câine, și pisică?' }
  ];
  G.unionWord = function (R, lvl) {
    var c = R.pick(CTX), m = R.int(2, 7), a = m + R.int(3, 11), b = m + R.int(3, 11), u = a + b - m, no = R.int(1, 6), k = R.int(0, lvl), all = PM.pl(u + no, '', c.who);
    var intro = c.where + ', ' + a + ' ' + c.a + ', ' + b + ' ' + c.b + ', iar ' + m + ' ' + c.both + '. ';
    if (k === 0) return { t: 'num', eq2: a + ' + ' + b + ' − ' + m, q: intro + c.any, a: F(u), form: 'int', why: 'Partea comună este numărată de două ori, deci o scădem o dată: ' + a + ' + ' + b + ' − ' + m + ' = ' + u + '.', hint: 'Desenează două cercuri și scrie întâi numărul din mijloc.' };
    if (k === 1) return { t: 'num', eq2: a + ' − ' + m, q: intro + c.only, a: F(a - m), form: 'int', why: 'Din ' + a + ' scădem partea comună: ' + a + ' − ' + m + ' = ' + (a - m) + '.', hint: 'Este cardinalul diferenței A \\ B.' };
    return { t: 'num', eq2: a + ' + ' + b + ' − (' + (u + no) + ' − ' + no + ')', q: c.where + ' sunt ' + all + ': ' + a + ' ' + c.a + ', ' + b + ' ' + c.b + ', iar ' + no + ' ' + c.none + '. ' + c.ask, a: F(m), form: 'int', why: 'În cel puțin o grupă sunt ' + (u + no) + ' − ' + no + ' = ' + u + '. Suma ' + a + ' + ' + b + ' = ' + (a + b) + ' numără partea comună de două ori, deci răspunsul este ' + (a + b) + ' − ' + u + ' = ' + m + '.', hint: 'Scade întâi pe cei care nu sunt în nicio grupă.' };
  };
  G.vennCount = function (R, lvl) {
    var p = pair(R, 2), o = R.pick(tier(lvl, ['A ∪ B', 'A ∩ B'], ['A ∪ B', 'A \\ B'], ['A ∪ B', 'A \\ B', 'B \\ A'])), r = p.op(o);
    return { t: 'num', kind: 'vcard', op: o, sets: { A: p.A, B: p.B }, vis: { k: 'venn', a: p.a, m: p.m, b: p.b }, q: 'Privește desenul. Cât este card(' + o + ')?', a: F(r.length), form: 'int', why: o + ' = ' + S(r) + ', deci are ' + elem(r.length) + '.', hint: HINT[o] };
  };
  G.unionBug = function (R, lvl) {
    var m = R.int(2, 6), a = m + R.int(2, 9), b = m + R.int(2, 9);
    return { t: 'bug', q: 'card A = ' + a + ', card B = ' + b + ', card(A ∩ B) = ' + m + '. Care linie conține greșeala?', lines: ['Doar în A sunt ' + (a - m) + ', iar doar în B sunt ' + (b - m), 'În A ∩ B sunt ' + m, 'În A ∪ B sunt ' + a + ' + ' + b + ' = ' + (a + b)], bad: 2, why: 'Elementele comune au fost numărate de două ori. Corect: ' + a + ' + ' + b + ' − ' + m + ' = ' + (a + b - m) + '.', hint: 'Câte elemente au fost numărate de două ori?' };
  };

  /* ================= 12.5 Produsul cartezian ================= */
  function small(R, n, hi) { var L = []; while (L.length < n) { var x = R.int(1, hi); if (!has(L, x)) L.push(x); } return asc(L); }
  G.cartPick = function (R, lvl) {
    var A, B, k, t, T, g = 0;
    do {
      A = small(R, tier(lvl, 2, 3, 3), 5); B = small(R, 3, 6); k = R.int(lvl === 0 ? 0 : 1, tier(lvl, 1, 3, 4));
      var s = R.pick(A) + R.pick(B), x0 = R.pick(A);
      t = [['x = ' + x0, 'în care primul număr este ' + x0], ['x < y', 'în care primul număr este mai mic decât al doilea'], ['x + y = ' + s, 'cu suma ' + s], ['x = y', 'cu numere egale'], ['x > y', 'în care primul număr este mai mare decât al doilea']][k];
      T = []; A.forEach(function (x, i) { B.forEach(function (y, j) { if (k === 0 ? x === x0 : k === 1 ? x < y : k === 2 ? x + y === s : k === 3 ? x === y : x > y) T.push(i + ',' + j); }); });
    } while ((T.length < 2 || T.length > 6 || T.length === A.length * B.length) && g++ < 400);
    return { t: 'cart', cond: t[0], A: A, B: B, target: T, q: 'Atinge toate perechile din A × B ' + t[1] + '.', ans: T.map(function (z) { z = z.split(','); return '(' + A[z[0]] + ', ' + B[z[1]] + ')'; }).join(', '), why: 'Primul număr din pereche este din A, scris la începutul liniei, iar al doilea din B, scris deasupra coloanei.', hint: 'Mergi pe linii, căsuță cu căsuță.' };
  };
  G.cartCard = function (R, lvl) {
    var a = R.int(2, tier(lvl, 5, 8, 12)), b = R.int(2, tier(lvl, 5, 9, 12)), k = R.int(0, lvl === 0 ? 0 : 2);
    if (k === 0) return { t: 'num', eq2: a + ' · ' + b, q: 'card A = ' + a + ' și card B = ' + b + '. Câte perechi are A × B?', a: F(a * b), form: 'int', why: 'Fiecare element din A face pereche cu fiecare element din B: ' + a + ' · ' + b + ' = ' + a * b + '.', hint: 'Gândește-te la o grilă cu ' + a + ' linii și ' + b + ' coloane.' };
    if (k === 1) return { t: 'num', eq2: a * b + ' : ' + a, q: 'A × B are ' + PM.pl(a * b, 'pereche', 'perechi') + ', iar card A = ' + a + '. Cât este card B?', a: F(b), form: 'int', why: 'card(A × B) = card A · card B, deci card B = ' + a * b + ' : ' + a + ' = ' + b + '.', hint: 'Care este operația inversă înmulțirii?' };
    a = R.int(5, 12); b = R.int(6, 20); return { t: 'num', eq2: a + ' · ' + b, q: 'O sală de cinema are ' + PM.pl(a, 'rând', 'rânduri') + ' cu câte ' + PM.pl(b, 'loc', 'locuri') + '. Pe fiecare bilet scrie perechea (rând, loc). Câte bilete diferite pot fi?', a: F(a * b), form: 'int', why: 'Perechile (rând, loc) formează un produs cartezian: ' + a + ' · ' + b + ' = ' + a * b + '.', hint: 'Fiecare rând are toate locurile.' };
  };
  G.cartIn = function (R, lvl) {
    var L = small(R, 6, 9), A = asc(L.slice(0, 3)), B = asc(L.slice(3)), a = R.pick(A), b = R.pick(B), pr = function (x, y) { return '(' + x + ', ' + y + ')'; }, sw = lvl > 0 && R.bool(), a2 = R.pick(A.filter(function (x) { return x !== a; })), b2 = R.pick(B.filter(function (x) { return x !== b; }));
    var nm = sw ? 'B × A' : 'A × B';
    return mcS(R, 'Fie A = ' + S(A) + ' și B = ' + S(B) + '. Care pereche este în ' + nm + '?', sw ? pr(b, a) : pr(a, b), sw ? [pr(a, b), pr(b, b2), pr(a, a2)] : [pr(b, a), pr(a, a2), pr(b, b2)], { kind: 'cartin', sets: { A: A, B: B }, op: nm, why: 'În ' + nm + ' primul număr este din ' + nm.charAt(0) + ', al doilea din ' + nm.charAt(4) + '. De aceea A × B și B × A sunt mulțimi diferite.', hint: 'Contează cine este primul în pereche.' });
  };
  G.cartList = function (R, lvl) {
    var L = small(R, 4, 9), A = asc(L.slice(0, 2)), B = asc(L.slice(2)), pr = function (X, Y) { var o = []; X.forEach(function (x) { Y.forEach(function (y) { o.push('(' + x + ', ' + y + ')'); }); }); return o; }, one = lvl === 0 || R.bool() ? [B[0]] : B;
    var ok = pr(A, one), W = [pr(one, A), pr(A, A).slice(0, ok.length), ok.slice(0, 1).concat(pr(one, A).slice(1))];
    return mcS(R, 'Fie A = ' + S(A) + ' și B = ' + S(one) + '. Cât este A × B?', S(ok), W.map(S), { kind: 'cartlist', sets: { A: A, B: one }, why: 'Luăm pe rând fiecare element din A și îl punem primul în pereche cu fiecare element din B: ' + ok.join(', ') + '.', hint: 'Primul număr din fiecare pereche trebuie să fie din A.' });
  };
  G.pairEq = function (R, lvl) {
    var x = R.int(2, 12), y = R.int(2, 12), a = R.int(1, 9), k = lvl > 0 && R.bool(), c = R.int(2, 5);
    var e = k ? c + ' · x' : 'x + ' + a, v = k ? c * x : x + a;
    return { t: 'num', kind: 'paireq', q: 'Perechile sunt egale. Cât este x?', eq: '(' + e + ', ' + y + ') = (' + v + ', y)', a: F(x), form: 'int', why: 'Două perechi sunt egale când au primele numere egale și ultimele numere egale. ' + e + ' = ' + v + ', deci x = ' + v + (k ? ' : ' + c : ' − ' + a) + ' = ' + x + '. Tot așa, y = ' + y + '.', hint: 'Compară primele numere din cele două perechi.' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

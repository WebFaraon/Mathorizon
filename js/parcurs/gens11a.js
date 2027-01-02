/* ============================================================
   Parcurs: generatoare pentru clasa a 11-a, capitolul 1 (Șiruri de numere reale), temele 1 - 4: șiruri, monotonie, progresii aritmetice.
   Ordinea și noțiunile sunt cele din manual, exercițiile sunt proprii. Se adaugă în același obiect G din gens.js; numele încep cu y.
   Scriere: x_n, a_{12}, x_{n+1} (indici), {n + 1/n + 2} (fracție), „lim x_n” (limita când n → ∞; vezi lib.js, m).
   Tipurile noi (stairs, gauss, river, band, chess, trend, intr, seats, halves) sunt descrise în games11.js; ajutoarele sunt în PG.h11.
   Câmpurile kind care încep cu y sunt recalculate separat în scripts/check-parcurs.mjs (check11).
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens10b.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, Z = PG.h10, F = PM.F, fs = PM.fmtF, pl = PM.pl;
  var some = H.some, maze = H.maze, multi = H.multi, orderQ = H.orderQ, st = H.st, I = H.I, P = H.P, swipe = H.swipe, num = Z.num, fill = Z.fill, ip = Z.ip;
  var h = PG.h11 = {};

  /* ---------- ajutoare ---------- */
  var sb = h.sb = function (v, i) { return v + '_' + (/^(\d|n)$/.test(String(i)) ? i : '{' + i + '}'); };           /* x_5, x_{12}, x_{n+1} */
  var T = h.T = function (x) { return x && x.d ? fs(x) : I(x); };
  var fr = h.fr = function (a, b) { return '{' + a + '/' + b + '}'; };
  var lst = h.lst = function (L, end) { return L.map(T).join(', ') + (end === false ? '' : ', …'); };
  var range = h.range = function (a, b, f) { var o = []; for (var i = a; i <= b; i++) o.push(f(i)); return o; };
  /* kn + c, scris firesc: 3n + 2, 7 − 2n, n − 4 */
  var lin = h.lin = function (k, c) { var a = Math.abs(k) === 1 ? 'n' : Math.abs(k) + 'n'; if (!k) return I(c); if (k > 0) return a + (c ? (c > 0 ? ' + ' : ' − ') + Math.abs(c) : ''); return c > 0 ? c + ' − ' + a : '−' + a + (c ? ' − ' + -c : ''); };
  var nz = h.nz = function (R, lo, hi) { var x; do { x = R.int(lo, hi); } while (!x); return x; };
  var eqn = h.eqn = function (v, t) { return sb(v, 'n') + ' = ' + t; };
  /* o progresie aritmetică: primul termen și rația */
  var ap = h.ap = function (R, lvl) { var r = tier(lvl, R.int(2, 9), nz(R, -9, 12), nz(R, -12, 15)); if (Math.abs(r) < 2) r = 3 * r; return { a: r < 0 ? R.int(10, 60) : R.int(lvl ? -15 : 1, 20), r: r }; };
  var at = h.at = function (z, n) { return z.a + (n - 1) * z.r; };
  /* un șir oarecare: scrierea și valoarea ca fracție */
  var fam = h.fam = function (R, lvl) {
    var k = R.int(0, tier(lvl, 2, 4, 6)), a = R.int(2, 6), c = nz(R, -5, 6);
    if (k === 0) return { t: lin(a, c), f: function (n) { return F(a * n + c); } };
    if (k === 1) return { t: 'n^2' + (c > 0 ? ' + ' : ' − ') + Math.abs(c), f: function (n) { return F(n * n + c); } };
    if (k === 2) { c = R.int(20, 40); return { t: lin(-a, c), f: function (n) { return F(c - a * n); } }; }
    if (k === 3) { var d = R.int(1, 5); return { t: fr(a === 2 ? 'n' : lin(a - 1, 0), lin(1, d)), f: function (n) { return F((a === 2 ? 1 : a - 1) * n, n + d); } }; }
    if (k === 4) return { t: '(−1)^n · ' + (a % 2 ? 'n' : lin(a, 0)), f: function (n) { return F((n % 2 ? -1 : 1) * (a % 2 ? 1 : a) * n); } };
    if (k === 5) { var s = nz(R, -3, 3); return { t: '2^n' + (s > 0 ? ' + ' : ' − ') + Math.abs(s), f: function (n) { return F(ip(2, n) + s); } }; }
    return { t: 'n(n + 1)', f: function (n) { return F(n * (n + 1)); } };
  };
  h.vals = function (z, a, b) { return range(a, b, z.f); };
  /* râul: din trei pietre, una continuă șirul; next(x) dă termenul următor, wrong(x, y) dă greșeli posibile */
  h.river = function (R, q, first, next, wrong, k, why, hint) {
    var L = [first], rows = [];
    for (var i = 0; i < k; i++) {
      var x = L[L.length - 1], y = next(x, L), W = some(R, function (j) { return wrong(x, y, j); }, 9, String).filter(function (w) { return w !== y; }).slice(0, 2), O = R.shuffle([y].concat(W));
      rows.push({ o: O.map(I), k: O.indexOf(y) }); L.push(y);
    }
    return { t: 'river', q: q, first: I(first), rows: rows, why: why, hint: hint };
  };
  h.stairs = function (q, vals, hide, why, hint, extra) { var m = Math.max.apply(null, vals), o = { t: 'stairs', q: q, vals: vals, hide: hide, top: Math.ceil(m * 1.12 / 5) * 5, why: why, hint: hint }; for (var k in extra) o[k] = extra[k]; return o; };
  /* intrusul: un termen este greșit; restul stabilește regula */
  h.intr = function (R, q, vals, i, bad, why, hint, kind) { var L = vals.slice(); L[i] = bad; return { t: 'intr', kind: kind, q: q, vals: L.map(T), bad: i, right: T(vals[i]), why: why, hint: hint }; };
  var fillK = h.fillK = function (o, kind, extra) { o.kind = kind; for (var k in extra) o[k] = extra[k]; return o; };

  /* ================= 1.1 Termenii unui șir ================= */
  G.yTerm = function (R, lvl) {
    var z = fam(R, lvl), k = R.int(3, tier(lvl, 9, 8, 8)); if (/2\^n/.test(z.t)) k = R.int(3, 6);
    return num(R.pick(['Un șir are termenul general', 'Fie șirul cu termenul general', 'Știm formula șirului:']) + ' ' + eqn('x', z.t) + '. Cât este ' + sb('x', k) + '?', undefined, z.f(k), 'Punem ' + k + ' în locul lui n: ' + sb('x', k) + ' = ' + h.put(z.t, k) + ' = ' + T(z.f(k)) + '.', 'Înlocuiește n cu ' + k + '.', { kind: 'yterm' });
  };
  /* formula cu n înlocuit, scrisă pentru explicații */
  h.put = function (t, k) { return t.replace(/(\d)n/g, '$1 · n').replace(/n\(/g, 'n · (').replace(/\^n/g, '^' + (k < 10 ? k : '{' + k + '}')).replace(/n/g, k); };
  G.yFirst = function (R, lvl) {
    var z = fam(R, lvl), ok = lst(range(1, 4, z.f)), W = [lst(range(0, 3, z.f)), lst(range(2, 5, z.f)), lst(range(1, 4, function (n) { return PM.add(z.f(n), F(R.pick([1, 2]))); })), lst(range(1, 4, function (n) { return PM.neg(z.f(n)); }))];
    return mcS(R, 'Care sunt primii patru termeni ai șirului ' + eqn('x', z.t) + ', unde n ≥ 1?', ok, W, { kind: 'yfirst', of: z.t, why: 'Punem pe rând n = 1, 2, 3, 4. Primul termen este ' + sb('x', 1) + ' = ' + T(z.f(1)) + ', iar al doilea este ' + sb('x', 2) + ' = ' + T(z.f(2)) + '.', hint: 'Începe cu n = 1, nu cu n = 0.' });
  };
  G.yRank = function (R, lvl) {
    var k = R.int(5, tier(lvl, 12, 20, 30)), a = R.int(2, 9), c = nz(R, -9, 9), sq = lvl > 0 && R.bool(0.4), neg = lvl > 1 && !sq && R.bool(); if (sq) k = R.int(5, 12); if (neg) c = R.int(10, 40);
    var t = sq ? 'n^2' + (c > 0 ? ' + ' : ' − ') + Math.abs(c) : lin(neg ? -a : a, c), v = sq ? k * k + c : (neg ? -a : a) * k + c;
    return num('Șirul are formula ' + eqn('a', t) + '. Ce rang are termenul egal cu **' + I(v) + '**?', undefined, k, 'Rezolvăm ecuația ' + t + ' = ' + I(v) + '. ' + (sq ? 'Avem n^2 = ' + k * k + ', deci n = ' + k + '.' : 'Obținem n = ' + k + ', deci ' + I(v) + ' este al ' + k + '-lea termen.'), 'Rangul este n. Pune formula egală cu ' + I(v) + '.', { kind: 'yrank' });
  };
  G.yIs = function (R, lvl) {
    var sq = lvl > 0 && R.bool(), a = R.int(3, 8), c = R.int(1, a - 1), t = sq ? 'n^2 + ' + c : lin(a, c), f = function (n) { return sq ? n * n + c : a * n + c; }, S = range(1, 40, f), top = sq ? 9 : 14;
    var good = some(R, function () { return f(R.int(1, top)); }, 3, String), bad = some(R, function (i) { var x; do { x = i === 0 && lvl ? f(0) : f(R.int(1, top)) + R.pick([1, -1, 2]); } while (S.indexOf(x) >= 0 || x < 1); return x; }, 3, String);
    return multi(R, 'Care dintre numere sunt termeni ai șirului ' + eqn('a', t) + ', unde n ≥ 1?', good.map(String), bad.map(String), { kind: 'yis', of: t, why: 'Un număr este termen al șirului dacă ecuația are ca soluție un **număr natural nenul** n. De exemplu, ' + good[0] + ' se obține pentru n = ' + (S.indexOf(good[0]) + 1) + '.', hint: sq ? 'Scade ' + c + ' și verifică dacă rămâne un pătrat perfect.' : 'Scade ' + c + ' și verifică dacă rezultatul se împarte exact la ' + a + '.' });
  };
  G.yInMaze = function (R, lvl) {
    var a = R.int(3, tier(lvl, 5, 7, 9)), c = R.int(1, a - 1), used = {}, top = tier(lvl, 14, 20, 26);
    return maze(R, 'Du bufnița la cadou. Calcă doar pe termeni ai șirului ' + eqn('a', lin(a, c)) + '.', { k: 'inseq', a: a, c: c }, function () { return String(a * R.int(1, top) + c); }, function () { var x; do { x = R.int(a + c, a * top + c); } while ((x - c) % a === 0); return String(x); }, 'Un termen al șirului dă restul ' + c + ' la împărțirea cu ' + a + ', pentru că ' + sb('a', 'n') + ' = ' + a + ' · n + ' + c + '.', 'Scade ' + c + '. Se împarte exact la ' + a + '?');
  };
  G.yTermSwipe = function (R, lvl) {
    var T1 = [], W = []; for (var i = 0; i < 12; i++) { var z = fam(R, lvl), k = R.int(2, 6), v = z.f(k), ok = i % 2 === 0, w = ok ? v : R.pick([PM.add(v, F(1)), PM.sub(v, F(2)), z.f(k + 1), z.f(k - 1)]); if (!ok && PM.eq(w, v)) continue; (ok ? T1 : W).push({ t: eqn('x', z.t) + '\n' + sb('x', k) + ' = ' + T(w) }); }
    return swipe(R, 'Verifică termenul: adevărat sau fals?', T1, W, 'Ca să aflăm un termen, punem rangul lui în locul lui n. De exemplu, dacă x_n = 2n + 1, atunci x_5 = 2 · 5 + 1 = 11.', 'Pune rangul în formulă și calculează.');
  };

  /* ================= 1.2 Formula termenului general ================= */
  /* reguli de ghicit; fiecare are scrierea și funcția */
  var FORMS = h.FORMS = function (R, lvl) {
    var a = R.int(2, 7), c = nz(R, -4, 5), L = [
      { t: lin(a, c), f: function (n) { return F(a * n + c); }, w: [lin(a, c + 1), lin(a + 1, c), lin(c > 0 ? c : 1, a), lin(a, -c)] },
      { t: 'n^2', f: function (n) { return F(n * n); }, w: ['2n', 'n^2 + 1', '2^n', '3n − 2'] },
      { t: '2^n', f: function (n) { return F(ip(2, n)); }, w: ['2n', 'n^2', '2^{n − 1}', '2^n + 1'] },
      { t: fr('n', 'n + 1'), f: function (n) { return F(n, n + 1); }, w: [fr('1', 'n + 1'), fr('n + 1', 'n'), fr('n', 'n + 2'), fr('1', 'n')] },
      { t: fr('1', '3^n'), f: function (n) { return F(1, ip(3, n)); }, w: [fr('1', '3n'), fr('n', '3'), '3^n', fr('1', 'n^3')] },
      { t: '(−1)^n', f: function (n) { return F(n % 2 ? -1 : 1); }, w: ['−1', '(−1)^{n + 1}', '−n', '1 − 2n'] },
      { t: fr('1', '2n'), f: function (n) { return F(1, 2 * n); }, w: [fr('1', '2^n'), fr('1', 'n + 1'), fr('n', '2'), fr('2', 'n')] },
      { t: fr('2n − 1', '2n'), f: function (n) { return F(2 * n - 1, 2 * n); }, raw: function (n) { return fr(2 * n - 1, 2 * n); }, w: [fr('n', 'n + 1'), fr('1', '2n'), fr('2n', '2n − 1'), fr('n − 1', 'n')] },
      { t: '3 · (−1)^{n + 1}', f: function (n) { return F(n % 2 ? 3 : -3); }, w: ['3 · (−1)^n', '3n', '3 − 6n', '(−3)^n'] },
      { t: 'n^2 + ' + a, f: function (n) { return F(n * n + a); }, w: [lin(2, a), 'n^2', '2^n + ' + a, lin(3, a - 2)] }];
    return R.pick(L.slice(0, tier(lvl, 5, 8, 10)));
  };
  G.yForm = function (R, lvl) {
    var z = FORMS(R, lvl), L = range(1, tier(lvl, 5, 5, 4), z.f), ok = eqn('x', z.t);
    return mcS(R, R.pick(['Care este formula șirului ', 'Care este termenul general al șirului ']) + lst(L) + '?', ok, z.w.map(function (t) { return eqn('x', t); }), { kind: 'yform', why: 'Verificăm formula pentru n = 1, 2, 3: obținem ' + lst(L.slice(0, 3), false) + ', exact primii termeni ai șirului.', hint: 'Pune n = 1 și n = 2 în fiecare formulă.' });
  };
  G.yFormFill = function (R, lvl) {
    var a = R.int(2, 9), c = nz(R, -6, 9), neg = lvl > 0 && R.bool(0.4); if (neg) c = R.int(12, 40); if (a === Math.abs(c)) c++; if (!c) c = 2;
    var f = function (n) { return neg ? c - a * n : a * n + c; }, ac = Math.abs(c), tl = [a, ac, Math.abs(f(1)), a + 1, ac + 1, Math.abs(f(2))].slice(0, 6), eqs = [neg ? 'x_n = ▢ − ▢ · n' : 'x_n = ▢ · n ' + (c > 0 ? '+' : '−') + ' ▢'], L = range(1, 5, f);
    var g = function (S, n) { return neg ? +S[0] - S[1] * n : S[0] * n + (c > 0 ? +S[1] : -S[1]); };
    return fillK(fill(R, 'Completează formula șirului ' + lst(L), eqs, tl, function (S) { return [1, 2, 3].every(function (n) { return g(S, n) === f(n); }); }, 'De la un termen la altul ' + (neg ? 'scădem' : 'adunăm') + ' mereu ' + a + ', deci formula conține ' + a + ' · n. Pentru n = 1 trebuie să obținem ' + I(f(1)) + '.', 'Cu cât se schimbă termenii de la unul la altul?'), 'yfill', { seq: L });
  };
  G.yStairs = function (R, lvl) {
    var k = R.int(0, tier(lvl, 2, 4, 5)), a = R.int(1, 5), r = R.int(2, 5), L, w;
    if (k === 0) { L = range(1, 6, function (n) { return a + r * (n - 1); }); w = 'Fiecare treaptă este cu ' + r + ' mai înaltă decât cea dinainte.'; }
    else if (k === 1) { L = range(1, 6, function (n) { return n * n; }); w = 'Treptele sunt pătratele numerelor naturale: x_n = n^2.'; }
    else if (k === 2) { L = range(1, 6, function (n) { return 40 - a - (r + 1) * (n - 1); }); w = 'Fiecare treaptă este cu ' + (r + 1) + ' mai joasă decât cea dinainte.'; }
    else if (k === 3) { L = [a]; for (var i = 1; i < 6; i++) L.push(L[i - 1] + i); w = 'Creșterile sunt 1, 2, 3, 4, 5: cresc și ele cu câte 1.'; }
    else if (k === 4) { L = range(1, 6, function (n) { return ip(2, n - 1); }); w = 'Fiecare treaptă este de 2 ori mai înaltă decât cea dinainte.'; }
    else { L = range(1, 6, function (n) { return n * (n + 1); }); w = 'Regula este x_n = n(n + 1): 1 · 2, 2 · 3, 3 · 4.'; }
    var hd = lvl === 0 ? [5] : lvl === 1 ? [4, 5] : [R.pick([2, 3]), 5];
    return h.stairs('Găsește regula și potrivește ' + (hd.length > 1 ? 'treptele care lipsesc.' : 'treapta care lipsește.'), L, hd, w, 'Compară fiecare treaptă cu cea de dinainte.', { kind: 'ystep' });
  };
  G.yIntr = function (R, lvl) {
    var k = R.int(0, tier(lvl, 1, 2, 3)), a = R.int(2, 6), c = R.int(1, 9), f = [function (n) { return a * n + c; }, function (n) { return n * n; }, function (n) { return ip(2, n) + (c % 3); }, function (n) { return n * n + c; }][k], L = range(1, 7, f), i = R.int(1, 5), bad, W = [1, -1, 2, -2];
    bad = L[i] + R.pick(W);
    return h.intr(R, 'Un termen a fost scris greșit. Atinge-l.', L, i, bad, ['Regula este x_n = ' + lin(a, c) + '.', 'Sunt pătratele numerelor naturale: x_n = n^2.', c % 3 ? 'Regula este x_n = 2^n + ' + c % 3 + '.' : 'Regula este x_n = 2^n.', 'Regula este x_n = n^2 + ' + c + '.'][k] + ' Pe locul ' + (i + 1) + ' trebuia ' + L[i] + ', nu ' + bad + '.', 'Uită-te cu cât crește fiecare termen.', 'ypoly');
  };
  G.yFormMatch = function (R, lvl) {
    var a = R.int(2, 5), L = R.shuffle([[lin(a, 1), function (n) { return F(a * n + 1); }], [lin(a, -1), function (n) { return F(a * n - 1); }], ['n^2', function (n) { return F(n * n); }], ['2^n', function (n) { return F(ip(2, n)); }], ['(−1)^n · n', function (n) { return F(n % 2 ? -n : n); }], [lin(-1, 10), function (n) { return F(10 - n); }], [fr('1', 'n'), function (n) { return F(1, n); }], ['n^2 − 1', function (n) { return F(n * n - 1); }]].slice(0, tier(lvl, 6, 8, 8))).slice(0, 4);
    return { t: 'match', kind: 'yseqm', q: 'Unește formula cu primii termeni ai șirului.', pairs: L.map(function (z) { return ['x_n = ' + z[0], lst(range(1, 3, z[1]))]; }), why: 'Pentru fiecare formulă punem n = 1, apoi n = 2 și n = 3.', hint: 'Începe cu primul termen, x_1.' };
  };

  /* ================= 1.3 Recurență ================= */
  /* x_{n+1} = k · x_n + c, scris firesc */
  var rec = h.rec = function (k, c, v) { var x = sb(v || 'x', 'n'); return (k === 1 ? '' : k === -1 ? '−' : I(k)) + x + (c ? (c > 0 ? ' + ' : ' − ') + Math.abs(c) : ''); };
  var recT = h.recT = function (x1, k, c, v) { v = v || 'x'; return sb(v, 1) + ' = ' + I(x1) + ' și ' + sb(v, 'n+1') + ' = ' + rec(k, c, v); };
  var recL = h.recL = function (x1, k, c, m) { var L = [x1]; while (L.length < m) L.push(L[L.length - 1] * k + c); return L; };
  var rk = function (R, lvl) { var k = R.pick(tier(lvl, [1, 1, 2], [1, 2, 3], [2, 3, -2, -1])), c = k === 1 ? nz(R, -7, 9) : R.int(-4, 5), x1 = R.int(lvl > 1 ? -3 : 1, 6), g = 0; while (k !== 1 && x1 * k + c === x1 && g++ < 20) x1++; return { k: k, c: c, x: x1 }; };
  G.yRec = function (R, lvl) {
    var z = rk(R, lvl), m = R.int(3, tier(lvl, 4, 5, 5)), L = recL(z.x, z.k, z.c, m);
    return num('Un șir este dat prin ' + recT(z.x, z.k, z.c) + '. Cât este ' + sb('x', m) + '?', undefined, L[m - 1], 'Calculăm termenii pe rând: ' + lst(L, false) + '.', 'Află întâi ' + sb('x', 2) + ', apoi mergi mai departe.', { kind: 'yrec' });
  };
  G.yRecChain = function (R, lvl) {
    var k = R.int(2, 3), c = nz(R, -4, 5), x = R.int(2, 5), ops = [X.op('·', k), X.op(c > 0 ? '+' : '−', Math.abs(c)), X.op('·', k), X.op(c > 0 ? '+' : '−', Math.abs(c))];
    return X.chain('Șirul are ' + recT(x, k, c) + '. Completează lanțul de la ' + sb('x', 1) + ' la ' + sb('x', 3) + '.', F(x), ops, lvl === 0 ? [2, 4] : lvl === 1 ? [1, 2, 4] : [1, 2, 3, 4], { why: 'La fiecare pas înmulțim cu ' + k + ', apoi ' + (c > 0 ? 'adunăm ' : 'scădem ') + Math.abs(c) + '. Termenii sunt ' + lst(recL(x, k, c, 3), false) + '.', hint: 'Doi pași din lanț înseamnă un termen al șirului.' });
  };
  G.yFib = function (R, lvl) {
    var a = R.int(1, tier(lvl, 3, 5, 7)), b = R.int(1, 7), L = [a, b], i = tier(lvl, 6, R.int(4, 5), R.int(1, 2)); while (L.length < 7) L.push(L[L.length - 1] + L[L.length - 2]);
    var v = L[i]; return num('Fiecare termen, începând cu al treilea, este suma celor **doi** termeni dinainte. Ce număr lipsește?', L.map(function (x, j) { return j === i ? '▢' : x; }).join(', '), v, i > 1 ? 'Adunăm cei doi termeni dinainte: ' + L[i - 2] + ' + ' + L[i - 1] + ' = ' + v + '.' : 'Mergem înapoi: ' + L[i + 2] + ' − ' + L[i + 1] + ' = ' + v + '.', i > 1 ? 'Adună cei doi termeni din stânga.' : 'Scade: termenul din dreapta minus cel de lângă casetă.', { kind: 'yfib' });
  };
  G.yFibIntr = function (R, lvl) {
    var a = R.int(1, tier(lvl, 1, 3, 5)), b = R.int(1, 4), L = [a, b], i = R.int(3, 5); while (L.length < 8) L.push(L[L.length - 1] + L[L.length - 2]);
    var bad = L[i] + R.pick([1, -1, 2]); return h.intr(R, 'Ca la șirul lui Fibonacci, fiecare termen este suma celor doi dinainte. Un termen este greșit. Atinge-l.', L, i, bad, 'Pe locul ' + (i + 1) + ' trebuia ' + L[i - 2] + ' + ' + L[i - 1] + ' = ' + L[i] + '.', 'Verifică pe rând fiecare sumă.', 'yfibi');
  };
  G.yRiver = function (R, lvl) {
    var z = rk(R, Math.min(lvl, 1)); if (z.k === 1) z = { k: 2, c: nz(R, -3, 5), x: R.int(4, 7) }; var k = tier(lvl, 4, 5, 5);
    return h.river(R, 'Treci râul. Calcă pe termenii șirului cu ' + recT(z.x, z.k, z.c) + '.', z.x, function (x) { return x * z.k + z.c; }, function (x, y) { return y + R.pick([z.k, -z.k, z.c, -z.c, 1, -1, 2, 10, -10]); }, k, 'La fiecare pas înmulțim cu ' + z.k + ', apoi ' + (z.c > 0 ? 'adunăm ' : 'scădem ') + Math.abs(z.c) + '.', 'Folosește mereu ultimul termen găsit.');
  };
  G.yRecForm = function (R, lvl) {
    var z = rk(R, lvl), L = recL(z.x, z.k, z.c, 4), ok = sb('x', 'n+1') + ' = ' + rec(z.k, z.c), C = [[z.k, z.c + 1], [z.k, z.c - 1], [z.k + 1, z.c], [z.k === 1 ? 2 : 1, z.k === 1 ? 0 : L[1] - L[0]], [z.k + 1, z.c - z.x + 1], [z.k, -z.c]].filter(function (w) { return w[0] && (w[0] !== 1 || w[1]) && recL(z.x, w[0], w[1], 4).join() !== L.join(); });
    return mcS(R, 'Șirul începe cu ' + lst(L) + ' Ce relație de recurență are?', ok, C.map(function (w) { return sb('x', 'n+1') + ' = ' + rec(w[0], w[1]); }), { kind: 'yrecf', why: 'Relația trebuie să meargă la fiecare pas. Din ' + I(L[0]) + ' obținem ' + I(L[1]) + ', iar din ' + I(L[1]) + ' obținem ' + I(L[2]) + '.', hint: 'Verifică trecerea de la primul la al doilea termen, apoi de la al doilea la al treilea.' });
  };
  G.yRecMatch = function (R, lvl) {
    var L = some(R, function (i) { if (i === 3 && lvl) { var q = R.pick([2, 3]); return { r: recT(q, q, 0), t: q + '^n' }; } var r = nz(R, -5, 6), a = R.int(1, 9); return { r: recT(a, 1, r), t: lin(r, a - r) }; }, 4, function (z) { return z.t; });
    return { t: 'match', kind: 'yrecm', q: 'Unește recurența cu formula aceluiași șir.', pairs: L.map(function (z) { return [z.r, 'x_n = ' + z.t]; }), why: 'Dacă adunăm mereu r, formula conține r · n. Primul termen ne arată numărul care se adună.', hint: 'Calculează x_1 și x_2 cu fiecare formulă.' };
  };

  /* ================= 2.1 Crește sau scade ================= */
  G.yTrend = function (R, lvl) {
    var mk = function () {
      var k = R.int(0, 2), t = R.int(0, 3), s = R.int(1, 4), f = k === 0 ? [function (n) { return s * n; }, function (n) { return n * n; }, function (n) { return 9 - 9 / n; }, function (n) { return Math.sqrt(n); }][t] : k === 1 ? [function (n) { return 40 - s * n; }, function (n) { return 10 / n; }, function (n) { return 80 - n * n; }, function (n) { return 3 + 6 * Math.pow(0.6, n); }][t] : [function (n) { return n % 2 ? 2 : 6; }, function (n) { return (n % 2 ? -1 : 1) * n; }, function (n) { return Math.abs(n - 4) + 1; }, function (n) { return 5 + (n % 2 ? -4 : 4) / n; }][t];
      return { v: range(1, 8, function (n) { return Math.round(f(n) * 100) / 100; }), k: k };
    };
    return { t: 'trend', kind: 'ytr', labels: ['Crescător', 'Descrescător', 'Nu e monoton'], q: 'Privește punctele. Cum este șirul?', rounds: some(R, mk, 5, function (z) { return z.v.join(); }), why: 'Șirul este **crescător** dacă fiecare termen este mai mare decât cel dinainte și **descrescător** dacă fiecare este mai mic. Dacă urcă și coboară, nu este monoton.', hint: 'Mergi de la stânga la dreapta, din punct în punct.' };
  };
  /* șiruri cu felul lor: 0 crescător, 1 descrescător, 2 nemonoton */
  var mono = h.mono = function (R, k, lvl) {
    var a = R.int(2, 7), c = R.int(1, 9), L = [[lin(a, -c), 'n^2 + ' + c, a + '^n', fr('n', 'n + ' + c), c + ' − ' + fr('1', 'n'), '−' + fr(a, 'n')], [lin(-a, c), fr(a, 'n'), c + ' − n^2', fr('1', a + '^n'), c + ' + ' + fr('1', 'n'), fr('n + ' + c, 'n')], ['(−1)^n', '(−1)^n · n', '(−' + a + ')^n', fr('(−1)^n', 'n'), '(n − ' + (a % 3 + 3) + ')^2', c + ' + (−1)^n']][k];
    return R.pick(L.slice(0, tier(lvl, 4, 6, 6)));
  };
  var MW = 'Comparăm x_{n+1} cu x_n. Dacă este mereu mai mare, șirul este crescător, dacă este mereu mai mic, este descrescător.';
  G.yMonoBins = function (R, lvl) {
    var L = some(R, function (i) { var k = i < 3 ? i : R.int(0, 2); return { t: mono(R, k, lvl), b: k }; }, 6, function (z) { return z.t; });
    return { t: 'bins', kind: 'ymono', q: 'Trage fiecare termen general în cutia potrivită.', bins: [{ l: 'Crescător', s: '' }, { l: 'Descrescător', s: '' }, { l: 'Nu e monoton', s: '' }], items: R.shuffle(L), why: MW, hint: 'Calculează primii trei termeni.' };
  };
  G.yMonoSwipe = function (R, lvl) {
    var W = ['este crescător', 'este descrescător', 'nu este monoton'], A = [], B = []; for (var i = 0; i < 14; i++) { var k = R.int(0, 2), ok = i % 2, s = ok ? k : (k + R.int(1, 2)) % 3; (ok ? A : B).push({ t: 'x_n = ' + mono(R, k, lvl) + '\n' + W[s] }); }
    return swipe(R, 'Adevărat sau fals?', A, B, MW + ' Dacă urcă și coboară, nu este monoton.', 'Scrie primii trei termeni.');
  };
  G.yMonoPick = function (R, lvl) {
    var k = R.int(0, 2), W = some(R, function (i) { return mono(R, (k + 1 + i % 2) % 3, lvl); }, 3, String), ok = mono(R, k, lvl);
    return mcS(R, 'Care șir ' + ['este **crescător**', 'este **descrescător**', '**nu** este monoton'][k] + '?', 'x_n = ' + ok, W.map(function (t) { return 'x_n = ' + t; }), { kind: 'ypick', want: k, why: MW + ' Primii termeni pentru răspunsul corect sunt ' + h.first3(ok) + '.', hint: 'Compară primii trei termeni ai fiecărui șir.' });
  };
  h.first3 = function (t) { return [1, 2, 3].map(function (n) { return h.put(t, n).replace(/^\{(\d+)\/1\}$/, '$1'); }).join('; '); };

  /* ================= 2.2 Cum arătăm monotonia ================= */
  G.yNext = function (R, lvl) {
    var a = R.int(2, 7), c = nz(R, -6, 8), k = R.int(0, tier(lvl, 1, 2, 3)), t, ok, W;
    if (k === 0) { t = lin(a, c); ok = lin(a, a + c); W = [lin(a, c + 1), lin(a + 1, c), lin(a, c), lin(a, a + c + 1)]; }
    else if (k === 1) { t = 'n^2'; ok = 'n^2 + 2n + 1'; W = ['n^2 + 1', 'n^2 + 2', 'n^2 + n + 1', '2n^2']; if (c > 0) { t += ' + ' + c; ok = 'n^2 + 2n + ' + (c + 1); W = ['n^2 + ' + (c + 1), 'n^2 + 2n + ' + c, 'n^2 + ' + (c + 2)]; } }
    else if (k === 2) { c = Math.abs(c); t = fr('n', lin(1, c)); ok = fr('n + 1', lin(1, c + 1)); W = [fr('n', lin(1, c + 1)), fr('n + 1', lin(1, c)), fr('n + 2', lin(1, c + 1)), fr(lin(1, c), lin(1, c + 1))]; }
    else { t = a + ' · 3^n'; ok = 3 * a + ' · 3^n'; W = [(a + 1) + ' · 3^n', a + ' · 3^n + 1', a + ' · 4^n', 3 * a + ' · 9^n']; }
    return mcS(R, 'Dacă ' + eqn('x', t) + ', atunci cât este x_{n+1}?', ok, W, { kind: 'ynext', of: t, why: 'Punem **n + 1** în locul lui n, apoi desfacem parantezele. Verificare pentru n = 1: x_2 trebuie să fie ' + h.put(t, 2) + '.', hint: 'Înlocuiește fiecare n cu (n + 1).' });
  };
  G.yDiff = function (R, lvl) {
    var a = nz(R, -9, 9), c = R.int(lvl ? -9 : 1, 9), sq = lvl > 0 && R.bool(0.5), t = sq ? 'n^2 + ' + Math.abs(a) + 'n' : lin(a, c), ok = sq ? '2n + ' + (Math.abs(a) + 1) : I(a), A = Math.abs(a);
    if (!sq) return num('Șirul este ' + eqn('x', t) + '. Cât este diferența x_{n+1} − x_n?', undefined, a, 'x_{n+1} = ' + lin(a, a + c) + '. Scădem x_n = ' + t + ' și rămâne ' + I(a) + '. Diferența este ' + (a > 0 ? 'pozitivă, deci șirul crește.' : 'negativă, deci șirul scade.'), 'Scrie x_{n+1}, apoi scade x_n.', { kind: 'ydiff' });
    if (A === 1) t = 'n^2 + n'; return mcS(R, 'Șirul este ' + eqn('x', t) + '. Cât este x_{n+1} − x_n?', ok, ['2n + ' + A, '2n + ' + (A + 2), '2n + 1', 'n + ' + (A + 1)], { kind: 'ydif2', of: t, why: '(n + 1)^2 − n^2 = 2n + 1, iar termenul cu n mai adaugă ' + A + '. În total 2n + ' + (A + 1) + ', mereu pozitiv, deci șirul crește.', hint: 'Folosește (n + 1)^2 = n^2 + 2n + 1.' });
  };
  G.yRatio = function (R, lvl) {
    var a = R.int(2, 9), q = R.pick(tier(lvl, [2, 3, 4, 5], [2, 3, 4, 5], [2, 3, 5, 7])), k = R.int(0, tier(lvl, 0, 2, 3)), t, v;
    if (k === 0) { t = a + ' · ' + q + '^n'; v = F(q); } else if (k === 1) { t = fr(a, q + '^n'); v = F(1, q); } else if (k === 2) { var d = q === 2 ? 3 : 2; t = fr(q + '^n', d + '^n'); v = F(q, d); } else { t = a + ' · ' + q + '^{2n}'; v = F(q * q); }
    return num('Termenii șirului ' + eqn('x', t) + ' sunt pozitivi. Cât este raportul {x_{n+1}/x_n}?', undefined, v, 'La trecerea de la n la n + 1 exponentul crește' + (k === 3 ? ' cu 2' : ' cu 1') + ', deci raportul este ' + T(v) + '. ' + (v.n > v.d ? 'Este mai mare decât 1: șirul crește.' : 'Este mai mic decât 1: șirul scade.'), 'Ce rămâne după simplificare?', { kind: 'yratio' });
  };
  G.yConc = function (R, lvl) {
    var up = R.bool(), rt = R.bool(), c = R.int(2, 9), O = ['strict crescător', 'strict descrescător', 'constant', 'nu este monoton'];
    var e = rt ? '{x_{n+1}/x_n} = ' + (up ? fr('n + ' + c, 'n + ' + (c - 1)) : fr('n + ' + (c - 1), 'n + ' + c)) : 'x_{n+1} − x_n = ' + (up ? '' : '−') + fr(c, 'n(n + 1)');
    return { t: 'mc', kind: 'yconc', fixed: true, q: (rt ? 'Termenii șirului sunt **pozitivi**. Am calculat raportul a doi termeni consecutivi.' : 'Am calculat diferența a doi termeni consecutivi.') + ' Cum este șirul?', eq: e, opts: O, a: up ? 0 : 1, why: rt ? 'Raportul este ' + (up ? 'mai mare' : 'mai mic') + ' decât 1 pentru orice n, deci x_{n+1} este ' + (up ? 'mai mare' : 'mai mic') + ' decât x_n.' : 'Diferența este ' + (up ? 'pozitivă' : 'negativă') + ' pentru orice n, deci x_{n+1} este ' + (up ? 'mai mare' : 'mai mic') + ' decât x_n.', hint: rt ? 'Compară raportul cu 1.' : 'Ce semn are diferența?' };
  };
  G.yMonoSteps = function (R, lvl) {
    var c = R.int(1, tier(lvl, 1, 4, 7)), d = c + 1;
    return { t: 'order', kind: 'ysteps', q: 'Arătăm că șirul x_n = ' + fr('n', 'n + ' + c) + ' este crescător. Pune pașii în ordine.', tiles: ['x_{n+1} − x_n = ' + fr('n + 1', 'n + ' + d) + ' − ' + fr('n', 'n + ' + c), '= ' + fr('(n + 1)(n + ' + c + ') − n(n + ' + d + ')', '(n + ' + c + ')(n + ' + d + ')'), '= ' + fr(c, '(n + ' + c + ')(n + ' + d + ')'), 'Diferența este mai mare decât 0', 'Șirul este strict crescător'], why: 'Scriem diferența, aducem la același numitor, reducem termenii și ne uităm la **semn**.', hint: 'La final ne uităm la semnul diferenței.' };
  };
  G.yMonoBug = function (R, lvl) {
    var a = R.int(2, 7), c = R.int(3, 12), k = R.int(1, lvl ? 2 : 1), L, w;
    if (k === 1) { L = ['x_n = ' + lin(-a, c), 'x_{n+1} = ' + c + ' − ' + a + 'n + ' + a, 'x_{n+1} − x_n = ' + a, 'Șirul este crescător']; w = 'La x_{n+1} avem ' + c + ' − ' + a + '(n + 1) = ' + c + ' − ' + a + 'n − ' + a + '. Minusul se aplică ambilor termeni. Diferența este −' + a + ', deci șirul **scade**.'; return { t: 'bug', kind: 'ybug', of: lin(-a, c), q: 'Cineva studiază monotonia. Care linie conține prima greșeală?', lines: L, bad: 1, why: w, hint: 'Desfă cu grijă paranteza (n + 1).' }; }
    L = ['x_n = n^2 + ' + c, 'x_{n+1} = (n + 1)^2 + ' + c, 'x_{n+1} = n^2 + 1 + ' + c, 'x_{n+1} − x_n = 1'];
    return { t: 'bug', kind: 'ybug', of: 'n^2 + ' + c, q: 'Cineva calculează diferența a doi termeni. Care linie conține prima greșeală?', lines: L, bad: 2, why: 'Pătratul sumei are trei termeni: (n + 1)^2 = n^2 + 2n + 1. Diferența corectă este 2n + 1.', hint: 'Verifică formula pătratului.' };
  };

  /* ================= 2.3 Șiruri mărginite ================= */
  var bnd = function (R, k, lvl) { var a = R.int(2, 7), c = R.int(1, 9); return R.pick([[fr('1', 'n'), '(−1)^n', c + ' − ' + fr(a, 'n'), fr('n', 'n + ' + c), fr('1', a + '^n'), a + ' · (−1)^n'], [lin(a, c), 'n^2', a + '^n', 'n^2 − ' + c, '√n', lin(1, -c)], [lin(-a, c), '−n^2', c + ' − n^2', '−' + a + '^n', '−√n', lin(-1, 0)]][k].slice(0, tier(lvl, 4, 6, 6))); };
  G.yBndBins = function (R, lvl) {
    return { t: 'bins', kind: 'ybnd', q: 'Între ce margini stau termenii? Trage fiecare șir în cutia lui.', bins: [{ l: 'Mărginit', s: 'de ambele părți' }, { l: 'Doar inferior', s: 'crește oricât' }, { l: 'Doar superior', s: 'scade oricât' }], items: R.shuffle(some(R, function (i) { var k = i < 3 ? i : R.int(0, 2); return { t: bnd(R, k, lvl), b: k }; }, 6, function (z) { return z.t; })), why: 'Un șir este **mărginit** dacă toți termenii stau între două numere fixe. Dacă termenii cresc oricât, nu există margine superioară.', hint: 'Imaginează-ți termenul cu rangul 1000.' };
  };
  G.yBndSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 16; i++) { var k = i % 3 ? 0 : R.int(1, 2), t = bnd(R, k, lvl), s = (i % 2 === 0) === (k === 0); (((k === 0) === s) ? A : B).push({ t: 'x_n = ' + t + '\n' + (s ? 'este mărginit' : 'nu este mărginit') }); }
    return swipe(R, 'Adevărat sau fals?', A, B, 'Șirul este mărginit dacă găsim două numere a și b astfel încât a ≤ x_n ≤ b pentru orice n.', 'Ce se întâmplă cu termenii pentru n foarte mare?');
  };
  var fam2 = function (R, lvl) { var a = R.int(2, 6), b = R.int(1, lvl ? 5 : 3); return R.bool() ? { t: fr(lin(a, b), 'n'), lo: a, hi: a + b, s: 1, a: a, b: b } : { t: a + ' − ' + fr(b, 'n'), lo: a - b, hi: a, s: -1, a: a, b: b }; };
  G.yFrame = function (R, lvl) {
    var z = fam2(R, lvl), iv = function (a, b) { return z.s > 0 ? '(' + I(a) + '; ' + I(b) + ']' : '[' + I(a) + '; ' + I(b) + ')'; };
    return mcS(R, 'În ce interval se află **toți** termenii șirului ' + eqn('x', z.t) + ', unde n ≥ 1?', iv(z.lo, z.hi), [iv(z.lo + 1, z.hi + 1), iv(z.lo - 1, z.hi - 1), iv(z.s > 0 ? z.lo + 1 : z.lo - 1, z.s > 0 ? z.hi + 2 : z.hi - 1), iv(z.lo, z.hi).replace(/^./, z.s > 0 ? '[' : '(').replace(/.$/, z.s > 0 ? ')' : ']')], { kind: 'yframe', of: z.t, why: 'Primul termen este ' + I(z.s > 0 ? z.hi : z.lo) + ', iar termenii se apropie de ' + z.a + ' fără să ajungă acolo. De aceea capătul ' + I(z.a) + ' nu este inclus.', hint: 'Calculează x_1, apoi gândește-te la un n foarte mare.' });
  };
  G.ySup = function (R, lvl) {
    var z = fam2(R, lvl), sup = R.bool();
    return num('Toți termenii șirului ' + eqn('x', z.t) + ' formează o mulțime. Care este ' + (sup ? 'marginea **superioară** (sup)' : 'marginea **inferioară** (inf)') + ' a acestei mulțimi?', undefined, sup ? z.hi : z.lo, (sup ? 'Sup este cel mai mic număr care nu este depășit de niciun termen' : 'Inf este cel mai mare număr sub care nu coboară niciun termen') + ', adică ' + I(sup ? z.hi : z.lo) + '. ' + ((sup === (z.s > 0)) ? 'Este chiar primul termen.' : 'Termenii se apropie oricât de el, dar nu îl ating.'), 'Unde încep termenii și de ce număr se apropie?', { kind: 'ysup' });
  };
  /* cel mai mare și cel mai mic element: șirul își atinge o margine sau doar se apropie de ea */
  G.yMaxMin = function (R, lvl) {
    var k = R.int(0, tier(lvl, 0, 1, 2)), mx = R.bool(), t, v, W, why, no = 'Nu există', a = R.int(2, 7);
    if (k === 0) {
      var z = fam2(R, lvl), up = z.s > 0; t = z.t; v = mx === up ? (up ? z.hi : z.lo) : null; W = [up ? z.hi : z.lo, z.a, (up ? z.hi : z.lo) + z.s];
      why = v === null ? 'Termenii se apropie oricât de ' + z.a + ', dar niciun termen nu este egal cu ' + z.a + '. De aceea mulțimea nu are un cel mai ' + (mx ? 'mare' : 'mic') + ' element.' : 'Primul termen este ' + sb('x', 1) + ' = ' + I(v) + ', iar toți ceilalți sunt mai ' + (mx ? 'mici' : 'mari') + '.';
    } else if (k === 1) { var c = nz(R, -6, 9), s = R.pick([1, -1]); t = lin(s * a, c); v = mx === (s < 0) ? s * a + c : null; W = [s * a + c, c, s * a + c + 1]; why = v === null ? 'Termenii ' + (mx ? 'cresc' : 'scad') + ' oricât, deci după orice termen urmează unul și mai ' + (mx ? 'mare' : 'mic') + '.' : 'Șirul este ' + (mx ? 'descrescător' : 'crescător') + ', deci primul termen, ' + I(v) + ', este cel mai ' + (mx ? 'mare' : 'mic') + '.'; }
    else { t = a + ' · (−1)^n'; v = mx ? a : -a; W = [-v, 0]; why = 'Termenii sunt doar ' + I(-a) + ' și ' + a + '. Mulțimea are două elemente, iar cel mai ' + (mx ? 'mare' : 'mic') + ' este ' + I(v) + '.'; }
    W = W.filter(function (x, i) { return x !== v && W.indexOf(x) === i; }).map(I); if (v !== null) W.unshift(no);
    return mcS(R, 'Mulțimea A este formată din toți termenii șirului ' + eqn('x', t) + ', unde n ≥ 1. Care este cel mai **' + (mx ? 'mare' : 'mic') + '** element al mulțimii A?', v === null ? no : I(v), W.slice(0, 3), { kind: 'ymaxmin', of: t, why: why, hint: 'Cel mai ' + (mx ? 'mare' : 'mic') + ' element trebuie să fie chiar unul dintre termeni.' });
  };
  G.yMaxSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 16; i++) {
      var a = R.int(-4, 4), b = a + R.int(1, 5), ca = R.bool(), cb = R.bool(), mx = R.bool(), has = mx ? cb : ca, e = mx ? b : a, ok = i % 2 === 0, no = R.bool(0.4);
      if (ok) no = !has; else if (!has) no = false;
      var val = ok || !has ? e : e + (mx ? -1 : 1); (ok ? A : B).push({ t: 'A = ' + (ca ? '[' : '(') + I(a) + '; ' + I(b) + (cb ? ']' : ')') + '\n' + (mx ? 'max A' : 'min A') + (no ? ' nu există' : ' = ' + I(val)) });
    }
    return swipe(R, 'Adevărat sau fals? max A este cel mai mare element al lui A, iar min A este cel mai mic.', A, B, 'Capătul unui interval este element al mulțimii doar dacă paranteza este **dreaptă**. Dacă paranteza este rotundă, mulțimea se apropie de capăt, dar nu îl atinge, deci nu are acolo un cel mai mare sau cel mai mic element.', 'Uită-te la paranteza de la capătul potrivit.');
  };
  G.yWhole = function (R, lvl) {
    var a = R.int(2, 7), d = R.int(1, 5), b = R.int(1, 8), top, tl; if (b === a) b++; top = a * d + b; tl = [a, b, top, d, a + 1, b + 1, a + b].filter(function (x) { return x > 0; });
    return fillK(fill(R, 'Desparte fracția într-un număr întreg și o fracție mai simplă.', [fr(lin(a, top), lin(1, d)) + ' = ▢ + ' + fr('▢', lin(1, d))], tl.slice(0, 6), function (S) { return +S[0] === a && +S[1] === b; }, lin(a, top) + ' = ' + a + '(n + ' + d + ') + ' + b + '. Împărțim la n + ' + d + ': rămân ' + a + ' și ' + fr(b, 'n + ' + d) + '. Se vede că termenii sunt puțin mai mari decât ' + a + '.', 'Cât este ' + a + ' · (n + ' + d + ')?'), 'yident');
  };
  G.yOver = function (R, lvl) {
    var a = R.int(3, 9), c = nz(R, -8, 9), M = R.pick(tier(lvl, [50, 100], [100, 200], [500, 1000])), n = Math.floor((M - c) / a) + 1;
    return num('Șirul ' + eqn('x', lin(a, c)) + ' nu este mărginit superior. Care este rangul **primului** termen mai mare decât ' + PM.gs(M) + '?', undefined, n, 'Rezolvăm inecuația ' + lin(a, c) + ' > ' + PM.gs(M) + '. Primul număr natural bun este n = ' + n + ': ' + sb('x', n) + ' = ' + (a * n + c) + ', iar ' + sb('x', n - 1) + ' = ' + (a * (n - 1) + c) + '.', 'Rezolvă inecuația, apoi ia primul număr natural.', { kind: 'yover' });
  };

  /* ================= 3.1 Progresia aritmetică: rația ================= */
  var RW = 'La o progresie aritmetică, fiecare termen se obține din cel dinainte prin adunarea aceluiași număr, **rația r**.';
  G.yApR = function (R, lvl) {
    var z = ap(R, lvl), L = range(1, 5, function (n) { return at(z, n); }), f = lvl === 2 && R.bool(); if (f) { var d = R.int(2, 6); L = L.map(function (x) { return F(x, d); }); }
    var r = f ? PM.sub(L[1], L[0]) : F(z.r);
    return num('Care este rația progresiei aritmetice ' + lst(L.slice(0, 4)).replace(/, …$/, ', …?'), undefined, r, 'Rația este diferența dintre un termen și cel dinainte: ' + T(L[1]) + ' − ' + (f ? T(L[0]).replace(/^−.*/, '($&)') : P(L[0])) + ' = ' + T(r) + '.', 'Scade primul termen din al doilea.', { kind: 'yapr' });
  };
  G.yApStairs = function (R, lvl) {
    var dn = lvl > 0 && R.bool(0.4), r = R.int(2, 7), a = dn ? R.int(6 * r - r + 2, 42) : R.int(1, 6), L = range(1, 6, function (n) { return a + (dn ? -r : r) * (n - 1); }), hd = lvl === 0 ? [R.int(3, 5)] : lvl === 1 ? [2, 5] : [1, 2, 4];
    return h.stairs('Treptele sunt termenii unei progresii aritmetice. Potrivește ' + (hd.length > 1 ? 'treptele care lipsesc.' : 'treapta care lipsește.'), L, hd, 'Rația este ' + I(dn ? -r : r) + '. Termenii sunt ' + lst(L, false) + '.', 'Toate treptele diferă la fel de mult.', { kind: 'ystep' });
  };
  G.yApIntr = function (R, lvl) {
    var z = ap(R, lvl), L = range(1, 7, function (n) { return at(z, n); }), i = R.int(1, 5);
    return h.intr(R, 'O progresie aritmetică are un termen scris greșit. Atinge-l.', L, i, L[i] + R.pick([1, -1, 2, -2]), RW + ' Aici r = ' + I(z.r) + ', deci pe locul ' + (i + 1) + ' trebuia ' + I(L[i]) + '.', 'Calculează diferențele dintre vecini.', 'ypoly');
  };
  G.yApRiver = function (R, lvl) {
    var z = ap(R, Math.max(1, lvl)); return h.river(R, 'Treci râul. Pornești de la ' + I(z.a) + ' și fiecare piatră continuă progresia aritmetică cu rația **' + I(z.r) + '**.', z.a, function (x) { return x + z.r; }, function (x, y) { return R.pick([x - z.r, y + 1, y - 1, y + 10, y - 10, y + z.r]); }, tier(lvl, 5, 6, 6), 'La fiecare pas adunăm ' + I(z.r) + '.', z.r < 0 ? 'Rația este negativă, deci termenii scad.' : 'Adună rația la ultimul număr.');
  };
  G.yApBins = function (R, lvl) {
    var mk = function (k) { var a = R.int(1, 30), r = R.int(2, 9), L; if (k === 0) L = range(0, 3, function (i) { return a + r * i - (lvl ? 12 : 0); }); else if (k === 1) L = range(0, 3, function (i) { return a + 12 - r * i; }); else L = R.pick([[a, a + r, a + 2 * r + 1, a + 3 * r + 2], [r, r * 2, r * 4, r * 8], [1, 4, 9, 16], [a, a + r, a + 3 * r, a + 4 * r]]); return { t: lst(L, false), b: k }; };
    return { t: 'bins', kind: 'yapbin', q: 'Care sunt progresii aritmetice și ce rație au?', bins: [{ l: 'r > 0', s: 'crescătoare' }, { l: 'r < 0', s: 'descrescătoare' }, { l: 'Nu este', s: 'progresie aritmetică' }], items: R.shuffle(some(R, function (i) { return mk(i < 3 ? i : R.int(0, 2)); }, 6, function (z) { return z.t; })), why: RW + ' Dacă diferențele nu sunt egale, nu este progresie aritmetică.', hint: 'Calculează toate cele trei diferențe.' };
  };
  G.yApSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 12; i++) { var z = ap(R, lvl), k = R.int(4, 9), ok = i % 2, v = at(z, k); if (i % 3) (ok ? A : B).push({ t: 'a_1 = ' + I(z.a) + ', r = ' + I(z.r) + '\n' + sb('a', k) + ' = ' + I(ok ? v : v + R.pick([z.r, -z.r])) }); else { var L = range(1, 4, function (n) { return at(z, n); }); if (!ok) L[3] += R.pick([1, -1]); (ok ? A : B).push({ t: lst(L, false) + '\neste progresie aritmetică' }); } }
    return swipe(R, 'Adevărat sau fals? Literele a și r sunt ale unei progresii aritmetice.', A, B, RW + ' Până la termenul cu rangul n adunăm rația de n − 1 ori.', 'De la a_1 la a_5 sunt 4 pași, nu 5.');
  };

  /* ================= 3.2 Termenul general ================= */
  var AN = 'a_n = a_1 + (n − 1) · r';
  G.yApN = function (R, lvl) {
    var z = ap(R, lvl), n = R.int(5, tier(lvl, 12, 21, 51)), v = at(z, n);
    return num('O progresie aritmetică are a_1 = ' + I(z.a) + ' și r = ' + I(z.r) + '. Cât este ' + sb('a', n) + '?', undefined, v, sb('a', n) + ' = ' + I(z.a) + ' + ' + (n - 1) + ' · ' + P(z.r) + ' = ' + I(v) + '. Până la termenul ' + n + ' sunt ' + pl(n - 1, 'pas', 'pași') + '.', 'Câți pași sunt de la a_1 la ' + sb('a', n) + '?', { kind: 'yapn' });
  };
  G.yApA1 = function (R, lvl) {
    var z = ap(R, lvl), n = R.int(5, tier(lvl, 11, 21, 41)), v = at(z, n);
    return num('O progresie aritmetică are ' + sb('a', n) + ' = ' + I(v) + ' și r = ' + I(z.r) + '. Cât este a_1?', undefined, z.a, 'Mergem înapoi ' + pl(n - 1, 'pas', 'pași') + ': a_1 = ' + I(v) + ' − ' + (n - 1) + ' · ' + P(z.r) + ' = ' + I(z.a) + '.', 'Scade rația de ' + (n - 1) + ' ori.', { kind: 'yapa' });
  };
  G.yApRank = function (R, lvl) {
    var z = ap(R, lvl), n = R.int(6, tier(lvl, 15, 25, 50)), v = at(z, n);
    return num('Al câtelea termen al progresiei aritmetice ' + lst([1, 2, 3].map(function (i) { return at(z, i); })) + ' este egal cu **' + I(v) + '**?', undefined, n, 'De la ' + I(z.a) + ' la ' + I(v) + ' sunt (' + I(v) + ' − ' + P(z.a) + ') : ' + P(z.r) + ' = ' + (n - 1) + ' pași. Deci rangul este ' + (n - 1) + ' + 1 = ' + n + '.', 'Numără pașii, apoi adună 1.', { kind: 'yapk' });
  };
  G.yApTwo = function (R, lvl) {
    var z = ap(R, lvl), i = R.int(2, 6), j = i + R.int(3, tier(lvl, 5, 10, 20)), ar = lvl === 0 || R.bool(), half = lvl === 2 && (j - i) % 2 === 0 && R.bool(), r = half ? F(2 * z.r + 1, 2) : F(z.r), a = F(z.a), v = function (n) { return PM.add(a, PM.mul(F(n - 1), r)); };
    if (half && v(i).d !== 1) { a = PM.add(a, F(1, 2)); }
    return num('Într-o progresie aritmetică ' + sb('a', i) + ' = ' + T(v(i)) + ' și ' + sb('a', j) + ' = ' + T(v(j)) + '. Cât este ' + (ar ? 'rația r' : 'a_1') + '?', undefined, ar ? r : a, 'De la rangul ' + i + ' la rangul ' + j + ' sunt ' + pl(j - i, 'pas', 'pași') + ', iar termenii diferă cu ' + T(PM.sub(v(j), v(i))) + '. Deci r = ' + T(r) + (ar ? '.' : ', iar a_1 = ' + T(a) + '.'), 'Câți pași sunt între cei doi termeni?', { kind: ar ? 'yaptwor' : 'yaptwoa' });
  };
  G.yApFormFill = function (R, lvl) {
    var r = R.int(2, 9), a = R.int(r + 1, r + 12), c = a - r; if (c === r) { a++; c++; }
    return fillK(fill(R, 'Progresia aritmetică are a_1 = ' + a + ' și r = ' + r + '. Completează formula ei.', ['a_n = ▢ · n + ▢'], [r, c, a, a + r, c + 1, r + 1], function (S) { return +S[0] === r && +S[1] === c; }, AN + ' = ' + a + ' + (n − 1) · ' + r + ' = ' + r + 'n + ' + c + '.', 'Desfă paranteza din ' + AN + '.'), 'yfill', { seq: [a, a + r, a + 2 * r, a + 3 * r] });
  };
  G.yApSteps = function (R, lvl) {
    var z = ap(R, lvl), i = R.int(3, 5), j = i + R.int(3, 6);
    return orderQ('Știm că ' + sb('a', i) + ' = ' + I(at(z, i)) + ' și ' + sb('a', j) + ' = ' + I(at(z, j)) + '. Aflăm primul termen. Pune pașii în ordine.', ['Între cei doi termeni sunt ' + (j - i) + ' pași', (j - i) + 'r = ' + I(at(z, j)) + ' − ' + P(at(z, i)), 'r = ' + I(z.r), 'a_1 = ' + I(at(z, i)) + ' − ' + (i - 1) + ' · ' + P(z.r), 'a_1 = ' + I(z.a)], 'Întâi aflăm rația din diferența termenilor, apoi mergem înapoi până la primul termen.', 'Fără rație nu putem merge înapoi.');
  };
  G.yApWordT = function (R, lvl) {
    var a = R.int(4, 12), r = R.int(2, 5), n = R.int(6, tier(lvl, 9, 15, 24)), k = R.int(0, 2);
    var q = ['Primul stâlp al unei sere are ' + a + ' dm, iar fiecare stâlp următor este cu ' + r + ' dm mai înalt. Ce înălțime, în dm, are stâlpul cu numărul ' + n + '?', 'Într-o sală primul rând are ' + pl(a + 10, 'loc', 'locuri') + ', iar fiecare rând următor are cu ' + r + ' mai multe. Câte locuri are rândul ' + n + '?', 'Maria face ' + pl(a, 'genuflexiune', 'genuflexiuni') + ' în prima zi și cu ' + r + ' mai multe în fiecare zi următoare. Câte face în ziua ' + n + '?'][k], f = k === 1 ? a + 10 : a;
    return num(q, undefined, f + (n - 1) * r, 'Este o progresie aritmetică: a_1 = ' + f + ', r = ' + r + '. Atunci ' + sb('a', n) + ' = ' + f + ' + ' + (n - 1) + ' · ' + r + ' = ' + (f + (n - 1) * r) + '.', 'Care este primul termen și care este rația?', { kind: 'ywt' });
  };
  G.yTemp = function (R, lvl) {
    var t = R.int(18, 30), d = R.pick([5, 6, 7, 8]), n = R.int(4, 15), v = F(t * 10 - d * n, 10);
    return num('La poalele muntelui sunt ' + t + ' °C. La fiecare 100 m urcați, temperatura scade cu 0,' + d + ' °C. Câte grade sunt la înălțimea de ' + n * 100 + ' m?', undefined, v, 'Urcăm ' + n + ' trepte de câte 100 m. Temperatura este ' + t + ' − ' + n + ' · 0,' + d + ' = ' + PM.fmtDec(v) + ' °C.', 'De câte ori scade temperatura?', { kind: 'ytemp', form: 'dec' });
  };

  /* ================= 3.3 Media vecinilor ================= */
  var MD = 'Într-o progresie aritmetică, fiecare termen este **media aritmetică** a vecinilor lui.';
  G.yMean = function (R, lvl) {
    var a = R.int(lvl ? -20 : 1, 30), r = R.int(2, 14), k = tier(lvl, 0, R.int(0, 1), R.int(0, 2)), L = [a, a + r, a + 2 * r]; if (lvl && R.bool()) L.reverse();
    return num('Numerele sunt în progresie aritmetică. Ce număr lipsește?', L.map(function (x, i) { return i === (k ? k === 1 ? 2 : 0 : 1) ? '▢' : I(x); }).join(', '), L[k ? k === 1 ? 2 : 0 : 1], MD + ' ' + (k ? 'Rația este ' + I(L[1] - L[0]) + ', iar numerele sunt ' + lst(L, false) + '.' : '(' + I(L[0]) + ' + ' + P(L[2]) + ') : 2 = ' + I(L[1]) + '.'), k ? 'Află întâi rația.' : 'Adună vecinii și împarte la 2.', { kind: 'ymean' });
  };
  G.yMeanX = function (R, lvl) {
    /* A = a1 x + a0 etc.; 2B = A + C are o singură soluție */
    var x, A, B, C, g = 0, ok; do { x = R.int(lvl ? -4 : 1, 8); A = [R.int(1, 3), R.int(-5, 6)]; B = [R.int(1, 3), R.int(-5, 6)]; C = [R.int(1, 5), 0]; C[1] = 2 * (B[0] * x + B[1]) - (A[0] * x + A[1]) - C[0] * x; ok = 2 * B[0] - A[0] - C[0] !== 0 && Math.abs(C[1]) <= 15 && B[0] * x + B[1] !== A[0] * x + A[1]; } while (!ok && g++ < 500);
    var w = function (z) { return H.axb(z[0], z[1]); };
    return num('Pentru ce valoare a lui x sunt numerele în progresie aritmetică?', w(A) + '; ' + w(B) + '; ' + w(C), x, 'Dublul numărului din mijloc este suma vecinilor: 2(' + w(B) + ') = (' + w(A) + ') + (' + w(C) + '). Obținem x = ' + I(x) + '. Verificare: ' + [A, B, C].map(function (z) { return I(z[0] * x + z[1]); }).join('; ') + '.', 'Scrie că dublul celui din mijloc este suma vecinilor.', { kind: 'yapx' });
  };
  G.yInsert = function (R, lvl) {
    var a = R.int(lvl ? -8 : 1, 15), r = R.int(2, 9), k = tier(lvl, 2, 2, 3), L = range(0, k + 1, function (i) { return a + r * i; }), T1 = L.slice(1, -1), W = [T1[0] + 1, T1[k - 1] - 1, T1[0] - 1, T1[k - 1] + 1].filter(function (x) { return T1.indexOf(x) < 0; });
    return fillK(fill(R, 'Pune ' + (k === 2 ? 'două' : 'trei') + ' numere între ' + I(L[0]) + ' și ' + I(L[k + 1]) + ' ca să obții o progresie aritmetică.', [I(L[0]) + new Array(k + 1).join(', ▢') + ', ' + I(L[k + 1])], T1.concat(W.slice(0, 6 - k)).map(I), function (S) { return S.every(function (s, i) { return s === I(T1[i]); }); }, 'De la ' + I(L[0]) + ' la ' + I(L[k + 1]) + ' sunt ' + (k + 1) + ' pași egali, deci r = ' + r + '.', 'Câți pași sunt de la primul număr la ultimul?'), 'yapins');
  };
  G.yApMaze = function (R, lvl) {
    var g = function () { var a = R.int(lvl ? -6 : 1, 15), r = nz(R, -6, 8); return lst([a, a + r, a + 2 * r], false); }, b = function () { var a = R.int(1, 12), r = R.int(1, 6); return R.pick([lst([a, a + r, a + 2 * r + R.pick([1, -1, 2])], false), lst([r + 1, 2 * r + 2, 4 * r + 4], false)]); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe numere în **progresie aritmetică**.', { k: 'aptri' }, g, b, MD + ' De exemplu, 3, 7, 11: 3 + 11 = 2 · 7.', 'Suma celor din margini trebuie să fie dublul celui din mijloc.');
  };
  G.yPairSum = function (R, lvl) {
    var z = ap(R, lvl), n = R.int(8, tier(lvl, 10, 16, 30)), k = R.int(2, 5), k2 = lvl > 1 ? R.int(k + 1, Math.floor(n / 2)) : 1, s = at(z, k) + at(z, n + 1 - k); if (k2 === k) k2 = 1;
    return num('Într-o progresie aritmetică ' + sb('a', k) + ' + ' + sb('a', n + 1 - k) + ' = ' + I(s) + '. Cât este ' + sb('a', k2) + ' + ' + sb('a', n + 1 - k2) + '?', undefined, s, 'Suma rangurilor este aceeași: ' + k + ' + ' + (n + 1 - k) + ' = ' + k2 + ' + ' + (n + 1 - k2) + ' = ' + (n + 1) + '. Un termen crește cu cât scade celălalt, deci suma rămâne ' + I(s) + '.', 'Adună rangurile în ambele sume.', { kind: 'ypair' });
  };

  /* ================= 4.1 Ideea lui Gauss ================= */
  var GS = 'Termenii egal depărtați de capete dau aceeași sumă: a_1 + a_n.';
  G.yGauss = function (R, lvl) {
    var n = tier(lvl, 6, 8, 10), r = R.int(tier(lvl, 1, 2, 2), tier(lvl, 3, 6, 9)), a = R.int(1, lvl ? 12 : 5), L = range(0, n - 1, function (i) { return a + r * i; }), s = L[0] + L[n - 1];
    return { t: 'gauss', kind: 'ygauss', vals: L, s: s, show: lvl === 0, q: 'Atinge câte două numere cu **aceeași sumă**, până nu mai rămâne niciunul.', why: GS + ' Aici sunt ' + n / 2 + ' perechi cu suma ' + s + ', deci suma tuturor este ' + n / 2 + ' · ' + s + ' = ' + n / 2 * s + '.', hint: 'Începe cu primul și cu ultimul.' };
  };
  G.ySumN = function (R, lvl) {
    var k = lvl === 0 ? 1 : R.int(1, 3), n = R.int(tier(lvl, 2, 3, 5), tier(lvl, 6, 10, 20)) * 10, e, s;
    if (k === 1) { e = '1 + 2 + 3 + … + ' + n; s = n * (n + 1) / 2; } else if (k === 2) { n = n / 2; e = '1 + 3 + 5 + … + ' + (2 * n - 1); s = n * n; } else { n = n / 2; e = '2 + 4 + 6 + … + ' + 2 * n; s = n * (n + 1); }
    return num('Calculează suma.', e, s, 'Sunt ' + pl(n, 'termen', 'termeni') + '. Primul și ultimul dau împreună ' + (k === 1 ? n + 1 : k === 2 ? 2 * n : 2 * n + 2) + '. Suma este ' + (k === 1 ? n + 1 : k === 2 ? 2 * n : 2 * n + 2) + ' · ' + n + ' : 2 = ' + s + '.', 'Câți termeni sunt? Cât dau primul și ultimul?', { kind: 'ysum' });
  };
  G.yCount = function (R, lvl) {
    var a = R.int(1, 12), r = R.int(2, 9), n = R.int(6, tier(lvl, 12, 25, 60));
    return num('Câți termeni are suma?', lst([a, a + r, a + 2 * r], false).replace(/, /g, ' + ') + ' + … + ' + (a + (n - 1) * r), n, 'Numărăm pașii: (' + (a + (n - 1) * r) + ' − ' + a + ') : ' + r + ' = ' + (n - 1) + '. Termenii sunt cu unul mai mulți decât pașii: ' + n + '.', 'Câți pași de câte ' + r + ' sunt? Apoi adună 1.', { kind: 'ycount' });
  };
  G.ySumFill = function (R, lvl) {
    var a = R.int(1, 9), r = R.int(2, 6), n = 2 * R.int(3, tier(lvl, 5, 8, 12)), l, S, tl; if (a === n) a++; l = a + (n - 1) * r; S = n * (a + l) / 2; tl = [a, l, n, r, n - 1, l + r].filter(function (x, i, L) { return L.indexOf(x) === i; });
    return fillK(fill(R, 'O progresie aritmetică are a_1 = ' + a + ', ' + sb('a', n) + ' = ' + l + '. Completează formula pentru suma celor ' + n + ' termeni.', ['{▢ + ▢/2} · ▢ = ' + S], tl, function (Q) { return (+Q[0] + +Q[1]) * Q[2] === 2 * S; }, 'S_n = {a_1 + a_n/2} · n. Aici {' + a + ' + ' + l + '/2} · ' + n + ' = ' + S + '.', 'Primul plus ultimul, împărțit la 2, ori numărul de termeni.'), 'yfree');
  };
  G.ySumSteps = function (R, lvl) {
    var a = R.int(1, 9), r = R.int(2, 7), n = R.int(8, tier(lvl, 12, 20, 40)), l = a + (n - 1) * r; if (n * (a + l) % 2) n++; l = a + (n - 1) * r;
    return orderQ('Calculăm suma ' + a + ' + ' + (a + r) + ' + ' + (a + 2 * r) + ' + … + ' + l + '. Pune pașii în ordine.', ['Rația este ' + (a + r) + ' − ' + a + ' = ' + r, 'Pașii sunt (' + l + ' − ' + a + ') : ' + r + ' = ' + (n - 1), 'Termenii sunt ' + (n - 1) + ' + 1 = ' + n, 'Suma este (' + a + ' + ' + l + ') · ' + n + ' : 2', 'Suma este ' + n * (a + l) / 2], 'Ca să folosim formula sumei, trebuie să știm **câți** termeni sunt. Numărul lor vine din rație.', 'Nu putem aplica formula fără numărul de termeni.');
  };

  /* ================= 4.2 Formula sumei ================= */
  G.yS1 = function (R, lvl) {
    var n = R.int(6, tier(lvl, 12, 30, 100)), a = R.int(lvl ? -10 : 1, 20), l = a + (n - 1) * nz(R, lvl ? -4 : 1, 7), S = F((a + l) * n, 2); if (S.d !== 1) return G.yS1(R, lvl);
    return num('O progresie aritmetică are a_1 = ' + I(a) + ' și ' + sb('a', n) + ' = ' + I(l) + '. Cât este suma primilor ' + pl(n, 'termen', 'termeni') + '?', undefined, S, 'S_n = {a_1 + a_n/2} · n = (' + I(a) + ' + ' + P(l) + ') · ' + n + ' : 2 = ' + I(S.n) + '.', 'Primul plus ultimul, ori numărul de termeni, împărțit la 2.', { kind: 'ys1' });
  };
  G.yS2 = function (R, lvl) {
    var z = ap(R, lvl), n = R.int(5, tier(lvl, 10, 20, 40)), l = at(z, n), S = (z.a + l) * n / 2;
    return num('O progresie aritmetică are a_1 = ' + I(z.a) + ' și r = ' + I(z.r) + '. Cât este ' + sb('S', n) + ', suma primilor ' + pl(n, 'termen', 'termeni') + '?', undefined, S, 'Întâi ' + sb('a', n) + ' = ' + I(z.a) + ' + ' + (n - 1) + ' · ' + P(z.r) + ' = ' + I(l) + '. Apoi ' + sb('S', n) + ' = (' + I(z.a) + ' + ' + P(l) + ') · ' + n + ' : 2 = ' + I(S) + '.', 'Află întâi ultimul termen.', { kind: 'ys2' });
  };
  G.ySBug = function (R, lvl) {
    var a = R.int(2, 9), r = R.int(2, 6), n = 2 * R.int(4, 9), k = R.int(1, 2), l = a + (n - 1) * r, l2 = a + n * r, L = k === 1 ? [sb('S', n) + ' cu a_1 = ' + a + ' și r = ' + r, sb('a', n) + ' = ' + a + ' + ' + n + ' · ' + r + ' = ' + l2, sb('S', n) + ' = (' + a + ' + ' + l2 + ') · ' + n + ' : 2', sb('S', n) + ' = ' + (a + l2) * n / 2] : [sb('S', n) + ' cu a_1 = ' + a + ' și r = ' + r, sb('a', n) + ' = ' + a + ' + ' + (n - 1) + ' · ' + r + ' = ' + l, sb('S', n) + ' = (' + a + ' + ' + l + ') · ' + n, sb('S', n) + ' = ' + (a + l) * n];
    return { t: 'bug', kind: 'ysbug', of: [a, r, n], q: 'Cineva calculează o sumă. Care linie conține prima greșeală?', lines: L, bad: k, why: k === 1 ? 'Până la termenul ' + n + ' sunt ' + (n - 1) + ' pași, nu ' + n + '. Corect: ' + sb('a', n) + ' = ' + l + '.' : 'Suma (a_1 + a_n) · n numără fiecare termen de două ori. Trebuie împărțită la 2. Corect: ' + (a + l) * n / 2 + '.', hint: 'Compară fiecare linie cu formulele.' };
  };
  G.ySeats = function (R, lvl) {
    var a = R.int(3, 6), r = R.int(1, tier(lvl, 2, 3, 3)), n = R.int(3, tier(lvl, 5, 6, 7)), S = n * (2 * a + (n - 1) * r) / 2;
    return { t: 'seats', a: a, r: r, n: n, goal: S, max: 8, q: 'Primul rând al unui amfiteatru are ' + pl(a, 'loc', 'locuri') + ', iar fiecare rând următor are cu ' + r + ' mai ' + (r === 1 ? 'mult' : 'multe') + '. Câte rânduri trebuie pentru exact **' + pl(S, 'loc', 'locuri') + '**?', why: 'Rândurile au ' + lst(range(0, n - 1, function (i) { return a + r * i; }), false) + ' locuri. Suma lor este ' + S + ', deci sunt ' + n + ' rânduri.', hint: 'Adună locurile rând cu rând.' };
  };
  G.yFromS = function (R, lvl) {
    var a = R.int(1, 3), b = nz(R, lvl ? -4 : 1, 6), n = R.int(3, tier(lvl, 6, 9, 12)), t = (a === 1 ? '' : a) + 'n^2' + (b > 0 ? ' + ' : ' − ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'n', s = function (k) { return a * k * k + b * k; };
    return num('Suma primilor n termeni ai unui șir este ' + eqn('S', t) + '. Cât este termenul ' + sb('a', n) + '?', undefined, s(n) - s(n - 1), 'Din suma primilor ' + n + ' termeni scădem suma primilor ' + (n - 1) + ': ' + sb('S', n) + ' − ' + sb('S', n - 1) + ' = ' + I(s(n)) + ' − ' + P(s(n - 1)) + ' = ' + I(s(n) - s(n - 1)) + '.', 'Ce are suma ' + sb('S', n) + ' în plus față de ' + sb('S', n - 1) + '?', { kind: 'yfroms' });
  };
  G.ySumSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 12; i++) { var a = i % 3 ? R.int(1, 6) : 1, r = i % 3 ? R.int(1, 5) : 1, n = 2 * R.int(3, tier(lvl, 5, 8, 10)), S = n * (2 * a + (n - 1) * r) / 2, ok = i % 2; (ok ? A : B).push({ t: a + ' + ' + (a + r) + ' + … + ' + (a + (n - 1) * r) + ' = ' + (ok ? S : S + R.pick([a, r * 2, 10, -10, n])) }); }
    return swipe(R, 'Adună ca Gauss. Adevărat sau fals?', A, B, GS + ' Înmulțim această sumă cu numărul de perechi.', 'Câți termeni sunt și cât dă o pereche?');
  };

  /* ================= 4.3 Probleme ================= */
  G.yApWordS = function (R, lvl) {
    var k = R.int(0, 4), n = R.int(5, tier(lvl, 8, 12, 20)), a, r, q;
    if (k === 0) { a = R.int(10, 40); r = R.int(2, 8); q = 'Primul rând al unui amfiteatru are ' + pl(a, 'loc', 'locuri') + ', iar fiecare rând următor are cu ' + r + ' mai multe. Câte locuri sunt pe ' + pl(n, 'rând', 'rânduri') + '?'; }
    else if (k === 1) { a = R.int(5, 20); r = R.int(2, 6); q = 'Ana citește ' + pl(a, 'pagină', 'pagini') + ' în prima zi și cu ' + r + ' mai multe în fiecare zi următoare. Câte pagini citește în ' + pl(n, 'zi', 'zile') + '?'; }
    else if (k === 2) { a = 10 * R.int(15, 30); r = 10 * R.int(2, 6); q = 'Fântânarii primesc ' + pl(a, 'leu', 'lei') + ' pentru primul metru săpat și cu ' + pl(r, 'leu', 'lei') + ' mai mult pentru fiecare metru următor. Câți lei primesc pentru ' + pl(n, 'metru', 'metri') + '?'; }
    else if (k === 3) { a = 5; r = 10; n = R.int(3, 9); q = 'O piatră cade 5 m în prima secundă și cu 10 m mai mult în fiecare secundă următoare. Câți metri parcurge în ' + n + ' secunde?'; }
    else { a = R.int(20, 60); r = R.int(5, 15); q = 'Mihai pune la pușculiță ' + pl(a, 'leu', 'lei') + ' în prima lună și cu ' + pl(r, 'leu', 'lei') + ' mai mult în fiecare lună următoare. Câți lei strânge în ' + pl(n, 'lună', 'luni') + '?'; }
    var l = a + (n - 1) * r, S = n * (a + l) / 2;
    return num(q, undefined, S, 'Progresie aritmetică: a_1 = ' + a + ', r = ' + r + ', ' + sb('a', n) + ' = ' + l + '. Suma este (' + a + ' + ' + l + ') · ' + n + ' : 2 = ' + S + '.', 'Se cere suma, nu ultimul termen.', { kind: 'yws' });
  };
  G.yHike = function (R, lvl) {
    var a = R.int(4, 10), r = R.int(1, 4), n = R.int(3, tier(lvl, 5, 8, 10)), S = n * (2 * a + (n - 1) * r) / 2;
    return num('Un ciclist parcurge ' + a + ' km în prima oră și cu ' + r + ' km mai mult în fiecare oră următoare. În câte ore parcurge ' + S + ' km?', undefined, n, 'Suma primilor n termeni trebuie să fie ' + S + '. Pentru n = ' + n + ' avem ' + lst(range(0, n - 1, function (i) { return a + r * i; }), false).replace(/, /g, ' + ') + ' = ' + S + '.', 'Adună orele una câte una sau rezolvă ecuația cu formula sumei.', { kind: 'ywn' });
  };
  G.ySumX = function (R, lvl) {
    var a = R.int(1, 6), r = R.int(2, 7), n = R.int(5, tier(lvl, 7, 12, 18)), x = a + (n - 1) * r, S = n * (a + x) / 2;
    return num('Termenii din stânga sunt în progresie aritmetică. Cât este x?', a + ' + ' + (a + r) + ' + ' + (a + 2 * r) + ' + … + x = ' + S, x, 'Din formula sumei aflăm întâi numărul de termeni: n = ' + n + '. Apoi x = ' + a + ' + ' + (n - 1) + ' · ' + r + ' = ' + x + '.', 'Află întâi câți termeni sunt.', { kind: 'ysx' });
  };
  G.yMult = function (R, lvl) {
    var d = R.pick(tier(lvl, [5, 10, 20], [6, 7, 9, 11, 12], [7, 8, 13, 15])), r = lvl === 2 ? R.int(1, Math.min(4, d - 1)) : 0, a, l, n, S; a = Math.ceil((10 - r) / d) * d + r; l = Math.floor((99 - r) / d) * d + r; n = (l - a) / d + 1; S = n * (a + l) / 2;
    return num('Cât este suma tuturor numerelor de două cifre care ' + (r ? 'dau restul ' + r + ' la împărțirea cu ' + d : 'se împart exact la ' + d) + '?', undefined, S, 'Numerele sunt ' + a + ', ' + (a + d) + ', …, ' + l + '. Sunt ' + pl(n, 'termen', 'termeni') + ', deci suma este (' + a + ' + ' + l + ') · ' + n + ' : 2 = ' + S + '.', 'Care este cel mai mic și care este cel mai mare?', { kind: 'ymult' });
  };
  G.yWordKind = function (R, lvl) {
    var A = R.shuffle([['Ce salariu are în luna a zecea?', 0], ['Câți lei a primit în total în zece luni?', 1], ['Câți kilometri aleargă în ziua a șaptea?', 0], ['Câți kilometri aleargă în toate cele șapte zile?', 1], ['Câte locuri are ultimul rând?', 0], ['Câte locuri are toată sala?', 1], ['Ce înălțime are stâlpul al optulea?', 0], ['Câte cărămizi sunt în tot zidul?', 1], ['În ce zi ajunge la 50 de flotări pe zi?', 2], ['Pe ce rând sunt 40 de locuri?', 2], ['În a câta lună pune la pușculiță 100 de lei?', 2]]), L = [], c = [0, 0, 0];
    A.forEach(function (z) { if (c[z[1]] < 2) { c[z[1]]++; L.push({ t: z[0], b: z[1] }); } });
    return { t: 'bins', kind: 'ywk', q: 'Totul crește cu același număr. Ce trebuie să aflăm la fiecare întrebare?', bins: [{ l: 'a_n', s: 'un termen' }, { l: 'S_n', s: 'suma' }, { l: 'n', s: 'rangul' }], items: R.shuffle(L), why: '**În total** înseamnă sumă. **În ziua a șaptea** înseamnă un termen. Întrebările **pe ce rând** și **în ce zi** cer rangul.', hint: 'Caută cuvintele „în total”, „toate”, „pe ce”, „în ce”.' };
  };

  PG.G = G;
  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

/* ============================================================
   Parcurs: generatoare pentru clasa a 11-a, capitolul 1, temele 5 - 8: progresii geometrice, limita unui șir, calculul limitelor.
   Ajutoarele sunt în PG.h11 (gens11a.js), jocurile noi în games11.js.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens11a.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, Z = PG.h10, F = PM.F, pl = PM.pl;
  var some = H.some, maze = H.maze, memory = H.memory, multi = H.multi, orderQ = H.orderQ, I = H.I, P = H.P, swipe = H.swipe, num = Z.num, fill = Z.fill, ip = Z.ip, domino = Z.domino, pw = Z.pw;
  var h = PG.h11, sb = h.sb, T = h.T, fr = h.fr, lst = h.lst, range = h.range, lin = h.lin, nz = h.nz, eqn = h.eqn, fillK = h.fillK;
  var PT = function (f) { var t = T(f); return /^−/.test(t) ? '(' + t + ')' : t; };           /* cu paranteze la negative */
  var qp = function (q, n) { return (q.d > 1 ? '(' + T(q) + ')' : q.n < 0 ? '(' + I(q.n) + ')' : q.n) + '^' + (n < 10 ? n : '{' + n + '}'); };
  var pwF = function (q, n) { var r = F(1); for (var i = 0; i < n; i++) r = PM.mul(r, q); return r; };
  var gat = function (z, n) { return PM.mul(z.b, pwF(z.q, n - 1)); };
  /* o progresie geometrică cu numere mici */
  var gp = function (R, lvl) {
    var k = R.int(0, tier(lvl, 0, 2, 3)), q, b;
    if (k === 0) { q = F(R.pick([2, 3, 4, 5, 10])); b = F(R.int(1, 7)); } else if (k === 1) { q = F(R.pick([-2, -3])); b = F(R.int(1, 6)); } else if (k === 2) { q = F(1, R.pick([2, 3])); b = F((q.d === 2 ? 32 : 81) * R.int(1, 5)); } else { q = R.pick([F(3, 2), F(2, 3), F(-1, 2)]); b = F((q.d === 3 ? 81 : 32) * R.int(1, 3)); }
    return { b: b, q: q };
  };
  var GW = 'La o progresie geometrică, fiecare termen se obține din cel dinainte prin înmulțirea cu același număr, **rația q**.';
  var terms = function (z, k) { return range(1, k, function (n) { return gat(z, n); }); };

  /* ================= 5.1 Rația q ================= */
  G.yGpQ = function (R, lvl) {
    var z = gp(R, lvl), L = terms(z, 4);
    return num('Care este rația progresiei geometrice ' + lst(L) + '?', undefined, z.q, 'Rația este câtul dintre un termen și cel dinainte: ' + T(L[1]) + ' : ' + PT(L[0]) + ' = ' + T(z.q) + '.', 'Împarte al doilea termen la primul.', { kind: 'ygpq' });
  };
  G.yGpStairs = function (R, lvl) {
    var L = R.pick([[1, 2, 4, 8, 16, 32], [3, 6, 12, 24, 48], [1, 3, 9, 27], [2, 6, 18, 54], [48, 24, 12, 6, 3], [54, 18, 6, 2], [40, 20, 10, 5], [2, 4, 8, 16, 32]]), n = L.length, hd = lvl === 0 ? [n - 2] : lvl === 1 ? [1, n - 1] : n > 4 ? [1, 2, 4] : [1, 2];
    return h.stairs('Treptele sunt termenii unei progresii geometrice. Potrivește ' + (hd.length > 1 ? 'treptele care lipsesc.' : 'treapta care lipsește.'), L, hd, 'Rația este ' + T(F(L[1], L[0])) + '. Termenii sunt ' + lst(L, false) + '.', 'Fiecare treaptă este de același număr de ori mai înaltă sau mai joasă.', { kind: 'ystep' });
  };
  G.yGpIntr = function (R, lvl) {
    var q = R.pick([2, 3, -2].slice(0, tier(lvl, 2, 3, 3))), b = R.int(1, 5), L = range(0, 5, function (i) { return b * ip(q, i); }), i = R.int(1, 4), bad = L[i] + R.pick([1, -1, 2]) * (Math.abs(L[i]) > 30 ? 3 : 1);
    return h.intr(R, 'O progresie geometrică are un termen scris greșit. Atinge-l.', L, i, bad, GW + ' Aici q = ' + I(q) + ', deci pe locul ' + (i + 1) + ' trebuia ' + I(L[i]) + '.', 'Împarte fiecare termen la cel dinainte.', 'ygeo');
  };
  G.yGpRiver = function (R, lvl) {
    var q = R.pick(tier(lvl, [2, 3], [2, 3, -2], [-2, -3, 2, 4])), b = R.int(1, 4);
    return h.river(R, 'Treci râul. Pornești de la ' + b + ' și fiecare piatră continuă progresia geometrică cu rația **' + I(q) + '**.', b, function (x) { return x * q; }, function (x, y) { return R.pick([-y, x + q, y + 2, y - 2, y + 10, x * (q + 1), y - x]); }, tier(lvl, 4, 5, 5), 'La fiecare pas înmulțim cu ' + I(q) + '.', q < 0 ? 'Rația este negativă, deci semnele alternează.' : 'Înmulțește ultimul număr cu rația.');
  };
  G.yApGp = function (R, lvl) {
    var mk = function (k) { var a = R.int(1, 9), r = R.int(2, 6), q = R.pick([2, 3, -2]); return { t: lst(k === 0 ? range(0, 3, function (i) { return lvl && r % 2 ? a + 20 - r * i : a + r * i; }) : k === 1 ? (lvl && r % 2 ? [8 * a, 4 * a, 2 * a, a] : range(0, 3, function (i) { return a * ip(q, i); })) : R.pick([[1, 4, 9, 16], [a, a + 1, a + 3, a + 6], [1, 2, 3, 5], [a, 2 * a, 3 * a, 5 * a], [2, 4, 8, 14]]), false), b: k }; };
    return { t: 'bins', kind: 'yapgp', q: 'Trage fiecare șir în cutia lui.', bins: [{ l: 'Aritmetică', s: 'adunăm mereu r' }, { l: 'Geometrică', s: 'înmulțim mereu cu q' }, { l: 'Niciuna', s: '' }], items: R.shuffle(some(R, function (i) { return mk(i < 3 ? i : R.int(0, 2)); }, 6, function (z) { return z.t; })), why: 'La progresia **aritmetică** diferențele sunt egale. La cea **geometrică** sunt egale rapoartele.', hint: 'Calculează diferențele, apoi rapoartele.' };
  };
  G.yGpMono = function (R, lvl) {
    var L = [['b_1 > 0 și q > 1', 0], ['b_1 < 0 și 0 < q < 1', 0], ['b_1 > 0 și 0 < q < 1', 1], ['b_1 < 0 și q > 1', 1], ['q < 0', 2], ['q = 1', 3]], num1 = lvl === 0 || R.bool(), k = R.int(0, 5), b = R.int(2, 9), q = [F(3), F(1, 2), F(1, 3), F(2), F(-2), F(1)][k], neg = k === 1 || k === 3;
    var e = num1 ? 'b_1 = ' + (neg ? '−' : '') + b + ', q = ' + T(q) : L[k][0];
    return { t: 'mc', kind: 'ygpm', fixed: true, q: 'Cum este o progresie geometrică cu aceste date?', eq: e, of: [neg ? -b : b, q.n / q.d], opts: ['strict crescătoare', 'strict descrescătoare', 'nu este monotonă', 'constantă'], a: L[k][1], why: (num1 ? 'Primii termeni: ' + lst(range(1, 3, function (n) { return PM.mul(F(neg ? -b : b), pwF(q, n - 1)); })) + '. ' : '') + (k === 4 ? 'Când q este negativ, semnele alternează.' : k === 5 ? 'Înmulțim mereu cu 1, deci termenii sunt egali.' : 'Contează și semnul primului termen, și dacă q este mai mare sau mai mic decât 1.'), hint: 'Scrie primii trei termeni pentru niște numere simple.' };
  };
  G.yGpSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 14; i++) { var z = gp(R, Math.min(lvl, 1)), k = R.int(3, 5), ok = i % 2, v = gat(z, k), w = ok ? v : R.pick([PM.mul(v, z.q), PM.neg(v), PM.mul(z.b, PM.mul(z.q, F(k)))]); if (!ok && PM.eq(v, w)) continue; if (i % 3) (ok ? A : B).push({ t: 'b_1 = ' + T(z.b) + ', q = ' + T(z.q) + '\n' + sb('b', k) + ' = ' + T(w) }); else { var L = terms(z, 4); if (!ok) L[3] = PM.add(L[3], F(R.pick([2, -2]))); (ok ? A : B).push({ t: lst(L, false) + '\neste progresie geometrică' }); } }
    return swipe(R, 'Adevărat sau fals? Literele b și q sunt ale unei progresii geometrice.', A, B, GW + ' Până la termenul cu rangul n înmulțim cu q de n − 1 ori.', 'De la b_1 la b_4 înmulțim de 3 ori.');
  };

  /* ================= 5.2 Termenul general ================= */
  G.yGpN = function (R, lvl) {
    var z = gp(R, lvl), n = R.int(4, z.q.d > 1 ? 5 : Math.abs(z.q.n) > 3 ? 4 : 6), v = gat(z, n);
    return num('O progresie geometrică are b_1 = ' + T(z.b) + ' și q = ' + T(z.q) + '. Cât este ' + sb('b', n) + '?', undefined, v, sb('b', n) + ' = b_1 · q^' + (n - 1) + ' = ' + T(z.b) + ' · ' + qp(z.q, n - 1) + ' = ' + T(v) + '.', 'Exponentul este cu 1 mai mic decât rangul.', { kind: 'ygpn' });
  };
  G.yGpB1 = function (R, lvl) {
    var z = gp(R, lvl), n = R.int(3, z.q.d > 1 ? 4 : 5), v = gat(z, n);
    return num('O progresie geometrică are ' + sb('b', n) + ' = ' + T(v) + ' și q = ' + T(z.q) + '. Cât este b_1?', undefined, z.b, 'Împărțim la rație de ' + (n - 1) + ' ori: b_1 = ' + T(v) + ' : ' + qp(z.q, n - 1) + ' = ' + T(z.b) + '.', 'Mergi înapoi: împarte la q de ' + (n - 1) + ' ori.', { kind: 'ygpb' });
  };
  G.yGpRank = function (R, lvl) {
    var q = R.pick([2, 3, 2, 5]), n = R.int(5, { 2: 11, 3: 8, 5: 6 }[q] - (lvl ? 0 : 1)), b = R.int(1, tier(lvl, 3, 7, 9)), v = b * ip(q, n - 1);
    return num('Al câtelea termen al progresiei geometrice ' + lst([b, b * q, b * q * q]) + ' este egal cu **' + PM.gs(v) + '**?', undefined, n, (b > 1 ? 'Împărțim la primul termen: ' + v + ' : ' + b + ' = ' + v / b + '. ' : '') + 'Avem ' + v / b + ' = ' + q + '^' + (n < 11 ? n - 1 : '{' + (n - 1) + '}') + ', deci n − 1 = ' + (n - 1) + ' și n = ' + n + '.', 'La ce putere ridicăm rația? Apoi adună 1.', { kind: 'ygpk' });
  };
  G.yGpTwo = function (R, lvl) {
    var q = R.pick(tier(lvl, [2, 3], [2, 3, 5], [2, -2, 3, -3])), i = R.int(1, 3), d = R.pick([3, 3, 1, 5].slice(0, lvl ? 4 : 2)), b = R.int(1, 5), v = function (n) { return b * ip(q, n - 1); }; if (d === 5 && Math.abs(q) > 2) d = 3;
    return num('Într-o progresie geometrică ' + sb('b', i) + ' = ' + I(v(i)) + ' și ' + sb('b', i + d) + ' = ' + I(v(i + d)) + '. Cât este rația q?', undefined, q, 'De la rangul ' + i + ' la rangul ' + (i + d) + ' înmulțim cu q de ' + (d === 1 ? 'o singură dată' : d + ' ori') + ': ' + (d === 1 ? 'q' : 'q^' + d) + ' = ' + I(v(i + d)) + ' : ' + P(v(i)) + ' = ' + I(ip(q, d)) + ', deci q = ' + I(q) + '.', 'Împarte cei doi termeni.', { kind: 'ygptwo' });
  };
  G.yGpForm = function (R, lvl) {
    var q = R.int(2, 5), b = R.pick([1, 2, 3, 4, 5, 6, 7].filter(function (x) { return x !== q; })), e = '^{n − 1}', L = range(0, 3, function (i) { return b * ip(q, i); }), c = b === 1 ? '' : b + ' · ';
    return mcS(R, 'Ce formulă are progresia geometrică ' + lst(L) + '?', 'b_n = ' + c + q + e, ['b_n = ' + c + q + '^n', 'b_n = ' + (b === 1 ? '2 · ' + q : q + ' · ' + (b === 1 ? 2 : b)) + e, 'b_n = ' + b + ' + ' + q + '(n − 1)', 'b_n = ' + (b === 1 ? '' : b) + (b === 1 ? q + 'n' : ' · ' + q + 'n')], { kind: 'yform', why: 'b_n = b_1 · q^{n − 1}, cu b_1 = ' + b + ' și q = ' + q + '. Verificare pentru n = 1: ' + b + ' · ' + q + '^0 = ' + b + '.', hint: 'Pune n = 1: trebuie să obții primul termen.' });
  };
  G.yGpDom = function (R, lvl) {
    var L = some(R, function () { var q = R.pick([2, 3, 5, -2]), n = R.int(2, q === 5 ? 3 : 5), b = R.int(1, 5); return { v: b * ip(q, n - 1), t: b + ' · ' + (q < 0 ? '(' + I(q) + ')' : q) + '^{' + n + ' − 1}' }; }, 5, function (z) { return z.v; });
    return domino(R, 'Leagă piesele. Formula b_n = b_1 · q^{n − 1} dă termenul de pe piesa următoare.', L.map(function (z) { return [I(z.v), z.t]; }), 'Calculăm întâi exponentul, apoi puterea și la final înmulțim cu primul termen.', 'Exponentul este n − 1.');
  };
  G.yChess = function (R, lvl) {
    var sum = lvl > 0 && R.bool(0.6), n = R.int(5, tier(lvl, 9, 12, 15)), v = sum ? ip(2, n) - 1 : ip(2, n - 1);
    return { t: 'chess', n: n, goal: v, sum: sum, q: 'Pe primul pătrat al tablei de șah punem un bob de grâu, iar pe fiecare pătrat următor de 2 ori mai multe. ' + (sum ? 'Până la ce pătrat am pus **în total** ' + PM.gs(v) + ' de boabe?' : 'Pe ce pătrat stau **' + pl(v, 'bob', 'boabe').replace(String(v), PM.gs(v)) + '**?'), why: sum ? 'Primele n pătrate au în total 2^n − 1 boabe. ' + PM.gs(v) + ' = ' + PM.gs(v + 1) + ' − 1 = 2^' + (n < 10 ? n : '{' + n + '}') + ' − 1, deci n = ' + n + '.' : 'Pe pătratul n sunt 2^{n − 1} boabe. ' + PM.gs(v) + ' = 2^' + (n < 11 ? n - 1 : '{' + (n - 1) + '}') + ', deci n = ' + n + '.', hint: sum ? 'Adună 1 și caută puterea lui 2.' : 'Pe primul pătrat este 2^0 = 1 bob.' };
  };
  G.yPiano = function (R, lvl) {
    var a = 10 * R.int(2, 6), q = R.pick([2, 2, 3]), k = R.int(2, q === 2 ? tier(lvl, 4, 5, 6) : 3), v = a * ip(q, k);
    return num('Pentru a urca un pian la etajul 2 se plătesc ' + pl(a, 'leu', 'lei') + ', iar pentru fiecare etaj următor de ' + q + ' ori mai mult decât pentru cel dinainte. Pentru ultimul etaj s-au plătit ' + pl(v, 'leu', 'lei') + '. La ce etaj a ajuns pianul?', undefined, 2 + k, 'Prețul s-a înmulțit cu ' + q + ' de ' + k + ' ori: ' + v + ' : ' + a + ' = ' + ip(q, k) + ' = ' + q + '^' + k + '. Pornim de la etajul 2, deci 2 + ' + k + ' = ' + (2 + k) + '.', 'De câte ori s-a înmulțit prețul?', { kind: 'ypiano' });
  };
  G.yGpWord = function (R, lvl) {
    var k = R.int(0, 2), a, q, n, v, t;
    if (k === 0) { a = R.int(1, 5); n = R.int(4, tier(lvl, 6, 8, 10)); v = F(a * ip(2, n)); t = 'La început sunt ' + pl(a, 'bacterie', 'bacterii') + '. Numărul lor se dublează în fiecare oră. Câte bacterii sunt după ' + n + ' ore?'; q = 2; }
    else if (k === 1) { n = R.int(3, 5); a = R.int(1, 5) * ip(2, n) * 5; v = F(a / ip(2, n)); t = 'În corp sunt ' + a + ' mg de medicament. În fiecare oră cantitatea scade la jumătate. Câte mg rămân după ' + n + ' ore?'; q = F(1, 2); }
    else { a = R.int(2, 9) * 10; q = R.int(2, 3); n = R.int(3, 5); v = F(a * ip(q, n - 1)); t = 'Un clip are ' + pl(a, 'vizualizare', 'vizualizări') + ' în prima zi și de ' + q + ' ori mai multe în fiecare zi față de cea dinainte. Câte vizualizări are în ziua ' + n + '?'; }
    var e = k === 2 ? n - 1 : n, Q = q.d ? q : F(q);
    return num(t, undefined, v, 'Înmulțim cu ' + T(Q) + ' de ' + e + ' ori: ' + a + ' · ' + qp(Q, e) + ' = ' + T(v) + '.', 'De câte ori se repetă înmulțirea?', { kind: 'ywg' });
  };

  /* ================= 5.3 Media geometrică ================= */
  var MG = 'Pătratul unui termen este produsul vecinilor lui: b_n^2 = b_{n−1} · b_{n+1}.';
  G.yGMean = function (R, lvl) {
    var q = R.int(2, 6), b = R.int(1, tier(lvl, 6, 10, 12)), L = [b, b * q, b * q * q]; if (lvl && R.bool()) { var d = R.pick([2, 3]); if (PM.gcd(q, d) === 1) L = [b * d * d, b * d * q, b * q * q]; } if (R.bool(0.3)) L.reverse();
    return num('Numerele sunt **pozitive** și sunt în progresie geometrică. Ce număr lipsește?', L[0] + ', ▢, ' + L[2], L[1], MG + ' Aici ' + L[0] + ' · ' + L[2] + ' = ' + L[0] * L[2] + ' și √' + L[0] * L[2] + ' = ' + L[1] + '.', 'Înmulțește vecinii, apoi extrage radicalul.', { kind: 'ygmean' });
  };
  G.yGInsert = function (R, lvl) {
    var q = R.pick(tier(lvl, [2, 3], [2, 3, 4], [2, 3, -2, -3])), b = R.int(1, 5), L = range(0, 3, function (i) { return b * ip(q, i); }), W = [Math.round((2 * L[0] + L[3]) / 3), Math.round((L[0] + 2 * L[3]) / 3), -L[1], L[2] + b, L[1] + b].filter(function (x) { return x !== L[1] && x !== L[2]; });
    return fillK(fill(R, 'Pune două numere între ' + I(L[0]) + ' și ' + I(L[3]) + ' ca să obții o progresie geometrică.', [I(L[0]) + ', ▢, ▢, ' + I(L[3])], [L[1], L[2]].concat(W.slice(0, 4)).map(I), function (S) { return S[0] === I(L[1]) && S[1] === I(L[2]); }, 'De la ' + I(L[0]) + ' la ' + I(L[3]) + ' înmulțim cu q de 3 ori: q^3 = ' + I(ip(q, 3)) + ', deci q = ' + I(q) + '.', 'Împarte ultimul număr la primul. Al câtelea cub este?'), 'ygins');
  };
  G.yGpMaze = function (R, lvl) {
    var g = function () { var a = R.int(1, 6), q = R.pick([2, 3, 4, -2, 5].slice(0, lvl ? 5 : 3)), L = [a, a * q, a * q * q]; if (R.bool(0.25)) L.reverse(); return lst(L, false); }, b = function () { var a = R.int(1, 6), r = R.int(2, 6); return lst(R.pick([[a, a + r, a + 2 * r], [a, 2 * a, 6 * a], [a, 3 * a, 6 * a], [a, 2 * a, 4 * a + 1]]), false); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe numere în **progresie geometrică**.', { k: 'gptri' }, g, b, MG + ' De exemplu, 2, 6, 18: 2 · 18 = 6 · 6.', 'Produsul celor din margini trebuie să fie pătratul celui din mijloc.');
  };
  G.yGPair = function (R, lvl) {
    var n = R.int(6, tier(lvl, 8, 12, 20)), k = R.int(2, 3), k2 = lvl > 1 ? R.pick([1, 4]) : 1, p = R.int(2, 12) * R.int(2, 9);
    if (k2 === 4 && n < 8) k2 = 1; return num('Într-o progresie geometrică ' + sb('b', k) + ' · ' + sb('b', n + 1 - k) + ' = ' + p + '. Cât este ' + sb('b', k2) + ' · ' + sb('b', n + 1 - k2) + '?', undefined, p, 'Suma rangurilor este aceeași: ' + k + ' + ' + (n + 1 - k) + ' = ' + k2 + ' + ' + (n + 1 - k2) + ' = ' + (n + 1) + '. Un factor se înmulțește cu cât se împarte celălalt, deci produsul rămâne ' + p + '.', 'Adună rangurile în ambele produse.', { kind: 'ypair' });
  };
  G.yGGauss = function (R, lvl) {
    var q = lvl === 0 ? 2 : R.pick([2, 3]), n = q === 3 ? 6 : tier(lvl, 6, 6, 8), b = R.int(1, q === 3 ? 2 : 3), L = range(0, n - 1, function (i) { return b * ip(q, i); }), s = L[0] * L[n - 1];
    return { t: 'gauss', kind: 'yggauss', prod: true, vals: L, s: s, show: lvl === 0, q: 'Progresie geometrică: atinge câte două numere cu **același produs**, până nu mai rămâne niciunul.', why: 'Termenii egal depărtați de capete au același produs: b_1 · b_n. Aici ' + L[0] + ' · ' + L[n - 1] + ' = ' + s + '.', hint: 'Începe cu primul și cu ultimul.' };
  };
  G.yGpX = function (R, lvl) {
    /* x, x + d, x + e în progresie geometrică: (x + d)^2 = x(x + e) → x = d^2 / (e − 2d) */
    var x, d, e, g = 0; do { x = R.int(1, tier(lvl, 6, 9, 12)); d = R.int(1, 12); e = (x + d) * (x + d) / x - x; } while ((e !== Math.floor(e) || e - 2 * d <= 0 || d === e) && g++ < 900);
    if (e !== Math.floor(e)) { x = 2; d = 4; e = 16; }
    return num('Pentru ce număr pozitiv x sunt numerele în progresie geometrică?', 'x; x + ' + d + '; x + ' + e, x, 'Pătratul celui din mijloc este produsul vecinilor: (x + ' + d + ')^2 = x(x + ' + e + '). Termenii cu x^2 se reduc și rămâne ' + (e - 2 * d === 1 ? '' : e - 2 * d) + 'x = ' + d * d + ', deci x = ' + x + '. Numerele sunt ' + lst([x, x + d, x + e], false) + '.', 'Scrie că pătratul celui din mijloc este produsul vecinilor.', { kind: 'ygpx' });
  };

  /* ================= 6.1 Tabla de șah, suma puterilor ================= */
  var SG = 'S_n = {b_1(q^n − 1)/q − 1}';
  G.yPow2Sum = function (R, lvl) {
    var q = lvl === 0 ? 2 : R.pick([2, 3]), n = R.int(4, q === 2 ? tier(lvl, 7, 9, 10) : 6), S = (ip(q, n) - 1) / (q - 1), pwr = R.bool(), e = [0, 1, 2, 3].slice(0, 3).map(function (i) { return ip(q, i); }).join(' + ') + ' + … + ' + (pwr ? q + '^' + (n - 1 < 10 ? n - 1 : '{' + (n - 1) + '}') : ip(q, n - 1));
    return num('Calculează suma.', e, S, 'Sunt ' + n + ' termeni, cu b_1 = 1 și q = ' + q + '. Suma este ' + (q === 2 ? '2^{' + n + '} − 1 = ' + S + '.' : '{' + q + '^{' + n + '} − 1/' + (q - 1) + '} = ' + S + '.'), q === 2 ? 'Suma este cu 1 mai mică decât următoarea putere a lui 2.' : 'Folosește formula sumei.', { kind: 'ygsum' });
  };
  G.yGpS = function (R, lvl) {
    var z = gp(R, lvl), n = R.int(3, Math.abs(z.q.n) > 3 && z.q.d === 1 ? 4 : 5), L = terms(z, n), S = L.reduce(PM.add, F(0)), q1 = PM.sub(z.q, F(1)), pos = q1.n > 0;
    return num('O progresie geometrică are b_1 = ' + T(z.b) + ' și q = ' + T(z.q) + '. Cât este ' + sb('S', n) + ', suma primilor ' + n + ' termeni?', undefined, S, 'Termenii sunt ' + lst(L, false) + '. Suma lor este ' + T(S) + '. Cu formula: ' + sb('S', n) + ' = ' + (z.q.d === 1 ? fr(T(z.b) + ' · (' + qp(z.q, n) + ' − 1)', T(z.q) + ' − 1') : T(z.b) + ' · (1 − ' + qp(z.q, n) + ') : (1 − ' + PT(z.q) + ')') + ' = ' + T(S) + '.', n < 5 ? 'Sunt puțini termeni: îi poți și aduna direct.' : 'Folosește formula sumei.', { kind: 'ygps' });
  };
  G.yGpSFill = function (R, lvl) {
    var q = R.int(2, 5), b = R.int(2, 7), n = R.int(3, q > 3 ? 4 : 6), S; if (n === q) n = q === 4 ? 3 : n + 1; if (b === q) b++; if (b === n) b = 8; S = b * (ip(q, n) - 1) / (q - 1);
    return fillK(fill(R, 'Progresia geometrică are b_1 = ' + b + ' și q = ' + q + '. Completează formula sumei primilor ' + n + ' termeni.', ['{▢ · (▢^{▢} − 1)/' + q + ' − 1} = ' + S], [b, q, n, n - 1, q + 1, b + 1], function (Q) { return Q[0] * (ip(+Q[1], +Q[2]) - 1) === S * (q - 1); }, SG + '. Exponentul este numărul de termeni, ' + n + ', nu ' + (n - 1) + '.', 'Primul termen, apoi rația la puterea n.'), 'yfree');
  };
  G.yGpSSteps = function (R, lvl) {
    var q = R.int(2, 4), b = R.int(2, 6), n = R.int(4, q === 4 ? 4 : 6), l = b * ip(q, n - 1), S = b * (ip(q, n) - 1) / (q - 1);
    return orderQ('Calculăm suma ' + b + ' + ' + b * q + ' + ' + b * q * q + ' + … + ' + l + '. Pune pașii în ordine.', ['Rația este ' + b * q + ' : ' + b + ' = ' + q, l + ' : ' + b + ' = ' + l / b + ' = ' + q + '^{' + (n - 1) + '}', 'Sunt ' + n + ' termeni', 'Suma este {' + b + ' · (' + q + '^{' + n + '} − 1)/' + (q - 1) + '}', 'Suma este ' + S], 'Întâi rația, apoi numărul de termeni, la final formula.', 'Câți termeni sunt? Răspunsul vine din puterea rației.');
  };
  G.yGpSDuel = function (R, lvl) {
    return Z.duel(R, 'Ce sumă este mai mare? Atinge-o.', function () { var g = function () { var q = R.pick([2, 2, 3, 4, 5]), b = R.int(1, 6), n = 4, L = range(0, n - 1, function (i) { return b * ip(q, i); }); if (R.bool(0.5)) { var r = R.int(5, 25), a = R.int(5, 30); L = range(0, 3, function (i) { return a + r * i; }); } return [L.join(' + '), L.reduce(function (s, x) { return s + x; }, 0)]; }, x = g(), y = g(); return [x[0], y[0], x[1], y[1]]; }, 'La o progresie geometrică ultimul termen este cel mai mare și hotărăște suma. La cea aritmetică adunăm primul cu ultimul.', 'Uită-te întâi la termenii cei mai mari.');
  };

  /* ================= 6.2 Formula sumei ================= */
  G.yGpSPick = function (R, lvl) {
    var q = R.int(2, 5), b = R.int(2, 9), n = R.int(5, 12); if (q === b) b++;
    return mcS(R, 'Progresia geometrică are b_1 = ' + b + ' și q = ' + q + '. Cum calculăm suma primilor ' + n + ' termeni?', fr(b + ' · (' + q + '^{' + n + '} − 1)', q + ' − 1'), [fr(b + ' · (' + q + '^{' + (n - 1) + '} − 1)', q + ' − 1'), fr(b + ' · ' + q + '^{' + n + '} − 1', q + ' − 1'), fr('(' + b + ' + ' + q + ') · ' + n, '2')], { kind: 'ygpick', of: [b, q, n], why: SG + '. Numărul de termeni este exponent, iar b_1 înmulțește toată paranteza.', hint: 'Verifică formula pentru o sumă cu un singur termen.' });
  };
  G.yGpSn = function (R, lvl) {
    var q = R.pick([2, 3]), b = R.int(1, tier(lvl, 3, 6, 9)), n = R.int(4, q === 2 ? tier(lvl, 6, 8, 9) : 6), S = b * (ip(q, n) - 1) / (q - 1);
    return num('O progresie geometrică are b_1 = ' + b + ' și q = ' + q + '. Câți termeni trebuie să adunăm ca să obținem ' + S + '?', undefined, n, 'Din ' + SG + ' obținem ' + q + '^n − 1 = ' + S * (q - 1) / b + ', deci ' + q + '^n = ' + ip(q, n) + ' și n = ' + n + '.', 'Află întâi cât este ' + q + '^n.', { kind: 'ygpsn' });
  };
  G.yGpSB = function (R, lvl) {
    var q = R.pick(tier(lvl, [2, 3], [2, 3, 4], [2, 3, -2, -3])), b = R.int(1, 9), n = R.int(3, q === 4 ? 4 : 5), S = b * (ip(q, n) - 1) / (q - 1);
    return num('O progresie geometrică are q = ' + I(q) + ' și ' + sb('S', n) + ' = ' + I(S) + '. Cât este b_1?', undefined, b, 'Cu b_1 = 1 suma ar fi ' + range(0, n - 1, function (i) { return P(ip(q, i)); }).join(' + ') + ' = ' + I(S / b) + '. Avem ' + I(S) + ' : ' + P(S / b) + ' = ' + b + ', deci b_1 = ' + b + '.', 'Scrie suma ca b_1 înmulțit cu o paranteză.', { kind: 'ygpsb' });
  };
  G.yGpSBug = function (R, lvl) {
    var q = R.int(2, 4), b = R.int(2, 6), n = R.int(4, 5), k = R.int(1, 2), l = b * ip(q, n), S = b * (ip(q, n) - 1) / (q - 1), L;
    if (k === 1) L = [sb('S', n) + ' cu b_1 = ' + b + ' și q = ' + q, sb('S', n) + ' = {' + b + ' · (' + q + '^' + (n - 1) + ' − 1)/' + q + ' − 1}', sb('S', n) + ' = ' + T(F(b * (ip(q, n - 1) - 1), q - 1))]; else L = [sb('S', n) + ' cu b_1 = ' + b + ' și q = ' + q, sb('S', n) + ' = {' + b + ' · (' + q + '^' + n + ' − 1)/' + q + ' − 1}', sb('S', n) + ' = {' + l + ' − 1/' + (q - 1) + '}', sb('S', n) + ' = ' + T(F(l - 1, q - 1))];
    return { t: 'bug', kind: 'ygbug', of: [b, q, n], q: 'Cineva calculează suma primilor ' + n + ' termeni. Care linie conține prima greșeală?', lines: L, bad: k, why: k === 1 ? 'La sumă exponentul este ' + n + ', numărul de termeni. Exponentul n − 1 este la termenul general. Corect: ' + S + '.' : 'Numărul ' + b + ' înmulțește toată paranteza: ' + b + ' · (' + ip(q, n) + ' − 1) = ' + (l - b) + ', nu ' + l + ' − 1. Corect: ' + S + '.', hint: 'Compară fiecare linie cu formula sumei.' };
  };
  G.yGpTotal = function (R, lvl) {
    var k = R.int(0, 2), q = k === 2 ? 2 : R.pick([2, 3]), n = R.int(4, q === 2 ? tier(lvl, 6, 7, 8) : 5), a = k === 0 ? R.int(1, 5) : k === 1 ? 10 * R.int(1, 5) : R.int(1, 4), S = a * (ip(q, n) - 1) / (q - 1);
    return num([
      'Andrei spune un banc la ' + (a === 1 ? 'o persoană' : pl(a, 'persoană', 'persoane')) + ' în prima zi. În fiecare zi următoare bancul ajunge la de ' + q + ' ori mai multe persoane noi. Câte persoane îl știu după ' + n + ' zile, fără Andrei?',
      'Un clip are ' + pl(a, 'vizualizare', 'vizualizări') + ' în prima zi și de ' + q + ' ori mai multe în fiecare zi față de cea dinainte. Câte vizualizări adună în ' + n + ' zile?',
      'Un joc plătește ' + (a === 1 ? 'un leu' : pl(a, 'leu', 'lei')) + ' la nivelul 1 și de ' + q + ' ori mai mult la fiecare nivel următor. Câți lei strângi dacă treci ' + n + ' niveluri?'][k], undefined, S, 'Progresie geometrică: b_1 = ' + a + ', q = ' + q + ', ' + n + ' termeni. Suma este ' + range(0, n - 1, function (i) { return a * ip(q, i); }).join(' + ') + ' = ' + S + '.', 'Se cere suma tuturor termenilor.', { kind: 'ywgs', of: [a, q, n] });
  };

  /* ================= 6.3 Suma infinită ================= */
  var SI = 'Dacă |q| < 1, suma tuturor termenilor este S = {b_1/1 − q}.';
  G.yHalves = function (R, lvl) {
    var n = R.int(3, tier(lvl, 5, 6, 8)), rest = R.bool();
    return { t: 'halves', n: n, max: 9, rest: rest, goal: rest ? [1, ip(2, n)] : [ip(2, n) - 1, ip(2, n)], q: 'La fiecare pas colorăm **jumătate** din ce a rămas alb. După câți pași ' + (rest ? 'rămâne albă ' + fr(1, ip(2, n)) + ' din pătrat?' : 'este colorată ' + fr(ip(2, n) - 1, ip(2, n)) + ' din pătrat?'), why: 'După n pași partea albă este {1/2^n}. ' + ip(2, n) + ' = 2^' + n + ', deci sunt ' + n + ' pași. Partea colorată se apropie de 1, tot pătratul.', hint: 'Partea albă se înjumătățește la fiecare pas.' };
  };
  var infz = function (R, lvl) { var d = R.int(2, tier(lvl, 4, 6, 9)), n = lvl ? R.int(1, d - 1) : 1, q = F(lvl && R.bool(0.35) ? -n : n, d), S = R.int(1, 9), b = PM.mul(F(S * q.d), PM.sub(F(1), q)); return { q: q, b: b, S: PM.div(b, PM.sub(F(1), q)) }; };
  G.yInf = function (R, lvl) {
    var z = infz(R, lvl), a = PM.sub(F(1), z.q);
    return num('O progresie geometrică infinită are b_1 = ' + T(z.b) + ' și q = ' + T(z.q) + '. Cât este suma tuturor termenilor?', undefined, z.S, SI + ' Aici 1 − ' + PT(z.q) + ' = ' + T(a) + ' și S = ' + T(z.b) + ' : ' + T(a) + ' = ' + T(z.S) + '.', 'Calculează întâi 1 − q.', { kind: 'yinf' });
  };
  G.yInfSum = function (R, lvl) {
    var d = R.pick(tier(lvl, [2, 3, 4], [2, 3, 4, 5], [2, 3, 5, 10])), s = lvl > 0 && R.bool(0.4) ? -1 : 1, b = R.pick([1, d, d * d]), q = F(s, d), L = range(0, 2, function (i) { return PM.mul(F(b), pwF(q, i)); }), S = PM.div(F(b), PM.sub(F(1), q));
    return num('Calculează suma cu o infinitate de termeni.', T(L[0]) + (s > 0 ? ' + ' : ' − ') + T(L[1]).replace('−', '') + ' + ' + T(L[2]) + (s > 0 ? ' + …' : ' − …'), S, SI + ' Aici q = ' + T(q) + ', deci S = ' + b + ' : ' + T(PM.sub(F(1), q)) + ' = ' + T(S) + '.', 'Ce rație are progresia?', { kind: 'yinfsum' });
  };
  G.yInfPer = function (R, lvl) {
    var two = lvl > 0 && R.bool(), a = two ? R.pick([12, 15, 18, 24, 27, 36, 45, 54, 63, 72]) : R.int(1, 8), p = String(a), d = two ? 99 : 9, v = F(a, d), z1 = two ? '0,' + p : '0,' + p, z2 = two ? '0,00' + p : '0,0' + p;
    return num('Avem 0,(' + p + ') = ' + z1 + ' + ' + z2 + ' + … Scrie numărul ca fracție.', undefined, v, 'Este o progresie geometrică cu b_1 = ' + z1 + ' și q = ' + (two ? '0,01' : '0,1') + '. Suma este ' + z1 + ' : ' + (two ? '0,99' : '0,9') + ' = ' + fr(a, d) + (v.d !== d ? ' = ' + T(v) : '') + '.', 'Rația este ' + (two ? '0,01' : '0,1') + '.', { kind: 'yinfper' });
  };
  G.yInfPop = function (R, lvl) {
    var g = function () { return R.pick([function () { var d = R.int(2, 9); return fr(R.int(1, d - 1), d); }, function () { var d = R.int(2, 9); return '−' + fr(R.int(1, d - 1), d); }, function () { return '0,' + R.int(1, 9); }, function () { return '−0,' + R.int(1, 9); }, function () { return '√2 − 1'; }])(); }, b = function () { return R.pick([function () { var d = R.int(2, 7); return fr(d + R.int(1, 5), d); }, function () { return I(R.pick([2, 3, -2, -3, -1, 5])); }, function () { return '−' + fr(R.int(4, 9), 3); }, function () { return '1,' + R.int(1, 9); }, function () { return '√' + R.pick([2, 3, 5]); }])(); };
    return X.pop(R, 'Sparge baloanele cu rații q pentru care suma infinită este un **număr**.', { k: 'qlt' }, g, b, 'Suma infinită este un număr doar dacă |q| < 1, adică −1 < q < 1. Altfel termenii nu se apropie de 0.', 'Rația trebuie să fie între −1 și 1.');
  };
  G.yInfQ = function (R, lvl) {
    var d = R.int(2, tier(lvl, 5, 7, 9)), n = R.int(1, d - 1); if (PM.gcd(n, d) > 1) n = 1; var q = F(lvl && R.bool(0.35) ? -n : n, d), S = q.d * R.int(1, 5), b = PM.mul(F(S), PM.sub(F(1), q)); if (b.d !== 1) { S = d; b = F(d - q.n); }
    return num('O progresie geometrică infinită are b_1 = ' + T(b) + ' și suma tuturor termenilor S = ' + S + '. Cât este rația q?', undefined, q, 'Din S = {b_1/1 − q} obținem 1 − q = ' + T(b) + ' : ' + S + ' = ' + T(PM.div(b, F(S))) + ', deci q = ' + T(q) + '.', 'Află întâi 1 − q.', { kind: 'yinfq' });
  };
  G.yBall = function (R, lvl) {
    var d = R.pick([2, 2, 3, 4]), n = lvl ? R.int(1, d - 1) : 1, h0, q; if (PM.gcd(n, d) > 1) n = 1; q = F(n, d); h0 = (d - n) * R.int(1, 6); if (h0 < 2) h0 = 2 * (d - n); var up = PM.div(PM.mul(F(h0), q), PM.sub(F(1), q)), S = PM.add(F(h0), PM.mul(F(2), up));
    return num('O minge cade de la ' + h0 + ' m. După fiecare lovire de podea urcă la ' + T(q) + ' din înălțimea dinainte. Câți metri parcurge în total, până se oprește?', undefined, S, 'Cade ' + h0 + ' m, apoi urcă și coboară de fiecare dată aceeași distanță. Urcările fac ' + T(PM.mul(F(h0), q)) + ' : ' + T(PM.sub(F(1), q)) + ' = ' + T(up) + ' m, iar coborârile la fel. În total ' + h0 + ' + 2 · ' + T(up) + ' = ' + T(S) + ' m.', 'Fiecare înălțime, în afară de prima, se parcurge de două ori.', { kind: 'yball' });
  };

  /* ================= 6.4 Aritmetică sau geometrică ================= */
  G.yWordPick = function (R, lvl) {
    var A = R.shuffle([['Pun la pușculiță cu 5 lei mai mult în fiecare zi', 0], ['Numărul de bacterii se dublează în fiecare oră', 1], ['Fiecare rând are cu 3 scaune mai mult', 0], ['Mașina pierde 10% din valoare în fiecare an', 1], ['Lumânarea scade cu 2 cm în fiecare oră', 0], ['Banii cresc cu 5% pe an, cu tot cu dobândă', 1], ['Laturile pătratelor sunt 1, 2, 3, 4 și le trecem ariile', 2], ['Plătesc 40 de lei în plus pentru fiecare metru', 0], ['Fiecare om trimite mesajul altor 3 oameni', 1], ['Numerele prime, în ordine', 2], ['Șirul lui Fibonacci', 2], ['La fiecare pliere, foaia are de 2 ori mai multe straturi', 1]]), L = [], c = [0, 0, 0];
    A.forEach(function (z) { if (c[z[1]] < (z[1] === 2 ? 1 : lvl ? 3 : 2)) { c[z[1]]++; L.push({ t: z[0], b: z[1] }); } });
    return { t: 'bins', kind: 'ywp', q: 'Ce fel de progresie descrie fiecare situație?', bins: [{ l: 'Aritmetică', s: 'cu atât mai mult' }, { l: 'Geometrică', s: 'de atâtea ori' }, { l: 'Niciuna', s: '' }], items: R.shuffle(L), why: '**Cu cât** înseamnă adunare: progresie aritmetică. **De câte ori** sau un procent înseamnă înmulțire: progresie geometrică.', hint: 'Adunăm mereu același număr sau înmulțim mereu cu același număr?' };
  };
  G.yMixXYZ = function (R, lvl) {
    /* trei numere în progresie aritmetică; după ce mărim ultimul, sunt în progresie geometrică */
    var a, r, m, g = 0; do { a = R.int(1, 9); r = R.int(1, 9); m = r * r / a; } while (m !== Math.floor(m) && g++ < 500); if (m !== Math.floor(m)) { a = 2; r = 4; m = 8; }
    return num('Numerele a, ' + (a + r) + ', c sunt în progresie aritmetică, iar a = ' + a + '. Cu cât trebuie mărit c, ca numerele să fie în progresie geometrică?', undefined, m, 'Rația este ' + r + ', deci c = ' + (a + 2 * r) + '. În progresia geometrică ultimul număr este ' + (a + r) + '^2 : ' + a + ' = ' + (a + r) * (a + r) / a + '. Diferența este ' + (a + r) * (a + r) / a + ' − ' + (a + 2 * r) + ' = ' + m + '.', 'Află întâi c, apoi ultimul termen al progresiei geometrice.', { kind: 'ymix' });
  };
  G.yRace = function (R, lvl) {
    var q = R.pick([2, 3]), b = R.int(1, 3), r = R.int(5, 20), a = R.int(20, tier(lvl, 60, 100, 200)), n = 1; while (b * ip(q, n - 1) <= a + (n - 1) * r) n++;
    return num('Dan primește ' + pl(a, 'leu', 'lei') + ' în prima săptămână și cu ' + r + ' mai ' + 'mulți în fiecare săptămână următoare. Ana primește ' + (b === 1 ? '1 leu' : b + ' lei') + ' în prima săptămână, apoi de ' + q + ' ori mai mult în fiecare săptămână. În a câta săptămână primește Ana prima dată mai mult decât Dan?', undefined, n, 'În săptămâna ' + (n - 1) + ' Dan primește ' + (a + (n - 2) * r) + ', iar Ana ' + b * ip(q, n - 2) + '. În săptămâna ' + n + ' Dan primește ' + (a + (n - 1) * r) + ', iar Ana ' + b * ip(q, n - 1) + '. Progresia geometrică o întrece mereu pe cea aritmetică.', 'Scrie sumele săptămână cu săptămână.', { kind: 'yrace' });
  };

  /* ================= 7.1 Ne apropiem de limită ================= */
  var LD = 'Numărul a este **limita** șirului dacă în orice vecinătate a lui a, oricât de mică, se află toți termenii de la un rang încolo.';
  G.yBand = function (R, lvl) {
    var k = R.int(0, tier(lvl, 1, 3, 4)), a = R.int(0, 4), c = R.int(2, 6), eps = R.pick([1, 0.5, 0.4, 0.25]), N = 20, f = [function (n) { return a + c / n; }, function (n) { return a - c / n; }, function (n) { return a + (n % 2 ? -1 : 1) * c / n; }, function (n) { return a + c * Math.pow(0.75, n - 1); }, function (n) { return a + 2 * c / (n * Math.sqrt(n)); }][k], V, n, g = 0;
    do { V = range(1, N, function (i) { return Math.round(f(i) * 1000) / 1000; }); n = N; while (n > 0 && Math.abs(V[n - 1] - a) < eps - 1e-9) n--; n++; if (n > N - 4) eps = eps * 2; } while (n > N - 4 && g++ < 6);
    if (V.some(function (v) { return Math.abs(Math.abs(v - a) - eps) < 0.012; })) return G.yBand(R, lvl);   /* niciun punct chiar pe marginea benzii */
    var e = PM.fmtDec(F(Math.round(eps * 1000), 1000)), lo = PM.fmtDec(F(Math.round((a - eps) * 1000), 1000)), up = PM.fmtDec(F(Math.round((a + eps) * 1000), 1000));
    return { t: 'band', v: V, a: a, eps: eps, n: n, q: 'Limita șirului este ' + a + '. Trage linia la **primul** termen de la care toate punctele rămân în banda (' + lo + '; ' + up + ').', why: LD + ' Aici, pentru vecinătatea cu raza ' + e + ', toți termenii începând cu ' + sb('x', n) + ' sunt în bandă.', hint: 'Caută ultimul punct din afara benzii.' };
  };
  /* limite simple: scrierea, limita și felul */
  var simp = function (R, lvl) {
    var a = R.int(1, 9), c = R.int(2, 9), k = R.int(0, tier(lvl, 3, 6, 8));
    return [{ t: fr(c, 'n'), v: 0 }, { t: a + ' + ' + fr(c, 'n'), v: a }, { t: a + ' − ' + fr(1, 'n^2'), v: a }, { t: fr(c, 'n + ' + a), v: 0 }, { t: '−' + a + ' + ' + fr(1, 'n'), v: -a }, { t: fr(1, c + '^n'), v: 0 }, { t: a + ' − ' + fr(1, '2^n'), v: a }, { t: fr('(−1)^n', 'n'), v: 0 }, { t: a + ' + ' + fr(c, '√n'), v: a }][k];
  };
  G.yLimSimple = function (R, lvl) {
    var z = simp(R, lvl);
    return num('Calculează limita.', 'lim ' + (/ /.test(z.t.replace(/\{.*\}/, '')) ? '(' + z.t + ')' : z.t), z.v, 'Când n crește oricât, fracția se apropie de 0. De aceea limita este ' + I(z.v) + '.', 'Imaginează-ți n = 1000, apoi n = 1 000 000.'.replace('1 000 000', PM.gs(1000000)), { kind: 'ylim' });
  };
  G.yOut = function (R, lvl) {
    var a = lvl ? R.int(0, 5) : 0, p = R.pick([5, 10, 10, 20, 4]), c = lvl > 1 ? R.int(1, 3) : 1, e = F(1, p), n = c * p, t = (a ? a + ' + ' : '') + fr(c, 'n');
    return num('Câți termeni ai șirului ' + eqn('x', t) + ' se află **în afara** vecinătății (' + PM.fmtDec(PM.sub(F(a), e)) + '; ' + PM.fmtDec(PM.add(F(a), e)) + ') a limitei?', undefined, n, 'Termenul este în vecinătate dacă ' + fr(c, 'n') + ' < ' + PM.fmtDec(e) + ', adică n > ' + n + '. În afară rămân primii ' + pl(n, 'termen', 'termeni') + ', un număr finit. Ceilalți, o infinitate, sunt înăuntru.', 'Pentru ce n este ' + fr(c, 'n') + ' mai mic decât ' + PM.fmtDec(e) + '?', { kind: 'yout' });
  };
  G.yLimTrend = function (R, lvl) {
    var mk = function () { var k = R.int(0, 2), t = R.int(0, 3), s = R.int(1, 4), f = k === 0 ? [function (n) { return 6 - 5 / n; }, function (n) { return 1 + 6 / n; }, function (n) { return 4 + (n % 2 ? -4 : 4) / n; }, function (n) { return 8 * Math.pow(0.55, n); }][t] : k === 1 ? [function (n) { return s * n; }, function (n) { return n * n; }, function (n) { return 30 - 3 * n * s; }, function (n) { return Math.pow(1.6, n); }][t] : [function (n) { return n % 2 ? 1 : s + 3; }, function (n) { return 5 + (n % 2 ? -3 : 3) + 0.5 / n; }, function (n) { return n % 3; }, function (n) { return n % 2 ? -s : s; }][t]; return { v: range(1, 14, function (n) { return Math.round(f(n) * 100) / 100; }), k: k }; };
    return { t: 'trend', kind: 'ytrl', labels: ['Se apropie de un număr', 'Crește sau scade oricât', 'Nu are limită'], q: 'Ce se întâmplă cu termenii când n crește?', rounds: some(R, mk, 5, function (z) { return z.v.join(); }), why: 'Dacă termenii se strâng în jurul **unui singur** număr, acela este limita. Dacă sar mereu între două valori, limita nu există.', hint: 'Uită-te la partea din dreapta a graficului.' };
  };
  G.yLimSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 14; i++) { var z = simp(R, lvl), ok = i % 2, w = ok ? z.v : z.v + R.pick([1, -1, 2]); (ok ? A : B).push({ t: 'lim ' + (/ /.test(z.t.replace(/\{.*\}/, '')) ? '(' + z.t + ')' : z.t) + ' = ' + I(w) }); }
    return swipe(R, 'Adevărat sau fals?', A, B, 'O fracție cu numărătorul fix și numitorul care crește oricât se apropie de 0.', 'Ce rămâne când fracția devine aproape 0?');
  };

  /* ================= 7.2 Convergent sau divergent ================= */
  /* șir după fel: 0 limită finită, 1 limită infinită, 2 fără limită */
  var cv = h.cv = function (R, k, lvl) { var a = R.int(2, 6), c = R.int(1, 9); return R.pick([[fr(c, 'n'), a + ' + ' + fr(1, 'n'), fr('n', 'n + ' + c), fr(1, a + '^n'), fr('(−1)^n', 'n'), fr(lin(a, c), 'n')], [lin(a, c), 'n^2', a + '^n', c + ' − n^2', '√n', '−' + a + 'n'], ['(−1)^n', a + ' + (−1)^n', '(−1)^n · ' + a, '(−1)^n + ' + fr(1, 'n'), '1 + (−1)^{n + 1}']][k].slice(0, tier(lvl, 4, 6, 6))); };
  var CW = 'Șirul este **convergent** dacă are o limită finită. Dacă limita este infinită sau nu există, șirul este **divergent**.';
  G.yConvBins = function (R, lvl) {
    return { t: 'bins', kind: 'yconv', q: 'Ce limită are fiecare șir?', bins: [{ l: 'Un număr', s: 'convergent' }, { l: '+∞ sau −∞', s: 'divergent' }, { l: 'Nu există', s: 'divergent' }], items: R.shuffle(some(R, function (i) { var k = i < 3 ? i : R.int(0, 2); return { t: cv(R, k, lvl), b: k }; }, 6, function (z) { return z.t; })), why: CW, hint: 'Calculează câțiva termeni cu rang mare.' };
  };
  G.yConvMaze = function (R, lvl) {
    var c = lvl < 2 || R.bool(), g = function () { var a = R.int(1, 9), k = R.int(2, 9); return R.pick([fr(a, 'n'), k + ' + ' + fr(1, 'n'), fr('n', 'n + ' + a), fr(1, k + '^n'), k + ' − ' + fr(a, 'n')]); }, b = function () { var a = R.int(2, 9), k = R.int(1, 9); return R.pick(['n + ' + k, a + 'n', a + '^n', 'n^2 + ' + k, '(−' + a + ')^n', k + ' − n', '(−1)^n + ' + k]); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe șiruri **' + (c ? 'convergente' : 'divergente') + '**.', { k: 'conv', want: c }, c ? g : b, c ? b : g, CW, 'Imaginează-ți un n foarte mare.');
  };
  G.yConvSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 12; i++) { var k = i % 3 === 0 ? 0 : i % 3 === 1 ? 0 : R.int(1, 2), s = R.bool(), t = cv(R, k, lvl); (((k === 0) === s) ? A : B).push({ t: 'x_n = ' + t + '\n' + (s ? 'este convergent' : 'este divergent') }); }
    for (i = 0; i < 6; i++) { t = cv(R, R.int(1, 2), lvl); s = i % 2; (s ? A : B).push({ t: 'x_n = ' + t + '\n' + (s ? 'este divergent' : 'este convergent') }); }
    return swipe(R, 'Adevărat sau fals?', A, B, CW, 'Are șirul o limită finită?');
  };
  G.yInfLim = function (R, lvl) {
    var k = R.int(0, 3), a = R.int(2, 6), c = R.int(1, 9), t = [[lin(a, -c), 'n^2 − ' + a + 'n', a + '^n'], [lin(-a, c), c + ' − n^2', '−' + a + '^n'], [fr(c, 'n'), fr(1, a + '^n'), fr(a, 'n^2')], ['(−1)^n', a + ' · (−1)^n', '1 + (−1)^n']][k][R.int(0, 2)];
    return { t: 'mc', kind: 'yinflim', fixed: true, q: 'Ce limită are șirul ' + eqn('x', t) + '?', of: t, opts: ['+∞', '−∞', '0', 'nu are limită'], a: k, why: ['Termenii cresc oricât, deci limita este +∞.', 'Termenii scad oricât, deci limita este −∞.', 'Numitorul crește oricât, deci fracția se apropie de 0.', 'Termenii sar mereu între două valori și nu se strâng în jurul unui singur număr.'][k], hint: 'Calculează x_{10} și x_{11}.' };
  };
  G.ySub = function (R, lvl) {
    var a = R.int(1, 6), c = R.int(1, 5), k = R.int(0, tier(lvl, 0, 1, 2)), t = [c + ' + ' + a + ' · (−1)^n', '(−1)^n · ' + fr(a + 'n', 'n + ' + c), '(−1)^n + ' + fr(a, 'n')][k], ev = [c + a, a, 1][k], od = [c - a, -a, -1][k], w = function (x, y) { return I(x) + ' și ' + I(y); };
    return mcS(R, 'Șirul ' + eqn('x', t) + ' are două subșiruri: termenii de rang par și termenii de rang impar. Ce limite au ele, în această ordine?', w(ev, od), [w(od, ev), w(ev, ev), w(0, od || 1), w(ev + 1, od)], { kind: 'ysub', of: t, why: 'La rang par (−1)^n = 1 și limita este ' + I(ev) + '. La rang impar (−1)^n = −1 și limita este ' + I(od) + '. Limitele sunt diferite, deci șirul **nu are limită**.', hint: 'Cât este (−1)^n pentru n par? Dar pentru n impar?' });
  };
  G.yWeier = function (R, lvl) {
    var A = [{ t: 'Un șir crescător și mărginit superior este convergent', tf: true }, { t: 'Un șir descrescător și mărginit inferior este convergent', tf: true }, { t: 'Un șir are cel mult o limită', tf: true }, { t: 'Orice șir convergent este mărginit', tf: true }, { t: 'Șirul constant 5, 5, 5, … este convergent', tf: true }, { t: 'Două subșiruri cu limite diferite arată că șirul nu are limită', tf: true }], B = [{ t: 'Orice șir mărginit este convergent', tf: false }, { t: 'Orice șir crescător este convergent', tf: false }, { t: 'Orice șir convergent este monoton', tf: false }, { t: 'Un șir poate avea două limite', tf: false }, { t: 'Limita unui șir este mereu unul dintre termenii lui', tf: false }, { t: 'Un șir cu limita +∞ este convergent', tf: false }];
    return swipe(R, 'Adevărat sau fals?', A, B, 'Teorema lui Weierstrass: orice șir **monoton și mărginit** este convergent. Doar mărginit nu ajunge: (−1)^n este mărginit, dar nu are limită.', 'Gândește-te la exemplele (−1)^n, {1/n} și n.');
  };
  /* șiruri recurente care cresc sau scad spre L: x_{n+1} = √(L² − L + x_n) sau x_{n+1} = (x_n + c)/k */
  var rcs = h.rcs = function (R, lvl) {
    var L = R.int(2, tier(lvl, 3, 5, 7)), c, k;
    if (R.bool()) { c = L * L - L; return { rt: true, L: L, c: c, x1: '√' + c, up: true, f: '√[' + c + ' + x_n]', at: '√[' + c + ' + ' + L + ']' }; }
    k = R.int(2, tier(lvl, 2, 3, 4)); c = L * (k - 1); var up = R.bool(0.6), x1 = up ? R.int(0, L - 1) : L + R.int(1, 5); return { rt: false, L: L, c: c, k: k, x1: String(x1), up: up, f: fr('x_n + ' + c, k), at: fr(L + ' + ' + c, k) };
  };
  var rct = function (z) { return 'x_1 = ' + z.x1 + ' și x_{n+1} = ' + z.f; };
  G.yRecSteps = function (R, lvl) {
    var z = rcs(R, lvl), s = z.up ? ' < ' : ' > ', L = z.L;
    return orderQ('Fie șirul ' + rct(z) + '. Arătăm că este convergent: întâi că este mărginit, apoi că este monoton. Pune pașii în ordine.', ['x_1 = ' + z.x1 + s + L, 'Dacă x_n' + s + L + ', atunci x_{n+1}' + s + z.at + ' = ' + L, 'Toți termenii sunt mai ' + (z.up ? 'mici' : 'mari') + ' decât ' + L, 'x_{n+1}' + (z.up ? ' > ' : ' < ') + 'x_n, deci șirul este ' + (z.up ? 'crescător' : 'descrescător'), 'Șirul este monoton și mărginit, deci este convergent'],
      'Pornim de la primul termen și arătăm că proprietatea trece de la un termen la următorul. ' + (z.rt ? 'Șirul crește, pentru că x_{n+1}^2 − x_n^2 = (' + L + ' − x_n)(x_n + ' + (L - 1) + '), iar ambele paranteze sunt pozitive.' : 'Diferența x_{n+1} − x_n este ' + fr((z.k > 2 ? (z.k - 1) + '(' : '') + L + ' − x_n' + (z.k > 2 ? ')' : ''), z.k) + ', un număr ' + (z.up ? 'pozitiv' : 'negativ') + '.') + ' La final folosim teorema lui Weierstrass.', 'Începe cu primul termen. Concluzia despre limită vine ultima.');
  };
  G.yRecSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 16; i++) {
      var z = rcs(R, lvl), ok = i % 2 === 0, t = rct(z), w = R.int(0, 2), g = R.int(2, 4);
      if (w === 2) { var div = R.bool(); if (div) t = 'x_1 = ' + R.int(1, 5) + ' și x_{n+1} = ' + R.pick([g + 'x_n', 'x_n + ' + g]); (ok ? A : B).push({ t: t + '\n' + (div === ok ? 'este divergent' : 'este convergent') }); }
      else if (w === 1) (ok ? A : B).push({ t: t + '\n' + (ok === z.up ? 'este crescător' : 'este descrescător') });
      else (ok ? A : B).push({ t: t + '\n' + 'toți termenii sunt mai ' + (ok === z.up ? 'mici' : 'mari') + ' decât ' + z.L });
    }
    return swipe(R, 'Adevărat sau fals?', A, B, 'Calculăm primii doi sau trei termeni ca să vedem dacă șirul crește sau scade și dacă se oprește sub o margine. Un șir **monoton și mărginit** este convergent.', 'Calculează x_2 și compară-l cu x_1.');
  };

  /* ================= 7.3 Vecinătăți ================= */
  /* partea întreagă [x]: întregul m cu m ≤ x < m + 1 */
  var FLW = 'Partea întreagă [x] este cel mai mare număr întreg care **nu depășește** numărul x.';
  var flo = function (R, lvl, k) {
    var m = R.int(0, 9), d = R.int(1, 9), q = R.int(2, 7), r, n;
    if (k === 0) return { t: PM.fmtDec(F(10 * m + d, 10)), m: m };
    if (k === 1) return { t: PM.fmtDec(F(-10 * m - d, 10)), m: -m - 1 };
    if (k === 2) return { t: I(m = R.int(-9, 9)), m: m };
    if (k === 3) { r = R.int(1, q - 1); while (PM.gcd(r, q) > 1) r--; n = m * q + r; return { t: fr(n, q), m: m }; }
    do { n = R.int(2, lvl > 1 ? 90 : 40); r = Math.floor(Math.sqrt(n)); } while (r * r === n); return k === 4 ? { t: '√' + n, m: r } : { t: '−√' + n, m: -r - 1 };
  };
  G.yFloor = function (R, lvl) {
    var z = flo(R, lvl, R.pick(tier(lvl, [0, 0, 1, 2], [0, 1, 1, 3, 4], [1, 3, 4, 5, 5])));
    return num('Cât este partea întreagă a numărului?', '[' + z.t + ']', z.m, FLW + ' Avem ' + I(z.m) + ' ≤ ' + z.t + ' < ' + I(z.m + 1) + ', deci rezultatul este ' + I(z.m) + '.', 'Între ce două numere întregi vecine se află numărul? Ia-l pe cel din stânga.', { kind: 'yfloor' });
  };
  G.yFloorSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 16; i++) { var k = R.pick(tier(lvl, [0, 1, 1, 2], [0, 1, 1, 3, 4], [1, 3, 4, 5])), z = flo(R, lvl, k), ok = i % 2 === 0; (ok ? A : B).push({ t: '[' + z.t + '] = ' + I(ok ? z.m : z.m + (k === 2 ? R.pick([1, -1]) : 1)) }); }
    return swipe(R, 'Adevărat sau fals? Parantezele drepte înseamnă partea întreagă.', A, B, FLW + ' La numerele negative mergem tot spre stânga pe axă: partea întreagă a lui −2,3 este −3, nu −2.', 'Pe axă, caută primul număr întreg din stânga.');
  };
  G.yFloorRank = function (R, lvl) {
    var c = R.int(1, tier(lvl, 1, 3, 5)), d = lvl ? R.pick([10, 100, 100]) : 10, e, q; do { e = R.int(3, d === 10 ? 9 : 30); } while (c * d % e === 0); q = F(c * d, e); var m = Math.floor(c * d / e), E = PM.fmtDec(F(e, d));
    return num('Limita șirului ' + eqn('x', fr(c, 'n')) + ' este 0. Primul rang de la care x_n < ' + E + ' este [' + fr(c, E) + '] + 1. Cât este acest rang?', undefined, m + 1, 'Inecuația ' + fr(c, 'n') + ' < ' + E + ' înseamnă n > ' + fr(c, E) + ' = ' + T(q) + '. Partea întreagă a acestui număr este ' + m + ', deci primul rang bun este ' + m + ' + 1 = ' + (m + 1) + '.', 'Calculează ' + c + ' : ' + E + ' și păstrează partea întreagă. Apoi adună 1.', { kind: 'yfrank' });
  };
  G.yNbh = function (R, lvl) {
    var a = R.int(-3, 3), e = R.int(1, tier(lvl, 2, 4, 5)) / 2; if (lvl === 0) e = R.int(1, 2);
    var A = T(F(a)), E = PM.fmtDec(F(e * 2, 2)), sgn = a === 0 ? '|x|' : a > 0 ? '|x − ' + a + '|' : '|x + ' + -a + '|', c = sgn + ' < ' + E;
    return { t: 'interval', q: R.bool() ? 'Arată pe axă vecinătatea lui ' + A + ' cu raza ε = ' + E + ', adică numerele cu ' + c + '.' : 'Desenează mulțimea ⟨x ∈ ℝ ∣ ' + c + '⟩.', min: -6, max: 6, a: a - e, b: a + e, ca: false, cb: false, cond: c, ans: '(' + PM.fmtDec(F(2 * (a - e), 2)) + '; ' + PM.fmtDec(F(2 * (a + e), 2)) + ')', why: 'Vecinătatea lui a cu raza ε este intervalul deschis (a − ε; a + ε). Aici capetele sunt ' + PM.fmtDec(F(2 * (a - e), 2)) + ' și ' + PM.fmtDec(F(2 * (a + e), 2)) + '.', hint: 'Mergi ' + E + ' la stânga și ' + E + ' la dreapta lui ' + A + '.' };
  };
  G.yEps = function (R, lvl) {
    var a = R.int(1, 5), k = R.int(0, tier(lvl, 0, 1, 2)), p = R.pick(tier(lvl, [10, 100], [10, 100, 50], [100, 200, 1000])), c = k === 1 ? R.int(2, 5) : 1, d = k === 2 ? R.int(1, 9) : 0, t = k === 2 ? fr(lin(a, a * d + 1), 'n + ' + d) : a + ' + ' + fr(c, 'n'), n = c * p - d + 1;
    return num('Limita șirului ' + eqn('x', t) + ' este ' + a + '. Care este **primul** rang de la care |x_n − ' + a + '| < ' + PM.fmtDec(F(1, p)) + '?', undefined, n, 'Avem |x_n − ' + a + '| = ' + fr(c, d ? 'n + ' + d : 'n') + '. Condiția înseamnă ' + (d ? 'n + ' + d : 'n') + ' > ' + PM.gs(c * p) + ', deci primul rang bun este ' + PM.gs(n) + '.', 'Calculează întâi diferența x_n − ' + a + '.', { kind: 'yeps' });
  };
  G.yInNbh = function (R, lvl) {
    var a = R.int(1, 6), p = R.pick([10, 5, 20]), e = F(1, p), D = function (k, q) { return PM.fmtDec(PM.add(F(a), F(k, q))); }, good = some(R, function () { return D(R.pick([1, -1]) * R.int(1, 100 / p - 1), 100); }, 3, String), bad = some(R, function () { return D(R.pick([1, -1]) * R.int(100 / p, 100 / p + 15), 100); }, 3, String);
    return multi(R, 'Care numere sunt în vecinătatea lui ' + a + ' cu raza ε = ' + PM.fmtDec(e) + '?', good, bad, { kind: 'ynbh', of: [a, p], why: 'Vecinătatea este (' + PM.fmtDec(PM.sub(F(a), e)) + '; ' + PM.fmtDec(PM.add(F(a), e)) + '). Capetele nu intră.', hint: 'Distanța până la ' + a + ' trebuie să fie mai mică decât ' + PM.fmtDec(e) + '.' });
  };

  /* ================= 8.1 Operații cu limite ================= */
  G.yRecLim = function (R, lvl) {
    var z = h.rcs(R, lvl), L = z.L;
    return num('Șirul x_1 = ' + z.x1 + ' și x_{n+1} = ' + z.f + ' este convergent. Care este limita lui?', undefined, L, 'Notăm limita cu L. Trecem la limită în formula șirului: L = ' + z.f.replace('x_n', 'L') + '. ' + (z.rt ? 'Ridicăm la pătrat și obținem L^2 − L − ' + z.c + ' = 0, cu soluțiile ' + L + ' și ' + I(1 - L) + '. Termenii sunt pozitivi, deci limita este ' + L + '.' : 'De aici ' + z.k + 'L = L + ' + z.c + ', deci limita este ' + L + '.'), 'Și x_n, și x_{n+1} au aceeași limită L. Scrie formula cu L în locul lor.', { kind: 'yreclim' });
  };

  G.yLimLaw = function (R, lvl) {
    var a = nz(R, -5, 8), b = nz(R, -5, 6), k = R.int(0, tier(lvl, 2, 4, 5)), p = R.int(2, 5), q = R.int(2, 4), E = [['x_n + y_n', F(a + b)], [p + 'x_n − y_n', F(p * a - b)], ['x_n · y_n', F(a * b)], [fr('x_n', 'y_n'), F(a, b)], [p + 'x_n + ' + q + 'y_n', F(p * a + q * b)], [fr('x_n + ' + p, 'y_n'), F(a + p, b)]][k];
    return num('Știm că lim x_n = ' + I(a) + ' și lim y_n = ' + I(b) + '. Calculează limita.', 'lim ' + (/^\{/.test(E[0]) ? E[0] : '(' + E[0] + ')'), E[1], 'Limita sumei este suma limitelor. La fel este la diferență, la produs și la cât, dacă limita numitorului nu este 0. Obținem ' + T(E[1]) + '.', 'Pune limitele în locul lui x_n și y_n.', { kind: 'ylaw' });
  };
  G.yLimMem = function (R, lvl) {
    var L = [['lim {1/n}', '0'], ['lim (2 + {1/n})', '2'], ['lim {3n/n + 1}', '3'], ['lim {n/2n + 1}', '{1/2}'], ['lim (4 − {5/n})', '4'], ['lim {n + 1/n}', '1'], ['lim ({1/n} − 1)', '−1'], ['lim {5n/n + 2}', '5'], ['lim {n/3n + 1}', '{1/3}'], ['lim {1 − 2n/n}', '−2'], ['lim {2n/3n + 1}', '{2/3}'], ['lim {6n + 1/n}', '6']];
    return memory(R, lvl, 'Găsește perechile: limita și valoarea ei.', R.shuffle(L.slice(0, tier(lvl, 7, 10, 12))), 'Împărțim la n și numărătorul, și numitorul. Fracțiile cu n la numitor se apropie de 0.');
  };
  G.yLimDom = function (R, lvl) {
    var L = some(R, function () { var a = R.int(1, 9), b = R.int(1, tier(lvl, 1, 3, 5)), c = R.int(1, 9), v = F(R.bool(0.25) ? -a : a, b); return { v: T(v), t: 'lim ' + (b === 1 && R.bool() ? '(' + T(v) + ' + ' + fr(c, 'n') + ')' : fr(lin(v.n, c), v.d === 1 ? 'n' : lin(v.d, 1))) }; }, 5, function (z) { return z.v; });
    return domino(R, 'Leagă piesele: limita de pe o piesă este egală cu numărul de pe piesa următoare.', L.map(function (z) { return [z.v, z.t]; }), 'Limita fracției este raportul coeficienților lui n.', 'Uită-te la numerele din fața lui n.');
  };
  G.yLimFill = function (R, lvl) {
    var a = R.int(2, 9), c = R.int(1, 9), d = R.int(1, 9), b = lvl ? R.int(2, 5) : 1; if (PM.gcd(a, b) > 1) b = 1; if (c === a) c = a === 9 ? 4 : a + 1;
    var tl = [a, c, d, b, a + 1, 0].filter(function (x, i, L) { return L.indexOf(x) === i; }), D = lin(b, d);
    return fillK(fill(R, 'Împărțim la n și numărătorul, și numitorul. Completează.', ['{' + lin(a, c) + '/' + D + '} = {▢ + {▢/n}/' + b + ' + {' + d + '/n}}'], tl.length > 6 ? tl.slice(0, 6) : tl, function (S) { return +S[0] === a && +S[1] === c; }, 'Fiecare termen se împarte la n: ' + (a === 1 ? 'n' : a + 'n') + ' : n = ' + a + ' și ' + c + ' : n = ' + fr(c, 'n') + '. Când n crește, fracțiile mici devin 0 și limita este ' + T(F(a, b)) + '.', 'Cât este ' + a + 'n : n?'), 'yident');
  };

  /* ================= 8.2 Rapoarte ================= */
  var RT = 'Împărțim numărătorul și numitorul la cea mai mare putere a lui n. ';
  /* kd: diferența de grad: 0 → raportul coeficienților, 1 → 0, 2 → ∞ */
  var rat = h.rat = function (R, kd, lvl) {
    var a = R.int(1, 9), b = R.int(1, tier(lvl, 5, 7, 9)), c = R.int(1, 9), d = R.int(1, 9), s = R.pick([' + ', ' − ']), sq = lvl > 0 && R.bool(0.6), co = function (x, t) { return (x === 1 ? '' : x) + t; };
    if (lvl === 2 && kd === 0 && R.bool(0.3)) a = -a;
    var A = a < 0 ? c + ' − ' + co(-a, sq ? 'n^2' : 'n') : co(a, sq ? 'n^2' : 'n') + (sq && R.bool() ? s + co(c, 'n') : s + c), B = co(b, sq ? 'n^2' : 'n') + ' + ' + (sq && R.bool() ? co(d, 'n') : d);
    if (kd === 1) { A = co(Math.abs(a), 'n') + s + c; B = co(b, 'n^2') + ' + ' + d; } if (kd === 2) { A = co(Math.abs(a), 'n^2') + ' + ' + c; B = co(b, 'n') + ' + ' + d; }
    return { t: fr(A, B), v: kd === 0 ? F(a, b) : kd === 1 ? F(0) : null, a: a, b: b };
  };
  G.yRat = function (R, lvl) {
    var z = rat(R, lvl && R.bool(0.2) ? 1 : 0, lvl);
    return num('Calculează limita.', 'lim ' + z.t, z.v, RT + (z.v.n ? 'Rămâne raportul coeficienților: ' + (z.v.d === z.b ? T(z.v) : fr(I(z.a), z.b) + ' = ' + T(z.v)) + '.' : 'Numitorul are gradul mai mare, deci limita este 0.'), 'Compară cele mai mari puteri ale lui n de sus și de jos.', { kind: 'ylim' });
  };
  G.yRatBins = function (R, lvl) {
    return { t: 'bins', kind: 'yratb', q: 'Ce limită are fiecare fracție? Compară gradele.', bins: [{ l: '0', s: 'gradul mare e jos' }, { l: 'Un număr nenul', s: 'grade egale' }, { l: '+∞', s: 'gradul mare e sus' }], items: R.shuffle(some(R, function (i) { var k = i < 3 ? i : R.int(0, 2); return { t: rat(R, [1, 0, 2][k], Math.min(lvl, 1)).t, b: k }; }, 6, function (z) { return z.t; })), why: RT + 'La grade egale limita este raportul coeficienților. Dacă numitorul are gradul mai mare, limita este 0. Dacă numărătorul are gradul mai mare, limita este infinită.', hint: 'Unde este cea mai mare putere a lui n?' };
  };
  G.yRatPop = function (R, lvl) {
    var v = R.int(2, 6), co = function (x) { return x === 1 ? 'n' : x + 'n'; }, mk = function (w) { var b = R.int(1, 4), c = R.int(1, 9), d = R.int(1, 9), sq = lvl && R.bool(0.3) ? '^2' : ''; return fr(co(w * b) + sq + ' + ' + c, co(b) + sq + (R.bool(0.25) && b > 1 ? '' : ' + ' + d)); };
    return X.pop(R, 'Sparge fracțiile cu limita egală cu **' + v + '**.', { k: 'limeq', v: String(v) }, function () { return mk(v); }, function () { return mk(R.pick([v + 1, v - 1, v + 2, 1].filter(function (x) { return x !== v; }))); }, 'La grade egale limita este raportul coeficienților celor mai mari puteri ale lui n.', 'Împarte coeficientul de sus la cel de jos.');
  };
  G.yRatSteps = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 7), c = R.int(1, 9), d = R.int(1, 9), sq = lvl > 0 && R.bool(), v = F(a, b), p = sq ? 'n^2' : 'n', q = function (x) { return sq ? '{' + x + '/n^2}' : '{' + x + '/n}'; };
    var L = ['lim ' + fr(a + p + ' + ' + c, b + p + ' + ' + d), '= lim ' + fr(p + '(' + a + ' + ' + q(c) + ')', p + '(' + b + ' + ' + q(d) + ')'), '= lim ' + fr(a + ' + ' + q(c), b + ' + ' + q(d)), '= ' + fr(a + ' + 0', b + ' + 0'), '= ' + T(v)]; return orderQ('Calculăm limita. Pune pașii în ordine.', L, 'Dăm factor comun cea mai mare putere a lui n, simplificăm, apoi fracțiile mici devin 0.', 'Întâi dăm factor comun.');
  };
  G.yRatBug = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 7), c = R.int(2, 9), d = R.int(1, 8), k = R.int(0, 1); if (d >= c) d = c - 1; if (a * d === b * c) a++;
    var L = k ? ['lim ' + fr(a + 'n + ' + c, 'n^2 + ' + d), '= lim ' + fr('{' + a + '/n} + {' + c + '/n^2}', '1 + {' + d + '/n^2}'), '= ' + fr(a + ' + 0', '1 + 0'), '= ' + a] : ['lim ' + fr(a + 'n + ' + c, b + 'n + ' + d), '= lim ' + fr(a + ' + ' + c, b + ' + ' + d), '= ' + T(F(a + c, b + d))];
    if (!k && PM.eq(F(a + c, b + d), F(a, b))) return G.yRatBug(R, lvl);
    return { t: 'bug', kind: 'ylbug', q: 'Care linie conține prima greșeală?', lines: L, bad: k ? 2 : 1, why: k ? 'Și ' + fr(a, 'n') + ' se apropie de 0. La numărător rămâne 0 + 0, deci limita este 0.' : 'Litera n nu se poate șterge, pentru că la numărător și la numitor sunt sume. Împărțim la n fiecare termen: limita este ' + T(F(a, b)) + '.', hint: 'Verifică împărțirea la n.' };
  };

  /* ================= 8.3 Puteri și radicali ================= */
  G.yQn = function (R, lvl) {
    var mk = function (k) { var a = R.int(2, 6); return R.pick([['0,' + R.int(1, 9), '(' + fr(R.int(1, 4), R.int(5, 9)) + ')', '(−0,' + R.int(1, 9) + ')', '(−{1/' + a + '})', '(' + fr('√2', 2) + ')'], [String(a), '1,' + R.int(1, 9), '(' + fr(R.int(5, 9), R.int(2, 4)) + ')', '√' + R.pick([2, 3, 5])], ['(−1)', '(−' + a + ')', '(−1,' + R.int(1, 9) + ')']][k].slice(0, lvl ? 5 : 3)); };
    return { t: 'bins', kind: 'yqn', q: 'Ce limită are fiecare șir de puteri?', bins: [{ l: '0', s: '|q| < 1' }, { l: '+∞', s: 'q > 1' }, { l: 'Nu are', s: 'q ≤ −1' }], items: R.shuffle(some(R, function (i) { var k = i < 3 ? i : R.int(0, 2); return { t: mk(k) + '^n', b: k }; }, 6, function (z) { return z.t; })), why: 'Dacă |q| < 1, puterile q^n se apropie de 0. Dacă q > 1, cresc oricât. Dacă q ≤ −1, semnul se schimbă mereu și termenii nu se strâng în jurul unui număr.', hint: 'Compară baza cu 1 și cu −1.' };
  };
  G.yExpRat = function (R, lvl) {
    var q = R.int(3, 7), p = R.int(2, q - 1), a = R.int(1, 6), b = R.int(1, 5), c = R.int(1, 9), k = R.int(0, tier(lvl, 0, 1, 2)), co = function (x, y) { return (x === 1 ? '' : x + ' · ') + y + '^n'; }, t, v;
    if (k === 0) { t = fr(co(a, q) + ' + ' + c, co(b, q) + ' + 1'); v = F(a, b); } else if (k === 1) { t = fr(co(a, q) + ' + ' + p + '^n', co(b, q) + ' − 1'); v = F(a, b); } else { t = fr(co(a, p) + ' + ' + c, q + '^n + ' + b); v = F(0); }
    return num('Calculează limita.', 'lim ' + t, v, 'Împărțim totul la ' + q + '^n, puterea cu baza cea mai mare. Celelalte fracții se apropie de 0' + (k === 2 ? ', la fel și numărătorul. Limita este 0.' : '. Rămâne ' + (v.d === b ? T(v) : fr(a, b) + ' = ' + T(v)) + '.'), 'Împarte la puterea cu baza cea mai mare.', { kind: 'ylim' });
  };
  G.yConj = function (R, lvl) {
    var a = 2 * R.int(1, tier(lvl, 4, 6, 9)), c = R.int(1, 9), k = lvl > 0 && R.bool(0.4), v = F(a, 2); if (k) { a += 1; v = F(a, 2); }
    return num('Calculează limita.', 'lim (√[n^2 + ' + a + 'n + ' + c + '] − n)', v, 'Amplificăm cu conjugata. La numărător rămâne ' + a + 'n + ' + c + ', iar la numitor √[n^2 + ' + a + 'n + ' + c + '] + n, care este aproape 2n. Limita este ' + (k ? T(v) : a + ' : 2 = ' + T(v)) + '.', 'Înmulțește și împarte cu suma celor doi termeni.', { kind: 'ylim' });
  };
  G.yConjSteps = function (R, lvl) {
    var a = 2 * R.int(1, 7), D = '√[n^2 + ' + a + 'n] + n';
    return orderQ('Calculăm o limită cu radical. Pune pașii în ordine.', ['lim (√[n^2 + ' + a + 'n] − n)', '= lim ' + fr('n^2 + ' + a + 'n − n^2', D), '= lim ' + fr(a + 'n', D), '= lim ' + fr(a, '√[1 + {' + a + '/n}] + 1'), '= ' + a / 2], 'Amplificăm cu conjugata, reducem n^2, apoi împărțim la n. Radicalul se apropie de 1, deci limita este ' + a + ' : 2 = ' + a / 2 + '.', 'Primul pas este amplificarea cu conjugata.');
  };
  G.yGeoLim = function (R, lvl) {
    var d = R.int(2, tier(lvl, 4, 6, 9)), v = F(d, d - 1);
    return num('Calculează limita sumei.', 'lim (1 + ' + fr(1, d) + ' + … + ' + fr(1, d + '^n') + ')', v, 'Este suma unei progresii geometrice cu b_1 = 1 și q = ' + fr(1, d) + '. Limita este 1 : (1 − ' + fr(1, d) + ') = ' + T(v) + '.', 'Folosește suma infinită a unei progresii geometrice.', { kind: 'ygeolim' });
  };

  /* ================= 8.4 Numărul e ================= */
  var EE = 'Reținem: lim (1 + {1/n})^n = e, unde e ≈ 2,718. ';
  var ex = function (f) { return f.n === 1 && f.d === 1 ? 'e' : f.d === 1 ? 'e^' + (f.n < 0 || f.n > 9 ? '{' + I(f.n) + '}' : f.n) : 'e^{' + f.n + '/' + f.d + '}'; };
  var ez = function (R, lvl) {
    var k = R.int(0, tier(lvl, 1, 3, 4)), a = R.int(2, 7), b = R.int(2, 5);
    if (k === 0) return { t: '(1 + {1/n})^{' + a + 'n}', v: F(a) }; if (k === 1) return { t: '(1 + ' + fr(a, 'n') + ')^n', v: F(a) }; if (k === 2) return { t: '(1 + ' + fr(1, b + 'n') + ')^n', v: F(1, b) };
    if (k === 3) return { t: '(1 + ' + fr(a, 'n') + ')^{' + b + 'n}', v: F(a * b) }; return { t: '(' + fr('n + ' + a, 'n') + ')^n', v: F(a) };
  };
  G.yE = function (R, lvl) {
    var z = ez(R, lvl), W = [F(1, z.v.n), PM.add(z.v, F(1)), F(1), F(z.v.d === 1 ? z.v.n * 2 : z.v.d), F(2)].filter(function (f) { return !PM.eq(f, z.v) && f.n > 0; });
    return mcS(R, 'Cât este limita?', ex(z.v), some(R, function (i) { return ex(W[i % W.length]); }, 3, String), { kind: 'ye', eq: 'lim ' + z.t, why: EE + 'Aici exponentul total este ' + T(z.v) + ', deci limita este ' + ex(z.v) + '.', hint: 'Fă apariția formulei (1 + {1/k})^k.' });
  };
  G.yEBox = function (R, lvl) {
    var z = ez(R, Math.max(1, lvl));
    return num('Scrie limita ca putere a lui e. Ce exponent lipsește?', 'lim ' + z.t + ' = e^{▢}', z.v, EE + 'Înmulțim numărătorul fracției din paranteză cu ce apare lângă n la exponent. Obținem ' + T(z.v) + '.', 'Cât este fracția din paranteză înmulțită cu exponentul?', { kind: 'yebox' });
  };
  G.yEMatch = function (R, lvl) {
    var L = some(R, function (i) { return ez(R, i < 2 ? 1 : 2); }, 4, function (z) { return T(z.v); });
    return { t: 'match', kind: 'yem', q: 'Unește fiecare limită cu valoarea ei.', pairs: L.map(function (z) { return ['lim ' + z.t, ex(z.v)]; }), why: EE + 'Dacă în paranteză este {a/n}, iar exponentul este bn, limita este e^{ab}.', hint: 'Înmulțește fracția din paranteză cu exponentul.' };
  };
  G.yESwipe = function (R, lvl) {
    var p = R.int(2, 9), A = [{ t: 'e > 2,7' }, { t: '2 < e < 3' }, { t: 'e^2 > 7' }, { t: 'ln e = 1' }, { t: '(1 + {1/2})^2 = 2,25' }, { t: '(1 + {1/1})^1 = 2' }, { t: '(1 + {1/2})^2 < e' }, { t: 'ln e^' + p + ' = ' + p }], B = [{ t: 'e > 3' }, { t: 'e < 2,7' }, { t: 'e^2 < 7' }, { t: 'e = 2,7' }, { t: 'ln e = e' }, { t: '(1 + {1/2})^2 > e' }, { t: 'ln e^' + p + ' = e' }, { t: '(1 + {1/2})^2 = e' }];
    return swipe(R, 'Adevărat sau fals? Numărul e este limita șirului (1 + {1/n})^n.', A, B, 'Numărul e este irațional, e ≈ 2,718. Termenii șirului cresc spre e, dar rămân mereu mai mici.', 'Folosește e ≈ 2,718.');
  };
  G.yELimBins = function (R, lvl) {
    var mk = function (k) { var a = R.int(2, 9); return R.pick([['(1 + {1/n})^n', '(' + fr('n + 1', 'n') + ')^n', '(1 + ' + fr(1, a + 'n') + ')^{' + a + 'n}', '(1 + ' + fr(1, 'n + ' + a) + ')^{n + ' + a + '}'], ['1 + ' + fr(a, 'n'), fr('n + ' + a, 'n'), '(1 + {1/n})^' + a, fr('n', 'n + ' + a)], ['(1 + ' + a + ')^n', '(' + fr(a + 1, a) + ')^n', '(1 + ' + fr(1, a) + ')^n', 'n^' + a]][k]); };
    return { t: 'bins', kind: 'yelim', q: 'Atenție la capcane! Ce limită are fiecare șir?', bins: [{ l: '1', s: '' }, { l: 'e', s: '' }, { l: '+∞', s: '' }], items: R.shuffle(some(R, function (i) { var k = i < 3 ? i : R.int(0, 2); return { t: mk(k), b: [1, 0, 2][k] }; }, 6, function (z) { return z.t; })), why: EE + 'Baza trebuie să se apropie de 1 și exponentul să crească **în același ritm**. Cu exponent fix limita este 1, iar cu baza fixă mai mare decât 1 limita este infinită.', hint: 'Se schimbă baza, exponentul sau amândouă?' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

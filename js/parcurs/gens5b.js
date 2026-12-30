/* ============================================================
   Parcurs: generatoare pentru clasa a 5-a, capitolul 1 (Numere naturale), temele 5 - 8: puteri, împărțirea, ordinea operațiilor, probleme.
   Ajutoarele sunt în PG.h5 (gens5a.js), iar tipurile noi de jocuri în games5.js.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens5a.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, h = PG.h5, F = PM.F, gs = PM.gs, pl = PM.pl;
  var some = H.some, swipe = h.swipe, maze = H.maze, memory = H.memory, orderQ = H.orderQ, multi = H.multi, num = h.num, near = h.near, way = h.way, ev = h.ev;
  var pw = function (b, e) { return b + '^{' + e + '}'; }, ten = function (e) { return Math.pow(10, e); }, rep = function (b, e) { var o = []; while (e-- > 0) o.push(b); return o.join(' · '); };

  /* ================= 5.1 Ce este o putere ================= */
  function pbe(R, lvl) { var P = tier(lvl, [[2, 2, 5], [3, 2, 3], [4, 2, 2], [5, 2, 2], [10, 2, 3]], [[2, 3, 7], [3, 2, 4], [4, 2, 3], [5, 2, 3], [6, 2, 3], [7, 2, 2]], [[2, 5, 10], [3, 3, 5], [4, 3, 4], [5, 3, 4], [6, 3, 3], [7, 3, 3], [9, 2, 3]]), p = R.pick(P); return [p[0], R.int(p[1], p[2])]; }
  G.c5PowMatch = function (R, lvl) {
    var b, e; do { b = R.int(2, 9); e = R.int(3, 5); } while (b === e); var L = [[pw(b, e), rep(b, e)], [pw(e, b > 5 ? 3 : b), rep(e, b > 5 ? 3 : b)], [b + ' · ' + e, lvl ? some(R, function () { return 0; }, 1).map(function () { var o = [], i; for (i = 0; i < e; i++) o.push(b); return o.join(' + '); })[0] : rep(e, 1) + ' · ' + b], [pw(b, 1), String(b)], [pw(e, 2), rep(e, 2)]], seen = {};
    L = L.filter(function (x) { var v = ev(x[0]); if (seen[v]) return false; seen[v] = 1; return true; }); if (L.length < 3) return G.c5PowMatch(R, lvl);
    return { t: 'match', q: 'Unește fiecare scriere cu ce înseamnă ea.', pairs: L.slice(0, 4), why: 'Exponentul arată de câte ori apare baza ca factor: ' + pw(b, e) + ' = ' + rep(b, e) + '.', hint: 'Puterea este o înmulțire repetată. Adunarea repetată se scrie ca produs.' };
  };
  G.c5PowNum = function (R, lvl) {
    var z = pbe(R, lvl), v = Math.pow(z[0], z[1]), k = R.int(0, 9); if (k === 0) { z = [R.int(2, 99), 1]; v = z[0]; } if (k === 1) { z = [R.int(2, 99), 0]; v = 1; } if (k === 2) { z = [1, R.int(5, 90)]; v = 1; }
    return num('Calculează puterea.', v, k === 0 ? 'La exponentul 1 rămâne baza: ' + pw(z[0], 1) + ' = ' + v + '.' : k === 1 ? 'Orice număr nenul la puterea 0 este 1.' : k === 2 ? 'Oricât l-am înmulți pe 1 cu el însuși, rămâne 1.' : pw(z[0], z[1]) + ' = ' + rep(z[0], z[1]) + ' = ' + gs(v) + '.', 'Exponentul spune de câte ori apare baza.', { eq: pw(z[0], z[1]) });
  };
  G.c5PowMem = function (R, lvl) {
    var L = some(R, function () { var z = pbe(R, lvl); return [pw(z[0], z[1]), gs(Math.pow(z[0], z[1]))]; }, 6, function (x) { return x[1]; });
    return memory(R, lvl, 'Găsește perechile: puterea și valoarea ei.', L, 'Înmulțim baza cu ea însăși de câte ori arată exponentul: ' + L[0][0] + ' = ' + L[0][1] + '.');
  };
  G.c5PowSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 5; i++) { var z = pbe(R, lvl), v = Math.pow(z[0], z[1]), n = R.int(2, 30); T.push({ t: pw(z[0], z[1]) + ' = ' + gs(v) }, { t: pw(n, 0) + ' = 1' }, { t: pw(1, n) + ' = 1' }, { t: pw(n, 1) + ' = ' + n }); if (z[0] * z[1] !== v) W.push({ t: pw(z[0], z[1]) + ' = ' + z[0] * z[1] }); W.push({ t: pw(n, 0) + ' = 0' }, { t: pw(1, n) + ' = ' + n }, { t: pw(n, 1) + ' = 1' }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'Puterea nu înseamnă bază înmulțită cu exponent: 2^3 = 2 · 2 · 2 = 8, nu 6. Orice număr nenul la puterea 0 este 1.', 'Scrie puterea ca înmulțire repetată.') || G.c5PowSwipe(R, lvl);
  };
  G.c5PowMaze = function (R, lvl) {
    var Z = R.pick(tier(lvl, [[16, ['2^{4}', '4^{2}', '2^{3} · 2']], [64, ['2^{6}', '4^{3}', '8^{2}', '2^{5} · 2']]], [[64, ['2^{6}', '4^{3}', '8^{2}', '2^{5} · 2', '4^{2} · 4']], [81, ['3^{4}', '9^{2}', '3^{3} · 3', '10^{2} − 19']]], [[256, ['2^{8}', '4^{4}', '16^{2}', '2^{7} · 2', '4^{3} · 4']], [81, ['3^{4}', '9^{2}', '3^{3} · 3', '10^{2} − 19', '3^{2} · 3^{2}']]])), v = Z[0], O = ['·', '+', '−', ':'];
    var bad = function () { var b, e; if (R.bool()) { do { b = R.int(2, 10); e = R.int(2, 4); } while (Math.pow(b, e) === v || Math.pow(b, e) > 999); return pw(b, e); } return way(R, near(R, v, 12), O); }, q = Z[1].slice(), i = 0; R.shuffle(q);
    return maze(R, 'Du bufnița la cadou. Calcă doar pe scrieri egale cu ' + v + '.', { k: 'eq', v: String(v) }, function (k) { return i < q.length ? q[i++] : way(R, v, O); }, bad, 'Același număr are multe scrieri: ' + Z[1][0] + ' = ' + Z[1][1] + ' = ' + v + '.', 'Calculează întâi puterile.');
  };
  G.c5PowExp = function (R, lvl) {
    var z, v; do { z = pbe(R, lvl); v = Math.pow(z[0], z[1]); } while (z[1] < 2); return num('Ce exponent lipsește?', z[1], gs(v) + ' = ' + rep(z[0], z[1]) + ', deci exponentul este ' + z[1] + '.', 'Împarte mereu la ' + z[0] + ' și numără pașii.', { kind: 'expo', eq: z[0] + '^{▢} = ' + v });
  };
  G.c5PowWord = function (R, lvl) {
    return X.word(R, lvl, 'Descoperă cuvântul ascuns de puteri.', function () { var z = R.bool(0.75) ? [R.int(2, tier(lvl, 6, 9, 10)), R.int(2, tier(lvl, 3, 3, 4))] : [R.int(2, 40), R.int(0, 1)]; if (R.bool(0.2)) { var n = R.int(3, 120); return { t: String(n), v: n }; } return { t: pw(z[0], z[1]), v: Math.pow(z[0], z[1]) }; }, 0.5, 'Calculăm fiecare putere și comparăm rezultatele. Nu ajunge să comparăm doar bazele sau doar exponenții: 2^5 = 32, iar 5^2 = 25.', 'Calculează fiecare putere înainte să alegi.');
  };
  G.c5PowCmp = function (R, lvl) {
    var a, b, x, y; do { a = pbe(R, lvl); b = R.bool(0.5) ? [a[1], a[0]] : pbe(R, lvl); if (R.bool(0.15)) { a = [2, 4]; b = [4, 2]; } x = Math.pow(a[0], a[1]); y = Math.pow(b[0], b[1]); } while (b[1] > 10 || b[0] < 2 || y > 20000 || (a[0] === b[0] && a[1] === b[1]));
    return H.cmp3('Ce semn se potrivește?', pw(a[0], a[1]) + ' ▢ ' + pw(b[0], b[1]), x - y, pw(a[0], a[1]) + ' = ' + gs(x) + ', iar ' + pw(b[0], b[1]) + ' = ' + gs(y) + '.', 'Calculează ambele puteri.');
  };

  /* ================= 5.2 Pătrate și cuburi ================= */
  G.c5SqPop = function (R, lvl) {
    var cub = lvl > 0 && R.bool(0.4), m = tier(lvl, 10, 13, 16), good = function () { var n = cub ? R.int(1, 10) : R.int(1, m); return gs(cub ? n * n * n : n * n); }, bad = function () { var x; do { x = cub ? R.pick([R.int(2, 10) * R.int(2, 10) * 10, R.int(2, 400)]) : R.int(2, m * m); } while (Math.pow(Math.round(Math.pow(x, cub ? 1 / 3 : 0.5)), cub ? 3 : 2) === x); return gs(x); };
    return X.pop(R, 'Sparge baloanele cu ' + (cub ? '**cuburi perfecte**' : '**pătrate perfecte**') + '.', { k: cub ? 'cub' : 'sqr' }, good, bad, cub ? 'Cuburile perfecte sunt 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000 și așa mai departe.' : 'Pătratele perfecte sunt 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 și așa mai departe.', cub ? 'Un cub perfect este un număr înmulțit cu el însuși de trei ori.' : 'Un pătrat perfect este un număr înmulțit cu el însuși.');
  };
  G.c5SqNum = function (R, lvl) {
    var c = R.bool(0.35), n = c ? R.int(2, tier(lvl, 5, 10, 12)) : R.int(tier(lvl, 3, 8, 13), tier(lvl, 10, 16, 40)), v = Math.pow(n, c ? 3 : 2);
    return num(c ? 'Calculează cubul numărului ' + n + '.' : 'Calculează pătratul numărului ' + n + '.', v, pw(n, c ? 3 : 2) + ' = ' + rep(n, c ? 3 : 2) + ' = ' + gs(v) + '.', c ? 'Cubul înseamnă puterea a treia.' : 'Pătratul înseamnă puterea a doua.', { eq2: pw(n, c ? 3 : 2) });
  };
  G.c5SqDraw = function (R, lvl) {
    var n = R.int(tier(lvl, 2, 4, 6), 10); return { t: 'square', side: n, max: 10, unit: F(1), dec: false, area: F(n * n), q: R.pick(['Fă un pătrat cu aria ' + n * n + '.', 'Trage de colț până când pătratul are aria ' + n * n + '.']), why: 'Latura este ' + n + ', pentru că ' + n + ' · ' + n + ' = ' + n * n + '. De aceea 2 se citește și „la pătrat”.', hint: 'Ce număr înmulțit cu el însuși dă ' + n * n + '?' };
  };
  G.c5SqMatch = function (R, lvl) {
    var L = some(R, function (i) { var c = i % 2, n = c ? R.int(2, tier(lvl, 5, 8, 10)) : R.int(tier(lvl, 4, 8, 11), tier(lvl, 10, 14, 20)); return [pw(n, c ? 3 : 2), gs(Math.pow(n, c ? 3 : 2))]; }, 5, function (x) { return x[1]; });
    return { t: 'match', q: 'Unește pătratele și cuburile cu valorile lor.', pairs: L, why: 'Pătratul este un produs de doi factori egali, cubul este un produs de trei factori egali.', hint: 'Exponentul 3 înseamnă trei factori.' };
  };
  G.c5SqMem = function (R, lvl) {
    var L = some(R, function () { var n = R.int(tier(lvl, 2, 6, 11), tier(lvl, 10, 15, 20)); return [pw(n, 2), String(n * n)]; }, 6, function (x) { return x[1]; }); return memory(R, lvl, 'Găsește perechile: pătratul și valoarea lui.', L, 'Pătratele numerelor până la 20 se rețin ușor dacă le repeți: ' + L[0][0] + ' = ' + L[0][1] + '.');
  };
  G.c5SqNear = function (R, lvl) {
    var n = R.int(20, tier(lvl, 99, 220, 600)), big = R.bool(), r = Math.floor(Math.sqrt(n)); if (r * r === n) return G.c5SqNear(R, lvl); var v = big ? r * r : (r + 1) * (r + 1);
    return num(big ? 'Care este cel mai **mare** pătrat perfect mai mic decât ' + n + '?' : 'Care este cel mai **mic** pătrat perfect mai mare decât ' + n + '?', v, r + '^2 = ' + r * r + ' și ' + (r + 1) + '^2 = ' + (r + 1) * (r + 1) + ', iar ' + r * r + ' < ' + n + ' < ' + (r + 1) * (r + 1) + '.', 'Calculează pătrate la rând până treci de ' + n + '.', { kind: 'sqnear' });
  };
  G.c5SqSum = function (R, lvl) {
    var a = R.int(2, tier(lvl, 6, 10, 13)), b = R.int(2, tier(lvl, 5, 9, 12)), z = R.int(0, lvl === 0 ? 1 : 3), e, w, v; if (a < b) { var t = a; a = b; b = t; } if (a === b) a++;
    if (z === 0) { e = pw(a, 2) + ' + ' + pw(b, 2); v = a * a + b * b; w = a * a + ' + ' + b * b; } else if (z === 1) { e = pw(a, 2) + ' − ' + pw(b, 2); v = a * a - b * b; w = a * a + ' − ' + b * b; } else if (z === 2) { e = '(' + a + ' − ' + b + ')^2'; v = (a - b) * (a - b); w = a - b + '^2'; } else { b = Math.min(b, 5); e = pw(b, 3) + ' + ' + pw(a, 2); v = b * b * b + a * a; w = b * b * b + ' + ' + a * a; }
    return num('Calculează.', v, 'Calculăm întâi ' + (z === 2 ? 'paranteza' : 'puterile') + ': ' + e + ' = ' + w + ' = ' + v + '.', z === 2 ? 'Paranteza are întâietate.' : 'Puterile se calculează înaintea adunării și a scăderii.', { eq: e });
  };

  /* ================= 5.3 Puterile lui 10 și baza 10. Becurile (baza 2) ================= */
  G.c5TenMatch = function (R, lvl) {
    var E = R.shuffle([0, 1, 2, 3, 4, 5, 6].slice(lvl === 0 ? 1 : 0, lvl === 0 ? 6 : 7)).slice(0, 4), k = lvl === 2 ? R.int(2, 9) : 1; return { t: 'match', q: 'Unește fiecare putere a lui 10 cu valoarea ei.', pairs: E.map(function (e) { return [(k > 1 ? k + ' · ' : '') + pw(10, e), gs(k * ten(e))]; }), why: 'Puterea 10^{n} este 1 urmat de n zerouri. De exemplu, ' + pw(10, 4) + ' = ' + gs(10000) + '.', hint: 'Numără zerourile.' };
  };
  G.c5TenDec = function (R, lvl) {
    var n; do { n = h.rk(R, tier(lvl, 3, 4, 6), true); } while (String(n).replace(/0/g, '').length < 2); var L = []; for (var p = 6; p >= 0; p--) if (h.dg(n, p)) L.push(p === 0 && R.bool() ? String(h.dg(n, 0)) : h.dg(n, p) + ' · ' + pw(10, p)); if (lvl === 2) L = R.shuffle(L);
    return num('Ce număr este?', n, 'Exponentul arată câte cifre stau după cifra respectivă. Numărul este ' + gs(n) + '.', 'Înlocuiește puterile lui 10 cu 1, 10, 100, 1000.', { eq: L.join(' + ') });
  };
  G.c5TenFill = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), P = R.shuffle([0, 1, 2, 3, 4, 5].slice(0, k)).slice(0, 3).sort(function (a, b) { return b - a; }), D = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), n = P.reduce(function (s, p, i) { return s + D[i] * ten(p); }, 0);
    return h.fill('Pune exponenții la locul lor.', [gs(n) + ' = ' + D.map(function (d) { return d + ' · 10^{▢}'; }).join(' + ')], [0, 1, 2, 3, 4, 5].slice(0, k).map(String), gs(n) + ' = ' + P.map(function (p, i) { return D[i] + ' · ' + pw(10, p); }).join(' + ') + '.', 'Câte cifre stau după fiecare cifră nenulă?');
  };
  G.c5TenAbac = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), n; do { n = h.rk(R, k, true); } while (String(n).replace(/0/g, '').length < 2); var L = []; for (var p = k - 1; p >= 0; p--) if (h.dg(n, p)) L.push(h.dg(n, p) + ' · ' + pw(10, p)); return { t: 'abac', kind: 'sum', n: n, k: k, eqs: L.join(' + '), q: 'Formează pe abac numărul **' + L.join(' + ') + '**.', why: 'Exponentul 0 arată unitățile, 1 zecile, 2 sutele, 3 miile. Numărul este ' + gs(n) + '.', hint: '10^0 = 1, deci arată unitățile.' };
  };
  G.c5TenMc = function (R, lvl) {
    var a = R.int(2, 9), e = R.int(tier(lvl, 2, 3, 5), tier(lvl, 4, 6, 8)); if (lvl) a = R.int(11, 99); if (a % 10 === 0) a++;
    return mcS(R, 'Cum scriem mai scurt numărul ' + gs(a * ten(e)) + '?', a + ' · ' + pw(10, e), [a + ' · ' + pw(10, e + 1), a + ' · ' + pw(10, e - 1), a * 10 + 1 + ' · ' + pw(10, e)], { kind: 'eqv', val: String(a * ten(e)), why: 'Numărăm zerourile de la sfârșit: sunt ' + e + ', deci avem ' + a + ' · ' + pw(10, e) + '.', hint: 'Câte zerouri are numărul la sfârșit?' });
  };
  G.c5Bulbs = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), n; do { n = R.int(Math.pow(2, k - 2) + 1, Math.pow(2, k) - 1); } while (n.toString(2).replace(/0/g, '').length < 2); var o = [], i; for (i = k - 1; i >= 0; i--) if (Math.floor(n / Math.pow(2, i)) % 2) o.push(Math.pow(2, i));
    return { t: 'bulbs', n: n, k: k, q: 'Aprinde becurile ca suma lor să fie ' + n + '.', why: n + ' = ' + o.join(' + ') + '. Calculatorul scrie acest număr cu cifrele 1 și 0: ' + n.toString(2) + '.', hint: 'Începe cu cel mai mare bec care încape în ' + n + '.' };
  };
  G.c5TenSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 5; i++) { var e = R.int(2, 5), f = R.int(1, 3), a = R.int(2, 9); T.push({ t: pw(10, e) + ' = ' + gs(ten(e)) }, { t: a + ' · ' + pw(10, e) + ' = ' + gs(a * ten(e)) }, { t: pw(10, e) + ' · ' + pw(10, f) + ' = ' + pw(10, e + f) }); W.push({ t: pw(10, e) + ' = ' + 10 * e }, { t: a + ' · ' + pw(10, e) + ' = ' + pw(a * 10, e) }, { t: pw(10, e) + ' = ' + gs(ten(e + 1)) }); if (e * f !== e + f) W.push({ t: pw(10, e) + ' · ' + pw(10, f) + ' = ' + pw(10, e * f) }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'Exponentul lui 10 este numărul de zerouri. Când înmulțim două puteri ale lui 10, zerourile se adună.', 'Numără zerourile din fiecare parte.') || G.c5TenSwipe(R, lvl);
  };

  /* ================= 6.1 Împărțirea exactă ================= */
  function dv(R, lvl) { var b = R.int(2, tier(lvl, 9, 12, 25)), q = R.int(tier(lvl, 3, 12, 21), tier(lvl, 15, 60, 130)); return { a: b * q, b: b, q: q }; }
  G.c5Div = function (R, lvl) { var z = dv(R, lvl); return num('Calculează.', z.q, z.a + ' : ' + z.b + ' = ' + z.q + ', pentru că ' + z.q + ' · ' + z.b + ' = ' + z.a + '.', 'Cu cât trebuie înmulțit ' + z.b + ' ca să obții ' + z.a + '?', { eq: gs(z.a) + ' : ' + z.b }); };
  G.c5DivMem = function (R, lvl) { var L = some(R, function () { var z = dv(R, Math.min(lvl, 1)); return [z.a + ' : ' + z.b, String(z.q)]; }, 6, function (x) { return x[1]; }); return memory(R, lvl, 'Găsește perechile: împărțirea și câtul ei.', L, 'Câtul se verifică prin înmulțire. De exemplu, ' + L[0][0] + ' = ' + L[0][1] + '.'); };
  G.c5DivMaze = function (R, lvl) { var v = R.int(tier(lvl, 4, 7, 12), tier(lvl, 9, 15, 30)); return maze(R, 'Du bufnița la cadou. Calcă doar pe calcule cu rezultatul ' + v + '.', { k: 'eq', v: String(v) }, function () { return way(R, v, [':', ':', ':', '−', '+']); }, function () { return way(R, near(R, v, 4), [':', ':', ':', '−', '+']); }, 'La împărțire verificăm prin înmulțire: ' + v * 3 + ' : 3 = ' + v + ', pentru că ' + v + ' · 3 = ' + v * 3 + '.', 'Înmulțește ' + v + ' cu împărțitorul și compară cu deîmpărțitul.'); };
  G.c5DivUnknown = function (R, lvl) {
    var z = dv(R, Math.min(lvl, 1)), k = R.int(0, 2); return k === 0 ? num('Află numărul x.', z.a, 'Deîmpărțitul se află înmulțind câtul cu împărțitorul: ' + z.q + ' · ' + z.b + ' = ' + z.a + '.', 'Înlocuiește x și verifică.', { kind: 'solve', eq: 'x : ' + z.b + ' = ' + z.q }) : k === 1 ? num('Află numărul x.', z.b, 'Împărțitorul se află împărțind deîmpărțitul la cât: ' + z.a + ' : ' + z.q + ' = ' + z.b + '.', 'Înlocuiește x și verifică.', { kind: 'solve', eq: z.a + ' : x = ' + z.q }) : num('Află numărul x.', z.q, 'Factorul necunoscut se află prin împărțire: ' + z.a + ' : ' + z.b + ' = ' + z.q + '.', 'Înlocuiește x și verifică.', { kind: 'solve', eq: z.b + ' · x = ' + z.a });
  };
  G.c5DivSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 5; i++) { var n = R.int(2, 40), z = dv(R, lvl), w = near(R, z.q, 3); T.push({ t: '0 : ' + n + ' = 0' }, { t: n + ' : 1 = ' + n }, { t: n + ' : ' + n + ' = 1' }, { t: z.a + ' : ' + z.b + ' = ' + z.q }); W.push({ t: n + ' : 0 = 0' }, { t: n + ' : 1 = 1' }, { t: n + ' : ' + n + ' = 0' }, { t: z.a + ' : ' + z.b + ' = ' + w }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'La 0 nu se poate împărți. Zero împărțit la orice număr nenul dă 0.', 'Verifică prin înmulțire: câtul ori împărțitorul dă deîmpărțitul.') || G.c5DivSwipe(R, lvl);
  };
  G.c5DivZeros = function (R, lvl) {
    var b = R.int(2, 9), q = R.int(2, tier(lvl, 9, 15, 45)), p = R.int(1, tier(lvl, 1, 2, 2)), e = p + R.int(0, 1 + (lvl > 1 ? 1 : 0)), A = b * q * ten(e), B = b * ten(p);
    return num('Calculează.', A / B, 'Tăiem tot atâtea zerouri de la ambele numere: ' + gs(A) + ' : ' + gs(B) + ' = ' + gs(A / ten(p)) + ' : ' + b + ' = ' + gs(A / B) + '.', 'Taie același număr de zerouri de la sfârșitul ambelor numere.', { eq: gs(A) + ' : ' + gs(B) });
  };
  G.c5DivChain = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, tier(lvl, 9, 20, 40)), d = R.pick([2, 3, 4, 5]), v = a * b, O = [X.op('·', b)], w = v + c; while (w % d) { c++; w++; } O.push(X.op('+', c), X.op(':', d)); if (lvl) O.push(X.op('·', R.int(2, 5))); var hd = lvl === 2 ? [0, 1, 2, 4] : lvl === 1 ? [1, 2, 3, 4] : [1, 2, 3];
    var o = X.chain('Completează lanțul.', F(a), O, hd, { hint: lvl === 2 ? 'Spre stânga facem operația inversă: în loc de înmulțire, împărțire.' : 'Fă pe rând fiecare operație.' }); o.why = 'Numerele lanțului sunt ' + o.vals.map(PM.fmtF).join('; ') + '. Înmulțirea și împărțirea sunt operații inverse.'; return o;
  };

  /* ================= 6.2 Împărțirea cu rest ================= */
  var THINGS = [{ q: 'Ai {n} de așezat în cofraje de câte {b}. Câte cofraje umpli și câte ouă rămân?', one: 'ou', many: 'ouă', btn: 'Umple un cofraj', B: [6, 10] }, { q: 'Ai {n} de pus în pungi de câte {b}. Câte pungi umpli și câte bomboane rămân?', one: 'bomboană', many: 'bomboane', btn: 'Umple o pungă', B: [4, 5, 7, 8] }, { q: 'Ai {n} de pus în cutii de câte {b}. Câte cutii umpli și câte mingi rămân?', one: 'minge', many: 'mingi', btn: 'Umple o cutie', B: [3, 4, 6, 9] }];
  G.c5Share = function (R, lvl) {
    var z = R.pick(THINGS), b = R.pick(z.B), n; do { n = R.int(2 * b, Math.min(48, b * tier(lvl, 4, 6, 8))); } while (lvl && n % b === 0); if (lvl === 2) return G.c5DivRest(R, 1);
    return { t: 'share', n: n, box: b, btn: z.btn, q: z.q.replace('{n}', pl(n, z.one, z.many)).replace('{b}', b), why: 'Câtul este ' + Math.floor(n / b) + ', restul este ' + n % b + ', pentru că ' + n + ' = ' + b + ' · ' + Math.floor(n / b) + ' + ' + n % b + '. Restul este mereu mai mic decât împărțitorul.', hint: 'Umple cât mai multe, apoi numără ce a rămas.' };
  };
  G.c5DivRest = function (R, lvl) {
    var b = R.int(3, tier(lvl, 9, 12, 25)), q = R.int(4, tier(lvl, 9, 30, 120)), r = R.int(1, b - 1), n = b * q + r;
    return { t: 'share', plain: true, n: n, box: b, q: 'Împarte ' + gs(n) + ' la ' + b + '. Scrie câtul și restul.', why: gs(n) + ' = ' + b + ' · ' + q + ' + ' + r + ', iar ' + r + ' < ' + b + '.', hint: 'De câte ori încape ' + b + ' în ' + gs(n) + '?' };
  };
  G.c5RestBack = function (R, lvl) {
    var b = R.int(3, tier(lvl, 9, 15, 30)), q = R.int(3, tier(lvl, 9, 20, 40)), r = R.int(1, b - 1), z = lvl === 2 && R.bool(); if (z) r = b - 1;
    return num(z ? 'Care este cel mai mare număr care, împărțit la ' + b + ', dă câtul ' + q + '?' : 'Ce număr împărțit la ' + b + ' dă câtul ' + q + ' și restul ' + r + '?', b * q + r, (z ? 'Restul cel mai mare este ' + r + '. ' : '') + 'Deîmpărțitul = împărțitor · cât + rest. Aici ' + b + ' · ' + q + ' + ' + r + ' = ' + (b * q + r) + '.', z ? 'Care este cel mai mare rest posibil la împărțirea cu ' + b + '?' : 'Fă drumul înapoi: înmulțește, apoi adaugă restul.', { kind: 'rback' });
  };
  G.c5RestMulti = function (R, lvl) {
    var b = R.int(4, tier(lvl, 7, 9, 15)), g = R.shuffle([0, b - 1].concat(some(R, function () { return R.int(1, b - 2); }, 1))), x = R.shuffle([b, b + 1, b + R.int(2, 6)]).slice(0, 2);
    if (x.indexOf(b) < 0) x[0] = b; return multi(R, 'Ce resturi pot apărea la împărțirea unui număr la ' + b + '?', g.map(String), x.map(String), { kind: 'rests', why: 'Restul este mereu mai mic decât împărțitorul, deci poate fi orice număr de la 0 la ' + (b - 1) + '.', hint: 'Dacă ar rămâne ' + b + ', ce ai mai putea face?' });
  };
  function modGame(R, lvl) { var b = R.int(tier(lvl, 2, 4, 6), tier(lvl, 5, 8, 12)), r = R.int(lvl === 0 ? 0 : 1, b - 1), hi = tier(lvl, 9, 12, 16), g = function () { return String(b * R.int(1, hi) + r); }, x = function () { var n; do { n = R.int(b, b * hi); } while (n % b === r); return String(n); }; return { b: b, r: r, g: g, x: x }; }
  G.c5RestPop = function (R, lvl) { var z = modGame(R, lvl); return X.pop(R, 'Sparge baloanele cu numere care, împărțite la ' + z.b + ', dau restul ' + z.r + '.', { k: 'mod', v: z.b, r: z.r }, z.g, z.x, z.r ? 'Numerele bune sunt cu ' + z.r + ' mai mari decât un multiplu al lui ' + z.b + ': ' + z.b * 2 + ' + ' + z.r + ' = ' + (z.b * 2 + z.r) + ', ' + z.b * 3 + ' + ' + z.r + ' = ' + (z.b * 3 + z.r) + '.' : 'Restul 0 înseamnă că numărul se împarte exact la ' + z.b + '.', 'Caută multiplul lui ' + z.b + ' care este imediat înainte.'); };
  G.c5RestMaze = function (R, lvl) { var z = modGame(R, Math.max(lvl, 1)); return maze(R, 'Du bufnița la cadou. Calcă doar pe numere care, împărțite la ' + z.b + ', dau restul ' + z.r + '.', { k: 'mod', v: z.b, r: z.r }, z.g, z.x, 'Scădem restul ' + z.r + ' și verificăm dacă numărul rămas se împarte exact la ' + z.b + '.', 'Primele numere bune: ' + (z.b + z.r) + ', ' + (2 * z.b + z.r) + '.'); };
  G.c5RestMatch = function (R, lvl) {
    var b = R.int(3, tier(lvl, 6, 9, 12)), L = some(R, function () { var q = R.int(2, tier(lvl, 9, 12, 20)), r = R.int(0, b - 1); return [b * q + r + ' : ' + b, 'cât ' + q + ', rest ' + r]; }, 4, function (x) { return x[1]; }); return { t: 'match', kind: 'qr', q: 'Unește fiecare împărțire cu rezultatul ei.', pairs: L, why: 'Verificăm cu împărțitor · cât + rest. Restul este mai mic decât ' + b + '.', hint: 'Câtul arată de câte ori încape ' + b + ' în număr.' };
  };
  G.c5RestSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 7; i++) { var b = R.int(3, tier(lvl, 9, 12, 15)), q = R.int(2, tier(lvl, 9, 15, 25)), r = R.int(0, b - 1), n = b * q + r, w = R.int(0, 2), q2 = q, r2 = r; T.push({ t: gs(n) + ' = ' + b + ' · ' + q + ' + ' + r + '\nrestul este ' + r }); if (w === 0) { q2 = q - 1; r2 = r + b; W.push({ t: gs(n) + ' = ' + b + ' · ' + q2 + ' + ' + r2 + '\nrestul este ' + r2 }); } else W.push({ t: gs(n) + ' = ' + b + ' · ' + q + ' + ' + (r + 1) + '\nrestul este ' + (r + 1) }); }
    return swipe(R, 'Împărțirea cu rest este scrisă bine?', T, W, 'Trebuie să fie bune două lucruri: egalitatea și faptul că restul este mai mic decât împărțitorul.', 'Verifică și dacă restul este mai mic decât împărțitorul.') || G.c5RestSwipe(R, lvl);
  };

  /* ================= 6.3 Tehnica împărțirii și probleme ================= */
  G.c5QuotDigits = function (R, lvl) {
    var k = tier(lvl, 3, 4, 5), n = h.rk(R, k, false), b = lvl === 2 && R.bool() ? R.int(12, 60) : R.int(2, 9), q = Math.floor(n / b), c = String(b).length, f = +String(n).slice(0, c);
    return num('Fără să împarți până la capăt: câte cifre are câtul împărțirii ' + gs(n) + ' : ' + b + '?', String(q).length, 'Primele cifre dau ' + f + (f >= b ? ' ≥ ' + b + ', deci câtul începe de aici. Are ' : ' < ' + b + ', deci mai luăm o cifră. Câtul are ') + pl(String(q).length, 'cifră', 'cifre') + '.', 'De la ce ordin poți începe împărțirea?', { kind: 'qdig' });
  };
  G.c5DivSplit = function (R, lvl) {
    var b = R.int(3, 9), q = R.int(tier(lvl, 1, 2, 4), tier(lvl, 3, 7, 12)) * 100, r = R.int(2, tier(lvl, 9, 30, 60)), n = b * (q + r); return orderQ('Pune pașii împărțirii în ordine.', [gs(n) + ' : ' + b, '= (' + gs(b * q) + ' + ' + b * r + ') : ' + b, '= ' + gs(b * q) + ' : ' + b + ' + ' + b * r + ' : ' + b, '= ' + q + ' + ' + r, '= ' + gs(q + r)], 'Despărțim deîmpărțitul în două numere care se împart ușor la ' + b + '.', 'Întâi despărțim numărul în sumă.');
  };
  G.c5DivBug = function (R, lvl) {
    var b = R.int(3, 9), q = R.int(2, tier(lvl, 4, 9, 9)) * 100, r = R.int(2, 9), n = b * (q + r), z = R.bool(0.7); return { t: 'bug', q: 'Care linie conține greșeala?', lines: z ? [gs(n) + ' : ' + b, '= ' + gs(b * q) + ' : ' + b + ' + ' + b * r + ' : ' + b, '= ' + q / 10 + ' + ' + r, '= ' + (q / 10 + r)] : [gs(n) + ' : ' + b, '= ' + gs(b * q) + ' : ' + b + ' + ' + b * r + ' : ' + b, '= ' + q + ' + ' + r, '= ' + (q + r * 10)], bad: z ? 2 : 3, why: (z ? gs(b * q) + ' : ' + b + ' = ' + q + ', nu ' + q / 10 + '. ' : '') + 'Rezultatul corect este ' + q + ' + ' + r + ' = ' + (q + r) + '. Zerourile din cât nu se pierd.', hint: 'Verifică fiecare cât prin înmulțire.' };
  };
  G.c5DivLong = function (R, lvl) { var b = R.int(3, tier(lvl, 9, 9, 24)), q = R.pick([R.int(1, 9) * 100 + R.int(1, 9), R.int(105, tier(lvl, 250, 900, 990))]), a = b * q; return num('Împarte. Poți folosi caietul.', q, 'Verificăm prin înmulțire: ' + q + ' · ' + b + ' = ' + gs(a) + '.', 'Câtul are ' + pl(String(q).length, 'cifră', 'cifre') + '.', { eq: gs(a) + ' : ' + b }); };
  G.c5DivTrips = function (R, lvl) {
    var b = R.int(6, tier(lvl, 12, 25, 48)), q = R.int(3, tier(lvl, 9, 15, 25)), r = R.int(1, b - 1), n = b * q + r, z = R.bool(), t = R.int(0, 1);
    return z ? num([pl(n, 'elev', 'elevi') + ' merg în excursie cu microbuze de câte ' + pl(b, 'loc', 'locuri') + '. De câte microbuze este nevoie?', pl(n, 'carte', 'cărți') + ' trebuie așezate în cutii de câte ' + b + '. Care este numărul cel mai mic de cutii pentru toate cărțile?'][t], q + 1, n + ' = ' + b + ' · ' + q + ' + ' + r + '. După ce umplem ' + q + ', mai rămân ' + r + ', deci mai trebuie încă un' + (t ? 'a' : 'ul') + ': ' + q + ' + 1 = ' + (q + 1) + '.', 'Ce facem cu cei care rămân pe dinafară?', { kind: 'ceil' })
      : num(['O florăreasă are ' + pl(n, 'trandafir', 'trandafiri') + '. Câte buchete întregi de câte ' + pl(b, 'floare', 'flori') + ' poate face?', 'Ai ' + pl(n, 'leu', 'lei') + '. O carte costă ' + pl(b, 'leu', 'lei') + '. Câte cărți poți cumpăra?'][t], q, n + ' = ' + b + ' · ' + q + ' + ' + r + '. Ce rămâne nu ajunge pentru încă ' + (t ? 'una' : 'unul') + ', deci răspunsul este ' + q + '.', 'Contează doar câte ies întregi.', { kind: 'floor' });
  };
  G.c5DivTable = function (R, lvl) {
    var g = R.pick(h.GOODS), p = R.int(g[1], g[2]), N = R.shuffle(tier(lvl, [2, 3, 4, 5, 6], [4, 5, 6, 8, 9], [7, 9, 12, 14, 16])).slice(0, 3).sort(function (a, b) { return a - b; }), rows = N.map(function (n) { return [n, n * p]; }), hide = [[1, 1], [2, 0]]; if (lvl) hide = [[1, 0], [2, 1]];
    return { t: 'table', kind: 'prop', head: [g[0], 'Cost (lei)'], rows: rows, hide: hide, q: 'Completează tabelul. Toate bucățile au același preț.', why: 'Prețul unei bucăți este ' + rows[0][1] + ' : ' + rows[0][0] + ' = ' + p + ' lei. Restul se află prin înmulțire sau prin împărțire la ' + p + '.', hint: 'Află întâi cât costă o bucată.' };
  };
  G.c5DivPay = function (R, lvl) {
    var n = R.int(3, tier(lvl, 5, 8, 12)), p = R.int(21, tier(lvl, 60, 120, 260)), T = n * p; return { t: 'pay', kind: 'split', sum: p, eq2: T + ' : ' + n, notes: [1, 5, 10, 20, 50, 100, 200], min: true, show: lvl === 0, q: pl(n, 'prieten', 'prieteni') + ' plătesc împreună ' + pl(T, 'leu', 'lei') + ', în părți egale. Pune pe masă partea unuia, cu cât mai puține bancnote.', why: 'Partea unuia este ' + T + ' : ' + n + ' = ' + p + ' lei.', hint: 'Împarte întâi suma la ' + n + '.' };
  };

  /* ================= 7.1 Ordinea operațiilor, fără paranteze ================= */
  /* expresii cu numere naturale la fiecare pas; pow = apar puteri */
  function plain(R, lvl) {
    for (;;) {
      var a = R.int(2, tier(lvl, 9, 15, 30)), b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, tier(lvl, 9, 20, 40)), z = R.int(0, tier(lvl, 3, 6, 8)), e, f, w;
      if (z === 0) { e = a + ' + ' + b + ' · ' + c; f = b + ' · ' + c; w = a + ' + ' + b * c; } else if (z === 1) { e = d + 40 + ' − ' + b + ' · ' + c / 1; f = b + ' · ' + c; w = d + 40 + ' − ' + b * c; } else if (z === 2) { e = a * 1 + ' · ' + b + ' − ' + c * 2 + ' : 2'; f = a + ' · ' + b; w = a * b + ' − ' + c; } else if (z === 3) { e = b * c + ' : ' + b + ' + ' + d; f = b * c + ' : ' + b; w = c + ' + ' + d; }
      else if (z === 4) { e = b * c * 2 + ' : ' + b + ' · ' + a; f = b * c * 2 + ' : ' + b; w = c * 2 + ' · ' + a; } else if (z === 5) { e = pw(b, 2) + ' − ' + c + ' · 2'; f = pw(b, 2); w = b * b + ' − ' + c * 2; } else if (z === 6) { e = d + 30 + ' − ' + (c + 3) + ' + ' + b; f = d + 30 + ' − ' + (c + 3); w = d + 27 - c + ' + ' + b; }
      else if (z === 7) { e = a + ' · ' + pw(b, 2) + ' − ' + d; f = pw(b, 2); w = a * b * b + ' − ' + d; } else { e = pw(2, R.int(3, 5)) + ' + ' + a + ' · ' + b + ' − ' + c; f = e.split(' ')[0]; w = ev(f) + ' + ' + a * b + ' − ' + c; }
      var v = ev(e); if (v !== null && v > 0 && v < 1000) return { e: e, first: f, w: w, v: v };
    }
  }
  h.plain = plain;
  G.c5First = function (R, lvl) {
    var z, L, O; do { z = plain(R, lvl); O = z.e.split(/ (?=[+−·:] )/); L = []; for (var i = 1; i < O.length; i++) L.push(O[i - 1].replace(/^[+−·:] /, '') + ' ' + O[i]); O.forEach(function (x) { x = x.replace(/^[+−·:] /, ''); if (/\^/.test(x)) L.push(x); }); } while (L.length < 3 && lvl === 2);
    if (L.length < 2 || L.indexOf(z.first) < 0) return G.c5First(R, lvl); L = L.slice(0, 4); if (L.indexOf(z.first) < 0) L[3] = z.first;
    return { t: 'mc', kind: 'first', fixed: true, sameValueOk: true, q: 'Ce calculezi **primul**?', eq: z.e, opts: L, a: L.indexOf(z.first), why: (/\^/.test(z.first) ? 'Puterile se calculează primele. ' : 'Înmulțirea și împărțirea se fac înaintea adunării și a scăderii, de la stânga la dreapta. ') + 'Apoi rămâne ' + z.w + ' = ' + z.v + '.', hint: 'Caută întâi puterile, apoi înmulțirile și împărțirile.' };
  };
  G.c5Ops = function (R, lvl) { var z = plain(R, lvl); return num('Calculează.', z.v, z.e + ' = ' + z.w + ' = ' + z.v + '.', 'Puteri, apoi înmulțiri și împărțiri, la urmă adunări și scăderi.', { eq: z.e }); };
  G.c5OpsOrder = function (R, lvl) {
    var a = R.int(20, 90), b = R.int(3, 9), c = R.int(2, 9), d = R.int(2, 9), k = R.int(2, 5), z = a + b * c - d; return orderQ('Pune pașii calculului în ordine.', lvl === 0 ? [a + ' + ' + b + ' · ' + c + ' − ' + d, '= ' + a + ' + ' + b * c + ' − ' + d, '= ' + (a + b * c) + ' − ' + d, '= ' + z] : [a + ' + ' + b + ' · ' + pw(k, 2) + ' − ' + d, '= ' + a + ' + ' + b + ' · ' + k * k + ' − ' + d, '= ' + a + ' + ' + b * k * k + ' − ' + d, '= ' + (a + b * k * k) + ' − ' + d, '= ' + (a + b * k * k - d)], 'Întâi ' + (lvl ? 'puterea, apoi înmulțirea' : 'înmulțirea') + ', la urmă adunarea și scăderea de la stânga la dreapta.', 'Primul rând este calculul întreg.');
  };
  G.c5OpsSigns = function (R, lvl) {
    var O = ['+', '−', '·', ':'], a, b, c, d, T, v, f, g = 0, e; do { a = R.int(2, 12); b = R.int(2, 9); c = R.int(2, 6); T = R.shuffle(O).slice(0, 2); v = ev([a, T[0], b, T[1], c]); f = v === null ? null : h.fill('Pune semnele ca egalitatea să fie adevărată.', [a + ' ▢ ' + b + ' ▢ ' + c + ' = ' + v], O, 'x', ''); } while ((v === null || v > 99 || (lvl === 2 && T.indexOf(':') < 0 && T.indexOf('−') < 0)) && g++ < 300 || f === null);
    var s = f.sols[0]; f.why = 'O soluție este ' + a + ' ' + s[0] + ' ' + b + ' ' + s[1] + ' ' + c + ' = ' + v + '. Înmulțirea și împărțirea se fac primele.'; f.hint = 'Este rezultatul mai mare sau mai mic decât numerele? De aici ghicești semnul.'; return f;
  };
  G.c5OpsMaze = function (R, lvl) {
    var v = R.int(tier(lvl, 10, 14, 20), tier(lvl, 20, 30, 50)), mk = function (t) { return function () { for (var g = 0; g < 80; g++) { var b = R.int(2, 6), c = R.int(2, 6), z = R.int(0, 3); if (z === 0 && t - b * c > 0) return t - b * c + ' + ' + b + ' · ' + c; if (z === 1 && t - c > 0) return t - c + ' + ' + b * c + ' : ' + b; if (z === 2) return t + b * c + ' − ' + b + ' · ' + c; if (z === 3 && (t + c) % b === 0) return b + ' · ' + (t + c) / b + ' − ' + c; } return String(t); }; }, bad = function () { return R.bool(0.6) ? mk(near(R, v, 6))() : (function () { var b, c, a; do { a = R.int(2, 9); b = R.int(2, 5); c = R.int(2, 5); } while (a + b * c === v); return a + ' + ' + b + ' · ' + c; })(); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe calcule cu rezultatul ' + v + '.', { k: 'eq', v: String(v) }, mk(v), bad, 'În fiecare căsuță facem întâi înmulțirea sau împărțirea, apoi adunarea sau scăderea.', 'Nu calcula de la stânga la dreapta fără să te uiți la semne.');
  };
  G.c5OpsBug = function (R, lvl) {
    var b = R.int(2, 9), c = R.int(3, 9), d = R.int(2, 9), a = R.int(3, 12), z = R.bool(0.65), k = R.int(3, 7); if (lvl === 2 && z) return { t: 'bug', q: 'Care linie conține greșeala?', lines: [a + ' + 2 · ' + pw(k, 2), '= ' + a + ' + 2 · ' + k * 2, '= ' + a + ' + ' + k * 4, '= ' + (a + k * 4)], bad: 1, why: pw(k, 2) + ' = ' + k + ' · ' + k + ' = ' + k * k + ', nu ' + k * 2 + '. Corect: ' + a + ' + 2 · ' + k * k + ' = ' + (a + 2 * k * k) + '.', hint: 'Ce înseamnă exponentul 2?' };
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: z ? [a + ' + ' + b + ' · ' + c + ' − ' + d, '= ' + (a + b) + ' · ' + c + ' − ' + d, '= ' + (a + b) * c + ' − ' + d, '= ' + ((a + b) * c - d)] : [a + ' + ' + b + ' · ' + c + ' − ' + d, '= ' + a + ' + ' + b * c + ' − ' + d, '= ' + (a + b * c) + ' − ' + d, '= ' + (a + b * c + d)], bad: z ? 1 : 3, why: (z ? 'Adunarea nu se face înaintea înmulțirii. ' : 'La ultimul pas trebuia scădere. ') + 'Corect: ' + a + ' + ' + b * c + ' − ' + d + ' = ' + (a + b * c - d) + '.', hint: 'Ce operație are întâietate?' };
  };
  G.c5OpsTarget = function (R, lvl) {
    var a, b, c, d, v, s, z; do { a = R.int(2, 9); b = R.int(2, 9); c = R.int(2, 9); d = R.int(2, 9); z = R.int(0, tier(lvl, 1, 2, 3)); if (z === 0) { s = a + ' · ' + b + ' + ' + c; } else if (z === 1) { s = a + ' · ' + b + ' − ' + c; } else if (z === 2) { s = a + ' · ' + b + ' + ' + c + ' · ' + d; } else { s = a * b + ' : ' + a + ' + ' + c + ' · ' + d; } v = ev(s); } while (v === null || v < 4 || [a, b, c, d, a * b].indexOf(v) >= 0);
    return h.target(R, 'Combină numerele ca să ajungi la țintă.', s.match(/\d+/g).map(Number), v, s, 'O cale este ' + s + ' = ' + v + '.', 'Începe cu o înmulțire.');
  };
  G.c5OpsScale = function (R, lvl) {
    var mk = function (v) { for (var g = 0; g < 60; g++) { var b = R.int(2, 6), c = R.int(2, 6), z = R.int(0, 2); if (z === 0 && v > b * c) return v - b * c + ' + ' + b + ' · ' + c; if (z === 1) return v + b * c + ' − ' + b + ' · ' + c; if (z === 2 && v % b === 0 && v > b) return b + ' · ' + v / b; } return String(v); }, a = R.int(8, tier(lvl, 18, 30, 60)), c = R.int(4, a - 3), T = [c, a - c], g = 0; if (c === a - c) return G.c5OpsScale(R, lvl); while (T.length < 4 && g++ < 99) { var x = R.int(3, a + 9); if (T.indexOf(x) < 0 && x !== a) T.push(x); }
    var L = T.map(function (v, i) { return { t: lvl === 0 || i % 2 ? String(v) : mk(v), v: v }; }), seen = {}; if (L.some(function (x) { if (seen[x.t]) return true; seen[x.t] = 1; return false; })) return G.c5OpsScale(R, lvl);
    return X.scale('Calculează fiecare greutate, apoi echilibrează balanța.', [{ t: mk(a), v: a }], R.shuffle(L), L[0].t + ' + ' + L[1].t, 'În stânga sunt ' + a + '. În dreapta punem ' + T[0] + ' + ' + T[1] + ' = ' + a + '.', 'Întâi înmulțirile, apoi adunările și scăderile.');
  };

  /* ================= 7.2 Cu paranteze ================= */
  G.c5Paren = function (R, lvl) {
    var T, v0, S, g = 0, i, j, k = tier(lvl, 3, 3, 4), goal, ans; do {
      T = []; for (i = 0; i < k; i++) { if (i) T.push(R.pick(['+', '−', '·', ':', '·'])); T.push(R.int(2, i === 0 && lvl ? 40 : 12)); } v0 = ev(T); S = [];
      for (i = 0; i < T.length; i += 2) for (j = i + 2; j < T.length; j += 2) if (j - i < T.length - 1) { var L = T.slice(); L.splice(j + 1, 0, ')'); L.splice(i, 0, '('); var v = ev(L); if (v !== null && v !== v0 && v > 0 && v < 200) S.push({ v: v, t: L.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')') }); }
    } while ((!S.length || new Set(T).size < 4) && g++ < 2000); var z = R.pick(S); goal = z.v; ans = z.t;
    return { t: 'paren', toks: T, goal: goal, ans: ans, q: 'Pune o pereche de paranteze ca să obții ' + goal + '.', why: 'Paranteza se calculează prima: ' + ans + ' = ' + goal + '.', hint: 'Încearcă pe rând: ce iese dacă începi cu prima operație? Dar cu a doua?' };
  };
  function par(R, lvl) {
    for (;;) {
      var a = R.int(2, 15), b = R.int(2, 12), c = R.int(2, 9), d = R.int(2, 9), z = R.int(0, tier(lvl, 2, 5, 8)), e, w;
      if (z === 0) { e = '(' + a + ' + ' + b + ') · ' + c; w = a + b + ' · ' + c; } else if (z === 1) { e = c + ' · (' + (a + b) + ' − ' + a + ')'; w = c + ' · ' + b; } else if (z === 2) { e = '(' + (a * c + b * c - b) + ' + ' + b + ') : ' + c; w = a * c + b * c + ' : ' + c; }
      else if (z === 3) { e = '(' + a + ' + ' + b + ') · (' + (c + d) + ' − ' + d + ')'; w = a + b + ' · ' + c; } else if (z === 4) { e = 100 + ' − (' + a + ' + ' + b + ') · ' + 3; w = 100 + ' − ' + (a + b) * 3; } else if (z === 5) { e = '(' + (c + 2) + ' − ' + c + ')^3 + ' + a; w = '2^3 + ' + a; }
      else if (z === 6) { e = '[(' + a + ' + ' + b + ') · ' + c + ' − ' + d + '] · 2'; w = '[' + (a + b) * c + ' − ' + d + '] · 2'; } else if (z === 7) { e = '200 − [' + a + ' + ' + c + ' · (' + b + ' + ' + d + ')]'; w = '200 − [' + a + ' + ' + c * (b + d) + ']'; } else { e = '⟨[(' + a + ' + ' + b + ') · 2 + ' + c + '] · 2 − ' + d + '⟩ · 3'; w = '⟨[' + (a + b) * 2 + ' + ' + c + '] · 2 − ' + d + '⟩ · 3'; }
      var v = ev(e); if (v !== null && v > 0 && ev(w) === v) return { e: e, w: w, v: v };
    }
  }
  G.c5ParNum = function (R, lvl) { var z = par(R, lvl); return num('Calculează.', z.v, 'Începem cu paranteza din interior: ' + z.e + ' = ' + z.w + ' = ' + z.v + '.', 'Întâi parantezele rotunde, apoi cele pătrate, la urmă acoladele.', { eq: z.e }); };
  G.c5ParOrder = function (R, lvl) {
    var a = R.int(5, 20), b = R.int(3, 9), c = R.int(2, 6), d = R.int(2, 9), s = a + b; return orderQ('Pune pașii calculului în ordine.', lvl === 0 ? ['(' + a + ' + ' + b + ') · ' + c + ' − ' + d, '= ' + s + ' · ' + c + ' − ' + d, '= ' + s * c + ' − ' + d, '= ' + (s * c - d)] : ['[(' + a + ' + ' + b + ') · ' + c + ' − ' + d + '] · 3', '= [' + s + ' · ' + c + ' − ' + d + '] · 3', '= [' + s * c + ' − ' + d + '] · 3', '= ' + (s * c - d) + ' · 3', '= ' + (s * c - d) * 3], 'Lucrăm din interior spre exterior: întâi paranteza rotundă' + (lvl ? ', apoi cea pătrată' : '') + '.', 'Ce paranteză este cea mai din interior?');
  };
  G.c5ParSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 5; i++) { var a = R.int(3, tier(lvl, 9, 20, 40)), b = R.int(2, 9), c = R.int(2, 9), S = a + b + c; T.push({ t: '(' + a + ' + ' + b + ') + ' + c + ' = ' + a + ' + ' + b + ' + ' + c }, { t: '(' + a + ' · ' + b + ') + ' + c + ' = ' + a + ' · ' + b + ' + ' + c }, { t: S + ' − (' + a + ' + ' + b + ') = ' + S + ' − ' + a + ' − ' + b }); W.push({ t: '(' + a + ' + ' + b + ') · ' + c + ' = ' + a + ' + ' + b + ' · ' + c }, { t: S + ' − (' + a + ' + ' + b + ') = ' + S + ' − ' + a + ' + ' + b }, { t: c + ' · (' + a + ' + ' + b + ') = ' + c + ' · ' + a + ' + ' + b }); }
    return swipe(R, 'Rămâne la fel dacă scoatem paranteza?', T, W, 'Paranteza se poate scoate când nu schimbă ordinea operațiilor. Când scădem o sumă, scădem fiecare termen.', 'Calculează cele două părți și compară.') || G.c5ParSwipe(R, lvl);
  };
  G.c5Phrase = function (R, lvl) {
    var a = R.int(12, 30), b = R.int(2, 9), c = R.int(2, 9), L = [['suma numerelor ' + a + ' și ' + b + ', înmulțită cu ' + c, '(' + a + ' + ' + b + ') · ' + c], ['suma dintre ' + a + ' și produsul numerelor ' + b + ' și ' + c, a + ' + ' + b + ' · ' + c], ['diferența numerelor ' + a + ' și ' + b + ', înmulțită cu ' + c, '(' + a + ' − ' + b + ') · ' + c], ['produsul numerelor ' + a + ' și ' + b + ', mărit cu ' + c, a + ' · ' + b + ' + ' + c]], i = R.int(0, 3), v = L.map(function (x) { return ev(x[1]); }); if (new Set(v).size < 4) return G.c5Phrase(R, lvl);
    return mcS(R, 'Cum scriem: **' + L[i][0] + '**?', L[i][1], L.filter(function (_, j) { return j !== i; }).map(function (x) { return x[1]; }), { kind: 'phrase', why: 'Dacă adunarea sau scăderea se face înaintea înmulțirii, avem nevoie de paranteză. Aici scriem ' + L[i][1] + ' = ' + v[i] + '.', hint: 'Ce se calculează mai întâi, după text?' });
  };
  G.c5ParTarget = function (R, lvl) {
    var a, b, c, d, s, v; do { a = R.int(2, 9); b = R.int(2, 9); c = R.int(2, 9); d = R.int(2, 9); s = R.pick(tier(lvl, ['(A + B) · C'], ['(A + B) · C − D', '(A + B) · C', '(A + B) · (C + D)'], ['(A + B) · C − D', '(A + B) · (C + D)', '(A · B + C) · D'])).replace('A', a).replace('B', b).replace('C', c).replace('D', d); v = ev(s); } while (v === null || v < 10 || [a, b, c, d].indexOf(v) >= 0 || v > 400);
    return h.target(R, 'Combină numerele ca să ajungi la țintă.', s.match(/\d+/g).map(Number), v, s, 'O cale este ' + s + ' = ' + v + '. Paranteza arată ce am calculat întâi.', 'Încearcă întâi o adunare, apoi o înmulțire.');
  };
  G.c5ParMem = function (R, lvl) { var L = some(R, function () { var z; do { z = par(R, Math.min(lvl, 1)); } while (z.e.length > 14); return [z.e, String(z.v)]; }, 6, function (x) { return x[1]; }); return memory(R, lvl, 'Găsește perechile: calculul și rezultatul lui.', L, 'Paranteza se calculează prima. De exemplu, ' + L[0][0] + ' = ' + L[0][1] + '.'); };

  /* ================= 8.1 Metoda mersului invers ================= */
  G.c5BackChain = function (R, lvl) {
    var n = tier(lvl, 2, 3, 4), v = R.int(3, 12), s = v, ops = [], i, last = ''; for (i = 0; i < n; i++) { var L = ['+', '·']; if (v > 12) L.push('−'); if (v % 2 === 0 && v > 6) L.push(':'); L = L.filter(function (o) { return o !== last; }); var o = R.pick(L), x = o === '·' ? R.int(2, v > 60 ? 2 : 5) : o === ':' ? 2 : o === '−' ? R.int(2, 9) : R.int(3, 20); ops.push(X.op(o, x)); v = o === '+' ? v + x : o === '−' ? v - x : o === '·' ? v * x : v / x; last = o; }
    var hd = []; for (i = 0; i < n; i++) hd.push(i); var c = X.chain('Mergi de la sfârșit spre început și completează lanțul.', F(s), ops, hd, { hint: 'Adunarea se desface prin scădere, înmulțirea prin împărțire.' }); c.why = 'De la sfârșit spre început: ' + c.vals.slice().reverse().map(PM.fmtF).join('; ') + '. La fiecare pas am făcut operația inversă.'; return c;
  };
  function story(R, lvl) { for (;;) { var x = R.int(4, tier(lvl, 20, 40, 90)), a = R.int(2, 6), b = R.int(3, 20), c = R.int(2, 9), z = R.int(0, tier(lvl, 1, 3, 4)), e, back, t; if (z === 0) { e = 'x · ' + a + ' + ' + b; t = 'îl înmulțesc cu ' + a + ' și adaug ' + b; back = [['− ' + b, b], [': ' + a, a]]; } else if (z === 1) { e = '(x + ' + b + ') · ' + a; t = 'îi adaug ' + b + ' și înmulțesc rezultatul cu ' + a; back = [[': ' + a, a], ['− ' + b, b]]; } else if (z === 2) { e = '(x − ' + c + ') · ' + a; t = 'scad din el ' + c + ' și înmulțesc rezultatul cu ' + a; back = [[': ' + a, a], ['+ ' + c, c]]; } else if (z === 3) { x = x * a; e = 'x : ' + a + ' + ' + b; t = 'îl împart la ' + a + ' și adaug ' + b; back = [['− ' + b, b], ['· ' + a, a]]; } else { e = '(x · ' + a + ' − ' + c + ') · 2'; t = 'îl înmulțesc cu ' + a + ', scad ' + c + ' și înmulțesc rezultatul cu 2'; back = [[': 2', 2], ['+ ' + c, c], [': ' + a, a]]; } var v = ev(e.replace('x', x)); if (v === null || v < 3) continue; var L = [], cur = v; back.forEach(function (k) { var n = ev(cur + ' ' + k[0]); L.push(cur + ' ' + k[0] + ' = ' + n); cur = n; }); return { x: x, e: e, t: t, v: v, L: L }; } }
  G.c5BackNum = function (R, lvl) { var z = story(R, lvl); return num('Mă gândesc la un număr, ' + z.t + '. Obțin ' + z.v + '. La ce număr m-am gândit?', z.x, 'Mergem înapoi, cu operații inverse: ' + z.L.join(', apoi ') + '.', 'Începe de la ' + z.v + ' și desface ultimul pas.', { kind: 'think', eqh: z.e + ' = ' + z.v }); };
  G.c5BackOrder = function (R, lvl) { var z; do { z = story(R, 2); } while (z.L.length < 3 || new Set(z.L).size < 3); return { t: 'order', kind: 'inv', q: 'Rezolvăm (' + z.e + ' = ' + z.v + ') mergând înapoi. Pune pașii în ordine.', tiles: z.L.concat(['x = ' + z.x]), why: 'Desfacem întâi ultima operație, apoi pe cea dinaintea ei: ' + z.L.join('; ') + '.', hint: 'Pornim de la rezultatul ' + z.v + '.' }; };
  G.c5BackMoney = function (R, lvl) {
    var r = R.int(5, tier(lvl, 30, 60, 120)), c = R.int(3, 25), z = R.int(0, tier(lvl, 1, 2, 2)), N = R.pick(['Ana', 'Mihai', 'Irina', 'Dan', 'Maria']);
    if (z === 0) return num(N + ' a cheltuit jumătate din bani pe o carte, apoi încă ' + pl(c, 'leu', 'lei') + '. I-au rămas ' + pl(r, 'leu', 'lei') + '. Câți lei a avut la început?', (r + c) * 2, 'Mergem înapoi: ' + r + ' + ' + c + ' = ' + (r + c) + ', aceasta este jumătate. La început a avut ' + (r + c) + ' · 2 = ' + (r + c) * 2 + ' lei.', 'Câți lei avea înainte de a doua cumpărătură?', { kind: 'think', eqh: 'x : 2 − ' + c + ' = ' + r });
    if (z === 1) return num(N + ' a primit ' + pl(c, 'leu', 'lei') + ', apoi și-a dublat suma și a ajuns la ' + pl((r + c) * 2, 'leu', 'lei') + '. Câți lei a avut la început?', r, 'Mergem înapoi: ' + (r + c) * 2 + ' : 2 = ' + (r + c) + ', apoi ' + (r + c) + ' − ' + c + ' = ' + r + '.', 'Ce s-a întâmplat ultima dată? Desface acel pas.', { kind: 'think', eqh: '(x + ' + c + ') · 2 = ' + (r + c) * 2 });
    return num('Într-un autobuz, la prima stație au coborât ' + pl(c, 'călător', 'călători') + '. La a doua a coborât jumătate din cei rămași și au mai fost ' + r + '. Câți călători erau la început?', r * 2 + c, 'Înainte de a doua stație erau ' + r + ' · 2 = ' + r * 2 + '. La început erau ' + r * 2 + ' + ' + c + ' = ' + (r * 2 + c) + '.', 'Câți erau înainte de a doua stație?', { kind: 'think', eqh: '(x − ' + c + ') : 2 = ' + r });
  };
  G.c5BackMatch = function (R, lvl) {
    var x = R.int(2, 9), L = some(R, function (i) { var a = R.int(2, 9), b = R.int(2, 12), z = i % 4, y = R.int(2, tier(lvl, 9, 15, 25)); return z === 0 ? [y, 'x · ' + a + ' + ' + b + ' = ' + (y * a + b)] : z === 1 ? [y, '(x + ' + b + ') · ' + a + ' = ' + (y + b) * a] : z === 2 ? [y * a, 'x : ' + a + ' + ' + b + ' = ' + (y + b)] : [y + b, '(x − ' + b + ') · ' + a + ' = ' + y * a]; }, 4, function (z) { return z[0]; });
    return { t: 'match', kind: 'eqsol', q: 'Unește fiecare ecuație cu soluția ei.', pairs: L.map(function (z) { return [z[1], 'x = ' + z[0]]; }), why: 'Verificăm prin înlocuire: ' + L[0][1].replace('x', L[0][0]) + '.', hint: 'Desfă întâi ultima operație.' };
  };
  G.c5BackSafe = function (R, lvl) { var s = h.safe(R, tier(lvl, 2, 3, 3), tier(lvl, 0, 1, 0)); if (!s) return G.c5Safe(R, lvl); return { t: 'safe', q: 'Codul este un număr de ' + String(s.n).length + ' cifre. Descoperă-l și deschide seiful.', code: String(s.n), clues: s.clues, why: 'Singurul număr care respectă toate indiciile este ' + s.n + '.', hint: 'Fă o listă cu numerele posibile și taie-le pe cele care nu se potrivesc.' }; };

  /* ================= 8.2 Reducerea la unitate ================= */
  G.c5Unit = function (R, lvl) {
    var a = R.int(2, tier(lvl, 6, 9, 15)), p = R.int(3, tier(lvl, 12, 25, 45)), b; do { b = R.int(2, tier(lvl, 9, 12, 20)); } while (b === a); var K = R.pick([['caiet', 'caiete', 'costă', 'leu', 'lei', 'un caiet'], ['ladă', 'lăzi', 'cântăresc', 'kilogram', 'kilograme', 'o ladă'], ['robinet', 'robinete', 'umplu într-o oră', 'găleată', 'găleți', 'un robinet']]);
    return num(pl(a, K[0], K[1]) + ' ' + K[2] + ' ' + pl(a * p, K[3], K[4]) + '. Câte ' + K[4] + ' înseamnă ' + pl(b, K[0], K[1]) + '?', b * p, 'Aflăm întâi pentru ' + K[5] + ': ' + a * p + ' : ' + a + ' = ' + p + '. Apoi pentru ' + b + ': ' + p + ' · ' + b + ' = ' + b * p + '.', 'Află întâi cât înseamnă ' + K[5] + '.', { eq2: a * p + ' : ' + a + ' · ' + b });
  };
  G.c5UnitTable = function (R, lvl) {
    var T = R.pick([['Ore', 'Kilometri', 45, 90], ['Cutii', 'Creioane', 6, 24], ['Kilograme de mere', 'Cost (lei)', 12, 28], ['Minute', 'Litri de apă', 8, 30]]), p = R.int(T[2], T[3]), a = R.int(2, 5), b; do { b = R.int(3, tier(lvl, 7, 9, 14)); } while (b === a); var rows = [[a, a * p], [1, p], [b, b * p]], hide = [[1, 1], [2, 1]]; if (lvl) { var c; do { c = R.int(4, 15); } while (c === a || c === b); rows.push([c, c * p]); hide.push([3, 0]); }
    return { t: 'table', kind: 'prop', head: T.slice(0, 2), rows: rows, hide: hide, q: 'Completează tabelul: treci întâi prin 1.', why: 'Pentru 1 avem ' + a * p + ' : ' + a + ' = ' + p + '. Apoi înmulțim: ' + p + ' · ' + b + ' = ' + p * b + '.', hint: 'Împarte prima linie la ' + a + '.' };
  };
  G.c5UnitOrder = function (R, lvl) {
    var a = R.int(3, 8), p = R.int(4, 15), b; do { b = R.int(2, 12); } while (b === a); return { t: 'order', kind: 'inv', q: pl(a, 'bilet', 'bilete') + ' costă ' + pl(a * p, 'leu', 'lei') + '. Cât costă ' + pl(b, 'bilet', 'bilete') + '? Pune pașii în ordine.', tiles: [a + ' bilete … ' + a * p + ' lei', a * p + ' : ' + a + ' = ' + p, '1 bilet … ' + p + ' lei', p + ' · ' + b + ' = ' + p * b, b + ' bilete … ' + p * b + ' lei'], why: 'Aflăm întâi prețul unui bilet, apoi înmulțim cu ' + b + '.', hint: 'Pornim de la ce știm din problemă.' };
  };
  G.c5Speed = function (R, lvl) {
    var v = R.int(tier(lvl, 4, 40, 50), tier(lvl, 15, 80, 95)), t = R.int(2, tier(lvl, 5, 6, 9)), t2, z = R.int(0, tier(lvl, 1, 2, 3)), W = lvl === 0 ? 'Un biciclist' : 'O mașină'; do { t2 = R.int(2, 9); } while (t2 === t);
    if (z === 0) return num(W + ' merge cu ' + pl(v, 'kilometru', 'kilometri') + ' pe oră, timp de ' + pl(t, 'oră', 'ore') + '. Câți kilometri parcurge?', v * t, 'Distanța = viteza · timpul: ' + v + ' · ' + t + ' = ' + v * t + '.', 'Câți kilometri face într-o oră?', { eq2: v + ' · ' + t });
    if (z === 1) return num(W + ' a parcurs ' + pl(v * t, 'kilometru', 'kilometri') + ' în ' + pl(t, 'oră', 'ore') + ', mereu cu aceeași viteză. Câți kilometri a făcut într-o oră?', v, 'Viteza = distanța : timpul. Aici ' + v * t + ' : ' + t + ' = ' + v + '.', 'Împarte distanța la numărul de ore.', { eq2: v * t + ' : ' + t });
    if (z === 2) return num(W + ' merge cu ' + pl(v, 'kilometru', 'kilometri') + ' pe oră. În câte ore parcurge ' + pl(v * t, 'kilometru', 'kilometri') + '?', t, 'Timpul = distanța : viteza. Aici ' + v * t + ' : ' + v + ' = ' + t + '.', 'De câte ori încape ' + v + ' în ' + v * t + '?', { eq2: v * t + ' : ' + v });
    return num(W + ' a parcurs ' + pl(v * t, 'kilometru', 'kilometri') + ' în ' + pl(t, 'oră', 'ore') + '. Cu aceeași viteză, câți kilometri parcurge în ' + pl(t2, 'oră', 'ore') + '?', v * t2, 'Într-o oră face ' + v * t + ' : ' + t + ' = ' + v + ' kilometri. În ' + t2 + ' ore face ' + v + ' · ' + t2 + ' = ' + v * t2 + '.', 'Află întâi câți kilometri face într-o oră.', { eq2: v * t + ' : ' + t + ' · ' + t2 });
  };
  G.c5UnitPay = function (R, lvl) {
    var k = R.int(2, tier(lvl, 4, 6, 9)), p = R.int(tier(lvl, 8, 14, 23), tier(lvl, 30, 45, 95)), a = R.int(2, 5), N = R.pick([['kilogram', 'kilograme', 'mere'], ['kilogram', 'kilograme', 'cireșe'], ['bilet', 'bilete', 'teatru']]), un = lvl > 0; if (a === k) a++; var of = N[2] === 'teatru' ? ' la teatru' : ' de ' + N[2];
    return { t: 'pay', kind: 'buy', sum: k * p, eq2: un ? a * p + ' : ' + a + ' · ' + k : k + ' · ' + p, notes: [1, 5, 10, 20, 50, 100, 200, 500], min: true, show: lvl === 0, q: (un ? pl(a, N[0], N[1]) + of + ' costă ' + pl(a * p, 'leu', 'lei') : 'Un ' + N[0] + of + ' costă ' + pl(p, 'leu', 'lei')) + '. Plătește exact ' + pl(k, N[0], N[1]) + ', cu cât mai puține bancnote.', why: (un ? 'Unul costă ' + a * p + ' : ' + a + ' = ' + p + ' lei. ' : '') + 'Suma este ' + k + ' · ' + p + ' = ' + k * p + ' lei.', hint: un ? 'Află întâi prețul pentru unul.' : 'Calculează întâi suma de plată.' };
  };
  G.c5Offer = function (R, lvl) {
    var a, b, p, q; do { a = R.int(2, 6); b = R.int(3, 9); p = R.int(tier(lvl, 5, 8, 12), tier(lvl, 12, 20, 35)); q = p + R.pick([-3, -2, -1, 0, 1, 2, 3]); } while (a === b || q < 2); var K = R.pick([['caiet', 'caiete'], ['pix', 'pixuri'], ['suc', 'sucuri']]);
    return { t: 'mc', kind: 'offer', fixed: true, o: [a, a * p, b, b * q], q: 'Magazinul A vinde ' + pl(a, K[0], K[1]) + ' cu ' + pl(a * p, 'leu', 'lei') + ', magazinul B vinde ' + pl(b, K[0], K[1]) + ' cu ' + pl(b * q, 'leu', 'lei') + '. Unde este mai ieftină o bucată?', opts: ['La magazinul A', 'La magazinul B', 'Este același preț'], a: p < q ? 0 : p > q ? 1 : 2, why: 'La A o bucată costă ' + a * p + ' : ' + a + ' = ' + p + ' lei, la B costă ' + b * q + ' : ' + b + ' = ' + q + ' lei.', hint: 'Nu compara sumele întregi. Află prețul unei bucăți.' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

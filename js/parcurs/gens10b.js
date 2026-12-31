/* ============================================================
   Parcurs: generatoare pentru clasa a 10-a, capitolul 1, temele 6 - 8: puterea cu exponent rațional, logaritmul, proprietățile logaritmilor.
   Ajutoarele sunt în PG.h10 (gens10a.js), jocurile noi în games10.js.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens10a.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, h = PG.h10, F = PM.F, fs = PM.fmtF, fd = PM.fmtDec, pl = PM.pl, gs = PM.gs;
  var some = H.some, maze = H.maze, memory = H.memory, orderQ = H.orderQ, st = H.st, I = H.I, cmp3 = H.cmp3, swipe = H.swipe;
  var rt = h.rt, pw = h.pw, ex = h.ex, ip = h.ip, num = h.num, fill = h.fill, domino = h.domino, duel = h.duel;

  /* ---------- ajutoare pentru logaritmi ---------- */
  /* log(b, x): b și x sunt scrieri; 10 devine lg */
  var lg = h.lg = function (b, x) { b = String(b); return b === '10' ? 'lg ' + x : 'log_' + (/^\d$/.test(b) ? b : '{' + b.replace(/^\{|\}$/g, '') + '}') + ' ' + x; };
  var P = function (n) { return n < 0 ? '(' + I(n) + ')' : String(n); }, frT = function (n, d) { return '{' + n + '/' + d + '}'; };
  var vt = function (b, n) { return n >= 0 ? String(ip(b, n)) : frT(1, ip(b, -n)); };   /* b^n scris ca număr */
  var hi = { 2: 6, 3: 4, 5: 3, 10: 4, 4: 3, 6: 2, 7: 2 };
  var LDEF = 'Logaritmul este **exponentul**: log_a c = b înseamnă a^b = c.';

  /* ================= 6.2 Puterea a^{m/n} ================= */
  var RDF = 'Numitorul exponentului este ordinul radicalului, iar numărătorul este puterea: a^{m/n} = ⁿ√[a^m].';
  function rp(R, lvl) { var d = R.pick(tier(lvl, [2, 3], [2, 3, 4], [2, 3, 4, 5])), b = R.int(2, d === 2 ? tier(lvl, 7, 9, 10) : d === 3 ? tier(lvl, 3, 4, 5) : d === 4 ? 3 : 2), n, g = 0; do { n = R.int(1, tier(lvl, 2, 3, 4)); } while ((PM.gcd(n, d) > 1 || ip(b, n) > 1000) && g++ < 50); if (PM.gcd(n, d) > 1) n = 1; return { d: d, b: b, n: n, A: ip(b, d), v: ip(b, n) }; }
  G.zPowR = function (R, lvl) {
    var z = rp(R, lvl), neg = lvl > 0 && R.bool(), e = F(neg ? -z.n : z.n, z.d), a = neg ? F(1, z.v) : F(z.v);
    return num('Calculează.', pw(z.A, e), a, rt(z.d, z.A) + ' = ' + z.b + ', apoi ' + z.b + '^' + z.n + ' = ' + z.v + '. ' + (neg ? 'Minusul de la exponent cere inversul: {1/' + z.v + '}.' : 'Întâi radicalul, apoi puterea: numerele rămân mici.'), 'Extrage întâi radicalul de ordin ' + z.d + '.');
  };
  G.zPowMatch = function (R, lvl) {
    var L = some(R, function (i) { var a = R.pick([2, 3, 5, 6, 7, 10]), n = R.int(1, 5), d = R.int(2, 5), g = 0; while (PM.gcd(n, d) > 1 && g++ < 60) { n = R.int(1, 5); d = R.int(2, 5); } if (PM.gcd(n, d) > 1) n = 1; var neg = lvl > 0 && i % 2 === 1; return { a: a, n: n, d: d, neg: neg }; }, 4, function (z) { return z.a + '|' + z.n / z.d; });
    return { t: 'match', q: 'Unește fiecare putere cu radicalul egal cu ea.', pairs: L.map(function (z) { var r = rt(z.d, z.n === 1 ? z.a : z.a + '^' + z.n); return [pw(z.a, F(z.neg ? -z.n : z.n, z.d)), z.neg ? '{1/' + r + '}' : r]; }), why: RDF, hint: 'Numitorul exponentului devine ordinul radicalului.' };
  };
  G.zPowMem = function (R, lvl) {
    var L = [['4^{1/2}', '2'], ['27^{1/3}', '3'], ['16^{3/4}', '8'], ['8^{2/3}', '4'], ['25^{3/2}', '125'], ['9^{−1/2}', '{1/3}'], ['4^{−1/2}', '{1/2}'], ['100^{1/2}', '10'], ['32^{2/5}', '4'], ['64^{2/3}', '16'], ['81^{1/4}', '3'], ['0,01^{1/2}', '0,1'], ['1^{5/7}', '1'], ['49^{1/2}', '7'], ['36^{1/2}', '6'], ['8^{−2/3}', '{1/4}']], v = {};
    L = R.shuffle(L.slice(0, tier(lvl, 9, 13, 16))).filter(function (p) { if (v[p[1]]) return false; return (v[p[1]] = 1); });
    return memory(R, lvl, 'Găsește perechile: puterea și valoarea ei.', L.slice(0, 6), RDF + ' De exemplu, 8^{2/3} = (³√8)^2 = 2^2 = 4.');
  };
  G.zPowExp = function (R, lvl) {
    var a = R.pick([2, 3, 5, 6, 7, 10]), d = R.int(2, 5), n, neg = lvl > 0 && R.bool(0.4); do { n = R.int(1, 7); } while (PM.gcd(n, d) > 1); var r = rt(d, n === 1 ? a : a + '^' + n);
    return num('Scrie radicalul ca putere. Ce exponent lipsește?', (neg ? '{1/' + r + '}' : r) + ' = ' + a + '^{▢}', F(neg ? -n : n, d), RDF + ' Aici exponentul este ' + ex(F(neg ? -n : n, d)).replace(/^(−?)(\d+)\/(\d+)$/, '$1{$2/$3}') + '.', 'Ordinul radicalului merge la numitor.', { kind: 'zbox' });
  };
  G.zPowSteps = function (R, lvl) {
    var z; do { z = rp(R, lvl); } while (z.n === 1); var neg = lvl > 0 && R.bool();
    var e = F(z.n, z.d), T = [pw(z.A, neg ? PM.neg(e) : e)]; if (neg) T.push('= {1/' + pw(z.A, e) + '}');
    var w = function (x) { return '= ' + (neg ? '{1/' + x + '}' : x); }; T.push(w('(' + rt(z.d, z.A) + ')^' + z.n), w(z.b + '^' + z.n), w(String(z.v)));
    return orderQ('Pune pașii în ordine.', T, RDF, neg ? 'Întâi scăpăm de minusul de la exponent.' : 'Întâi scriem radicalul.');
  };
  G.zPowPop = function (R, lvl) {
    var v = R.pick(tier(lvl, [2, 3, 4], [2, 3, 4, 5], [2, 4, 8, 9])), W = { 2: ['4^{1/2}', '8^{1/3}', '16^{1/4}', '32^{1/5}', '0,25^{−1/2}', '({1/8})^{−1/3}', '64^{1/6}'], 3: ['9^{1/2}', '27^{1/3}', '81^{1/4}', '({1/9})^{−1/2}', '243^{1/5}', '({1/27})^{−1/3}'], 4: ['8^{2/3}', '16^{1/2}', '64^{1/3}', '32^{2/5}', '0,0625^{−1/2}', '2^{4/2}'], 5: ['25^{1/2}', '125^{1/3}', '({1/25})^{−1/2}', '0,04^{−1/2}', '625^{1/4}'], 8: ['4^{3/2}', '16^{3/4}', '64^{1/2}', '512^{1/3}', '32^{3/5}', '0,25^{−3/2}'], 9: ['27^{2/3}', '81^{1/2}', '243^{2/5}', '({1/27})^{−2/3}', '729^{1/3}'] };
    var B = ['4^{3/2}', '9^{3/2}', '8^{1/3}', '16^{1/2}', '27^{2/3}', '81^{1/4}', '100^{1/2}', '4^{−1/2}', '9^{1/2}', '25^{1/2}', '49^{1/2}', '8^{−1/3}', '36^{1/2}'], val = { '4^{3/2}': 8, '9^{3/2}': 27, '8^{1/3}': 2, '16^{1/2}': 4, '27^{2/3}': 9, '81^{1/4}': 3, '9^{1/2}': 3, '25^{1/2}': 5 };
    var L = R.shuffle(W[v]), M = R.shuffle(B.filter(function (x) { return val[x] !== v; })), i = 0, j = 0;
    return X.pop(R, 'Sparge baloanele egale cu **' + v + '**.', { k: 'eq', v: String(v) }, function () { return L[i++ % L.length]; }, function () { return M[j++ % M.length]; }, RDF, 'Scrie fiecare putere ca radical.', 4);
  };
  G.zPowSwipe = function (R, lvl) {
    var a = R.pick([2, 3, 5, 7]), b = R.int(2, 9), T = [a + '^{1/2} = √' + a, a + '^{2/3} = ³√' + a * a, b * b + '^{1/2} = ' + b, a + '^{−1/2} = {1/√' + a + '}', '8^{2/3} = 4', '16^{0,5} = 4', a + '^{3/2} = ' + a + '√' + a], W = [a + '^{2/3} = √[' + a + '^3]', b * b + '^{1/2} = {' + b * b + '/2}', '8^{2/3} = {16/3}', a + '^{−1/2} = −√' + a, '27^{1/3} = 9', a + '^{1/2} · ' + a + '^{1/2} = ' + a + '^{1/4}', '16^{0,25} = 4'];
    if (b === 2) W[1] = '9^{1/2} = 4,5'; return swipe(R, 'Adevărat sau fals?', st(T), st(W), RDF + ' Exponentul {1/2} înseamnă radical, nu împărțire la 2.', 'Transformă puterea în radical.');
  };
  /* curba y = b^x: tragi punctul până la înălțimea cerută. Pasul exponentului este 1/k */
  G.zCurve = function (R, lvl) {
    var z = R.pick(tier(lvl, [[4, 2, 1], [4, 8, 3], [4, 4, 2], [9, 3, 1], [9, 9, 2], [4, 1, 0]], [[4, 8, 3], [9, 3, 1], [9, 27, 3], [16, 4, 1], [16, 64, 3], [4, frT(1, 2), -1], [9, frT(1, 3), -1]], [[4, 32, 5], [9, 27, 3], [4, frT(1, 2), -1], [16, frT(1, 4), -1], [25, 125, 3], [4, frT(1, 8), -3]])), e = F(z[2], 2);
    return { t: 'curve', b: z[0], k: 2, at: z[2], lo: z[2] < 0 ? -4 : -2, hi: z[2] < 0 ? 2 : Math.max(4, z[2] + 1), v: String(z[1]), q: 'Acesta este graficul lui ' + z[0] + '^x. Trage punctul până când egalitatea este adevărată.', eq: z[0] + '^x = ' + z[1], why: pw(z[0], e) + ' = ' + z[1] + ', deci x = ' + fs(e) + '.', hint: z[2] % 2 ? '√' + z[0] + ' = ' + Math.sqrt(z[0]) + ', iar radicalul înseamnă exponentul {1/2}.' : 'De câte ori înmulțim cu ' + z[0] + '?' };
  };
  G.zWheelPow = function (R, lvl) {
    var z = rp(R, 1), y = rp(R, 1), A = some(R, function (i) { return i === 0 ? z.A : i === 1 && R.bool() ? y.A : R.pick([4, 8, 9, 16, 25, 27, 64, 81]); }, 4, String), E = some(R, function (i) { return i === 0 ? z.n + '/' + z.d : i === 1 && R.bool() ? y.n + '/' + y.d : R.pick(['1/2', '1/3', '2/3', '3/2', '1/4', '3/4']); }, 4), C = some(R, function (i) { return i === 0 ? z.v : i === 1 && R.bool() ? y.v : R.pick([2, 3, 4, 5, 8, 9, 27]); }, 4, String);
    return { t: 'wheels', form: 'pow', w: [R.shuffle(A).map(String), R.shuffle(E), R.shuffle(C).map(String)], q: 'Învârte roțile până când egalitatea este adevărată.', ans: z.A + '^{' + z.n + '/' + z.d + '} = ' + z.v, why: 'De exemplu, ' + z.A + '^{' + z.n + '/' + z.d + '} = ' + z.v + ', pentru că ' + rt(z.d, z.A) + ' = ' + z.b + (z.n > 1 ? ' și ' + z.b + '^' + z.n + ' = ' + z.v : '') + '.', hint: 'Fixează întâi baza și exponentul, apoi calculează.' };
  };

  /* ================= 6.3 Proprietățile ================= */
  var PLAW = 'Regulile puterilor rămân la fel: la înmulțire adunăm exponenții, la împărțire îi scădem, iar la puterea unei puteri îi înmulțim.';
  var FRE = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6], [3, 2], [4, 3], [2, 5], [1, 5]];
  var fT = function (f) { return f.d === 1 ? I(f.n) : (f.n < 0 ? '−' : '') + frT(Math.abs(f.n), f.d); };
  G.zPowLaw = function (R, lvl) {
    var b = R.pick([2, 3, 5, 7]), k = R.int(0, tier(lvl, 1, 2, 2)), x = F.apply(null, R.pick(FRE)), y, v, eq, how, g = 0;
    do { x = F.apply(null, R.pick(FRE)); y = F.apply(null, R.pick(FRE)); if (k === 2 && R.bool()) y = F(R.int(2, 6)); if (lvl === 2 && R.bool()) y = PM.neg(y); v = k === 0 ? PM.add(x, y) : k === 1 ? PM.sub(x, y) : PM.mul(x, y); } while ((v.n === 0 || v.d > 12) && g++ < 200);
    eq = k === 0 ? pw(b, x) + ' · ' + pw(b, y) : k === 1 ? pw(b, x) + ' : ' + pw(b, y) : '(' + pw(b, x) + ')^{' + ex(y) + '}'; how = fT(x) + (k === 0 ? ' + ' : k === 1 ? ' − ' : ' · ') + (y.n < 0 ? '(' + fT(y) + ')' : fT(y));
    return num('Ce exponent lipsește?', eq + ' = ' + b + '^{▢}', v, PLAW + ' Aici ' + how + ' = ' + fT(v) + '.', 'Lucrează doar cu exponenții.', { kind: 'zbox' });
  };
  G.zPowMaze = function (R, lvl) {
    var b = R.pick([2, 3, 5]), form = function (e) { return R.pick([function () { var a = R.int(1, 5), x = F(a, 3); return pw(b, x) + ' · ' + pw(b, PM.sub(F(e), x)); }, function () { var a = R.int(1, 5), x = F(a, 2); return pw(b, PM.add(F(e), x)) + ' : ' + pw(b, x); }, function () { var d = R.pick([2, 3, 4]), j = R.int(1, 2); return '(' + pw(b, F(e * j, d)) + ')^{' + ex(F(d, j)) + '}'; }, function () { var d = R.pick([2, 3]); return pw(ip(b, d), F(e, d)); }])(); };
    var good = function () { return form(1); }, bad = function () { return form(R.pick([2, -1, 3, 2])); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe expresii egale cu ' + b + '.', { k: 'eq', v: String(b) }, good, bad, PLAW + ' Rezultatul trebuie să fie ' + b + '^1 = ' + b + '.', 'Exponentul final trebuie să fie 1.');
  };
  G.zPowDom = function (R, lvl) {
    var L = R.shuffle([['2^{1/2} · 2^{3/2}', '8^{2/3}'], ['3^{4/3} · 3^{5/3}', '9^{3/2}'], ['5^{5/2} : 5^{3/2}', '25^{1/2}'], ['(2^{3/4})^{4}', '16^{3/4}'], ['4^{1/2}', '8^{1/3}'], ['3^{1/2} · 3^{1/2}', '81^{1/4}'], ['(6^{1/2})^{4}', '216^{2/3}'], ['7^{0}', '2^{1/3} : 2^{1/3}'], ['4^{−1/2}', '2^{1/2} : 2^{3/2}']]).slice(0, tier(lvl, 5, 5, 6));
    return domino(R, 'Pune piesele de domino. Unde se ating, valorile trebuie să fie egale.', L.map(function (z) { return R.bool() ? z : [z[1], z[0]]; }), PLAW + ' De exemplu, 2^{1/2} · 2^{3/2} = 2^2 = 4.', 'Calculează fiecare parte a pieselor.');
  };
  G.zPowCalc = function (R, lvl) {
    var L = some(R, function () { return rp(R, Math.min(lvl, 1)); }, lvl === 0 ? 2 : 3, function (z) { return z.A; }), s = L[0].v, e = pw(L[0].A, F(L[0].n, L[0].d)), hw = [e + ' = ' + L[0].v];
    L.slice(1).forEach(function (z) { var m = R.bool() && s > z.v; s += m ? -z.v : z.v; e += (m ? ' − ' : ' + ') + pw(z.A, F(z.n, z.d)); hw.push(pw(z.A, F(z.n, z.d)) + ' = ' + z.v); });
    return num('Calculează.', e, s, 'Calculăm pe rând: ' + hw.join(', ') + '. Rezultatul este ' + s + '.', 'Calculează separat fiecare putere.');
  };
  G.zPowBug = function (R, lvl) {
    var z = R.pick([[8, 2, 3, 2], [27, 2, 3, 3], [16, 3, 4, 2], [32, 3, 5, 2], [125, 2, 3, 5], [81, 3, 4, 3]]), A = z[0], n = z[1], d = z[2], b = z[3], k = R.int(1, 3), T;
    if (k === 1) T = [pw(A, F(n, d)), '= {' + A + ' · ' + n + '/' + d + '}', '= {' + A * n + '/' + d + '}']; else if (k === 2) T = [pw(A, F(n, d)), '= (' + rt(d, A) + ')^' + n, '= ' + b + ' · ' + n, '= ' + b * n]; else T = [pw(A, F(-n, d)), '= {1/' + pw(A, F(n, d)) + '}', '= −(' + rt(d, A) + ')^' + n, '= −' + ip(b, n)];
    if (k === 2 && b * n === ip(b, n)) return G.zPowBug(R, lvl);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: T, bad: k === 1 ? 1 : 2, why: k === 1 ? 'Exponentul {' + n + '/' + d + '} nu înseamnă înmulțire cu {' + n + '/' + d + '}. Corect: (' + rt(d, A) + ')^' + n + ' = ' + ip(b, n) + '.' : k === 2 ? b + '^' + n + ' = ' + ip(b, n) + ', nu ' + b * n + '. Puterea nu este o înmulțire cu exponentul.' : 'Exponentul negativ înseamnă inversul, nu un rezultat negativ. Corect: {1/' + ip(b, n) + '}.', hint: 'Transformă puterea în radical și compară.' };
  };
  G.zPowFill = function (R, lvl) {
    var b = R.pick([2, 3, 5]), T = R.shuffle(['1/2', '1/3', '2/3', '1/6', '5/6', '3/2', '4/3', '1/4', '3/4']).slice(0, 5), V = function (t) { var q = t.split('/'); return F(+q[0], +q[1]); }, p = R.shuffle(T), k = R.int(0, 1), v = k ? PM.sub(V(p[0]), V(p[1])) : PM.add(V(p[0]), V(p[1]));
    if (v.d > 6 || v.n <= 0) return G.zPowFill(R, lvl);
    return fill(R, 'Alege exponenții potriviți.', [b + '^{▢} ' + (k ? ':' : '·') + ' ' + b + '^{▢} = ' + pw(b, v)], T, function (L) { return PM.eq(k ? PM.sub(V(L[0]), V(L[1])) : PM.add(V(L[0]), V(L[1])), v); }, PLAW + ' O soluție este ' + fT(V(p[0])) + (k ? ' − ' : ' + ') + fT(V(p[1])) + ' = ' + fT(v) + '.', 'Caută două fracții cu ' + (k ? 'diferența ' : 'suma ') + fT(v) + '.');
  };

  /* ================= 6.4 Comparăm puteri ================= */
  var CMPL = 'Dacă baza este mai mare decât 1, exponentul mai mare dă un rezultat mai mare. Dacă baza este între 0 și 1, ordinea **se întoarce**.';
  function be(R, lvl) { var sm = lvl > 0 && R.bool(), b = sm ? R.pick([['0,5', 0.5], ['0,3', 0.3], ['({1/3})', 1 / 3], ['({2/3})', 2 / 3], ['0,9', 0.9]]) : R.pick([['2', 2], ['3', 3], ['5', 5], ['1,2', 1.2], ['7', 7]]); return { t: b[0], v: b[1], sm: sm }; }
  function e2(R, lvl) { var L = tier(lvl, [['1/2', 0.5], ['1/3', 1 / 3], ['2/3', 2 / 3], ['0,3', 0.3], ['0,7', 0.7], ['3/2', 1.5]], [['1/2', 0.5], ['2/3', 2 / 3], ['0,6', 0.6], ['−1/2', -0.5], ['−0,3', -0.3], ['1,4', 1.4], ['5/4', 1.25]], [['√2', Math.SQRT2], ['1,4', 1.4], ['1,5', 1.5], ['√3', Math.sqrt(3)], ['1,7', 1.7], ['−√2', -Math.SQRT2], ['−1,5', -1.5], ['7/4', 1.75]]), a = R.pick(L), b; do { b = R.pick(L); } while (b === a); return [a, b]; }
  G.zPowCmp = function (R, lvl) {
    var b = be(R, lvl), e = e2(R, lvl); return cmp3('Alege semnul potrivit.', b.t + '^{' + e[0][0] + '} ▢ ' + b.t + '^{' + e[1][0] + '}', Math.pow(b.v, e[0][1]) - Math.pow(b.v, e[1][1]), CMPL + ' Aici baza este ' + (b.sm ? 'între 0 și 1' : 'mai mare decât 1') + '.', 'Compară exponenții, apoi uită-te la bază.');
  };
  G.zPowDuel = function (R, lvl) { return duel(R, 'Duel! Atinge puterea **mai mare**.', function () { var b = be(R, lvl), e = e2(R, lvl); return [b.t + '^{' + e[0][0] + '}', b.t + '^{' + e[1][0] + '}', Math.pow(b.v, e[0][1]), Math.pow(b.v, e[1][1])]; }, CMPL, 'Baza este mai mare decât 1 sau mai mică?'); };
  G.zPowWord = function (R, lvl) {
    var b = R.pick(lvl === 0 ? [2, 3, 5] : [2, 3]), E = [['−2', -2], ['−3/2', -1.5], ['−1', -1], ['−1/2', -0.5], ['0', 0], ['1/3', 1 / 3], ['1/2', 0.5], ['2/3', 2 / 3], ['1', 1], ['4/3', 4 / 3], ['√2', Math.SQRT2], ['5/3', 5 / 3], ['2', 2], ['5/2', 2.5], ['3', 3]];
    return X.word(R, Math.min(lvl, 1), 'Atinge puterile în ordine și află un cuvânt.', function () { var e = R.pick(E); return { t: b + '^{' + e[0] + '}', v: Math.pow(b, e[1]) }; }, 0.01, CMPL + ' Aici baza este ' + b + ', deci comparăm direct exponenții.', 'Ordonează exponenții.');
  };
  G.zPowRank = function (R, lvl) {
    var b = be(R, Math.max(lvl, 1)), L = some(R, function () { return e2(R, lvl)[0]; }, tier(lvl, 3, 4, 4), function (x) { return x[0]; }).sort(function (x, y) { return b.sm ? y[1] - x[1] : x[1] - y[1]; });
    return { t: 'rank', dir: 'asc', tiles: L.map(function (x) { return b.t + '^{' + x[0] + '}'; }), q: 'Pune puterile în ordine crescătoare.', why: CMPL + ' Aici baza este ' + (b.sm ? 'între 0 și 1, deci cel mai mic rezultat are exponentul cel mai mare.' : 'mai mare decât 1, deci ordinea este cea a exponenților.'), hint: 'Uită-te întâi la bază.' };
  };
  G.zPowBase = function (R, lvl) {
    var e, big = R.bool(); do { e = e2(R, lvl); } while (Math.abs(e[0][1] - e[1][1]) < 0.05); if ((e[0][1] > e[1][1]) !== big) e = [e[1], e[0]]; if (R.bool()) { big = !big; e = [e[1], e[0]]; }
    return { t: 'mc', kind: 'zbase', e: [e[0][0], e[1][0]], fixed: true, q: 'Știm că a^{' + e[0][0] + '} > a^{' + e[1][0] + '}. Ce putem spune despre baza a?', opts: ['a > 1', '0 < a < 1', 'a = 1'], a: big ? 0 : 1, why: CMPL + ' Aici primul exponent este mai ' + (big ? 'mare și rezultatul este mai mare, deci a > 1.' : 'mic, dar rezultatul este mai mare, deci 0 < a < 1.'), hint: 'Compară exponenții.' };
  };

  /* ================= 7.1 Ce este logaritmul ================= */
  G.zGrow = function (R, lvl) {
    var b = R.pick(tier(lvl, [2, 3], [2, 3, 4], [2, 3, 4, 5])), n = R.int(2, { 2: 7, 3: 4, 4: 3, 5: 3 }[b]), w = { 2: 'se dublează', 3: 'se triplează', 4: 'crește de 4 ori', 5: 'crește de 5 ori' }[b];
    return { t: 'grow', b: b, n: n, goal: ip(b, n), max: { 2: 8, 3: 5, 4: 4, 5: 4 }[b], blind: lvl > 0, q: 'Pornim de la o bacterie. În fiecare oră numărul lor ' + w + '. După câte ore sunt **' + ip(b, n) + '**?', why: 'De ' + n + ' ori am înmulțit cu ' + b + ': ' + b + '^' + n + ' = ' + ip(b, n) + '. Asta înseamnă ' + lg(b, ip(b, n)) + ' = ' + n + '.', hint: 'De câte ori înmulțim cu ' + b + '?' };
  };
  G.zLogNum = function (R, lvl) {
    var k = R.int(0, tier(lvl, 0, 2, 4)), b = R.pick([2, 3, 5, 10, 4, 6, 7]), n = R.int(1, hi[b]), v, eq, wy;
    if (k === 0) { eq = lg(b, ip(b, n)); v = F(n); wy = b + '^' + n + ' = ' + ip(b, n); }
    else if (k === 1) { eq = lg(b, vt(b, -n)); v = F(-n); wy = b + '^{−' + n + '} = ' + vt(b, -n); }
    else if (k === 2) { if (b > 7) b = 5; n = R.int(1, b === 2 ? 5 : 2); eq = lg('{1/' + b + '}', ip(b, n)); v = F(-n); wy = '({1/' + b + '})^{−' + n + '} = ' + b + '^' + n + ' = ' + ip(b, n); }
    else if (k === 3) { var d = R.pick([2, 3]); eq = lg(b, rt(d, b)); v = F(1, d); wy = rt(d, b) + ' = ' + pw(b, v); }
    else { b = R.pick([2, 3, 5]); n = R.int(1, 3); eq = lg('√' + b, ip(b, n)); v = F(2 * n); wy = '(√' + b + ')^{' + 2 * n + '} = ' + b + '^' + n + ' = ' + ip(b, n); }
    return num('Calculează.', eq, v, LDEF + ' Aici ' + wy + '.', 'La ce putere ridicăm baza?');
  };
  G.zLogTri = function (R, lvl) {
    var b = R.pick([2, 3, 4, 5, 6, 7]), n = R.int(2, hi[b]), v = ip(b, n); if (b === n) return G.zLogTri(R, lvl);
    var rev = lvl > 0 && R.bool(), eqs = rev ? ['log_▢ ▢ = ▢'] : ['▢^{▢} = ▢'], T = [b, n, v, v + b, b * n === v ? b * n + 1 : b * n], ok = function (L) { return rev ? ip(+L[0], +L[2]) === +L[1] : ip(+L[0], +L[1]) === +L[2]; };
    var o = fill(R, rev ? 'Știm că ' + b + '^' + n + ' = ' + v + '. Scrie aceeași egalitate cu logaritm.' : 'Știm că ' + lg(b, v) + ' = ' + n + '. Scrie aceeași egalitate ca putere.', eqs, T, ok, LDEF + ' Baza puterii este și baza logaritmului: ' + b + '^' + n + ' = ' + v + ' înseamnă ' + lg(b, v) + ' = ' + n + '.', 'Logaritmul este exponentul.'); return o;
  };
  G.zLogMatch = function (R, lvl) {
    var L = some(R, function () { var b = R.pick([2, 3, 5, 6, 7]), n = R.int(lvl ? -2 : 1, hi[b]); return n === 0 || n === 1 ? { b: b, n: 2 } : { b: b, n: n }; }, 4, function (z) { return z.b + '|' + z.n; });
    return { t: 'match', kind: 'zlogm', q: 'Unește fiecare putere cu logaritmul ei.', pairs: L.map(function (z) { return [z.b + '^{' + I(z.n) + '} = ' + vt(z.b, z.n), lg(z.b, vt(z.b, z.n)) + ' = ' + I(z.n)]; }), why: LDEF, hint: 'Baza rămâne bază, exponentul trece singur în dreapta.' };
  };
  G.zLogMem = function (R, lvl) {
    var L = R.shuffle([['log_2 8', '3'], ['log_3 9', '2'], ['log_5 5', '1'], ['log_7 1', '0'], ['log_2 16', '4'], ['log_2 32', '5'], ['log_3 {1/3}', '−1'], ['lg 0,01', '−2'], ['log_4 2', '{1/2}'], ['log_{0,5} 8', '−3'], ['log_2 64', '6'], ['log_8 2', '{1/3}']].slice(0, tier(lvl, 6, 9, 12))).slice(0, 6);
    return memory(R, lvl, 'Găsește perechile: logaritmul și valoarea lui.', L, LDEF + ' De aceea log_a 1 = 0 și log_a a = 1, oricare ar fi baza.');
  };
  G.zWheelLog = function (R, lvl) {
    var z = R.pick([[2, 3], [2, 4], [3, 2], [5, 2], [4, 2], [2, 5], [3, 3]]), y = R.pick([[2, 3], [3, 3], [5, 2], [6, 2], [3, 4], [7, 2]]), B = some(R, function (i) { return i === 0 ? z[0] : i === 1 && R.bool() ? y[0] : R.pick([2, 3, 4, 5, 6, 7, 8, 9]); }, 4, String), A = some(R, function (i) { return i === 0 ? ip(z[0], z[1]) : i === 1 && R.bool() ? ip(y[0], y[1]) : R.pick([8, 9, 16, 25, 27, 32, 36, 49, 64, 81]); }, 4, String), C = some(R, function (i) { return i === 0 ? z[1] : i === 1 && R.bool() ? y[1] : R.int(1, 6); }, 4, String);
    return { t: 'wheels', form: 'log', w: [R.shuffle(B).map(String), R.shuffle(A).map(String), R.shuffle(C).map(String)], q: 'Învârte roțile până când egalitatea este adevărată.', ans: lg(z[0], ip(z[0], z[1])) + ' = ' + z[1], why: 'De exemplu, ' + lg(z[0], ip(z[0], z[1])) + ' = ' + z[1] + ', pentru că ' + z[0] + '^' + z[1] + ' = ' + ip(z[0], z[1]) + '.', hint: 'Baza ridicată la rezultat trebuie să dea numărul de lângă log.' };
  };
  G.zLogX = function (R, lvl) {
    var b = R.pick([2, 3, 4, 5, 10]), n = R.int(2, Math.min(3, hi[b])), k = R.int(0, tier(lvl, 1, 2, 2)), v = ip(b, n);
    if (k === 0) return num('Rezolvă ecuația. Cât este x?', lg(b, 'x') + ' = ' + n, v, 'După definiție, x = ' + b + '^' + n + ' = ' + v + '.', 'Scrie egalitatea ca putere.', { kind: 'zx' });
    if (k === 1) { if (b === 10) b = 6; n = Math.min(n, hi[b]); v = ip(b, n); return num('Rezolvă ecuația. Cât este x?', 'log_x ' + v + ' = ' + n, b, 'Căutăm baza x cu x^' + n + ' = ' + v + '. Baza este pozitivă, deci x = ' + b + '.', 'Ce număr la puterea ' + n + ' dă ' + v + '?', { kind: 'zx' }); }
    return num('Rezolvă ecuația. Cât este x?', lg(b, 'x') + ' = −' + n, F(1, v), 'După definiție, x = ' + b + '^{−' + n + '} = {1/' + v + '}.', 'Exponentul este negativ.', { kind: 'zx' });
  };
  G.zLogPop = function (R, lvl) {
    var v = R.pick(tier(lvl, [2, 3], [2, 3, -1], [-1, -2, 2])), g = function () { var b = R.pick([2, 3, 4, 5, 6, 7, 10]); if (v < 0 && lvl && R.bool(0.4)) return lg('{1/' + (b > 7 ? 5 : b) + '}', ip(b > 7 ? 5 : b, -v)); return lg(b, vt(b, v)); };
    var bd = function () { var b = R.pick([2, 3, 4, 5, 6, 10]), n; do { n = R.pick([1, 2, 3, 4, -1, -2]); } while (n === v || (b > 5 && n > 3)); return lg(b, vt(b, n)); };
    return X.pop(R, 'Sparge logaritmii egali cu **' + I(v) + '**.', { k: 'eq', v: I(v) }, g, bd, LDEF + ' Verificăm dacă baza la puterea ' + I(v) + ' dă numărul.', 'Ridică baza la puterea ' + I(v) + '.');
  };

  /* ================= 7.2 Condiții de existență, lg și ln ================= */
  var COND = 'Logaritmul log_a c există doar dacă c > 0, a > 0 și a ≠ 1.';
  G.zLogSense = function (R, lvl) {
    var g = function () { return R.pick([function () { return lg(R.int(2, 9), R.int(1, 30)); }, function () { return lg('0,' + R.int(1, 9), R.int(2, 20)); }, function () { return 'lg ' + R.pick(['0,5', '0,1', '7', '{1/2}', '2']); }, function () { return lg(R.int(2, 9), '{1/' + R.int(2, 9) + '}'); }, function () { return lg('√' + R.pick([2, 3, 5]), R.int(2, 9)); }])(); };
    var b = function () { return R.pick([function () { return lg(R.int(2, 9), '(−' + R.int(1, 20) + ')'); }, function () { return lg(R.int(2, 9), '0'); }, function () { return 'log_1 ' + R.int(2, 9); }, function () { return lg('−' + R.int(2, 5), R.pick([4, 8, 9])); }, function () { return 'lg (' + R.int(1, 4) + ' − ' + R.int(5, 9) + ')'; }])(); };
    return X.pop(R, 'Sparge baloanele cu logaritmi care **există**.', { k: 'sense' }, g, b, COND, 'Verifică numărul de lângă log, apoi baza.');
  };
  function lin(R, lvl) { var a = R.pick(tier(lvl, [1], [1, -1, 2], [1, -1, 2, -2, 3])), x0 = R.int(-4, 4), b = -a * x0; return { a: a, b: b, x0: x0, t: a > 0 || b === 0 ? H.axb(a, b) : b + ' − ' + (a === -1 ? '' : -a) + 'x' }; }
  G.zLogDom = function (R, lvl) {
    var z; do { z = lin(R, lvl); } while (!z.b); var bs = R.pick(['2', '3', '5', '10']), up = z.a > 0; if (z.b < 0 && z.a < 0) z.t = '−' + (z.a === -1 ? '' : -z.a) + 'x − ' + -z.b;
    return { t: 'interval', kind: 'zdom', of: z.t, q: 'Arată pe axă unde există ' + lg(bs, '(' + z.t + ')') + '.', min: -6, max: 6, a: up ? z.x0 : null, b: up ? null : z.x0, ca: false, cb: false, cond: 'x ' + (up ? '> ' : '< ') + I(z.x0), ans: 'x ' + (up ? '> ' : '< ') + I(z.x0), why: COND + ' Rezolvăm ' + z.t + ' > 0 și obținem x ' + (up ? '> ' : '< ') + I(z.x0) + '. Capătul nu este inclus.', hint: 'Ce este în paranteză trebuie să fie mai mare decât 0.' };
  };
  G.zLgNum = function (R, lvl) {
    var n = R.int(1, tier(lvl, 5, 6, 8)), k = R.int(0, tier(lvl, 1, 2, 3)), v;
    if (k === 0) return num('Calculează.', 'lg ' + gs(ip(10, n)), n, 'lg este logaritmul în baza 10. Numărul are ' + pl(n, 'zero', 'zerouri') + ', deci lg ' + gs(ip(10, n)) + ' = ' + n + '.', 'Numără zerourile.');
    if (k === 1) { n = Math.min(n, 5); return num('Calculează.', 'lg ' + fd(F(1, ip(10, n))), -n, fd(F(1, ip(10, n))) + ' = 10^{−' + n + '}, deci rezultatul este −' + n + '.', 'Câte zecimale are numărul?'); }
    if (k === 2) { n = R.int(2, 9); return num('Calculează.', 'ln e^' + n, n, 'ln este logaritmul în baza e, unde e ≈ 2,718. Exponentul lui e este ' + n + ', deci rezultatul este ' + n + '.', 'ln are baza e.'); }
    v = R.pick([[2, '√10', F(1, 2)], [3, '³√10', F(1, 3)], [3, '³√100', F(2, 3)], [2, '{1/√10}', F(-1, 2)]]); return num('Calculează.', 'lg ' + v[1], v[2], 'Scriem numărul ca putere a lui 10: ' + v[1] + ' = ' + pw(10, v[2]) + '.', 'Scrie radicalul ca putere a lui 10.');
  };
  G.zLgMatch = function (R, lvl) {
    var L = R.shuffle([['lg 1000', '3'], ['lg 0,1', '−1'], ['ln 1', '0'], ['ln e', '1'], ['ln e^2', '2'], ['lg 0,001', '−3'], ['lg √10', '{1/2}'], ['ln {1/e^2}', '−2'], ['lg 10000', '4']].slice(0, tier(lvl, 6, 8, 9))).slice(0, 4);
    return { t: 'match', q: 'Unește fiecare logaritm cu valoarea lui.', pairs: L, why: 'lg are baza 10, iar ln are baza e ≈ 2,718. De aceea lg 10 = 1 și ln e = 1.', hint: 'Scrie numărul ca putere a bazei.' };
  };
  G.zQuake = function (R, lvl) {
    var a = R.int(3, 6), d = R.int(1, tier(lvl, 2, 3, 4)), b = a + d;
    if (lvl > 0 && R.bool()) { var n = R.int(2, 5); return num('Un cutremur a avut ' + a + ' grade pe scara Richter. Altul a avut unde de ' + gs(ip(10, n)) + ' de ori mai mari. Câte grade a avut?', undefined, a + n, 'Fiecare grad înseamnă unde de 10 ori mai mari. Avem lg ' + gs(ip(10, n)) + ' = ' + n + ', deci ' + a + ' + ' + n + ' = ' + (a + n) + ' grade.', 'Cu câte puteri ale lui 10 au crescut undele?', { kind: 'zquake', eq2: a + ' + lg ' + ip(10, n) }); }
    return num('Pe scara Richter, un grad în plus înseamnă unde de **10 ori** mai mari. De câte ori sunt mai mari undele unui cutremur de ' + b + ' grade față de unul de ' + a + ' grade?', undefined, ip(10, d), 'Diferența este ' + b + ' − ' + a + ' = ' + pl(d, 'grad', 'grade') + '. Înmulțim cu 10 de ' + (d === 1 ? 'o singură dată' : d + ' ori') + ': 10^' + d + ' = ' + gs(ip(10, d)) + '.', 'Câte grade sunt între ele?', { kind: 'zquake', eq2: '10^{' + b + ' − ' + a + '}' });
  };
  G.zLgDigits = function (R, lvl) {
    var n = R.int(2, 8), lo = R.pick(['are ' + (n + 1) + ' cifre']), a = R.int(2, 9), v = a * ip(10, n - 1) + R.int(1, ip(10, n - 1) - 1), o = function (x) { return 'între ' + x + ' și ' + (x + 1); };
    return mcS(R, 'Unde se află lg ' + gs(v) + '?', o(n - 1), [o(n), o(n + 1), n > 2 ? o(n - 2) : o(n + 2), lo].slice(0, 3), { kind: 'zbet', of: 'lg ' + v, why: gs(v) + ' este între 10^' + (n - 1) + ' și 10^' + n + ', pentru că are ' + n + ' cifre. Deci logaritmul lui este între ' + (n - 1) + ' și ' + n + '.', hint: 'Numără cifrele numărului.' });
  };

  /* ================= 7.3 Identitatea fundamentală ================= */
  var IDF = 'Identitatea fundamentală spune că **a^{log_a c} = c**: ridicăm baza exact la puterea care dă c.';
  G.zIdNum = function (R, lvl) {
    var b = R.pick([2, 3, 5, 7, 10]), c, k = R.int(0, tier(lvl, 1, 3, 4)), n, v; do { c = R.int(2, 12); } while (c === b);
    if (k === 0) return num('Calculează.', b + '^{' + lg(b, c) + '}', c, IDF + ' Rezultatul este ' + c + '.', 'Baza puterii este aceeași cu baza logaritmului.');
    if (k === 1) { b = R.pick([2, 3, 5]); c = R.int(2, 6); if (c === b) c = 7; n = b === 2 ? R.pick([2, 3]) : 2; if (n === 3 && c > 5) c = 5; return num('Calculează.', ip(b, n) + '^{' + lg(b, c) + '}', ip(c, n), ip(b, n) + ' = ' + b + '^' + n + ', deci avem (' + b + '^{' + lg(b, c) + '})^' + n + ' = ' + c + '^' + n + ' = ' + ip(c, n) + '.', 'Scrie ' + ip(b, n) + ' ca putere a lui ' + b + '.'); }
    if (k === 2) { b = R.pick([2, 3, 5]); n = R.int(1, b === 2 ? 3 : 2); return num('Calculează.', b + '^{' + n + ' + ' + lg(b, c) + '}', ip(b, n) * c, 'Desfacem suma de la exponent: ' + b + '^' + n + ' · ' + b + '^{' + lg(b, c) + '} = ' + ip(b, n) + ' · ' + c + ' = ' + ip(b, n) * c + '.', 'La o sumă la exponent, puterile se înmulțesc.'); }
    if (k === 3) { b = R.pick([2, 3, 5]); n = 1; v = b * R.int(2, 6); return num('Calculează.', b + '^{' + lg(b, v) + ' − 1}', v / b, 'Desfacem diferența: ' + b + '^{' + lg(b, v) + '} : ' + b + ' = ' + v + ' : ' + b + ' = ' + v / b + '.', 'La o diferență la exponent, puterile se împart.'); }
    b = R.pick([2, 3, 5]); return num('Calculează.', '({1/' + b + '})^{' + lg(b, c) + '}', F(1, c), '{1/' + b + '} = ' + b + '^{−1}, deci rezultatul este inversul lui ' + c + ', adică {1/' + c + '}.', 'Scrie {1/' + b + '} ca putere a lui ' + b + '.');
  };
  G.zIdMem = function (R, lvl) {
    var L = [['2^{log_2 5}', '5'], ['3^{log_3 7}', '7'], ['10^{lg 3}', '3'], ['5^{log_5 1}', '1'], ['4^{log_2 3}', '9'], ['9^{log_3 2}', '4'], ['2^{1 + log_2 5}', '10'], ['3^{log_3 12 − 1}', '4'], ['25^{log_5 4}', '16'], ['({1/2})^{log_2 3}', '{1/3}'], ['e^{ln 6}', '6'], ['7^{log_7 2}', '2']], v = {};
    L = R.shuffle(L.slice(0, tier(lvl, 6, 9, 12)).concat(L.slice(-2))).filter(function (p) { if (v[p[1]]) return false; return (v[p[1]] = 1); });
    return memory(R, lvl, 'Găsește perechile de valori egale.', L.slice(0, 6), IDF + ' De exemplu, 4^{log_2 3} = (2^{log_2 3})^2 = 3^2 = 9.');
  };
  G.zIdSteps = function (R, lvl) {
    var b = R.pick([2, 3, 5]), n = b === 2 ? R.pick([2, 3]) : 2, c = R.pick([2, 3, 4, 5, 7].filter(function (x) { return x !== b; })), l = lg(b, c);
    return orderQ('Pune pașii în ordine.', [ip(b, n) + '^{' + l + '}', '= (' + b + '^' + n + ')^{' + l + '}', '= (' + b + '^{' + l + '})^' + n, '= ' + c + '^' + n, '= ' + ip(c, n)], IDF + ' Întâi scriem ' + ip(b, n) + ' ca putere a lui ' + b + ', apoi schimbăm exponenții între ei.', 'Primul pas scrie baza ca putere.');
  };
  G.zIdFill = function (R, lvl) {
    var b = R.pick([2, 3, 5, 7]), c; do { c = R.int(3, 9); } while (c === b); var k = lvl > 0 ? R.int(0, 1) : 0;
    if (k) return fill(R, 'Completează exponentul.', [b + '^{▢ + ' + lg(b, '▢') + '} = ' + b * b * c], [1, 2, c, c + 1, b + 7], function (L) { return ip(b, +L[0]) * +L[1] === b * b * c; }, IDF + ' Avem ' + b + '^2 · ' + c + ' = ' + b * b * c + '.', 'Suma de la exponent devine un produs de puteri.');
    return fill(R, 'Completează egalitatea.', ['▢^{' + lg(b, '▢') + '} = ' + c], [b, c, b + c, b * c + 1, c + 1], function (L) { return Math.abs(Math.pow(+L[0], Math.log(+L[1]) / Math.log(b)) - c) < 1e-9; }, IDF + ' Deci ' + b + '^{' + lg(b, c) + '} = ' + c + '.', 'Baza puterii trebuie să fie baza logaritmului.');
  };
  G.zIdSwipe = function (R, lvl) {
    var b = R.pick([2, 3, 5]), c = R.pick([4, 6, 7, 8]), T = [b + '^{' + lg(b, c) + '} = ' + c, b * b + '^{' + lg(b, c) + '} = ' + c * c, '10^{lg ' + c + '} = ' + c, b + '^{1 + ' + lg(b, c) + '} = ' + b * c, lg(b, pw(b, c)) + ' = ' + c, 'e^{ln ' + c + '} = ' + c], W = [b + '^{' + lg(b, c) + '} = ' + b * c, b + '^{1 + ' + lg(b, c) + '} = ' + (c + 1), b * b + '^{' + lg(b, c) + '} = ' + 2 * c, '10^{lg ' + c + '} = ' + 10 * c, c + '^{' + lg(b, c) + '} = ' + c, 'e^{ln ' + c + '} = 1'];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), IDF + ' Dacă baza puterii nu este baza logaritmului, o transformăm întâi.', 'Compară cele două baze.');
  };

  /* ================= 8.1 Suma și diferența ================= */
  var SUM = 'Suma logaritmilor cu aceeași bază este logaritmul **produsului**, iar diferența este logaritmul **câtului**.';
  G.zSumLog = function (R, lvl) {
    var b = R.pick(tier(lvl, [10, 2, 6], [10, 2, 3, 6, 5], [10, 2, 3, 6, 5, 12])), n = R.int(1, { 10: 2, 2: 5, 6: 2, 3: 3, 5: 2, 12: 1 }[b]), v = ip(b, n), D = [], i, m = lvl > 0 && R.bool(); for (i = 2; i < v; i++) if (v % i === 0) D.push(i);
    D = D.filter(function (x) { return !(b === 10 ? /^10+$/.test(x) : Math.abs(Math.log(x) / Math.log(b) - Math.round(Math.log(x) / Math.log(b))) < 1e-9); });
    if (m || !D.length) { var c = R.pick([3, 5, 7, 11].filter(function (x) { return x !== b; })); if (v * c > 900) c = 3 === b ? 5 : 3; return num('Calculează.', lg(b, v * c) + ' − ' + lg(b, c), n, SUM + ' Obținem ' + lg(b, '(' + v * c + ' : ' + c + ')') + ' = ' + lg(b, v) + ' = ' + n + '.', 'Împarte numerele.'); }
    var x = R.pick(D); return num('Calculează.', lg(b, x) + ' + ' + lg(b, v / x), n, SUM + ' Obținem ' + lg(b, '(' + x + ' · ' + v / x + ')') + ' = ' + lg(b, v) + ' = ' + n + '.', 'Înmulțește numerele.');
  };
  G.zSumOne = function (R, lvl) {
    var b = R.pick([2, 3, 5, 7]), x = R.int(2, 9), y = R.int(2, 9), z = lvl > 0 ? R.int(2, 4) : 1, g = 0; while ((x * y % z || x * y / z === x + y || x === y) && g++ < 90) { x = R.int(2, 12); y = R.int(2, 9); } if (x * y % z) z = 1; var v = x * y / z;
    return mcS(R, 'Scrie cu un singur logaritm: ' + lg(b, x) + ' + ' + lg(b, y) + (z > 1 ? ' − ' + lg(b, z) : '') + '.', lg(b, v), [lg(b, x + y - (z > 1 ? z : 0)), lg(b, x * y * z + (z > 1 ? 0 : 1)), lg(b, x * y + x), lg(b, v + 3)].filter(function (t) { return t !== lg(b, v); }), { kind: 'zval', val: lg(b, x) + ' + ' + lg(b, y) + (z > 1 ? ' − ' + lg(b, z) : ''), why: SUM + ' Aici ' + x + ' · ' + y + (z > 1 ? ' : ' + z : '') + ' = ' + v + '.', hint: 'La sumă înmulțim, la diferență împărțim.' });
  };
  G.zSumSwipe = function (R, lvl) {
    var b = R.pick([2, 3, 5]), x = R.int(3, 9), y = R.int(2, 8); if (x === y) x++; var T = [lg(b, x) + ' + ' + lg(b, y) + ' = ' + lg(b, x * y), 'lg 2 + lg 5 = 1', lg(b, x * y) + ' − ' + lg(b, y) + ' = ' + lg(b, x), 'log_6 4 + log_6 9 = 2', lg(b, b * x) + ' = 1 + ' + lg(b, x), 'lg 50 − lg 5 = 1'], W = [lg(b, x) + ' + ' + lg(b, y) + ' = ' + lg(b, x + y), 'lg 2 · lg 5 = 1', lg(b, x + y) + ' − ' + lg(b, y) + ' = ' + lg(b, x), 'log_6 4 + log_6 9 = log_6 13', lg(b, b * x) + ' = ' + b + ' · ' + lg(b, x), 'lg 50 − lg 5 = lg 45'];
    if (x + y === x * y) W[0] = 'lg 3 + lg 4 = lg 7'; return swipe(R, 'Adevărat sau fals?', st(T), st(W), SUM + ' Logaritmul unei sume **nu** se desparte.', 'Suma logaritmilor înseamnă produsul numerelor.');
  };
  G.zSumFill = function (R, lvl) {
    var b = R.pick([2, 3, 5, 7]), D = [2, 3, 4, 5, 6, 8, 9, 10], T, p, v; do { T = R.shuffle(D).slice(0, 5); p = R.shuffle(T); v = p[0] * p[1]; } while (v > 60); var m = lvl > 0 && R.bool();
    if (m) return fill(R, 'Alege numerele potrivite.', [lg(b, '▢') + ' − ' + lg(b, '▢') + ' = ' + lg(b, p[1])], [v].concat(T.filter(function (x) { return x !== p[1]; })), function (L) { return +L[0] === +L[1] * p[1]; }, SUM + ' De exemplu, ' + v + ' : ' + p[0] + ' = ' + p[1] + '.', 'Câtul celor două numere trebuie să fie ' + p[1] + '.');
    return fill(R, 'Alege numerele potrivite.', [lg(b, '▢') + ' + ' + lg(b, '▢') + ' = ' + lg(b, v)], T, function (L) { return +L[0] * +L[1] === v; }, SUM + ' De exemplu, ' + p[0] + ' · ' + p[1] + ' = ' + v + '.', 'Produsul celor două numere trebuie să fie ' + v + '.');
  };
  G.zSumDom = function (R, lvl) {
    var L = R.shuffle([['lg 4 + lg 25', 'log_3 9'], ['log_2 12 − log_2 3 − 1', 'log_7 7'], ['log_6 2 + log_6 108', 'log_2 8'], ['log_3 5 − log_3 5', 'lg 1'], ['log_2 48 − log_2 3', 'log_5 625'], ['lg 3 − lg 30', 'log_2 {1/2}'], ['log_5 2 − log_5 50', 'lg 0,01'], ['log_2 {1/3} − log_2 {4/3} − 1', 'log_3 {1/27}']]).slice(0, tier(lvl, 5, 5, 6));
    return domino(R, 'Pune piesele de domino. Unde se ating, valorile trebuie să fie egale.', L.map(function (z) { return R.bool() ? z : [z[1], z[0]]; }), SUM + ' De exemplu, lg 4 + lg 25 = lg 100 = 2.', 'Calculează fiecare parte a pieselor.');
  };
  G.zSumBug = function (R, lvl) {
    var z = R.pick([[2, 24, 8, 3], [3, 54, 27, 2], [2, 20, 4, 5], [5, 75, 25, 3], [10, 700, 100, 7]]), b = z[0], n = Math.round(Math.log(z[2]) / Math.log(b)), k = R.int(1, 2);
    var T = k === 1 ? [lg(b, z[1]) + ' − ' + lg(b, z[3]), '= ' + lg(b, '(' + z[1] + ' − ' + z[3] + ')'), '= ' + lg(b, z[1] - z[3])] : [lg(b, z[1]) + ' − ' + lg(b, z[3]), '= ' + lg(b, '(' + z[1] + ' : ' + z[3] + ')'), '= {' + z[2] + '/' + b + '}'];
    if (Math.abs(z[2] / b - n) < 1e-9) return G.zSumBug(R, lvl);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: T, bad: k, why: (k === 1 ? 'Diferența logaritmilor este logaritmul câtului, nu al diferenței. ' : 'Logaritmul nu este o împărțire la bază. ') + 'Corect: ' + lg(b, '(' + z[1] + ' : ' + z[3] + ')') + ' = ' + lg(b, z[2]) + ' = ' + n + '.', hint: 'Ce operație corespunde diferenței?' };
  };

  /* ================= 8.2 Exponentul coboară ================= */
  var EXL = 'Exponentul numărului trece **în față**: log_a c^n = n · log_a c. Exponentul bazei trece la **numitor**.';
  G.zExpLog = function (R, lvl) {
    var k = R.int(0, tier(lvl, 1, 2, 3)), b = R.pick([2, 3, 5]), n, m, j, v;
    if (k === 0) { m = R.int(2, 3); n = R.int(2, 6); return num('Calculează.', lg(b, pw(ip(b, m), n)), m * n, EXL + ' Avem ' + n + ' · ' + lg(b, ip(b, m)) + ' = ' + n + ' · ' + m + ' = ' + m * n + '.', 'Coboară exponentul în față.'); }
    if (k === 1) { n = R.int(2, 4); return num('Calculează.', lg(b, rt(n, b)), F(1, n), rt(n, b) + ' = ' + pw(b, F(1, n)) + ', deci logaritmul este {1/' + n + '}.', 'Scrie radicalul ca putere.'); }
    if (k === 2) { do { m = R.int(1, 5); j = R.int(2, b === 5 ? 2 : 4); } while (m === j || ip(b, m) > 200); v = F(m, j); return num('Calculează.', lg(ip(b, j), ip(b, m)), v, ip(b, j) + ' = ' + b + '^' + j + ' și ' + ip(b, m) + ' = ' + b + '^' + m + '. Exponentul bazei merge la numitor: {' + m + '/' + j + '}' + (v.d !== j ? ' = ' + fs(v) : '') + '.', 'Scrie și baza, și numărul ca puteri ale lui ' + b + '.'); }
    n = R.int(2, 4); m = R.int(1, b === 2 ? 4 : 2); v = F(-(2 * m + 1), 2); return num('Calculează.', lg(b, '{1/' + ip(b, m) + '√' + b + '}'), v, ip(b, m) + '√' + b + ' = ' + b + '^' + m + ' · ' + b + '^{1/2} = ' + pw(b, F(2 * m + 1, 2)) + '. Inversul are exponentul cu minus: ' + fs(v) + '.', 'Scrie numitorul ca o singură putere a lui ' + b + '.');
  };
  G.zExpMem = function (R, lvl) {
    var L = R.shuffle([['log_2 8^2', '6'], ['log_3 √3', '{1/2}'], ['lg 100^4', '8'], ['log_2 4^{−1}', '−2'], ['log_9 3', '0,5'], ['log_8 16', '{4/3}'], ['log_5 25^{5}', '10'], ['log_4 8', '{3/2}'], ['log_{1/2} 8', '−3'], ['log_{√3} 9', '4'], ['log_{25} 5^6', '3']].slice(0, tier(lvl, 7, 9, 11))), v = {};
    L = L.filter(function (p) { var key = p[1] === '0,5' ? '{1/2}' : p[1]; if (v[key]) return false; return (v[key] = 1); });
    return memory(R, lvl, 'Găsește perechile de valori egale.', L.slice(0, 6), EXL + ' De exemplu, log_4 8 = {3/2}, pentru că 4 = 2^2 și 8 = 2^3.');
  };
  G.zLgAb = function (R, lvl) {
    var L = [['12', '2a + b', ['a + 2b', 'a · b', '2a − b']], ['18', 'a + 2b', ['2a + b', '2 · (a + b)', 'a + b + 3']], ['{3/2}', 'b − a', ['a − b', '{b/a}', 'b + a']], ['8', '3a', ['a + 3', '8a', 'a + b']], ['6', 'a + b', ['a · b', '6a', '2a + b']], ['20', 'a + 1', ['10a', 'a + b', '2a + 1']], ['5', '1 − a', ['a + 3', 'a − 1', '{1/a}']], ['0,3', 'b − 1', ['1 − b', '{b/10}', 'b + 1']], ['72', '3a + 2b', ['2a + 3b', '6 · (a + b)', '3a · 2b']], ['√6', '{a + b/2}', ['{a · b/2}', 'a + b − 2', '2 · (a + b)']]], z = R.pick(L.slice(0, tier(lvl, 5, 8, 10)));
    var W = { '12': '12 = 2^2 · 3', '18': '18 = 2 · 3^2', '{3/2}': 'câtul devine diferență', '8': '8 = 2^3', '6': '6 = 2 · 3', '20': '20 = 2 · 10 și lg 10 = 1', '5': '5 = 10 : 2 și lg 10 = 1', '0,3': '0,3 = 3 : 10 și lg 10 = 1', '72': '72 = 2^3 · 3^2', '√6': '√6 = 6^{1/2}' }[z[0]];
    return mcS(R, 'Notăm a = lg 2 și b = lg 3. Cât este lg ' + z[0] + '?', z[1], z[2], { kind: 'zab', of: 'lg ' + z[0], why: 'Descompunem numărul: ' + W + '. Apoi folosim proprietățile și obținem ' + z[1] + '.', hint: 'Scrie numărul cu 2, 3 și 10.' });
  };
  G.zExpFill = function (R, lvl) {
    var b = R.pick([2, 3, 5]), m = R.int(2, 3), n = R.int(2, 4), T = [b, m, n, m * n, m + n, m * n + 1];
    return fill(R, 'Completează calculul.', [lg(b, pw(ip(b, m), n)) + ' = ▢ · ' + lg(b, ip(b, m)), lg(b, pw(ip(b, m), n)) + ' = ▢'], T, function (L) { return +L[0] === n && +L[1] === m * n; }, EXL + ' Aici ' + n + ' · ' + m + ' = ' + m * n + '.', 'Exponentul ' + n + ' coboară în față.');
  };
  G.zExpSwipe = function (R, lvl) {
    var b = R.pick([2, 3, 5]), c = R.pick([6, 7, 10]), n = R.int(3, 5), T = [lg(b, c + '^' + n) + ' = ' + n + ' · ' + lg(b, c), lg(b, '√' + c) + ' = {1/2} · ' + lg(b, c), lg(b, '{1/' + c + '}') + ' = −' + lg(b, c), lg(b * b, c * c) + ' = ' + lg(b, c), lg(b * b, c) + ' = {1/2} · ' + lg(b, c), 'lg 1000^2 = 6'], W = ['(' + lg(b, c) + ')^' + n + ' = ' + n + ' · ' + lg(b, c), lg(b, '√' + c) + ' = 2 · ' + lg(b, c), lg(b, '{1/' + c + '}') + ' = {1/' + lg(b, c) + '}', lg(b * b, c * c) + ' = 2 · ' + lg(b, c), lg(b * b, c) + ' = 2 · ' + lg(b, c), 'lg 1000^2 = 9'];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), EXL + ' Atenție: în (log_a c)^n este ridicat la putere tot logaritmul.', 'Unde stă exponentul: la număr, la bază sau la tot logaritmul?');
  };

  /* ================= 8.3 Schimbarea bazei ================= */
  var CHB = 'Formula de schimbare a bazei: **log_a c = {log_b c/log_b a}**. De aici, log_a b · log_b c = log_a c.';
  G.zChain = function (R, lvl) {
    var b = R.pick([2, 3, 5]), n = R.int(1, b === 2 ? 5 : b === 3 ? 4 : 3), m = R.pick([6, 7, 10, 11]), q = lvl > 0 ? R.pick([12, 13, 15]) : 0, v = ip(b, n), e = q ? lg(b, m) + ' · ' + lg(m, q) + ' · ' + lg(q, v) : lg(b, m) + ' · ' + lg(m, v); if (lvl === 2 && n % 2 === 0 && R.bool()) { e = lg(b, m) + ' · ' + lg(m, ip(b, n / 2)); return num('Calculează.', '2 · ' + e, n, CHB + ' Numărul ' + m + ' dispare: 2 · ' + lg(b, ip(b, n / 2)) + ' = 2 · ' + n / 2 + ' = ' + n + '.', 'Numărul din mijloc dispare.'); }
    return num('Calculează.', e, n, CHB + ' Numerele din mijloc dispar și rămâne ' + lg(b, v) + ' = ' + n + '.', 'Numărul unui logaritm este baza următorului.');
  };
  G.zChMc = function (R, lvl) {
    var a = R.pick([3, 5, 6, 7]), c = R.pick([2, 4, 8, 9, 11]), b = lvl === 0 ? 10 : R.pick([2, 10, 5].filter(function (x) { return x !== a && x !== c; }));
    return mcS(R, 'Cum scriem ' + lg(a, c) + ' cu ' + (b === 10 ? 'logaritmi zecimali' : 'logaritmi în baza ' + b) + '?', '{' + lg(b, c) + '/' + lg(b, a) + '}', ['{' + lg(b, a) + '/' + lg(b, c) + '}', lg(b, c) + ' − ' + lg(b, a), lg(b, c) + ' · ' + lg(b, a)], { kind: 'zval', val: lg(a, c), why: CHB + ' Numărul merge sus, iar baza veche merge jos.', hint: 'Baza veche trece la numitor.' });
  };
  G.zInv = function (R, lvl) {
    var b = R.pick([2, 3, 5, 10]), n = R.int(2, Math.min(4, hi[b])), v = ip(b, n), k = R.int(0, lvl ? 1 : 0);
    if (k) { var x = R.pick([[2, 5, 10], [2, 3, 6], [4, 9, 6], [3, 5, 15], [2, 18, 6], [4, 25, 10]]), s = x[0] * x[1], r = Math.round(Math.log(s) / Math.log(x[2])); return num('Calculează.', '{1/' + lg(x[0], x[2]) + '} + {1/' + lg(x[1], x[2]) + '}', r, 'Baza și numărul își schimbă locul: {1/' + lg(x[0], x[2]) + '} = ' + lg(x[2], x[0]) + '. Suma este ' + lg(x[2], x[0]) + ' + ' + lg(x[2], x[1]) + ' = ' + lg(x[2], s) + ' = ' + r + '.', '{1/log_a c} = log_c a'); }
    return num('Calculează.', '{1/' + lg(v, b) + '}', n, 'Baza și numărul își schimbă locul: {1/' + lg(v, b) + '} = ' + lg(b, v) + ' = ' + n + '.', '{1/log_a c} = log_c a');
  };
  G.zChOrder = function (R, lvl) {
    var z = R.pick([[8, 32, 2, 3, 5], [9, 27, 3, 2, 3], [4, 32, 2, 2, 5], [27, 81, 3, 3, 4], [25, 125, 5, 2, 3], [8, 16, 2, 3, 4]]);
    return orderQ('Pune pașii în ordine.', [lg(z[0], z[1]), '= {' + lg(z[2], z[1]) + '/' + lg(z[2], z[0]) + '}', '= {' + lg(z[2], z[2] + '^' + z[4]) + '/' + lg(z[2], z[2] + '^' + z[3]) + '}', '= {' + z[4] + '/' + z[3] + '}'], CHB + ' Alegem baza ' + z[2] + ', pentru că ambele numere sunt puteri ale lui ' + z[2] + '.', 'Întâi schimbăm baza.');
  };
  G.zChFill = function (R, lvl) {
    var a = R.pick([3, 5, 7]), c = R.pick([2, 4, 11, 13]), b = R.pick([2, 10].filter(function (x) { return x !== c; })), T = [a, c, b, a + c, a * c];
    return fill(R, 'Schimbă baza logaritmului.', [lg(a, c) + ' = {' + lg(b, '▢') + '/' + lg(b, '▢') + '}'], T, function (L) { return L[1] !== '1' && Math.abs(Math.log(+L[0]) / Math.log(+L[1]) - Math.log(c) / Math.log(a)) < 1e-9; }, CHB + ' Aici ' + c + ' merge sus, iar ' + a + ' merge jos.', 'Baza veche trece la numitor.');
  };

  /* ================= 8.4 Comparăm logaritmi ================= */
  var CL = 'Dacă baza este mai mare decât 1, numărul mai mare are logaritmul mai mare. Dacă baza este între 0 și 1, ordinea **se întoarce**.';
  function lb(R, lvl) { return lvl > 0 && R.bool() ? R.pick([['0,5', 0.5], ['0,3', 0.3], ['{1/3}', 1 / 3], ['0,1', 0.1]]) : R.pick([['2', 2], ['3', 3], ['5', 5], ['10', 10], ['7', 7]]); }
  function lx(R, lvl) { return R.pick(tier(lvl, [['3', 3], ['5', 5], ['7', 7], ['9', 9], ['12', 12], ['20', 20]], [['3', 3], ['5', 5], ['0,5', 0.5], ['0,2', 0.2], ['11', 11], ['{1/3}', 1 / 3], ['8', 8]], [['√5', Math.sqrt(5)], ['2', 2], ['√3', Math.sqrt(3)], ['π', Math.PI], ['3', 3], ['1,7', 1.7], ['0,7', 0.7], ['{2/3}', 2 / 3]])); }
  G.zLogCmp = function (R, lvl) {
    var b = lb(R, lvl), x = lx(R, lvl), y, L = Math.min(lvl, 2); do { y = lx(R, L); } while (Math.abs(y[1] - x[1]) < 1e-6); if (/π/.test(x[0] + y[0])) { x = ['√3', Math.sqrt(3)]; y = ['1,7', 1.7]; }
    return cmp3('Alege semnul potrivit.', lg(b[0], x[0]) + ' ▢ ' + lg(b[0], y[0]), Math.log(x[1]) / Math.log(b[1]) - Math.log(y[1]) / Math.log(b[1]), CL + ' Aici baza este ' + (b[1] < 1 ? 'între 0 și 1' : 'mai mare decât 1') + '.', 'Compară numerele, apoi uită-te la bază.');
  };
  G.zLogDuel = function (R, lvl) {
    return duel(R, 'Duel! Atinge numărul **mai mare**.', function () {
      var k = R.int(0, tier(lvl, 1, 2, 3)), b = lb(R, lvl), x, y;
      if (k === 0) { x = lx(R, Math.min(lvl, 1)); y = lx(R, Math.min(lvl, 1)); return [lg(b[0], x[0]), lg(b[0], y[0]), Math.log(x[1]) / Math.log(b[1]), Math.log(y[1]) / Math.log(b[1])]; }
      if (k === 1) { var a = R.pick([2, 3, 5]), n = R.int(1, a === 2 ? 4 : 2), v = ip(a, n) + R.pick([-1, 1, 2]); return [lg(a, v), String(n), Math.log(v) / Math.log(a), n]; }
      if (k === 2) { var c = R.int(6, 30), p = R.pick([[2, 3], [3, 5], [2, 5], [5, 7]]); return [lg(p[0], c), lg(p[1], c), Math.log(c) / Math.log(p[0]), Math.log(c) / Math.log(p[1])]; }
      x = R.pick([['log_2 3', Math.log2(3)], ['log_3 4', Math.log(4) / Math.log(3)], ['log_4 7', Math.log(7) / Math.log(4)], ['log_3 2', Math.log(2) / Math.log(3)], ['log_5 4', Math.log(4) / Math.log(5)]]); return [x[0], '1', x[1], 1];
    }, CL + ' Cu un număr întreg comparăm așa: 3 = log_2 8, deci log_2 9 > 3.', 'Scrie numărul întreg ca logaritm cu aceeași bază.');
  };
  G.zLogBet = function (R, lvl) {
    var b = R.pick(lvl === 0 ? [2, 3] : [2, 3, 5, 7]), n = R.int(1, b === 2 ? 6 : b === 3 ? 3 : 2), v = R.int(ip(b, n) + 1, ip(b, n + 1) - 1), o = function (x) { return 'între ' + I(x) + ' și ' + I(x + 1); };
    if (lvl === 2 && R.bool()) return mcS(R, 'Între ce numere întregi vecine se află ' + lg(b, '{1/' + v + '}') + '?', o(-n - 1), [o(n), o(-n), o(-n - 2)], { kind: 'zbet', of: lg(b, '{1/' + v + '}'), why: 'Avem ' + lg(b, '{1/' + v + '}') + ' = −' + lg(b, v) + ', iar ' + lg(b, v) + ' este între ' + n + ' și ' + (n + 1) + '. Semnul minus întoarce ordinea.', hint: 'Scoate minusul în față.' });
    return mcS(R, 'Între ce numere întregi vecine se află ' + lg(b, v) + '?', o(n), [o(n + 1), o(n - 1), o(n + 2)], { kind: 'zbet', of: lg(b, v), why: b + '^' + n + ' = ' + ip(b, n) + ' și ' + b + '^' + (n + 1) + ' = ' + ip(b, n + 1) + ', iar ' + v + ' este între ele.', hint: 'Caută puterile lui ' + b + ' vecine cu ' + v + '.' });
  };
  G.zLogSign = function (R, lvl) {
    var neg = lvl > 0 && R.bool(), mk = function (n) { return function () { var big = R.bool(), b = big ? R.pick(['2', '3', '5', '10', '7']) : R.pick(['0,5', '0,2', '{1/3}', '{1/2}']), x = big === !n ? R.pick(['2', '3', '6', '15', '√2', '{7/2}', '1,5']) : R.pick(['0,3', '0,5', '{2/3}', '{1/5}', '0,9', '{1/7}']); return lg(b, x); }; };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe logaritmi **' + (neg ? 'negativi' : 'pozitivi') + '**.', { k: neg ? 'neg' : 'pos' }, mk(neg), mk(!neg), 'Logaritmul este pozitiv dacă baza și numărul sunt de **aceeași parte** a lui 1. Dacă unul este mai mare decât 1 și celălalt mai mic, este negativ.', 'Compară baza cu 1, apoi numărul cu 1.');
  };
  G.zLogWord = function (R, lvl) {
    return X.word(R, Math.min(lvl, 1), 'Atinge numerele în ordine și află un cuvânt.', function () { var k = R.int(0, 3), b = R.pick([2, 3, 5]), v; if (k === 0) { v = R.int(-2, 5); return { t: I(v), v: v }; } if (k === 1) { v = R.int(2, 40); return { t: lg(b, v), v: Math.log(v) / Math.log(b) }; } if (k === 2) { v = R.int(2, 9); return { t: lg(b, '{1/' + v + '}'), v: -Math.log(v) / Math.log(b) }; } v = R.pick([1, 3, 5, 7]); return { t: fs(F(v, 2)), v: v / 2 }; }, 0.12, 'Găsim întâi între ce numere întregi se află fiecare logaritm. De exemplu, 2 < log_3 10 < 3, pentru că 9 < 10 < 27.', 'Compară fiecare logaritm cu numere întregi.');
  };
  G.zLogRank = function (R, lvl) {
    var b = lb(R, lvl), L = some(R, function () { return R.pick([['2', 2], ['5', 5], ['9', 9], ['0,5', 0.5], ['{1/5}', 0.2], ['1', 1], ['12', 12], ['√3', Math.sqrt(3)], ['√7', Math.sqrt(7)]]); }, tier(lvl, 3, 4, 5), function (x) { return x[0]; }).sort(function (x, y) { return b[1] < 1 ? y[1] - x[1] : x[1] - y[1]; });
    return { t: 'rank', dir: 'asc', tiles: L.map(function (x) { return lg(b[0], x[0]); }), q: 'Pune logaritmii în ordine crescătoare.', why: CL + (b[1] < 1 ? ' Aici baza este între 0 și 1, deci cel mai mic logaritm îl are numărul cel mai mare.' : ' Aici baza este mai mare decât 1, deci ordinea este cea a numerelor.'), hint: 'Uită-te întâi la bază.' };
  };
  G.zLogTrick = function (R, lvl) {
    var c = R.pick(['0,5', '0,2', '0,1']), k = R.int(2, 6);
    return { t: 'bug', kind: 'zineq', q: 'Cineva „demonstrează” că ' + (k + 1) + ' < ' + k + '. Care linie este greșită?', lines: [k + 1 + ' > ' + k, k + 1 + ' · lg ' + c + ' > ' + k + ' · lg ' + c, 'lg ' + c + '^' + (k + 1) + ' > lg ' + c + '^' + k, c + '^' + (k + 1) + ' > ' + c + '^' + k], bad: 1, why: 'lg ' + c + ' este un număr **negativ**. Când înmulțim cu un număr negativ, semnul inegalității se întoarce.', hint: 'Ce semn are lg ' + c + '?' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

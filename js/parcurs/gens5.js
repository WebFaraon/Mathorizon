/* ============================================================
   Parcurs: generatoare pentru temele 5, 6 și 7 ale clasei a 7-a: numere iraționale și reale, modulul, compararea și ordonarea (ordinea și noțiunile din manual, exerciții proprii).
   Se adaugă în același obiect G din gens.js. Modulul se scrie |expresie|, mulțimile ⟨x ∈ ℝ ∣ x < 3⟩ (vezi lib.js).
   Tipuri noi (desenul în visuals.js, comportamentul în inter.js):
     interval {q, min, max, a, b (null = fără capăt), ca, cb (inclus sau nu), cond, ans}   aranjezi pe axă mulțimea dată de condiția cond
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? (require('./gens.js'), require('./gens2.js'), require('./gens3.js'), require('./gens4.js'), require('./gens.js')) : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS;
  var F = PM.F, fs = PM.fmtF, fd = PM.fmtDec, gcd = PM.gcd;
  var fr = function (n, d) { return '{' + n + '/' + d + '}'; };
  var I = function (n) { return (n < 0 ? '−' : '') + Math.abs(n); };
  var P = function (n) { return n < 0 ? '(' + I(n) + ')' : String(n); };
  var isSq = function (n) { return PM.sqrtF(F(n)) !== null; };
  var fl = function (n) { return Math.floor(Math.sqrt(n)); };
  function nonSq(R, lo, hi) { var n; do { n = R.int(lo, hi); } while (isSq(n)); return n; }
  function decN(R, lo, hi, p) { var n; do { n = R.int(lo, hi); } while (n % 10 === 0); return F(n, Math.pow(10, p)); }
  function frac(R, maxN, maxD) { var n, d; do { n = R.int(1, maxN); d = R.int(2, maxD); } while (gcd(n, d) !== 1); return F(n, d); }
  /* alege k elemente cu scrieri diferite */
  function some(R, make, k, key) { var o = [], seen = {}, g = 0; while (o.length < k && g++ < 300) { var x = make(o.length), t = key ? key(x) : x; if (seen[t]) continue; seen[t] = 1; o.push(x); } return o; }
  function multi(R, q, good, bad, extra) {
    var all = R.shuffle(good.map(function (x) { return [x, 1]; }).concat(bad.map(function (x) { return [x, 0]; }))), o = { t: 'multi', q: q, opts: all.map(function (x) { return x[0]; }), ans: [] };
    all.forEach(function (x, i) { if (x[1]) o.ans.push(i); });
    for (var k in extra) o[k] = extra[k]; return o;
  }
  function bins(R, q, kind, labels, make, extra) {
    var cnt = R.shuffle([2, 2, 2]), items = [], seen = {}, g = 0;
    for (var b = 0; b < 3; b++) for (var k = 0; k < cnt[b]; k++) { var t; do { t = make(b, k); } while (seen[t] && g++ < 400); seen[t] = 1; items.push({ t: t, b: b }); }
    items = items.filter(function (x, i) { return items.findIndex(function (y) { return y.t === x.t; }) === i; });
    var o = { t: 'bins', kind: kind, q: q, bins: labels.map(function (l) { return { l: l[0], s: l[1] || '' }; }), items: R.shuffle(items) };
    for (var e in extra) o[e] = extra[e]; return o;
  }
  var cmpOpts = ['<', '=', '>'];
  var cmp3 = function (q, eq, a, why, hint) { return { t: 'mc', q: q, eq: eq, opts: cmpOpts, a: a, fixed: true, big: true, why: why, hint: hint }; };
  var bigCmp = function (d) { return Math.abs(d) < 1e-9 ? 1 : d < 0 ? 0 : 2; };

  /* ================= 5.1 Numere iraționale ================= */
  /* cifre după o regulă, fără perioadă */
  var ruleDec = function (R) { var a = R.int(0, 8), b; do { b = R.int(1, 9); } while (b === a); return '0,' + b + a + b + a + a + b + a + a + a + b + '…'; };
  var perDec = function (R) { var n; do { n = R.int(1, 98); } while (n % 11 === 0); return fd(F(n, 99)); };
  var irrat = function (R, lvl) { return R.pick([function () { return '√' + nonSq(R, 2, tier(lvl, 20, 60, 99)); }, function () { return '−√' + nonSq(R, 2, 60); }, function () { return ruleDec(R); }, function () { return 'π'; }])(); };
  var ration = function (R, lvl) {
    var c = R.int(2, tier(lvl, 9, 12, 15));
    return R.pick([function () { return '√' + c * c; }, function () { return perDec(R); }, function () { return fs(frac(R, 12, 11)); }, function () { return fd(decN(R, 11, 99, 1)); }, function () { return lvl ? '√[' + fs(PM.mul(F(c, 7), F(c, 7))) + ']' : I(-c); }, function () { return lvl ? '√' + fd(F(c * c, 100)) : String(c); }])();
  };
  G.irrMulti = function (R, lvl) {
    var bad = some(R, function () { return irrat(R, lvl); }, 2), good = some(R, function () { return ration(R, lvl); }, 3), ask = R.bool();
    return multi(R, ask ? 'Care numere sunt iraționale?' : 'Care numere sunt raționale?', ask ? bad : good, ask ? good : bad, { kind: 'irr', ask: ask,
      why: 'Sunt iraționale: ' + bad.join('; ') + '. Au o infinitate de zecimale, fără perioadă. Celelalte se pot scrie ca fracție.', hint: 'Calculează radicalii care se pot calcula. Un număr periodic se scrie ca fracție.' });
  };
  G.irrDec = function (R, lvl) {
    return bins(R, 'Cum se termină partea zecimală? Trage fiecare număr la locul lui.', 'dec3', [['Se termină', 'rațional'], ['Se repetă', 'rațional'], ['Nici, nici', 'irațional']],
      function (b) { return b === 0 ? fd(decN(R, 11, 999, R.int(1, 2))) : b === 1 ? (lvl && R.bool() ? fd(F(R.pick([1, 5, 7, 11, 13]), R.pick([6, 12, 15]))) : perDec(R)) : lvl && R.bool(0.6) ? '√' + nonSq(R, 2, 40) : ruleDec(R); },
      { why: 'Un număr cu zecimale care se termină sau se repetă este rațional. Dacă zecimalele nu se termină și nu au perioadă, numărul este irațional.', hint: 'Caută perioada, scrisă între paranteze.' });
  };
  G.irrRule = function (R, lvl) {
    var a = R.int(1, 9), b; do { b = R.int(0, 9); } while (b === a);
    var per = R.bool(), shown = per ? '0,' + ('' + a + b).repeat(4) + '…' : '0,' + a + b + a + b + b + a + b + b + b + '…';
    var rule = per ? 'grupa ' + a + b + ' se repetă mereu' : 'după fiecare ' + a + ' apare cu un ' + b + ' mai mult';
    return mcS(R, 'Numărul ' + shown + ' continuă după regula: ' + rule + '. Ce fel de număr este?', per ? 'Rațional, are perioada ' + a + b : 'Irațional, nu are perioadă',
      per ? ['Irațional, are o infinitate de zecimale', 'Irațional, nu are perioadă'] : ['Rațional, urmează o regulă', 'Rațional, are perioada ' + a + b],
      { why: per ? 'Aceeași grupă de cifre se repetă, deci numărul este periodic. Orice număr periodic este rațional.' : 'Zecimalele urmează o regulă, dar nicio grupă de cifre nu se repetă la nesfârșit. Numărul este irațional.', hint: 'Există o grupă de cifre care se repetă identic?' });
  };
  G.irrTrue = function (R, lvl) {
    var n = nonSq(R, 2, 30), c = R.int(3, 9);
    var T = ['√' + n + ' nu se poate scrie ca fracție', '√' + c * c + ' este număr rațional', '0,(' + c + ') este număr rațional', 'π este număr irațional'];
    var W = ['√' + n + ' este număr rațional', '√' + c * c + ' este număr irațional', '0,(' + c + ') este număr irațional', 'Orice radical este număr irațional', 'Un număr irațional are zecimale care se repetă'];
    return mcS(R, 'Care afirmație este adevărată?', R.pick(T), R.shuffle(W), { why: n + ' nu este pătrat perfect, deci √' + n + ' este irațional. √' + c * c + ' = ' + c + ' este rațional, iar 0,(' + c + ') este periodic, deci tot rațional. Numărul π are o infinitate de zecimale fără perioadă.', hint: 'Irațional înseamnă că nu se poate scrie ca fracție.' });
  };

  /* ================= 5.2 Radicalul: rațional sau irațional ================= */
  G.rootBins = function (R, lvl) {
    return bins(R, 'Trage fiecare radical la locul lui.', 'root3', [['Natural'], ['Rațional', 'dar nu natural'], ['Irațional']],
      function (b) { var c = R.int(2, tier(lvl, 10, 13, 16)); if (b === 0) return '√' + c * c; if (b === 2) return R.bool(lvl ? 0.7 : 1) ? '√' + nonSq(R, 2, 90) : '√' + fd(decN(R, 1, 8, 1)); if (R.bool()) { var d; do { d = R.int(2, 9); } while (gcd(c, d) !== 1); return '√[' + fr(c * c, d * d) + ']'; } while (c % 10 === 0) c++; return '√' + fd(F(c * c, 100)); },
      { why: 'Dacă sub radical este pătratul unui număr rațional, rezultatul este rațional: √[{4/9}] = {2/3}, √0,25 = 0,5. Altfel, radicalul este irațional.', hint: 'Este numărul de sub radical un pătrat? Verifică și √0,4: cine la pătrat dă 0,4?' });
  };
  G.ratProd = function (R, lvl) {
    var p = R.pick([[2, 3, 2], [3, 2, 3], [2, 5, 5], [3, 3, 1], [5, 2, 3], [2, 4, 3]]), n = p[0], k = p[1], a = n, b = n * k * k, v = n * k, m = nonSq(R, 5, 30);
    var good = R.pick(tier(lvl, [['(√' + m + ')^2', m]], [['(√' + m + ')^2', m], ['√[' + fr(b, a) + ']', k]], [['√[' + a + ' · ' + b + ']', v], ['√[' + fr(b, a) + ']', k]]));
    return mcS(R, 'Care număr este rațional?', good[0], R.shuffle(['√' + nonSq(R, 40, 60), '√[2 · ' + R.pick([5, 7, 3, 11]) + ']', '√[' + fr(R.pick([3, 5, 7]), 4) + ']', '2 · √' + nonSq(R, 2, 20)]),
      { kind: 'onlyrat', sameValueOk: true, why: good[0] + ' = ' + good[1] + '. La celelalte, sub radical nu rămâne un pătrat.', hint: 'Fă întâi calculele simple.' });
  };
  G.irrBetween = function (R, lvl) {
    var k = R.int(tier(lvl, 2, 4, 7), tier(lvl, 5, 9, 13)), n = R.int(k * k + 1, (k + 1) * (k + 1) - 1), far;
    do { far = nonSq(R, 2, 200); } while (fl(far) === k);
    return mcS(R, 'Care este un număr irațional cuprins între ' + k + ' și ' + (k + 1) + '?', '√' + n, ['√' + far, k + ',5', '√' + (k + 1) * (k + 1), fd(F(3 * k + 1, 3))].slice(0, 4),
      { kind: 'irrBetween', lo: k, sameValueOk: true, why: k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ', deci ' + k + ' < √' + n + ' < ' + (k + 1) + '. Cum ' + n + ' nu este pătrat perfect, √' + n + ' este irațional. ' + k + ',5 este între ele, dar este rațional.', hint: 'Numărul de sub radical trebuie să fie între ' + k * k + ' și ' + (k + 1) * (k + 1) + '.' });
  };
  G.irrCount = function (R, lvl) {
    var n = R.int(tier(lvl, 5, 11, 25), tier(lvl, 12, 26, 60)), s = fl(n);
    return { t: 'num', kind: 'irrcount', n: n, q: 'Câte dintre numerele √1, √2, √3, …, √' + n + ' sunt iraționale?', a: F(n - s), form: 'int',
      why: 'Raționale sunt doar radicalii din pătrate perfecte. Până la ' + n + ' sunt ' + PM.pl(s, 'pătrat perfect', 'pătrate perfecte') + ', ultimul fiind ' + s * s + '. Rămân ' + n + ' − ' + s + ' = ' + (n - s) + ' numere iraționale.', hint: 'Numără întâi pătratele perfecte de la 1 la ' + n + '.' };
  };
  G.binsRootLoc = G.binsBetween;

  /* ================= 5.3 Mulțimea numerelor reale ================= */
  G.realBins = function (R, lvl) {
    return bins(R, 'Toate sunt numere reale. Trage-le la locul lor.', 'real', [['ℤ', 'întregi'], ['ℚ', 'dar nu întregi'], ['I', 'iraționale']],
      function (b) { var c = R.int(2, 11); if (b === 0) return R.pick([I(-c), '−√' + c * c, '√' + c * c, String(c * 3), lvl ? fr(c * 3, 3) : '0']); if (b === 1) return R.pick([fs(PM.neg(frac(R, 9, 9))), perDec(R), fd(decN(R, 11, 79, 1)), '√' + fd(F(c * c % 100 ? 49 : 9, 100))]); return R.pick(['√' + nonSq(R, 2, 50), '−√' + nonSq(R, 2, 50), lvl ? 'π' : '√' + nonSq(R, 2, 20)]); },
      { why: 'Orice număr real este fie rațional, fie irațional. Calculăm întâi: √49 = 7 este întreg, √0,49 = 0,7 este rațional, √7 este irațional.', hint: 'Calculează întâi radicalii și fracțiile care se pot simplifica.' });
  };
  G.realIn = function (R, lvl) {
    var c = R.int(2, 12), x = R.pick(tier(lvl, [[String(c), 0], [I(-c), 1], [fd(decN(R, 11, 89, 1)), 2], ['√' + nonSq(R, 2, 40), 3]], [['√' + c * c, 0], ['−√' + c * c, 1], [perDec(R), 2], ['−√' + nonSq(R, 2, 40), 3]], [[fr(c * 4, 4), 0], ['−√' + c * c, 1], ['√[' + fr(1, c * c) + ']', 2], ['π', 3], ['√[' + (c * c + 1) + ']', 3]]));
    var sets = ['ℕ', 'ℤ', 'ℚ', 'I', 'ℝ'], ans = x[1] === 3 ? [3, 4] : [0, 1, 2].filter(function (i) { return i >= x[1]; }).concat([4]);
    return { t: 'multi', kind: 'insets', num: x[0], q: 'Cărora dintre aceste mulțimi le aparține numărul ' + x[0] + '?', opts: sets, ans: ans,
      why: x[0] + ' este număr ' + ['natural, deci și întreg, rațional și real', 'întreg negativ, deci și rațional, și real', 'rațional, dar nu întreg; este și real', 'irațional, deci real, dar nu rațional'][x[1]] + '.', hint: 'Găsește cea mai mică mulțime, apoi pe cele care o cuprind.' };
  };
  G.realIncl = function (R, lvl) {
    var T = tier(lvl, ['ℕ ⊂ ℝ', 'ℚ ⊂ ℝ', 'ℤ ⊂ ℚ'], ['I ⊂ ℝ', 'ℚ ∪ I = ℝ', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'], ['ℚ ∩ I = ∅', 'ℝ \\ ℚ = I', 'ℕ ∪ ℤ = ℤ', 'ℤ ∩ ℕ = ℕ', 'ℝ \\ I = ℚ']);
    var W = tier(lvl, ['ℝ ⊂ ℚ', 'ℚ ⊂ ℤ', 'ℝ ⊂ ℕ', 'ℤ ⊂ ℕ'], ['ℚ ⊂ I', 'I ⊂ ℚ', 'ℝ ⊂ ℚ', 'ℚ ∪ ℤ = ℝ'], ['ℚ ∩ I = ℝ', 'ℝ \\ ℚ = ℤ', 'ℕ ∪ ℤ = ℕ', 'ℤ ∩ ℕ = ℤ', 'I ⊂ ℚ']);
    return mcS(R, 'Care scriere este adevărată?', R.pick(T), R.shuffle(W), { why: 'Numerele naturale sunt și întregi, cele întregi sunt și raționale, cele raționale sunt și reale: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Un număr real este ori rațional, ori irațional, niciodată amândouă.', hint: 'Gândește-te la desenul cu mulțimi.' });
  };
  G.realSign = function (R, lvl) {
    return bins(R, 'Ce semn are fiecare număr?', 'sign', [['ℝ*_−', 'strict negative'], ['0', 'nici, nici'], ['ℝ*_+', 'strict pozitive']],
      function (b) { var c = R.int(2, 9), n = nonSq(R, 2, 30); if (b === 1) return R.pick(['√0', '0 · √' + n, '√' + n + ' − √' + n, '√' + c * c + ' − ' + c]); if (b === 0) return R.pick(['−√' + n, '−' + c + '^2', lvl ? '1 − √' + n : I(-c), '0 − √' + n]); return R.pick(['√' + n, '(−' + c + ')^2', lvl ? '√' + n + ' − 1' : '√' + c * c, '(−√' + n + ')^2']); },
      { why: 'Mulțimea ℝ*_+ are numerele mai mari decât 0, iar ℝ*_− pe cele mai mici decât 0. Atenție: (−3)^2 = 9, dar −3^2 = −9.', hint: 'Calculează sau compară cu 0.' });
  };
  G.realNote = function (R) {
    var all = [['ℝ', 'toate numerele reale'], ['ℝ*', 'fără 0'], ['ℝ_+', 'mai mari sau egale cu 0'], ['ℝ_−', 'mai mici sau egale cu 0'], ['ℝ*_+', 'strict mai mari decât 0'], ['ℝ*_−', 'strict mai mici decât 0']];
    return { t: 'match', q: 'Ce numere reale cuprinde fiecare mulțime?', pairs: R.shuffle(all).slice(0, 4), why: 'Semnul de jos arată ce numere păstrăm, iar steluța arată că îl scoatem pe 0.', hint: 'Steluța înseamnă „fără 0”.' };
  };

  /* ================= 5.4 Numere reale pe axă ================= */
  var LET = ['A', 'B', 'C', 'D'];
  G.axWhich = function (R, lvl) {
    var neg = lvl > 0, used = {}, ns = [], g = 0;
    while (ns.length < 4 && g++ < 500) { var n = nonSq(R, 2, 35), s = neg && R.bool() ? -1 : 1, k = s * Math.sqrt(n); if (ns.some(function (x) { return Math.abs(x.v - k) < 0.75; })) continue; ns.push({ n: n, s: s, v: k }); }
    ns.sort(function (a, b) { return a.v - b.v; });
    var i = R.int(0, 3), t = ns[i], kf = fl(t.n), nm = (t.s < 0 ? '−' : '') + '√' + t.n;
    return { t: 'mc', fixed: true, q: 'Ce punct îl arată pe ' + nm + '?', opts: LET, a: i, vis: { k: 'axis', min: neg ? -6 : 0, max: 6, sub: 1, pts: ns.map(function (x, j) { return { v: F(Math.round(x.v * 100), 100), l: LET[j] }; }) }, kind: 'axwhich', num: nm,
      why: kf * kf + ' < ' + t.n + ' < ' + (kf + 1) * (kf + 1) + ', deci √' + t.n + ' este între ' + kf + ' și ' + (kf + 1) + (t.s < 0 ? ', iar −√' + t.n + ' între −' + (kf + 1) + ' și −' + kf : '') + '. Este punctul ' + LET[i] + '.', hint: 'Între ce numere întregi vecine se află?' };
  };
  G.axBetween = function (R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 40, 90, 150)), k = fl(n), o = function (a, b) { return 'între ' + I(a) + ' și ' + I(b); };
    return mcS(R, 'Între ce numere întregi consecutive se află −√' + n + '?', o(-k - 1, -k), [o(k, k + 1), o(-k, -k + 1), o(-k - 2, -k - 1)],
      { why: k + ' < √' + n + ' < ' + (k + 1) + '. Pentru opuse ordinea se schimbă: −' + (k + 1) + ' < −√' + n + ' < −' + k + '.', hint: 'Găsește întâi între ce numere se află √' + n + ', apoi mergi în oglindă față de 0.' });
  };
  G.oppReal = function (R, lvl) {
    var n = nonSq(R, 2, 30), a = R.int(1, 9), k = lvl === 0 ? R.int(0, 1) : R.int(1, 3), x, good, bad;
    if (k === 0) { x = '√' + n; good = '−√' + n; bad = ['√' + n, '{1/√' + n + '}', String(n)]; }
    else if (k === 1) { x = '−√' + n; good = '√' + n; bad = ['−√' + n, String(-n).replace('-', '−'), '{1/√' + n + '}']; }
    else if (k === 2) { x = a + ' − √' + n; good = '√' + n + ' − ' + a; bad = [a + ' + √' + n, '−' + a + ' − √' + n, '−' + a + ' · √' + n]; }
    else { x = a + ' + √' + n; good = '−' + a + ' − √' + n; bad = [a + ' − √' + n, '√' + n + ' − ' + a, '−' + a + ' + 2 · √' + n]; }
    return mcS(R, 'Care este opusul numărului ' + x + '?', good, bad, { kind: 'eqv', val: '0 − (' + x + ')', why: 'Suma dintre un număr și opusul lui este 0. ' + (k > 1 ? 'Schimbăm semnul fiecărui termen: ' : 'Schimbăm semnul: ') + '−(' + x + ') = ' + good + '.', hint: 'Ce număr adunăm la ' + x + ' ca să obținem 0?' });
  };
  G.oppDist = function (R, lvl) {
    if (lvl === 2 && R.bool()) { var d = R.int(3, 12) * 2 + R.int(0, 1); return { t: 'two', q: 'Două numere opuse sunt la distanța ' + d + ' unul de altul pe axă. Care sunt ele?', eq: '|x| = ' + fd(F(d, 2)), a: [F(d, 2), F(-d, 2)], dec: true, why: 'Numerele opuse sunt la aceeași distanță de 0, deci fiecare este la ' + d + ' : 2 = ' + fd(F(d, 2)) + ' de 0.', hint: '0 este exact la mijlocul dintre ele.' }; }
    var f = lvl === 0 ? F(R.int(2, 15)) : decN(R, 11, 99, 1);
    return { t: 'num', kind: 'dist2', of: f, q: 'Ce distanță este pe axă între ' + fd(f) + ' și opusul lui?', a: PM.mul(f, F(2)), form: 'dec', why: fd(f) + ' și −' + fd(f) + ' sunt la distanța ' + fd(f) + ' de 0, de o parte și de alta. În total: ' + fd(f) + ' + ' + fd(f) + ' = ' + fd(PM.mul(f, F(2))) + '.', hint: 'Mergi de la un număr la 0, apoi de la 0 la celălalt.' };
  };

  /* ================= 6.1 Modulul ca distanță ================= */
  G.modAxis = function (R, lvl) {
    var v = tier(lvl, F(R.int(2, 7)), F(R.pick([3, 5, 7, 9, 11, 13]), 2), F(R.pick([5, 7, 9, 11, 13, 15, 17]), 4)), neg = R.bool(0.7), sub = v.d, mx = sub === 1 ? 8 : sub === 2 ? 7 : 5;
    return { t: 'axis', q: 'Așază numărul ' + (neg ? 'negativ' : 'pozitiv') + ' care are modulul ' + fd(v) + '.', min: -mx, max: mx, sub: sub, target: neg ? PM.neg(v) : v,
      why: 'Modulul este distanța până la 0. La distanța ' + fd(v) + ' de 0 sunt două numere: ' + fd(v) + ' și −' + fd(v) + '. Cel ' + (neg ? 'negativ este −' : 'pozitiv este ') + fd(v) + '.', hint: 'Pornește din 0 și mergi ' + fd(v) + (neg ? ' spre stânga.' : ' spre dreapta.') };
  };
  G.modNum = function (R, lvl) {
    var f = lvl === 0 ? F(R.int(2, 30)) : R.bool() ? decN(R, 11, 99, 1) : frac(R, 9, 9), w = f.d === 1 || f.d === 10 || f.d === 5 || f.d === 2 ? fd : fs, k = R.int(0, lvl === 0 ? 1 : 3), eq, a, why;
    if (k === 0) { eq = '|−' + w(f) + '|'; a = f; why = 'Numărul este negativ, deci modulul este opusul lui: ' + eq + ' = ' + w(f) + '.'; }
    else if (k === 1) { eq = '|' + w(f) + '|'; a = f; why = 'Numărul este pozitiv, deci modulul este chiar el: ' + eq + ' = ' + w(f) + '.'; }
    else if (k === 2) { eq = '−|−' + w(f) + '|'; a = PM.neg(f); why = 'Întâi modulul: |−' + w(f) + '| = ' + w(f) + '. Apoi punem minusul din față: rezultatul este −' + w(f) + '.'; }
    else { var c = R.int(2, 12), d = R.int(c + 1, 20); eq = '|' + c + ' − ' + d + '|'; a = F(d - c); why = 'Calculăm întâi ce este între bare: ' + c + ' − ' + d + ' = −' + (d - c) + '. Apoi |−' + (d - c) + '| = ' + (d - c) + '.'; }
    return { t: 'num', q: R.pick(['Calculează.', 'Cât este?']), eq: eq, a: a, form: a.d === 1 ? 'int' : w === fd ? 'dec' : 'frac', why: why, hint: k === 2 ? 'Minusul din față rămâne în afara modulului.' : 'La ce distanță de 0 se află numărul?' };
  };
  G.modMatch = function (R, lvl) {
    var vs = some(R, function () { return lvl === 0 ? F(R.int(1, 12)) : R.bool() ? decN(R, 11, 89, 1) : F(R.int(2, 15)); }, 4, fd);
    return { t: 'match', q: 'Unește fiecare modul cu valoarea lui.', pairs: vs.map(function (v, i) { return [(lvl === 2 && i === 0 ? '√[(−' + fd(v) + ')^2]' : '|' + (i % 3 === 1 ? '' : '−') + fd(v) + '|'), fd(v)]; }), why: 'Modulul unui număr este distanța lui până la 0, deci nu este niciodată negativ.' + (lvl === 2 ? ' La fel, √[(−3)^2] = √9 = 3.' : ''), hint: 'Rezultatul este același număr, fără minus.' };
  };
  G.modTwo = function (R, lvl) {
    var f = lvl === 0 ? F(R.int(2, 20)) : lvl === 1 ? decN(R, 11, 99, 1) : frac(R, 9, 9), dec = lvl < 2, w = dec ? fd : fs;
    return { t: 'two', q: R.pick(['Ce numere au modulul ' + w(f) + '?', 'Care numere sunt la distanța ' + w(f) + ' de 0?']), eq: '|x| = ' + w(f), a: [f, PM.neg(f)], dec: dec, why: 'La distanța ' + w(f) + ' de 0 sunt două numere, de o parte și de alta: ' + w(f) + ' și −' + w(f) + '.', hint: 'Caută pe axă și în stânga, și în dreapta lui 0.' };
  };
  G.modTrue = function (R, lvl) {
    var a = R.int(2, 15), n = nonSq(R, 2, 30), T = ['|−' + a + '| = ' + a, '−|' + a + '| = −' + a, '|−√' + n + '| = √' + n], W = ['|−' + a + '| = −' + a, '|' + a + '| = −' + a, '−|−' + a + '| = ' + a, '|−√' + n + '| = −√' + n];
    return mcS(R, 'Care egalitate este adevărată?', R.pick(lvl === 0 ? T.slice(0, 1) : T), R.shuffle(W), { kind: 'eqs', why: 'Un modul nu este niciodată negativ: |−' + a + '| = ' + a + ' și |−√' + n + '| = √' + n + '. Minusul din fața modulului rămâne: −|' + a + '| = −' + a + '.', hint: 'Poate fi o distanță negativă?' });
  };

  /* ================= 6.2 Modulul fără bare ================= */
  /* a − √n cu semn cunoscut; întoarce scrierea, semnul și scrierea fără bare */
  function diff(R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 20, 50, 90)), k = fl(n), a = R.bool() ? k - R.int(0, Math.min(1, k - 1)) : k + 1 + R.int(0, 1), first = R.bool(), neg = (a < Math.sqrt(n)) === first;
    var x = first ? a + ' − √' + n : '√' + n + ' − ' + a, y = first ? '√' + n + ' − ' + a : a + ' − √' + n;
    return { n: n, a: a, x: x, y: y, neg: neg, big: a > Math.sqrt(n) ? a + ' > √' + n : a + ' < √' + n, why: a + ' = √' + a * a + (a > Math.sqrt(n) ? ', iar ' + a * a + ' > ' : ', iar ' + a * a + ' < ') + n };
  }
  G.signDiff = function (R, lvl) {
    var d = diff(R, lvl);
    return cmp3('Ce semn are diferența? Compar-o cu 0.', d.x + ' ▢ 0', d.neg ? 0 : 2, d.why + ', deci ' + d.big + '. ' + (d.neg ? 'Scădem un număr mai mare dintr-unul mai mic: rezultatul este negativ.' : 'Scădem un număr mai mic dintr-unul mai mare: rezultatul este pozitiv.'), 'Care este mai mare, ' + d.a + ' sau √' + d.n + '?');
  };
  G.modExp = function (R, lvl) {
    var d = diff(R, lvl), good = d.neg ? d.y : d.x, sum = d.a + ' + √' + d.n;
    return mcS(R, 'Cum scriem |' + d.x + '| fără bare?', good, [d.neg ? d.x : d.y, sum, '−' + d.a + ' − √' + d.n], { kind: 'eqv', val: '|' + d.x + '|', why: d.big + ', deci ' + d.x + (d.neg ? ' este negativ. Modulul este opusul lui: ' + d.y + '.' : ' este pozitiv. Modulul este chiar el: ' + d.x + '.'), hint: 'Află întâi semnul numărului dintre bare.' });
  };
  G.modSteps = function (R, lvl) {
    var d; do { d = diff(R, lvl); } while (!d.neg);
    return { t: 'order', q: 'Pune în ordine pașii: scriem |' + d.x + '| fără bare.', tiles: ['Comparăm: ' + d.big, 'Diferența este negativă', 'Modulul este opusul ei', 'Rezultat: ' + d.y], why: 'Întâi aflăm semnul diferenței, abia apoi scoatem barele: |' + d.x + '| = ' + d.y + '.', hint: 'Ce trebuie să știm înainte de a scoate barele?' };
  };
  G.modBug = function (R, lvl) {
    var d; do { d = diff(R, lvl); } while (!d.neg);
    var c = R.int(1, 9);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['|' + d.x + '| + ' + c, d.big, '|' + d.x + '| = ' + d.x, 'Rezultat: ' + d.x + ' + ' + c], bad: 2, why: 'Diferența ' + d.x + ' este negativă, iar un modul nu poate fi negativ. Corect: |' + d.x + '| = ' + d.y + '.', hint: 'Ce semn are ' + d.x + '?' };
  };
  G.modSum = function (R, lvl) {
    var d = diff(R, lvl), t = d.neg ? d.y : d.x, plusRoot = /^√/.test(t), e = '|' + d.x + '| ' + (plusRoot ? '− √' : '+ √') + d.n, v = plusRoot ? -d.a : d.a, c = lvl === 2 ? R.int(2, 9) : 0;
    if (c) { e += ' + ' + c; v += c; }
    return { t: 'num', q: R.pick(['Calculează.', 'Scoate barele, apoi calculează.']), eq: e, a: F(v), form: 'int', why: '|' + d.x + '| = ' + t + ', pentru că ' + d.big + '. Termenii cu √' + d.n + ' se anulează și rămâne ' + I(v) + '.', hint: 'Scrie întâi modulul fără bare.' };
  };

  /* ================= 6.3 Proprietățile modulului ================= */
  G.modOps = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 12), k = R.int(0, lvl === 0 ? 1 : 3), eq, v, why;
    if (k === 0) { eq = '|−' + a + '| · |' + b + '|'; v = a * b; why = eq + ' = ' + a + ' · ' + b + ' = ' + v + '.'; }
    else if (k === 1) { eq = '|−' + a + '| + |−' + c + '|'; v = a + c; why = eq + ' = ' + a + ' + ' + c + ' = ' + v + '.'; }
    else if (k === 2) { eq = '|−' + a + '| · |−' + b + '| − |−' + c + '|'; v = a * b - c; why = 'Scriem fiecare modul: ' + a + ' · ' + b + ' − ' + c + ' = ' + I(v) + '.'; }
    else { eq = '|−' + a * b + '| : |−' + a + '| − |' + c + '|'; v = b - c; why = 'Scriem fiecare modul: ' + a * b + ' : ' + a + ' − ' + c + ' = ' + I(v) + '.'; }
    return { t: 'num', q: 'Calculează.', eq: eq, a: F(v), form: 'int', why: why, hint: 'Înlocuiește fiecare modul cu valoarea lui, apoi calculează.' };
  };
  G.modProp = function (R, lvl) {
    var a = R.int(2, 9), b; do { b = R.int(2, 9); } while (b === a);
    var T = ['|−' + a + ' · ' + b + '| = |−' + a + '| · |' + b + '|', '|−' + a + '|^2 = (−' + a + ')^2', '|{−' + a + '/' + b + '}| = {|−' + a + '|/|' + b + '|}'];
    var W = ['|−' + a + ' + ' + b + '| = |−' + a + '| + |' + b + '|', '|−' + a + ' · ' + b + '| = −' + a * b, '|−' + a + '|^2 = −' + a * a, '|' + a + ' − ' + b + '| = |' + a + '| + |−' + b + '|'];
    return mcS(R, 'Care egalitate este adevărată?', T[lvl === 0 ? 0 : R.int(0, 2)], R.shuffle(W), { kind: 'eqs', why: 'Modulul unui produs este produsul modulelor, iar modulul unui cât este câtul modulelor. La sumă nu merge: |−' + a + ' + ' + b + '| = ' + Math.abs(b - a) + ', iar |−' + a + '| + |' + b + '| = ' + (a + b) + '.', hint: 'Calculează ambele părți.' });
  };
  G.modRootMc = function (R, lvl) {
    if (lvl === 0) { var c = R.int(3, 19); return mcS(R, 'Cât este √[(−' + c + ')^2]?', String(c), ['−' + c, String(c * c), '−' + c * c], { why: '√[(−' + c + ')^2] = |−' + c + '| = ' + c + '. Radicalul nu este niciodată negativ.', hint: 'Rădăcina din a^2 este |a|, nu a.' }); }
    var d = diff(R, lvl - 1), good = d.neg ? d.y : d.x;
    return mcS(R, 'Cu cât este egal √[(' + d.x + ')^2]?', good, [d.neg ? d.x : d.y, d.a + ' + √' + d.n, '−' + d.a + ' − √' + d.n], { kind: 'eqv', val: '√[(' + d.x + ')^2]', why: '√[a^2] = |a|, deci căutăm |' + d.x + '|. Cum ' + d.big + ', rezultatul este ' + good + '.', hint: 'Rădăcina din a^2 este |a|. Ce semn are ' + d.x + '?' });
  };
  G.modCmp = function (R, lvl) {
    var a = R.int(2, 9) * R.sign(), b = R.int(1, 9) * R.sign(), k = lvl === 0 ? 0 : R.int(0, 2), l, r, lv, rv;
    if (k === 0) { l = '|' + I(a) + '|'; r = '|' + I(b) + '|'; lv = Math.abs(a); rv = Math.abs(b); }
    else if (k === 1) { l = '|' + I(a) + ' + ' + P(b) + '|'; r = '|' + I(a) + '| + |' + I(b) + '|'; lv = Math.abs(a + b); rv = Math.abs(a) + Math.abs(b); }
    else { l = '|' + I(a) + ' · ' + P(b) + '|'; r = '|' + I(a) + '| · |' + I(b) + '|'; lv = rv = Math.abs(a * b); }
    return cmp3('Ce semn punem?', l + ' ▢ ' + r, bigCmp(lv - rv), 'În stânga avem ' + lv + ', iar în dreapta ' + rv + '. ' + lv + ' ' + cmpOpts[bigCmp(lv - rv)] + ' ' + rv + '.', 'Calculează fiecare parte separat.');
  };

  /* ================= 6.4 Ecuații cu modul ================= */
  G.modEq = function (R, lvl) {
    var s = lvl === 2 && R.bool() ? decN(R, 11, 79, 1) : F(R.int(2, 12)), w = fd(s), c = R.int(2, 6), b = R.int(1, 15), eq, how;
    if (lvl === 0) { eq = '|x| + ' + b + ' = ' + fd(PM.add(s, F(b))); how = '|x| = ' + fd(PM.add(s, F(b))) + ' − ' + b + ' = ' + w; }
    else if (lvl === 1) { eq = c + ' · |x| = ' + fd(PM.mul(s, F(c))); how = '|x| = ' + fd(PM.mul(s, F(c))) + ' : ' + c + ' = ' + w; }
    else { var t = PM.sub(PM.mul(s, F(c)), F(b)); eq = c + ' · |x| − ' + b + ' = ' + fd(t); how = c + ' · |x| = ' + fd(PM.mul(s, F(c))) + ', deci |x| = ' + w; }
    return { t: 'two', q: 'Rezolvă ecuația.', eq: eq, a: [s, PM.neg(s)], dec: true, why: how + '. La distanța ' + w + ' de 0 sunt numerele ' + w + ' și −' + w + '.', hint: 'Află întâi cât este |x|.' };
  };
  G.modEqCount = function (R, lvl) {
    var c = R.int(1, 15), k = R.int(0, 2), b = R.int(2, 12), eq, v;   /* v = valoarea lui |x| */
    v = k === 0 ? -c : k === 1 ? 0 : c;
    eq = lvl === 0 ? '|x| = ' + I(v) : R.bool() ? '|x| + ' + b + ' = ' + I(v + b) : b + ' − |x| = ' + I(b - v);
    return { t: 'mc', fixed: true, kind: 'modcount', q: 'Câte soluții are ecuația?', eq: eq, opts: ['Niciuna', 'Una', 'Două'], a: k, why: (lvl ? 'Obținem |x| = ' + I(v) + '. ' : '') + (k === 0 ? 'Un modul nu poate fi negativ, deci nu există soluții.' : k === 1 ? 'Doar numărul 0 are modulul 0.' : 'La distanța ' + c + ' de 0 sunt două numere, ' + c + ' și −' + c + '.'), hint: 'Află cât este |x|. Este negativ, 0 sau pozitiv?' };
  };
  G.modEqBins = function (R, lvl) {
    return bins(R, 'Câte soluții are fiecare ecuație?', 'eqmod', [['Două'], ['Una'], ['Niciuna']],
      function (b, i) { var c = R.int(1, 12), d = R.int(1, 9), v = b === 0 ? c : b === 1 ? 0 : -c; if (lvl > 0 && R.bool() || (b === 1 && i === 1)) return '|x| + ' + d + ' = ' + I(v + d); return b === 1 && lvl > 0 ? d + ' · |x| = 0' : '|x| = ' + I(v); },
      { why: 'Dacă |x| este egal cu un număr pozitiv, sunt două soluții. Dacă |x| = 0, este una singură. Dacă |x| ar fi negativ, nu este niciuna.', hint: 'Modulul este o distanță.' });
  };
  G.modShift = function (R, lvl) {
    var c = R.int(1, 9), r; do { r = R.int(1, 9); } while (r === c && lvl < 2); var plus = lvl === 2 && R.bool(), m = plus ? -c : c;
    return { t: 'two', q: 'Rezolvă ecuația.', eq: '|x ' + (plus ? '+ ' : '− ') + c + '| = ' + r, a: [F(m + r), F(m - r)], why: 'Numărul dintre bare este ' + r + ' sau −' + r + '. Dacă x ' + (plus ? '+ ' : '− ') + c + ' = ' + r + ', atunci x = ' + I(m + r) + '. Dacă x ' + (plus ? '+ ' : '− ') + c + ' = −' + r + ', atunci x = ' + I(m - r) + '.', hint: 'Ce valori poate avea numărul dintre bare?' };
  };
  G.modLess = function (R, lvl) {
    var c = R.int(2, 6), eqToo = lvl > 0 && R.bool(), sgn = eqToo ? '≤' : '<', pool = R.shuffle(uniqN([-c - 1, -c, -c + 1, -1, 0, 1, c - 1, c, c + 2])).slice(0, 5), good = [], bad = [];
    pool.forEach(function (x) { (eqToo ? Math.abs(x) <= c : Math.abs(x) < c) ? good.push(I(x)) : bad.push(I(x)); });
    if (!good.length || !bad.length) return G.modLess(R, lvl);
    return multi(R, 'Care numere x verifică relația |x| ' + sgn + ' ' + c + '?', good, bad, { kind: 'modless', lim: c, eqToo: eqToo, why: 'Căutăm numerele aflate la distanță ' + (eqToo ? 'cel mult ' : 'mai mică decât ') + c + ' de 0. ' + (eqToo ? 'Și ' + c + ', și −' + c + ' sunt bune.' : c + ' și −' + c + ' nu sunt bune, pentru că distanța lor este exact ' + c + '.'), hint: 'Cât de departe de 0 este fiecare număr?' });
  };
  function uniqN(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  /* ================= 7.1 Compararea numerelor reale ================= */
  G.cmpReal = function (R, lvl) {
    var n = nonSq(R, 2, 60), k = fl(n), neg = lvl > 0 && R.bool(0.65), a, as, v;
    if (R.bool(0.2)) { v = R.int(2, 11); a = v; as = String(v); n = v * v; } else if (lvl === 2) { v = Math.round(Math.sqrt(n) * 10) + R.pick([-3, -2, 2, 3]); if (v % 10 === 0) v++; as = fd(F(v, 10)); a = v / 10; } else { a = R.bool() ? k : k + 1; as = String(a); }
    var c = bigCmp(a - Math.sqrt(n)), cc = neg ? 2 - c : c, sq = fd(PM.mul(PM.parseAnswer(as).f, PM.parseAnswer(as).f)), s = neg ? '−' : '';
    return cmp3('Ce semn punem?', s + as + ' ▢ ' + s + '√' + n, cc, as + ' = √' + sq + ', iar ' + sq + ' ' + cmpOpts[c] + ' ' + n + ', deci ' + as + ' ' + cmpOpts[c] + ' √' + n + '. ' + (neg && c !== 1 ? 'La numerele negative ordinea se schimbă: −' + as + ' ' + cmpOpts[cc] + ' −√' + n + '.' : ''), neg ? 'Dintre două numere negative, mai mic este cel cu modulul mai mare.' : 'Scrie numărul ' + as + ' ca radical.');
  };
  G.cmpWhy = function (R, lvl) {
    var a = nonSq(R, 2, 30), b; do { b = nonSq(R, 2, 60); } while (b <= a); var c = R.int(1, 9);
    if (R.bool()) return mcS(R, 'De ce −√' + b + ' < −√' + a + '?', 'Pentru că |−√' + b + '| > |−√' + a + '|', ['Pentru că |−√' + b + '| < |−√' + a + '|', 'Pentru că −' + b + ' > −' + a, 'Pentru că √' + b + ' < √' + a], { why: 'Dintre două numere negative, mai mic este cel mai departe de 0, adică cel cu modulul mai mare: √' + b + ' > √' + a + '.', hint: 'Care dintre ele este mai departe de 0?' });
    return mcS(R, 'De ce −√' + b + ' < ' + c + '?', 'Un număr negativ este mai mic decât unul pozitiv', ['√' + b + ' este mai mic decât ' + c, 'Orice radical este negativ', '−√' + b + ' nu există'], { why: '−√' + b + ' este la stânga lui 0, iar ' + c + ' este la dreapta. Nu mai comparăm și modulele.', hint: 'De ce parte a lui 0 se află fiecare?' });
  };
  G.binsCmpNeg = function (R, lvl) {
    var n = -R.int(2, 6), s = n * n;
    return bins(R, 'Compară fiecare număr cu ' + I(n) + '.', 'cmp', [['Mai mici'], ['Egale'], ['Mai mari']],
      function (b, i) { if (b === 1) return i ? '−√' + s : R.pick(['−|' + I(n) + '|', fr(I(n * 3), 3).replace('{−', '−{')]); if (b === 0) return R.pick(['−√' + R.int(s + 1, s + 9), I(n - R.int(1, 5)), '−' + -n + ',' + R.int(1, 9)]); return R.pick(['−√' + R.int(Math.max(2, s - 3), s - 1), String(R.int(0, 4)), '√' + nonSq(R, 2, 30), '−' + (-n - 1) + ',' + R.int(1, 9)]); },
      { n: n, why: I(n) + ' = −√' + s + '. Mai mici sunt numerele aflate la stânga lui ' + I(n) + ' pe axă: negative, cu modulul mai mare decât ' + -n + '.', hint: 'Imaginează-ți axa: ce este la stânga lui ' + I(n) + '?' });
  };
  G.cmpTrue = function (R, lvl) {
    var n = nonSq(R, 3, 40), k = fl(n), c = R.int(1, 5);
    var T = ['−' + (k + 1) + ' < −√' + n, '−√' + n + ' < −' + k, '−√' + n + ' < ' + c], W = ['−√' + n + ' < −' + (k + 1), '−' + k + ' < −√' + n, c + ' < −√' + n, '√' + n + ' < ' + k];
    return mcS(R, 'Care inegalitate este adevărată?', R.pick(T), R.shuffle(W), { kind: 'ineqs', why: k + ' < √' + n + ' < ' + (k + 1) + ', deci pentru opuse: −' + (k + 1) + ' < −√' + n + ' < −' + k + '. Orice număr negativ este mai mic decât unul pozitiv.', hint: 'Găsește întâi locul lui √' + n + ' pe axă.' });
  };

  /* ================= 7.2 Ordonarea și semnul diferenței ================= */
  G.rankReal = function (R, lvl) {
    var L = some(R, function (i) { var n = nonSq(R, 2, 40), s = i % 2 ? -1 : 1, k = R.int(0, 2); return k === 0 ? { t: (s < 0 ? '−' : '') + '√' + n, v: s * Math.sqrt(n) } : k === 1 && lvl ? (function (f) { return { t: (s < 0 ? '−' : '') + fd(f), v: s * PM.val(f) }; })(decN(R, 11, 69, 1)) : (function (c) { return { t: I(s * c), v: s * c }; })(R.int(1, 7)); }, 12, function (x) { return x.t; });
    var o = []; L.forEach(function (x) { if (o.length < (lvl === 0 ? 4 : 5) && !o.some(function (y) { return Math.abs(y.v - x.v) < 0.12; })) o.push(x); });
    var desc = lvl > 0 && R.bool(0.4); o.sort(function (a, b) { return desc ? b.v - a.v : a.v - b.v; });
    return { t: 'rank', dir: desc ? 'desc' : 'asc', q: desc ? 'Ordonează descrescător, de la cel mai mare.' : 'Ordonează crescător, de la cel mai mic.', tiles: o.map(function (x) { return x.t; }), why: (desc ? 'De la mare la mic: ' : 'De la mic la mare: ') + o.map(function (x) { return x.t; }).join('; ') + '. Numerele negative sunt mai mici decât cele pozitive, iar între ele, mai mic este cel cu modulul mai mare.', hint: 'Separă întâi numerele negative de cele pozitive.' };
  };
  G.diffBins = function (R, lvl) {
    return bins(R, 'Ce semn are fiecare diferență?', 'sign', [['Negativă'], ['Zero'], ['Pozitivă']],
      function (b) { var c = R.int(2, 9); if (b === 1) return R.bool() ? '√' + c * c + ' − ' + c : c + ' − √' + c * c; var d; do { d = diff(R, lvl); } while (d.neg !== (b === 0)); return d.x; },
      { why: 'Dacă primul număr este mai mic decât al doilea, diferența este negativă. De exemplu, 4 = √16 < √17, deci 4 − √17 < 0.', hint: 'Compară cei doi termeni ai fiecărei diferențe.' });
  };
  G.diffBetween = function (R, lvl) {
    var n = nonSq(R, 5, tier(lvl, 40, 90, 140)), k = fl(n);
    return mcS(R, 'Care diferență este pozitivă?', R.pick(['√' + n + ' − ' + k, (k + 1) + ' − √' + n]), R.shuffle([k + ' − √' + n, '√' + n + ' − ' + (k + 1), (k - 1) + ' − √' + n]), { kind: 'onlypos', why: k + ' < √' + n + ' < ' + (k + 1) + '. O diferență este pozitivă când scădem numărul mai mic din cel mai mare.', hint: 'Între ce numere întregi se află √' + n + '?' });
  };
  G.cmpProof = function (R, lvl) {
    var n = nonSq(R, 5, 90), k = fl(n) + 1;
    return { t: 'order', q: 'Pune în ordine pașii: comparăm −' + k + ' cu −√' + n + '.', tiles: ['Scriem ' + k + ' = √' + k * k, k * k + ' > ' + n + ', deci √' + k * k + ' > √' + n, 'Pentru opuse, ordinea se schimbă', '−' + k + ' < −√' + n], why: 'Comparăm întâi modulele, apoi întoarcem semnul, pentru că numerele sunt negative.', hint: 'Începe cu modulele numerelor.' };
  };

  /* ================= 7.3 Mulțimi de numere reale pe axă ================= */
  var set = function (c) { return '⟨x ∈ ℝ ∣ ' + c + '⟩'; };
  /* o mulțime la întâmplare: {a, b, ca, cb, cond} */
  function ivRand(R, kind) {
    var a = R.int(-4, 1), b = R.int(Math.max(a + 2, 1), 5), ca = R.bool(), cb = R.bool();
    if (kind === 'ray') { if (R.bool()) { b = null; cb = false; } else { a = null; ca = false; } }
    return { a: a, b: b, ca: ca, cb: cb, cond: cond(a, b, ca, cb) };
  }
  function cond(a, b, ca, cb) { return a == null ? 'x ' + (cb ? '≤ ' : '< ') + I(b) : b == null ? 'x ' + (ca ? '≥ ' : '> ') + I(a) : I(a) + (ca ? ' ≤ ' : ' < ') + 'x' + (cb ? ' ≤ ' : ' < ') + I(b); }
  var ends = function (s) { var o = []; if (s.a != null) o.push(I(s.a) + (s.ca ? ' este inclus (punct plin)' : ' nu este inclus (punct gol)')); if (s.b != null) o.push(I(s.b) + (s.cb ? ' este inclus (punct plin)' : ' nu este inclus (punct gol)')); return o.join(', iar ') + '.'; };
  G.ivDraw = function (R, lvl) {
    var s = ivRand(R, lvl === 0 ? 'seg' : R.pick(['ray', 'seg']));
    return { t: 'interval', q: 'Arată pe axă mulțimea ' + set(s.cond) + '.', min: -6, max: 6, a: s.a, b: s.b, ca: s.ca, cb: s.cb, cond: s.cond, ans: s.cond, why: ends(s) + (s.a == null ? ' Spre stânga mulțimea nu are capăt.' : s.b == null ? ' Spre dreapta mulțimea nu are capăt.' : ''), hint: 'Semnele ≤ și ≥ includ capătul. Semnele < și > nu îl includ.' };
  };
  G.ivRead = function (R, lvl) {
    var s = ivRand(R, lvl === 0 ? 'seg' : R.pick(['ray', 'seg'])), W = [cond(s.a, s.b, !s.ca, s.cb), cond(s.a, s.b, s.ca, !s.cb), cond(s.a, s.b, !s.ca, !s.cb)];
    if (s.a == null) W = [cond(null, s.b, false, !s.cb), cond(s.b, null, s.cb, false), cond(s.b, null, !s.cb, false)]; if (s.b == null) W = [cond(s.a, null, !s.ca, false), cond(null, s.a, false, s.ca), cond(null, s.a, false, !s.ca)];
    return mcS(R, 'Ce condiție îndeplinesc numerele x colorate pe axă?', s.cond, W, { kind: 'ivread', vis: { k: 'iv', min: -6, max: 6, a: s.a, b: s.b, ca: s.ca, cb: s.cb }, why: ends(s) + ' Condiția este ' + s.cond + '.', hint: 'Punctul plin înseamnă că numărul face parte din mulțime.' });
  };
  G.ivIn = function (R, lvl) {
    var s = ivRand(R, 'seg'), pool = [I(s.a), I(s.b), I(s.a - 1), '0', I(s.b + 1), fd(F(s.a * 2 + 1, 2)), fd(F(s.b * 2 + 1, 2)), '√' + nonSq(R, 2, 30), '−√' + nonSq(R, 2, 20)], good = [], bad = [];
    if (lvl === 0) pool = pool.slice(0, 7);
    R.shuffle(uniqN(pool)).slice(0, 5).forEach(function (t) { var v = numS(t); ((s.ca ? v >= s.a : v > s.a) && (s.cb ? v <= s.b : v < s.b) ? good : bad).push(t); });
    if (!good.length || !bad.length) return G.ivIn(R, lvl);
    return multi(R, 'Care numere aparțin mulțimii ' + set(s.cond) + '?', good, bad, { kind: 'ivin', cond: s.cond, why: 'Fac parte din mulțime: ' + good.join('; ') + '. ' + ends(s), hint: 'Verifică atent capetele ' + I(s.a) + ' și ' + I(s.b) + '.' });
  };
  function numS(t) { var n = /^−/.test(t) ? -1 : 1, x = t.replace('−', ''); return n * (x.charAt(0) === '√' ? Math.sqrt(+x.slice(1)) : PM.val(PM.parseAnswer(x).f)); }
  G.ivRoot = function (R, lvl) {
    var n = nonSq(R, 2, 24), m = lvl ? nonSq(R, 2, 24) : 0, v = Math.sqrt(n), lo = m ? -Math.sqrt(m) : null, s = R.bool(), c1 = m ? '−√' + m + ' < x' + (s ? ' ≤ ' : ' < ') + '√' + n : 'x ' + (s ? '≤ ' : '< ') + '√' + n;
    var opts = [c1, c1.replace(s ? ' ≤ ' : m ? 'x < ' : ' < ', s ? ' < ' : m ? 'x ≤ ' : ' ≤ '), m ? '−√' + m + ' ≤ x' + (s ? ' ≤ ' : ' < ') + '√' + n : 'x ' + (s ? '≥ ' : '> ') + '√' + n];
    var X = function (z) { return Math.round(z * 100) / 100; };
    return mcS(R, 'Ce condiție îndeplinesc numerele x colorate pe axă?', opts[0], opts.slice(1), { vis: { k: 'iv', min: -5, max: 5, a: lo == null ? null : X(lo), b: X(v), ca: false, cb: s, la: m ? '−√' + m : '', lb: '√' + n }, why: '√' + n + (s ? ' este inclus (punct plin)' : ' nu este inclus (punct gol)') + (m ? ', iar −√' + m + ' nu este inclus (punct gol).' : '. Spre stânga mulțimea nu are capăt.'), hint: 'Uită-te la punctele din capete: sunt pline sau goale?' });
  };

  /* ================= 7.4 Mulțimi cu modul, numere întregi ================= */
  G.ivMod = function (R, lvl) {
    var c = R.int(2, 5), eq = R.bool(), sg = eq ? '≤' : '<';
    return { t: 'interval', q: 'Arată pe axă mulțimea ' + set('|x| ' + sg + ' ' + c) + '.', min: -6, max: 6, a: -c, b: c, ca: eq, cb: eq, cond: '−' + c + ' ' + sg + ' x ' + sg + ' ' + c, ans: '−' + c + ' ' + sg + ' x ' + sg + ' ' + c, why: '|x| ' + sg + ' ' + c + ' înseamnă numerele aflate la distanță ' + (eq ? 'cel mult ' : 'mai mică decât ') + c + ' de 0, în ambele părți: −' + c + ' ' + sg + ' x ' + sg + ' ' + c + '.', hint: 'Până unde poți merge în stânga lui 0? Dar în dreapta?' };
  };
  G.ivModMc = function (R, lvl) {
    var c = lvl === 2 ? '√' + nonSq(R, 2, 30) : String(R.int(2, 12)), less = lvl === 0 || R.bool(), A = '−' + c + ' < x < ' + c, B = 'x < −' + c + ' sau x > ' + c;
    return mcS(R, 'Ce înseamnă |x| ' + (less ? '<' : '>') + ' ' + c + '?', less ? A : B, [less ? B : A, less ? 'x < ' + c : 'x > ' + c, less ? 'x < −' + c : 'x > −' + c], { why: less ? 'Distanța până la 0 este mai mică decât ' + c + ', deci x este între −' + c + ' și ' + c + '.' : 'Distanța până la 0 este mai mare decât ' + c + ', deci x este la stânga lui −' + c + ' sau la dreapta lui ' + c + '.', hint: 'Citește |x| ca „distanța de la x la 0”.' });
  };
  G.ivInts = function (R, lvl) {
    var s, list = [], x, q, cnd;
    if (lvl === 2) { var n = nonSq(R, 3, 70), k = fl(n); for (x = -k; x <= k; x++) list.push(x); cnd = '|x| < √' + n; q = 'Câte numere întregi x verifică relația |x| < √' + n + '?'; return { t: 'num', kind: 'ints', cond: cnd, q: q, a: F(list.length), form: 'int', why: k + ' < √' + n + ' < ' + (k + 1) + ', deci x merge de la −' + k + ' la ' + k + '. Sunt ' + k + ' numere negative, 0 și ' + k + ' pozitive: ' + k + ' + 1 + ' + k + ' = ' + (2 * k + 1) + '.', hint: 'Nu îl uita pe 0.' }; }
    s = ivRand(R, 'seg'); if (lvl === 1) { s.a = R.int(-9, -2); s.b = R.int(2, 9); s.cond = cond(s.a, s.b, s.ca, s.cb); }
    for (x = s.a + (s.ca ? 0 : 1); x <= s.b - (s.cb ? 0 : 1); x++) list.push(x);
    return { t: 'num', kind: 'ints', cond: s.cond, q: 'Câte numere întregi x verifică relația ' + s.cond + '?', a: F(list.length), form: 'int', why: 'Numerele întregi sunt de la ' + I(list[0]) + ' la ' + I(list[list.length - 1]) + '. În total ' + list.length + '.' + (list.indexOf(0) > 0 ? ' Printre ele este și 0.' : ''), hint: 'Scrie-le pe toate, unul după altul. Verifică dacă intră și capetele.' };
  };
  G.ivList = function (R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 9, 20, 35)), k = fl(n), nat = lvl > 0 && R.bool(), rng = function (a, b) { var o = []; for (var x = a; x <= b; x++) o.push(I(x)); return '⟨' + o.join(', ') + '⟩'; };
    var good = nat ? rng(0, k) : rng(-k, k), W = nat ? [rng(1, k), rng(0, k + 1), rng(-k, k)] : [rng(-k - 1, k + 1), rng(0, k), k > 1 ? rng(-k + 1, k - 1) : rng(1, k)];
    return mcS(R, 'Care sunt elementele mulțimii ⟨x ∈ ' + (nat ? 'ℕ' : 'ℤ') + ' ∣ |x| < √' + n + '⟩?', good, W, { why: k + ' < √' + n + ' < ' + (k + 1) + ', deci |x| este cel mult ' + k + '. ' + (nat ? 'Numerele naturale încep de la 0.' : 'Luăm și numerele negative, și pe 0.'), hint: 'Care este cel mai mare număr natural mai mic decât √' + n + '?' });
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

/* ============================================================
   Parcurs: generatoare pentru clasa a 9-a, capitolul 1 (Mulțimea numerelor reale), temele 1 - 3.
   Ordinea și noțiunile sunt cele din manual, exercițiile sunt proprii. Se adaugă în același obiect G din gens.js.
   Tipurile în formă de joc (swipe, maze, memory, fill, comma, hyp, pyr, pct, abr) sunt descrise în games.js.
   Câmpurile kind, rule, f, sol sunt pentru scripts/check-parcurs.mjs, care recalculează răspunsul separat.
   Intervalele se scriu ca în manual, cu punct și virgulă: [−3; 5).
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? (require('./gens.js'), require('./gens2.js'), require('./gens3.js'), require('./gens4.js'), require('./gens5.js'), require('./gens6.js'), require('./gens7.js')) : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, F = PM.F, fs = PM.fmtF, fd = PM.fmtDec;
  var H = PG.h9 = {};
  var fr = H.fr = function (n, d) { return '{' + n + '/' + d + '}'; };
  var I = H.I = function (n) { return (n < 0 ? '−' : '') + Math.abs(n); };
  var P = H.P = function (n) { return n < 0 ? '(' + I(n) + ')' : String(n); };
  var isSq = H.isSq = function (n) { var r = Math.round(Math.sqrt(n)); return r * r === n; };
  var nonSq = H.nonSq = function (R, lo, hi) { var n; do { n = R.int(lo, hi); } while (isSq(n)); return n; };
  var ap = H.ap = function (n) { return fd(F(Math.round(Math.sqrt(n) * 10), 10)); };
  /* + b sau − b, cu spații */
  var pm = H.pm = function (n) { return (n < 0 ? '− ' : '+ ') + Math.abs(n); };
  var some = H.some = function (R, make, k, key) { var o = [], seen = {}, g = 0; while (o.length < k && g++ < 600) { var x = make(o.length), t = key ? key(x) : x; if (seen[t]) continue; seen[t] = 1; o.push(x); } return o; };
  var multi = H.multi = function (R, q, good, bad, extra) { var all = R.shuffle(good.map(function (x) { return [x, 1]; }).concat(bad.map(function (x) { return [x, 0]; }))), o = { t: 'multi', q: q, opts: all.map(function (x) { return x[0]; }), ans: [] }; all.forEach(function (x, i) { if (x[1]) o.ans.push(i); }); for (var k in extra) o[k] = extra[k]; return o; };
  var cmp3 = H.cmp3 = function (q, eq, d, why, hint) { return { t: 'mc', q: q, eq: eq, opts: ['<', '=', '>'], a: Math.abs(d) < 1e-9 ? 1 : d < 0 ? 0 : 2, fixed: true, big: true, why: why, hint: hint }; };
  /* cartonașe adevărat / fals: T și W sunt liste de {t, ...}; ies 6, cel puțin 2 din fiecare fel */
  var swipe = H.swipe = function (R, q, T, W, why, hint) {
    var nT = R.int(2, 4), key = function (x) { return x.t; }, uniq = function (L) { var s = {}; return L.filter(function (x) { if (s[key(x)]) return false; return (s[key(x)] = 1); }); };
    T = R.shuffle(uniq(T)); W = R.shuffle(uniq(W)); nT = Math.max(6 - W.length, Math.min(nT, T.length));
    return { t: 'swipe', q: q, items: R.shuffle(T.slice(0, nT).map(function (x) { x.ok = true; return x; }).concat(W.slice(0, 6 - nT).map(function (x) { x.ok = false; return x; }))), why: why, hint: hint };
  };
  var st = H.st = function (L) { return L.map(function (t) { return { t: t }; }); };
  /* labirint 4 x 4: un drum din colțul stânga sus în colțul dreapta jos; good() și bad() dau scrieri diferite */
  var maze = H.maze = function (R, q, rule, good, bad, why, hint) {
    var n = 4, path, at, seen, tries = 0;
    do {
      path = [0]; seen = { 0: 1 }; at = 0;
      while (at !== 15) {
        var x = at % n, y = (at - x) / n, nb = []; if (x < 3) nb.push(at + 1); if (y < 3) nb.push(at + n); if (x > 0) nb.push(at - 1); if (y > 0) nb.push(at - n);
        /* fără scurtături: o căsuță nouă se atinge doar de căsuța din care vii */
        nb = nb.filter(function (c) { if (seen[c]) return false; var cx = c % n, k = 0; [cx < 3 ? c + 1 : -1, cx > 0 ? c - 1 : -1, c + n, c - n].forEach(function (z) { if (seen[z]) k++; }); return k === 1; });
        if (!nb.length) break; at = R.pick(nb); seen[at] = 1; path.push(at);
      }
    } while ((at !== 15 || path.length < 7 || path.length > 10) && tries++ < 400);
    var gs = some(R, good, path.length), bs = some(R, bad, 16 - path.length), cells = [], gi = 0, bi = 0;
    for (var i = 0; i < 16; i++) cells.push(seen[i] ? { t: gs[gi++], ok: true } : { t: bs[bi++], ok: false });
    return { t: 'maze', n: n, q: q, rule: rule, cells: cells, path: path, why: why, hint: hint };
  };
  var memory = H.memory = function (R, lvl, q, pairs, why, extra) { var o = { t: 'memory', q: q, pairs: R.shuffle(pairs).slice(0, lvl === 0 ? 4 : 6), why: why }; for (var k in extra) o[k] = extra[k]; return o; };
  var orderQ = H.orderQ = function (q, tiles, why, hint) { return { t: 'order', q: q, tiles: tiles, why: why, hint: hint }; };
  function frac(R, maxN, maxD) { var n, d; do { n = R.int(1, maxN); d = R.int(2, maxD); } while (PM.gcd(n, d) !== 1); return F(n, d); }
  H.frac = frac;

  /* ================= 1.1 Ce fel de numere sunt ================= */
  var SETS = ['ℕ', 'ℤ', 'ℚ', 'ℝ'];
  /* un număr de un fel dat: 0 natural, 1 întreg negativ, 2 rațional neîntreg, 3 irațional */
  function numOfType(R, k, lvl) {
    var c = R.int(2, 12);
    if (k === 0) return R.pick([String(R.int(0, 60)), '√' + c * c, fr(c * 3, 3)]);
    if (k === 1) return R.pick([I(-R.int(1, 40)), '−√' + c * c, '−' + fr(c * 2, 2)]);
    if (k === 2) return R.pick([fs(frac(R, 9, 9)), '−' + fs(frac(R, 9, 7)), '0,(' + R.int(1, 8) + ')', R.int(1, 9) + ',' + R.int(1, 9), '√' + fr(c * c, 49 + 72 * (c % 7 === 0 ? 1 : 0))].slice(0, lvl ? 5 : 4));
    return R.pick(['√' + nonSq(R, 2, 60), '−√' + nonSq(R, 2, 60), 'π', R.int(2, 5) + '√' + R.pick([2, 3, 5, 7])]);
  }
  H.numOfType = numOfType;
  G.setSwipe = function (R, lvl) {
    var T = [], W = [], i;
    for (i = 0; i < 14; i++) { var k = R.int(0, 3), s = R.int(0, 3), x = numOfType(R, k, lvl), inn = k <= s, neg = R.bool(0.35); (inn !== neg ? T : W).push({ t: x + (neg ? ' ∉ ' : ' ∈ ') + SETS[s] }); }
    if (lvl) { T.push({ t: 'ℕ ⊂ ℤ' }, { t: 'ℚ ⊂ ℝ' }, { t: 'I ⊂ ℝ' }); W.push({ t: 'ℝ ⊂ ℚ' }, { t: 'ℤ ⊂ ℕ' }, { t: 'I ⊂ ℚ' }); }
    if (T.length < 4 || W.length < 4) return G.setSwipe(R, lvl);
    return swipe(R, 'Adevărat sau fals? Semnul ∈ înseamnă „aparține”.', T, W, 'ℕ are numerele 0, 1, 2 și așa mai departe. ℤ adaugă numerele negative întregi, ℚ adaugă fracțiile, iar ℝ adaugă numerele iraționale. Un radical care se extrage exact este număr rațional.', 'Calculează întâi radicalii care se extrag exact.');
  };
  G.irrMaze = function (R, lvl) {
    var ir = lvl < 2 || R.bool();
    var g = function () { return numOfType(R, 3, lvl); }, b = function () { return numOfType(R, R.pick([0, 0, 1, 2, 2]), lvl); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe numere **' + (ir ? 'iraționale' : 'raționale') + '**.', { k: ir ? 'irr' : 'rat' }, ir ? g : b, ir ? b : g, 'Un radical este număr irațional când numărul de sub el nu este pătrat perfect. Fracțiile, numerele zecimale finite și cele periodice sunt raționale.', 'Caută pătratele perfecte de sub radicali: 4, 9, 16, 25, 36, 49.');
  };
  G.setDiff9 = function (R, lvl) {
    var d = R.pick(lvl === 0 ? [[1, 0], [3, 2]] : [[1, 0], [2, 1], [3, 2], [2, 0]]), nm = SETS[d[0]] + ' \\ ' + SETS[d[1]], ok = d[0] === 1 ? [1] : d[0] === 3 ? [3] : d[1] === 1 ? [2] : [1, 2], no = [0, 1, 2, 3].filter(function (k) { return ok.indexOf(k) < 0; });
    var good = some(R, function () { return numOfType(R, R.pick(ok), lvl); }, 2), bad = some(R, function () { return numOfType(R, R.pick(no), lvl); }, 4), say = { 10: 'numerele întregi care nu sunt naturale, adică cele negative', 32: 'numerele reale care nu sunt raționale, adică cele iraționale', 21: 'numerele raționale care nu sunt întregi', 20: 'numerele raționale care nu sunt naturale' }[d[0] * 10 + d[1]];
    return multi(R, 'Care numere aparțin mulțimii ' + nm + '?', good, bad, { kind: 'setdiff', d: d, why: nm + ' cuprinde ' + say + '. Aici sunt ' + good.join(' și ') + '.', hint: 'Întâi alege numerele din ' + SETS[d[0]] + ', apoi taie-le pe cele din ' + SETS[d[1]] + '.' });
  };

  /* ================= 1.2 Numere periodice ================= */
  function perF(R, mixed) { var f; do { f = mixed ? F(R.int(10, 98), 90) : R.bool(0.6) ? F(R.int(1, 8), 9) : F(R.int(1, 98), 99); } while (!PM.decInfo(f).per || (mixed && !PM.decInfo(f).pre) || PM.decInfo(f).per.length > 2); return f; }
  G.perMem = function (R, lvl) {
    var L = some(R, function (i) { return perF(R, lvl > 0 && i % 2 === 1); }, 6, fs);
    return memory(R, lvl, 'Găsește perechile: fiecare număr periodic și fracția lui.', L.map(function (f) { return [fd(f), fs(f)]; }), 'La o periodică simplă punem perioada peste atâția de 9 câte cifre are: 0,(7) = {7/9} și 0,(27) = {27/99}. La una mixtă scădem partea dinaintea perioadei: 0,1(6) = {16 − 1/90}.');
  };
  G.perOrder = function (R, lvl) {
    var a; do { a = R.int(12, 98); } while (a % 11 === 0); var two = lvl > 0 && R.bool(), n = two ? a : R.int(1, 8), k = two ? 100 : 10, x = '0,(' + n + ')';
    var T = ['x = ' + x, k + 'x = ' + n + ',(' + n + ')', k + 'x = ' + n + ' + x', k - 1 + 'x = ' + n, 'x = ' + fr(n, k - 1)];
    return orderQ('Scriem ' + x + ' ca fracție. Pune pașii în ordine.', lvl === 0 ? [T[0], T[1], T[3], T[4]] : T, 'Înmulțim cu ' + k + ' ca să mutăm virgula peste o perioadă întreagă. Partea de după virgulă rămâne aceeași, deci dispare la scădere: ' + (k - 1) + 'x = ' + n + '.', 'Primul pas este notația cu x.');
  };
  G.perSum9 = function (R, lvl) {
    var a, b, s, op, g = 0; do { a = perF(R, lvl > 0); b = perF(R, false); op = R.bool(); s = op ? PM.add(a, b) : PM.sub(a, b); } while ((s.d > (lvl === 2 ? 12 : 9) || s.n <= 0 || PM.eq(a, b)) && g++ < 900);
    if (s.n <= 0) { op = true; s = PM.add(a, b); }
    return { t: 'num', q: 'Calculează. Scrie întâi numerele ca fracții.', eq: fd(a) + (op ? ' + ' : ' − ') + fd(b), a: s, form: s.d === 1 ? 'int' : 'frac', why: fd(a) + ' = ' + fs(a) + ' și ' + fd(b) + ' = ' + fs(b) + '. Rezultatul este ' + fs(a) + (op ? ' + ' : ' − ') + fs(b) + ' = ' + fs(s) + '.', hint: 'Perioada merge la numărător, iar la numitor sunt cifre de 9.' };
  };

  /* ================= 1.3 Numere reale pe axă ================= */
  var LEGS = []; for (var la = 1; la <= 6; la++) for (var lb = 1; lb <= Math.min(la, 5); lb++) if (!isSq(la * la + lb * lb)) LEGS.push([la, lb, la * la + lb * lb]);
  G.hypRoot = function (R, lvl) {
    var L = R.pick(LEGS.filter(function (z) { return tier(lvl, z[2] <= 13, z[2] > 5 && z[2] <= 34, z[2] > 13); }));
    var w = L[2] === 50 ? null : L;
    if (!w) return G.hypRoot(R, lvl);
    return { t: 'hyp', n: L[2], w: 6, h: 5, q: 'Trage colțul până când ipotenuza are lungimea √' + L[2] + '.', ans: 'Catetele ' + L[0] + ' și ' + L[1], why: 'După teorema lui Pitagora, pătratul ipotenuzei este suma pătratelor catetelor: ' + L[0] + '^2 + ' + L[1] + '^2 = ' + L[2] + '.', hint: 'Scrie ' + L[2] + ' ca suma a două pătrate perfecte.' };
  };
  G.hypMc = function (R, lvl) {
    var L = R.pick(LEGS.slice(0, tier(lvl, 6, 10, LEGS.length)).filter(function (z) { return z[2] !== 50; })), s = function (a, b) { return a + ' și ' + b; };
    var W = LEGS.filter(function (z) { return z[2] !== L[2]; }).map(function (z) { return s(z[0], z[1]); });
    var trap = []; for (var a = 1; a < L[2] && trap.length < 1; a++) if (a >= L[2] - a && L[2] < 14) trap.push(s(a, L[2] - a));
    return mcS(R, 'Construim pe axă numărul √' + L[2] + ' cu un triunghi dreptunghic. Ce catete alegem?', s(L[0], L[1]), trap.concat(R.shuffle(W)), { kind: 'legs', n: L[2], why: 'Ipotenuza este √[' + L[0] + '^2 + ' + L[1] + '^2] = √' + L[2] + '. Cu compasul o ducem pe axă.', hint: 'Adună pătratele catetelor, nu catetele.' });
  };
  G.hypRad = function (R, lvl) {
    var sp = lvl > 0 && R.bool(), a = R.int(1, 6), b, n; do { b = R.int(1, 7); n = sp ? b + 1 : a * a + b * b; } while (isSq(n) || (sp && isSq(b)));
    var A = sp ? '1' : String(a), B = sp ? '√' + b : String(b), e = sp ? '1 + ' + b : a * a + ' + ' + b * b;
    return { t: 'rad', q: 'Un triunghi dreptunghic are catetele ' + A + ' și ' + B + '. Ce lungime are ipotenuza?', eq2: '√[' + e + ']', a: { r: F(n) }, why: 'Pătratul ipotenuzei este ' + A + '^2 + ' + (sp ? '(√' + b + ')' : B) + '^2 = ' + e + ' = ' + n + ', deci ipotenuza este √' + n + '.', hint: 'Aplică teorema lui Pitagora.' };
  };

  /* ================= 1.4 Intervale ================= */
  var iv = H.iv = function (a, b, ca, cb) { return (ca && a != null ? '[' : '(') + (a == null ? '−∞' : typeof a === 'number' ? I(a) : a) + '; ' + (b == null ? '+∞' : typeof b === 'number' ? I(b) : b) + (cb && b != null ? ']' : ')'); };
  var cond = H.cond = function (a, b, ca, cb) { if (a == null) return 'x ' + (cb ? '≤ ' : '< ') + I(b); if (b == null) return 'x ' + (ca ? '≥ ' : '> ') + I(a); return I(a) + (ca ? ' ≤ ' : ' < ') + 'x' + (cb ? ' ≤ ' : ' < ') + I(b); };
  function ivR(R, lvl) { var a = R.int(-5, 2), b = R.int(a + 2, 5), k = lvl === 0 ? 0 : R.int(0, 3), s = { a: a, b: b, ca: R.bool(), cb: R.bool() }; if (k === 1) { s.a = null; s.ca = false; } if (k === 2) { s.b = null; s.cb = false; } s.t = iv(s.a, s.b, s.ca, s.cb); s.c = cond(s.a, s.b, s.ca, s.cb); return s; }
  var RULE = 'Paranteza pătrată înseamnă că numărul de la capăt este inclus, iar cea rotundă că nu este. La infinit punem mereu paranteză rotundă.';
  G.ivDraw9 = function (R, lvl) {
    var s = ivR(R, lvl); return { t: 'interval', q: 'Arată pe axă intervalul ' + s.t + '.', min: -6, max: 6, a: s.a, b: s.b, ca: s.ca, cb: s.cb, cond: s.c, iv: s.t, ans: s.c, why: RULE + ' Aici ' + s.c + '.', hint: 'Uită-te la forma parantezelor.' };
  };
  G.ivMc9 = function (R, lvl) {
    var s = ivR(R, lvl), W = s.a == null ? [iv(null, s.b, false, !s.cb), iv(s.b, null, s.cb, false), iv(s.b, null, !s.cb, false)] : s.b == null ? [iv(s.a, null, !s.ca, false), iv(null, s.a, false, s.ca), iv(null, s.a, false, !s.ca)] : [iv(s.a, s.b, !s.ca, s.cb), iv(s.a, s.b, s.ca, !s.cb), iv(s.a, s.b, !s.ca, !s.cb)];
    return mcS(R, 'Ce interval este mulțimea ⟨x ∈ ℝ ∣ ' + s.c + '⟩?', s.t, W, { kind: 'ivstr', cond: s.c, why: RULE + ' Deci mulțimea este ' + s.t + '.', hint: 'Semnele ≤ și ≥ cer paranteză pătrată.' });
  };
  G.ivMatch9 = function (R, lvl) {
    var L = some(R, function () { return ivR(R, 1); }, 4, function (s) { return s.t; });
    return { t: 'match', kind: 'ivpair', q: 'Unește fiecare condiție cu intervalul ei.', pairs: L.map(function (s) { return [s.c, s.t]; }), why: RULE, hint: 'Compară întâi capetele, apoi semnele.' };
  };
  G.ivSwipe9 = function (R, lvl) {
    var T = [], W = [], i;
    for (i = 0; i < 16; i++) { var s = ivR(R, lvl ? 1 : 0), e = R.pick([s.a, s.b, R.int(-6, 6), 'r']), x, v; if (e == null) continue; if (e === 'r') { var n = nonSq(R, 2, 40), g = R.sign(); x = (g < 0 ? '−' : '') + '√' + n; v = g * Math.sqrt(n); } else { x = I(e); v = e; } ((s.a == null || (s.ca ? v >= s.a : v > s.a)) && (s.b == null || (s.cb ? v <= s.b : v < s.b)) ? T : W).push({ t: x + ' ∈ ' + s.t }); }
    if (T.length < 4 || W.length < 4) return G.ivSwipe9(R, lvl);
    return swipe(R, 'Aparține numărul intervalului?', T, W, RULE + ' Pentru radicali caută numerele întregi vecine: 2 < √7 < 3.', 'La capete contează forma parantezei.');
  };
  G.ivOps9 = function (R, lvl) {
    var a = R.int(-6, -1), c = R.int(a + 1, a + 3), b = R.int(c + 1, c + 4), d = R.int(b + 1, b + 4), z = [R.bool(), R.bool(), R.bool(), R.bool()], A = iv(a, b, z[0], z[1]), B = iv(c, d, z[2], z[3]), un = lvl > 0 && R.bool();
    var X = iv(c, b, z[2], z[1]), U = iv(a, d, z[0], z[3]), r = un ? U : X;
    return mcS(R, 'Fie A = ' + A + ' și B = ' + B + '. Cât este ' + (un ? 'A ∪ B' : 'A ∩ B') + '?', r, [un ? X : U, un ? iv(a, d, !z[0], z[3]) : iv(c, b, !z[2], z[1]), un ? iv(a, d, z[0], !z[3]) : iv(c, b, z[2], !z[1])], { kind: 'ivop', A: A, B: B, op: un ? '∪' : '∩', why: (un ? 'Reuniunea merge de la cel mai mic capăt până la cel mai mare' : 'Intersecția este partea comună, de la ' + I(c) + ' până la ' + I(b)) + ': ' + r + '.', hint: 'Desenează cele două intervale unul sub altul.' });
  };
  G.ivCount9 = function (R, lvl) {
    var s, r = lvl === 2, n = nonSq(R, 5, 60), m = nonSq(R, 3, 30), L = [], i; do { s = ivR(R, 0); } while (s.b - s.a < 3); if (r) s.t = iv('−√' + m, '√' + n, s.ca, s.cb);
    for (i = -9; i <= 9; i++) if (r ? i > -Math.sqrt(m) && i < Math.sqrt(n) : (s.ca ? i >= s.a : i > s.a) && (s.cb ? i <= s.b : i < s.b)) L.push(i);
    return { t: 'num', kind: 'ivcount', iv: s.t, q: 'Câte numere întregi sunt în intervalul ' + s.t + '?', a: F(L.length), form: 'int', why: 'Numerele întregi din interval sunt ' + L.map(I).join(', ') + '. Sunt ' + L.length + '.', hint: 'Scrie-le pe rând. Atenție la capete și la 0.' };
  };

  /* ================= 2.1 Modulul: definiție și proprietăți ================= */
  G.modSwipe = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(a + 1, 12), c = R.int(2, 9), n = nonSq(R, 2, 20);
    var T = ['|−' + a + '| = ' + a, '|' + a + ' − ' + b + '| = ' + (b - a), '|−' + a + ' · ' + b + '| = |−' + a + '| · |' + b + '|', '−|−' + c + '| = −' + c, '√[(−' + c + ')^2] = ' + c, '|−√' + n + '| = √' + n, '|−' + a + '|^2 = ' + a * a, '|' + a + ' − ' + b + '| = |' + b + ' − ' + a + '|'];
    var W = ['|−' + a + '| = −' + a, '|' + a + ' − ' + b + '| = ' + I(a - b), '|−' + a + ' + ' + b + '| = |−' + a + '| + |' + b + '|', '−|−' + c + '| = ' + c, '√[(−' + c + ')^2] = −' + c, '|' + a + ' − ' + b + '| = ' + a + ' − ' + b, '|−' + c + '| < 0'];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), 'Modulul este distanța până la 0, deci nu este niciodată negativ. Modulul unui produs este produsul modulelor, dar la sumă regula nu merge. De asemenea, √[a^2] = |a|.', 'Calculează fiecare parte separat.');
  };
  G.modMem = function (R, lvl) {
    var L = some(R, function () { return R.int(1, 15); }, 6, String), P2 = L.map(function (v, i) { var k = R.int(v + 1, v + 9); return [[function () { return '|−' + v + '|'; }, function () { return '|' + (k - v) + ' − ' + k + '|'; }, function () { return '√[(−' + v + ')^2]'; }, function () { return '|' + k + ' − ' + (k + v) + '|'; }, function () { return '|' + k + '| − |−' + (k - v) + '|'; }, function () { return '|−' + v + '| · |−1|'; }][i](), String(v)]; });
    return memory(R, lvl, 'Găsește perechile de valori egale.', lvl === 0 ? P2.slice(0, 4) : P2, 'Calculăm întâi ce este între bare, apoi luăm distanța până la 0. De exemplu, |3 − 8| = |−5| = 5.');
  };

  /* ================= 2.2 Explicităm modulul ================= */
  function diff9(R, lvl) { var c = R.int(2, 9), n, d; do { n = nonSq(R, 2, 90); d = c - Math.sqrt(n); } while (Math.abs(d) > 2.6 || Math.abs(d) < 0.04); return { c: c, n: n, v: d }; }
  G.negMaze = function (R, lvl) {
    var mk = function (neg) { return function () { var z = diff9(R, lvl), f = R.bool(); if ((z.v < 0) === neg) return z.c + ' − √' + z.n; if (f || lvl === 0) return '√' + z.n + ' − ' + z.c; var a = R.int(2, 30), b = R.int(a + 1, 40); return neg ? '√' + a + ' − √' + b : '√' + b + ' − √' + a; }; };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe numere **negative**.', { k: 'neg' }, mk(true), mk(false), 'O diferență este negativă când primul număr este mai mic. Comparăm punând totul sub radical: 3 − √11 < 0, pentru că 3 = √9 și 9 < 11.', 'Scrie numărul întreg ca radical, apoi compară.');
  };
  G.modMatch9 = function (R, lvl) {
    var L = some(R, function () { return diff9(R, lvl); }, 2, function (z) { return z.c + '|' + z.n; }), z = L[0], y = L[1], out = [];
    [z, y].forEach(function (w) { var A = w.c + ' − √' + w.n, B = '√' + w.n + ' − ' + w.c; out.push(['|' + A + '|', w.v > 0 ? A : B]); });
    out.push(['|−' + z.c + ' − √' + z.n + '|', z.c + ' + √' + z.n]); if (lvl) out.push(['|' + y.c + ' + √' + y.n + '|', y.c + ' + √' + y.n]);
    return { t: 'match', q: 'Unește fiecare modul cu scrierea lui fără bare.', pairs: out, why: 'Dacă numărul dintre bare este pozitiv, îl copiem. Dacă este negativ, îi schimbăm semnul. De exemplu, |1 − √3| = √3 − 1, pentru că 1 < √3.', hint: 'Rezultatul trebuie să fie pozitiv.' };
  };
  G.modConj = function (R, lvl) {
    var z = diff9(R, lvl), v = Math.abs(z.c * z.c - z.n), flip = R.bool(), A = flip ? '√' + z.n + ' − ' + z.c : z.c + ' − √' + z.n, B = z.c + ' + √' + z.n;
    return { t: 'num', q: 'Calculează.', eq: lvl === 0 ? '|(' + A + ') · (' + B + ')|' : '|' + A + '| · (' + B + ')', a: F(v), form: 'int', why: 'Modulele se înmulțesc: obținem |(' + A + ') · (' + B + ')|. Este produsul sumei cu diferența: |' + (flip ? z.n + ' − ' + z.c * z.c : z.c * z.c + ' − ' + z.n) + '| = ' + v + '.', hint: '(a − b) · (a + b) = a^2 − b^2' };
  };
  G.modTwoRoots = function (R, lvl) {
    var n = nonSq(R, 5, 60), k = Math.floor(Math.sqrt(n)), hi = k + R.int(1, lvl === 0 ? 1 : 4), lo = k - R.int(0, Math.min(k - 1, lvl === 0 ? 0 : 2)), v = hi - lo, r = '√' + n;
    return { t: 'num', q: 'Scoate barele, apoi calculează.', eq: '|' + r + ' − ' + hi + '| + |' + r + ' − ' + lo + '|', a: F(v), form: 'int', why: lo + ' < ' + r + ' < ' + hi + '. Primul modul este ' + hi + ' − ' + r + ', al doilea este ' + r + ' − ' + lo + '. Radicalii se reduc și rămâne ' + hi + ' − ' + lo + ' = ' + v + '.', hint: 'Între ce numere întregi se află ' + r + '?' };
  };

  /* ================= 2.3 Ecuații cu modul ================= */
  var axb = H.axb = function (a, b) { return (a === 1 ? '' : a === -1 ? '−' : I(a)) + 'x' + (b ? ' ' + pm(b) : ''); };
  function linear(R, lvl) { var a, x1, x2, b, c, g = 0; do { a = R.int(2, tier(lvl, 3, 5, 7)); x1 = R.int(-6, 9); x2 = R.int(-8, x1 - 1); b = -a * (x1 + x2) / 2; c = a * (x1 - x2) / 2; } while ((b !== Math.round(b) || c !== Math.round(c) || b === 0) && g++ < 500); return { a: a, b: b, c: c, x1: x1, x2: x2, l: axb(a, b) }; }
  G.modLin = function (R, lvl) {
    var z = linear(R, lvl), k = lvl === 2 ? R.int(1, 9) : 0, eq = '|' + z.l + '|' + (k ? ' − ' + k : '') + ' = ' + (z.c - k);
    return { t: 'two', q: 'Rezolvă ecuația.', eq: eq.replace('= -', '= −'), a: [F(z.x1), F(z.x2)], why: (k ? 'Izolăm modulul: |' + z.l + '| = ' + z.c + '. ' : '') + 'Între bare poate fi ' + z.c + ' sau −' + z.c + '. Din ' + z.l + ' = ' + z.c + ' obținem x = ' + I(z.x1) + '. Din ' + z.l + ' = −' + z.c + ' obținem x = ' + I(z.x2) + '.', hint: 'Scrie două ecuații, una cu plus și una cu minus.' };
  };
  G.modLinSteps = function (R, lvl) {
    var z = linear(R, lvl);
    return orderQ('Pune în ordine rezolvarea.', ['|' + z.l + '| = ' + z.c, z.l + ' = ' + z.c + ' sau ' + z.l + ' = −' + z.c, z.a + 'x = ' + I(z.a * z.x1) + ' sau ' + z.a + 'x = ' + I(z.a * z.x2), 'x = ' + I(z.x1) + ' sau x = ' + I(z.x2)], 'Întâi scoatem barele și obținem două ecuații. Apoi mutăm termenul liber și împărțim la ' + z.a + '.', 'Barele dispar la al doilea pas.');
  };
  G.modSolSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 10; i++) { var z = linear(R, lvl), e = '|' + z.l + '| = ' + z.c; T.push({ t: 'x = ' + I(z.x1), n: e, eq: e, x: z.x1 }); W.push({ t: 'x = ' + I(z.x1 + R.pick([-1, 1, 2])), n: e, eq: e, x: 0 }); W[i].x = parseInt(W[i].t.slice(4).replace('−', '-'), 10); if (W[i].x === z.x2) { W.pop(); W.push({ t: 'x = ' + I(z.x1 + 3), n: e, eq: e, x: z.x1 + 3 }); } }
    var f = function (o) { return { t: o.eq + '\n' + o.t, sol: { eq: o.eq, x: o.x } }; };
    return swipe(R, 'Este numărul dat soluție a ecuației?', T.map(f), W.map(f), 'Punem numărul în locul lui x. Dacă cele două părți sunt egale, este soluție. O ecuație cu modul poate avea două soluții.', 'Înlocuiește x și calculează ce este între bare.');
  };
  var PAIRS = []; (function () { for (var a = 2; a <= 4; a++) for (var c = 1; c < a; c++) for (var b = -9; b <= 9; b++) for (var d = -9; d <= 9; d++) { if (!b || !d) continue; var x = (d - b) / (a - c), y = (-d - b) / (a + c); if (x === Math.round(x) && y === Math.round(y) && x !== y && Math.abs(x) < 9 && Math.abs(y) < 9) PAIRS.push([a, b, c, d, x, y]); } })();
  G.modPairEq = function (R, lvl) {
    var z = R.pick(PAIRS), A = axb(z[0], z[1]), B = axb(z[2], z[3]);
    return { t: 'two', q: 'Rezolvă ecuația.', eq: '|' + A + '| = |' + B + '|', a: [F(z[4]), F(z[5])], why: 'Două numere au același modul dacă sunt egale sau opuse. Din ' + A + ' = ' + B + ' obținem x = ' + I(z[4]) + '. Din ' + A + ' = −(' + B + ') obținem x = ' + I(z[5]) + '.', hint: 'Numerele dintre bare sunt egale sau opuse.' };
  };
  G.modProdEq = function (R, lvl) {
    var r1, r2, d, c; do { r1 = R.int(1, 8); r2 = -R.int(1, 8); d = r1 + r2; c = -r1 * r2; } while (d === 0 || d * d >= 4 * c);
    return { t: 'two', q: 'Rezolvă ecuația.', eq: '|x| · |x ' + pm(-d) + '| = ' + c, a: [F(r1), F(r2)], why: 'Produsul modulelor este modulul produsului, deci x^2 ' + (d > 0 ? '− ' : '+ ') + (Math.abs(d) === 1 ? '' : Math.abs(d)) + 'x este ' + c + ' sau −' + c + '. Cu ' + c + ' obținem x = ' + r1 + ' și x = ' + I(r2) + '. Cu −' + c + ' discriminantul este negativ, deci nu mai apar soluții.', hint: 'Încearcă perechi de numere întregi cu produsul ' + c + '.' };
  };

  /* ================= 2.4 Inecuații cu modul ================= */
  var MI = 'Relația |x| ≤ a înseamnă „între −a și a”. Relația |x| ≥ a înseamnă „în afara lor”.';
  function modSet(a, s) { return s === '≤' ? iv('−' + a, String(a), true, true) : s === '<' ? iv('−' + a, String(a), false, false) : s === '≥' ? iv(null, '−' + a, false, true) + ' ∪ ' + iv(String(a), null, true, false) : iv(null, '−' + a, false, false) + ' ∪ ' + iv(String(a), null, false, false); }
  G.modIvMc = function (R, lvl) {
    var a = lvl === 2 && R.bool() ? '√' + nonSq(R, 2, 30) : String(R.int(1, 9)), s = R.pick(lvl === 0 ? ['≤', '<'] : ['≤', '<', '≥', '>']), op = { '≤': '<', '<': '≤', '≥': '>', '>': '≥' }, inv = { '≤': '≥', '<': '>', '≥': '≤', '>': '<' };
    return mcS(R, 'Care este mulțimea soluțiilor inecuației |x| ' + s + ' ' + a + '?', modSet(a, s), [modSet(a, inv[s]), modSet(a, op[s]), iv(null, a, false, s === '≤')], { kind: 'ivstr', cond: '|x| ' + s + ' ' + a, why: MI + ' Deci soluția este ' + modSet(a, s) + '.', hint: 'Citește |x| ca distanța până la 0.' });
  };
  G.modIvMatch = function (R, lvl) {
    var a = R.int(2, 9), b = R.pick([a + 1, a + 2]), L = lvl === 0 ? [[a, '≤'], [a, '<'], [b, '≤'], [b, '<']] : [[a, '≤'], [a, '<'], [a, '>'], [a, '≥']];
    return { t: 'match', kind: 'ivpair', q: 'Unește fiecare inecuație cu mulțimea soluțiilor.', pairs: R.shuffle(L).map(function (z) { return ['|x| ' + z[1] + ' ' + z[0], modSet(z[0], z[1])]; }), why: MI, hint: 'Semnele ≤ și ≥ cer paranteze pătrate.' };
  };
  G.modIvDraw = function (R, lvl) {
    var c = lvl === 0 ? 0 : R.int(-3, 3), r = R.int(1, c === 0 ? 5 : 3), e = R.bool(), s = e ? '≤' : '<', L = c === 0 ? '|x|' : '|x ' + pm(-c) + '|', q = L + ' ' + s + ' ' + r;
    return { t: 'interval', q: 'Arată pe axă soluțiile inecuației ' + q + '.', min: -6, max: 6, a: c - r, b: c + r, ca: e, cb: e, cond: q, ans: cond(c - r, c + r, e, e), why: (c === 0 ? '|x| este distanța de la x la 0.' : L + ' este distanța de la x la ' + I(c) + '.') + ' Mergem ' + PM.pl(r, 'unitate', 'unități') + ' în fiecare parte: ' + cond(c - r, c + r, e, e) + '.', hint: 'Pornește de la ' + I(c) + ' și mergi ' + r + ' în ambele părți.' };
  };
  G.modIvInts = function (R, lvl) {
    var c = lvl === 0 ? 0 : R.int(-6, 6), r = R.int(2, tier(lvl, 6, 6, 9)), e = R.bool(), L = c === 0 ? '|x|' : '|x ' + pm(-c) + '|', q = L + (e ? ' ≤ ' : ' < ') + r, k = e ? 2 * r + 1 : 2 * r - 1, lo = e ? c - r : c - r + 1, hi = e ? c + r : c + r - 1;
    return { t: 'num', kind: 'ints', cond: q, q: 'Câte soluții întregi are inecuația ' + q + '?', a: F(k), form: 'int', why: 'Soluțiile întregi merg de la ' + I(lo) + ' până la ' + I(hi) + '. Sunt ' + k + ' numere, pentru că numărăm și capetele.', hint: 'Scrie inecuația fără bare.' };
  };
  G.modIvSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 14; i++) { var c = R.int(-4, 4), r = R.int(2, 6), x = R.int(-8, 8), s = R.pick(['<', '≤', '>', '≥']), d = Math.abs(x - c), ok = s === '<' ? d < r : s === '≤' ? d <= r : s === '>' ? d > r : d >= r; (ok ? T : W).push({ t: '|' + I(x) + (c ? ' ' + pm(-c) : '') + '| ' + s + ' ' + r }); }
    if (T.length < 4 || W.length < 4) return G.modIvSwipe(R, lvl);
    return swipe(R, 'Adevărat sau fals?', T, W, 'Calculăm întâi ce este între bare, apoi modulul, apoi comparăm. Semnele ≤ și ≥ permit și egalitatea: |−4| ≤ 4.', 'Nu uita că modulul este pozitiv.');
  };

  /* ================= 3.1 Proprietățile operațiilor ================= */
  G.propMatch = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), L = [[a + ' + √' + b + ' = √' + b + ' + ' + a, 'comutativitate'], ['(√2 · ' + b + ') · ' + c + ' = √2 · (' + b + ' · ' + c + ')', 'asociativitate'], [a + ' · (√3 + ' + c + ') = ' + a + '√3 + ' + a * c, 'distributivitate'], ['√5 + 0 = √5', 'element neutru'], ['√' + (b * b + 1) + ' + (−√' + (b * b + 1) + ') = 0', 'număr opus'], ['√7 · ' + fr(1, '√7') + ' = 1', 'număr invers']];
    return { t: 'match', kind: 'prop', q: 'Ce proprietate folosește fiecare egalitate?', pairs: lvl === 0 ? L.slice(0, 4) : R.shuffle(L).slice(0, 4), why: 'La comutativitate se schimbă ordinea, la asociativitate se mută paranteza, iar la distributivitate factorul intră în paranteză. Un număr adunat cu opusul lui dă 0, iar înmulțit cu inversul lui dă 1.', hint: 'Uită-te ce s-a schimbat: ordinea sau paranteza?' };
  };
  G.smart9 = function (R, lvl) {
    var a = R.int(12, 79), n = R.pick([2, 3, 5, 6, 7, 11]), k = R.int(0, tier(lvl, 1, 3, 5)), x = R.int(11, 89), eq, v, why, c;
    if (k === 0) { eq = '25 · ' + a + ' · 4'; v = 100 * a; why = 'Schimbăm ordinea: 25 · 4 = 100, apoi 100 · ' + a + ' = ' + v + '.'; }
    else if (k === 1) { eq = a + ' · ' + x + ' + ' + a + ' · ' + (100 - x); v = 100 * a; why = 'Dăm factor comun: ' + a + ' · (' + x + ' + ' + (100 - x) + ') = ' + a + ' · 100 = ' + v + '.'; }
    else if (k === 2) { eq = '√' + n + ' + ' + a + ' − √' + n; v = a; why = 'Numerele √' + n + ' și −√' + n + ' sunt opuse, deci suma lor este 0. Rămâne ' + a + '.'; }
    else if (k === 3) { eq = '√' + n + ' · ' + a + ' · √' + n; v = n * a; why = 'Schimbăm ordinea: √' + n + ' · √' + n + ' = ' + n + ', apoi ' + n + ' · ' + a + ' = ' + v + '.'; }
    else if (k === 4) { c = R.int(3, 9); eq = a + ' · ' + (100 + c) + ' − ' + a + ' · ' + c; v = 100 * a; why = 'Dăm factor comun: ' + a + ' · (' + (100 + c) + ' − ' + c + ') = ' + a + ' · 100 = ' + v + '.'; }
    else { eq = '0,125 · ' + a + ' · 8'; v = a; why = 'Schimbăm ordinea: 0,125 · 8 = 1, deci rămâne ' + a + '.'; }
    return { t: 'num', q: 'Calculează cât mai ușor.', eq: eq, a: F(v), form: 'int', why: why, hint: 'Caută numere care se potrivesc bine împreună.' };
  };
  function calc(a, o, b, p, c) { var hi = { '·': 1, ':': 1 }, f = function (x, z, y) { return z === '+' ? x + y : z === '−' ? x - y : z === '·' ? x * y : x / y; }; return hi[p] && !hi[o] ? f(a, o, f(b, p, c)) : f(f(a, o, b), p, c); }
  G.opsFill = function (R, lvl) {
    var ops = ['+', '−', '·', ':'], T, a, b, c, v, S; do { a = R.int(2, 12); b = R.int(2, 9); c = R.int(2, 6); T = [R.pick(ops), R.pick(ops)]; v = calc(a, T[0], b, T[1], c); } while (T[0] === T[1] || v !== Math.round(v) || Math.abs(v) > 99 || (lvl === 0 && v < 0));
    S = []; ops.forEach(function (o) { ops.forEach(function (p) { if (o !== p && Math.abs(calc(a, o, b, p, c) - v) < 1e-9) S.push([o, p]); }); });
    return { t: 'fill', q: 'Pune semnele ca egalitatea să fie adevărată.', eqs: [a + ' ▢ ' + b + ' ▢ ' + c + ' = ' + I(v)], tiles: ops, sols: S, why: 'O soluție este ' + a + ' ' + S[0][0] + ' ' + b + ' ' + S[0][1] + ' ' + c + ' = ' + I(v) + '. Înmulțirile și împărțirile se fac înaintea adunărilor și scăderilor.', hint: 'Încearcă întâi înmulțirea: rezultatul crește repede.' };
  };
  G.parMc = function (R, lvl) {
    var b, c, k, L, vals, g = 0; do { b = R.int(2, 5); c = R.int(2, 4); k = R.int(2, 6); var a = b * c * R.int(1, 5); L = [a + ' : (' + b + ' · ' + c + ') + ' + k + '^2', a + ' : ' + b + ' · (' + c + ' + ' + k + '^2)', '(' + a + ' : ' + b + ' · ' + c + ' + ' + k + ')^2', a + ' : ' + b + ' · ' + c + ' + ' + k + '^2']; vals = [a / b / c + k * k, a / b * (c + k * k), Math.pow(a / b * c + k, 2), a / b * c + k * k]; } while (vals.some(function (x, i) { return vals.indexOf(x) !== i; }) && g++ < 200);
    var i = R.int(0, 2), W = L.filter(function (_, j) { return j !== i; });
    return mcS(R, 'Unde punem paranteza ca să obținem ' + vals[i] + '?', L[i], W, { kind: 'eqv', val: String(vals[i]), why: 'Parantezele se calculează primele: ' + L[i] + ' = ' + vals[i] + '.', hint: 'Calculează fiecare variantă. Împărțirea și înmulțirea se fac de la stânga la dreapta.' });
  };
  G.lawSwipe = function (R, lvl) {
    var T = ['a + b = b + a', '(a · b) · c = a · (b · c)', 'a · (b + c) = a · b + a · c', 'a · (b − c) = a · b − a · c', 'a · 1 = a', 'a · 0 = 0', 'a − b = a + (−b)', '−(a − b) = b − a'], W = ['a − b = b − a', 'a · (b + c) = a · b + c', 'a · 0 = a', '(a − b) − c = a − (b − c)', 'a + 1 = a', '−(a + b) = −a + b', 'a · (b · c) = a · b · a · c'];
    var f = function (t) { return { t: t, law: 1 }; };
    return swipe(R, 'Este egalitatea adevărată pentru orice numere reale?', T.map(f), W.map(f), 'Adunarea și înmulțirea se pot face în orice ordine, scăderea nu. Un factor din fața parantezei înmulțește fiecare termen, iar un minus schimbă semnul fiecărui termen.', 'Încearcă pe numere: a = 5, b = 3, c = 2.');
  };
  G.numPyr = function (R, lvl) {
    var mk = function () { return lvl === 0 ? F(R.int(1, 15)) : lvl === 1 ? F(R.int(-9, 12)) : F(R.int(-15, 25), 2); }, r3 = [mk(), mk(), mk()], r2 = [PM.add(r3[0], r3[1]), PM.add(r3[1], r3[2])], r1 = [PM.add(r2[0], r2[1])];
    var H2 = R.pick([[[0, 0], [1, 0], [2, 2]], [[2, 0], [1, 1], [0, 0]], [[2, 1], [0, 0], [2, 2]], [[2, 0], [2, 2], [0, 0]].slice(0, 3)]); if (lvl === 0) H2 = R.pick([[[0, 0], [1, 0]], [[1, 1], [0, 0]], [[2, 0], [0, 0]]]);
    return { t: 'pyr', op: '+', dec: true, rows: [r1, r2, r3], hide: H2, q: 'Completează piramida.', why: 'De jos în sus adunăm, de sus în jos scădem. Rândul din mijloc este ' + r2.map(fd).join(' și ') + ', iar vârful este ' + fd(r1[0]) + '.', hint: 'Începe de la o cărămidă care are două vecine cunoscute.' };
  };

  /* ================= 3.2 Comparăm și ordonăm ================= */
  function real9(R, lvl) {
    var k = R.int(0, tier(lvl, 2, 4, 5)), n = nonSq(R, 2, 30), a = R.int(1, 6), c, f;
    if (k === 0) return { t: '√' + n, v: Math.sqrt(n), h: '√' + n + ' ≈ ' + ap(n) }; if (k === 1) { f = F(R.int(11, 69), 10); return { t: fd(f), v: PM.val(f), h: '' }; }
    if (k === 2) { c = R.int(2, 3); n = R.pick([2, 3, 5, 6, 7]); return { t: c + '√' + n, v: c * Math.sqrt(n), h: c + '√' + n + ' = √' + c * c * n + ' ≈ ' + ap(c * c * n) }; }
    if (k === 3) return { t: a + ' − √' + n, v: a - Math.sqrt(n), h: a + ' − √' + n + ' ≈ ' + fd(F(a * 10 - Math.round(Math.sqrt(n) * 10), 10)) }; if (k === 4) { n = R.pick([2, 3, 5, 6, 7]); return { t: a + ' + √' + n, v: a + Math.sqrt(n), h: a + ' + √' + n + ' ≈ ' + fd(F(a * 10 + Math.round(Math.sqrt(n) * 10), 10)) }; }
    f = frac(R, 14, 5); return { t: fs(f), v: PM.val(f), h: PM.isFiniteDec(f) && f.d !== 1 ? fs(f) + ' = ' + fd(f) : '' };
  }
  G.cmp9 = function (R, lvl) {
    var x, y, g = 0; do { x = real9(R, lvl); y = real9(R, lvl); } while ((Math.abs(x.v - y.v) < 0.25 || Math.abs(x.v - y.v) > 2.5 || (!x.h && !y.h)) && g++ < 400);
    var L = [x.h, y.h].filter(Boolean); return cmp3('Ce semn punem?', x.t + '  ▢  ' + y.t, x.v - y.v, 'Aproximăm radicalii: ' + L.join(' și ') + '. Deci ' + x.t + (x.v < y.v ? ' < ' : ' > ') + y.t + '.', 'Aproximează radicalii cu o zecimală.');
  };
  G.rank9 = function (R, lvl) {
    var o = [], g = 0, desc = lvl > 0 && R.bool(0.4); while (o.length < (lvl === 0 ? 4 : 5) && g++ < 400) { var x = R.bool(0.2) ? (function (n) { return { t: I(n), v: n, h: '' }; })(R.int(-4, 6)) : real9(R, lvl); if (!o.some(function (y) { return Math.abs(y.v - x.v) < 0.25; })) o.push(x); }
    o.sort(function (a, b) { return desc ? b.v - a.v : a.v - b.v; }); var ord = o.map(function (x) { return x.t; }), hs = o.map(function (x) { return x.h; }).filter(Boolean);
    return { t: 'rank', dir: desc ? 'desc' : 'asc', q: desc ? 'Ordonează descrescător, de la cel mai mare.' : 'Ordonează crescător, de la cel mai mic.', tiles: ord, why: (hs.length ? 'Aproximăm: ' + hs.join('; ') + '. ' : '') + 'Ordinea este ' + ord.join('; ') + '.', hint: 'Aproximează fiecare număr cu o zecimală.' };
  };
  G.gtMaze = function (R, lvl) {
    var v = R.int(2, 5), gt = R.bool(), mk = function (big) { return function () { var x, g = 0; do { x = real9(R, Math.max(1, lvl)); } while ((x.v > v) !== big || Math.abs(x.v - v) < 0.12 && g++ < 300); return x.t; }; };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe numere **mai ' + (gt ? 'mari' : 'mici') + ' decât ' + v + '**.', { k: gt ? 'gt' : 'lt', v: String(v) }, mk(gt), mk(!gt), v + ' = √' + v * v + ', deci un radical este mai mare decât ' + v + ' când sub el avem mai mult decât ' + v * v + '. La sume și diferențe aproximăm radicalul.', v + ' = √' + v * v);
  };
  G.ineqSwipe = function (R, lvl) {
    var k = R.int(2, 9), T = [['a < b', 'a + ' + k + ' < b + ' + k], ['a < b', 'a − ' + k + ' < b − ' + k], ['a < b', k + 'a < ' + k + 'b'], ['a < b', '−a > −b'], ['a < b', '−' + k + 'a > −' + k + 'b'], ['a > b', 'a + √' + k + ' > b + √' + k], ['a > b', '−a < −b']], W = [['a < b', '−a < −b'], ['a < b', '−' + k + 'a < −' + k + 'b'], ['a < b', 'a − ' + k + ' > b − ' + k], ['a > b', '−' + k + 'a > −' + k + 'b'], ['a < b', 'a^2 < b^2'], ['a > b', 'a − √' + k + ' < b − √' + k]];
    var f = function (z) { return { t: z[0] + '\natunci ' + z[1], imp: z }; };
    return swipe(R, 'Dacă prima relație este adevărată, este mereu adevărată și a doua?', T.map(f), W.map(f), 'Când adunăm sau scădem același număr, semnul rămâne. Rămâne și la înmulțirea cu un număr pozitiv. La înmulțirea cu un număr negativ, semnul se întoarce.', 'Încearcă cu a = −3 și b = 2.');
  };

  /* ================= 3.3 Proporții ================= */
  G.propX = function (R, lvl) {
    var a = R.int(2, 9), b, k = R.int(2, 9); do { b = R.int(2, 9); } while (PM.gcd(a, b) !== 1); var pos = lvl === 0 ? 0 : R.int(0, 3), z = [a * k, b * k, a, b], x = z[pos], s = z.map(String); s[pos] = 'x';
    var cr = pos === 0 || pos === 3 ? [z[1], z[2], z[3 - pos]] : [z[0], z[3], z[3 - pos]];
    return { t: 'num', kind: 'solve', q: 'Află termenul necunoscut.', eq: fr(s[0], s[1]) + ' = ' + fr(s[2], s[3]), a: F(x), form: 'int', why: 'Produsul mezilor este egal cu produsul extremilor: x = ' + cr[0] + ' · ' + cr[1] + ' : ' + cr[2] + ' = ' + x + '.', hint: 'Înmulțește pe diagonală.' };
  };
  G.ratioFill = function (R, lvl) {
    var r = R.pick([[2, 3], [3, 4], [2, 5], [3, 5], [1, 3], [4, 5]]), k = R.int(2, 4), j = k + R.int(1, 2), T = some(R, function (i) { return [r[0] * k, r[1] * k, r[0] * j, r[1] * j, R.int(5, 30)][Math.min(i, 4)]; }, 5, String), S = [];
    if (T.length < 5) return G.ratioFill(R, lvl); T.forEach(function (p, i) { T.forEach(function (q, l) { if (i !== l && p * r[1] === q * r[0]) S.push([String(p), String(q)]); }); });
    return { t: 'fill', q: 'Alege două numere care formează un raport egal.', eqs: [fr(r[0], r[1]) + ' = {▢/▢}'], tiles: R.shuffle(T).map(String), sols: S, why: 'Amplificăm raportul: ' + fr(r[0], r[1]) + ' = ' + fr(S[0][0], S[0][1]) + ', pentru că ' + r[0] + ' · ' + S[0][1] + ' = ' + r[1] + ' · ' + S[0][0] + '.', hint: 'Înmulțește ambii termeni cu același număr.' };
  };
  G.ratioMaze = function (R, lvl) {
    var r = R.pick([[2, 3], [3, 4], [2, 5], [3, 5]]), fmt = function (a, b, i) { return i % 3 === 2 ? a + ' : ' + b : fr(a, b); }, seen = 0;
    var good = function () { var k = R.int(2, 14); return fmt(r[0] * k, r[1] * k, seen++); }, bad = function () { var k = R.int(2, 9), a = r[0] * k + R.pick([-1, 1, 2]), b = r[1] * k + R.pick([0, 1]); if (a * r[1] === b * r[0] || a < 1) return bad(); return fmt(a, b, seen++); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe rapoarte egale cu ' + fr(r[0], r[1]) + '.', { k: 'eq', v: fr(r[0], r[1]) }, good, bad, 'Două rapoarte sunt egale dacă se simplifică la aceeași fracție. De exemplu, ' + fr(r[0] * 4, r[1] * 4) + ' = ' + fr(r[0], r[1]) + ', simplificat cu 4.', 'Simplifică fiecare raport.');
  };
  G.recipe9 = function (R, lvl) {
    var Z = R.pick([['O rețetă pentru ', ' porții cere ', ' g de făină. Câte grame trebuie pentru ', ' porții?', [20, 25, 30, 40, 50]], ['O imprimantă tipărește în ', ' minute ', ' de pagini. Câte pagini tipărește în ', ' minute?', [20, 30, 40, 25]], ['O mașină consumă pentru ', ' km ', ' ml de benzină. Câți mililitri consumă pentru ', ' km?', [60, 70, 80]]]), u = R.pick(Z[4]), a = R.int(2, 6), b; do { b = R.int(3, 15); } while (b === a);
    if (/imprimantă/.test(Z[0])) { while (a * u % 100 < 20 && a * u % 100 !== 0) a++; if (a === b) b++; } var A = a * u, x = b * u;
    return { t: 'num', eq2: A + ' · ' + b + ' : ' + a, q: Z[0] + a + Z[1] + A + Z[2] + b + Z[3], a: F(x), form: 'int', why: 'Mărimile cresc împreună. La o unitate revin ' + A + ' : ' + a + ' = ' + u + ', deci la ' + b + ' revin ' + u + ' · ' + b + ' = ' + x + '.', hint: 'Află întâi cât revine la 1.' };
  };
  G.inverse9 = function (R, lvl) {
    var Z = R.pick([['muncitori termină o lucrare în ', ' zile. În câte zile o termină ', ' muncitori, dacă lucrează la fel?'], ['robinete umplu un bazin în ', ' ore. În câte ore îl umplu ', ' robinete la fel?'], ['tractoare ară un câmp în ', ' ore. În câte ore îl ară ', ' tractoare la fel?']]), a, b, d, T; do { a = R.int(2, 8); b = R.int(2, 12); d = R.int(3, 18); T = a * d; } while (a === b || T % b !== 0 || T / b < 2);
    return { t: 'num', eq2: a + ' · ' + d + ' : ' + b, q: a + ' ' + Z[0] + d + Z[1] + b + Z[2], a: F(T / b), form: 'int', why: 'Dacă sunt ' + (b > a ? 'mai mulți, durează mai puțin' : 'mai puțini, durează mai mult') + '. Unul singur ar avea nevoie de ' + a + ' · ' + d + ' = ' + T + ', iar ' + b + ' au nevoie de ' + T + ' : ' + b + ' = ' + T / b + '.', hint: 'Cât i-ar lua unuia singur?' };
  };

  /* ================= 3.4 Procente ================= */
  G.pctPull = function (R, lvl) {
    var base = R.pick([200, 400, 500, 800, 1000].slice(0, lvl === 0 ? 3 : 5)), up = R.bool(), p = R.pick(lvl === 0 ? [10, 20, 25, 50] : [5, 15, 30, 35, 40, 45]), ch = base * p / 100, to = up ? base + ch : base - ch;
    return { t: 'pct', base: base, max: base * 2, step: base / 20, unit: 'lei', to: to, p: up ? p : -p, q: 'Un ' + R.pick(['ceas', 'rucsac', 'telefon', 'scaun']) + ' costa ' + PM.pl(base, 'leu', 'lei') + '. Prețul a ' + (up ? 'crescut' : 'scăzut') + ' cu ' + p + '%. Trage până la prețul nou.', why: p + '% din ' + base + ' înseamnă ' + base + ' · ' + fr(p, 100) + ' = ' + ch + ' lei. Prețul nou este ' + base + (up ? ' + ' : ' − ') + ch + ' = ' + to + ' lei.', hint: '10% din ' + base + ' înseamnă ' + base / 10 + ' lei.' };
  };
  var PC = [[50, '{1/2}'], [25, '{1/4}'], [75, '{3/4}'], [20, '{1/5}'], [10, '{1/10}'], [40, '{2/5}'], [60, '{3/5}'], [5, '{1/20}'], [80, '{4/5}'], [30, '{3/10}'], [100, '1'], [150, '{3/2}'], [120, '{6/5}']];
  G.pctMem = function (R, lvl) { return memory(R, lvl, 'Găsește perechile: procentul și fracția lui.', R.shuffle(PC.slice(0, lvl === 2 ? 13 : 10)).slice(0, 6).map(function (z) { return [z[0] + '%', z[1]]; }), 'Procentul se scrie ca fracție cu numitorul 100, apoi se simplifică: 40% = {40/100} = {2/5}.'); };
  G.pctBack = function (R, lvl) {
    var up = lvl > 0 && R.bool(), p = R.pick([10, 20, 25, 30, 40, 50]), base = 100 * R.int(1, 9) * (p === 25 ? 1 : 1), now = up ? base + base * p / 100 : base - base * p / 100, k = up ? 100 + p : 100 - p;
    return { t: 'num', eq2: now + ' : ' + fr(k, 100), q: 'După o ' + (up ? 'scumpire' : 'reducere') + ' de ' + p + '%, o jachetă costă ' + PM.pl(now, 'leu', 'lei') + '. Cât costa înainte, în lei?', a: F(base), form: 'int', why: 'Prețul nou este ' + k + '% din cel vechi. Deci prețul vechi este ' + now + ' : ' + k + ' · 100 = ' + base + ' lei.', hint: 'Ce procent din prețul vechi este prețul nou?' };
  };
  G.pctTwice = function (R, lvl) {
    var p = R.pick([10, 20, 30, 50]), q = R.pick([10, 20, 30, 40, 50]), up2 = lvl === 0 || R.bool(), f = PM.mul(F(100 + p, 100), F(up2 ? 100 + q : 100 - q, 100)), d = PM.val(f) * 100 - 100, D = Math.round(d), s = function (x) { return x === 0 ? 'Nu s-a schimbat' : (x > 0 ? 'A crescut cu ' : 'A scăzut cu ') + Math.abs(x) + '%'; }, naive = up2 ? p + q : p - q;
    return mcS(R, 'Un preț crește cu ' + p + '%, apoi ' + (up2 ? 'crește' : 'scade') + ' cu ' + q + '%. Cu cât s-a schimbat față de început?', s(D), [s(naive), s(-D || 5), s(D + 5), s(D - 5)].filter(function (x) { return x !== s(D); }), { kind: 'pct2', p: p, z: up2 ? q : -q, why: 'Pornim de la 100 de lei. După prima schimbare: ' + (100 + p) + ' lei. A doua se calculează din ' + (100 + p) + ', nu din 100: obținem ' + fd(PM.mul(f, F(100))) + ' lei.', hint: 'Pornește de la 100 de lei.' });
  };
  G.pctPart = function (R, lvl) {
    var N = R.pick([20, 25, 40, 50, 80, 200]), p; do { p = R.int(1, 19) * 5; } while (N * p % 100 !== 0); var x = N * p / 100;
    if (lvl > 0 && R.bool()) return { t: 'num', eq2: x + ' : ' + N + ' · 100', q: 'Din ' + PM.pl(N, 'bilet', 'bilete') + ', ' + x + ' sunt câștigătoare. Ce procent înseamnă?', a: F(p), form: 'int', why: fr(x, N) + ' = ' + fr(p, 100) + ', adică ' + p + '%.', hint: 'Scrie raportul și adu-l la numitorul 100.' };
    return { t: 'num', eq2: N + ' · ' + fr(p, 100), q: 'Cât este ' + p + '% din ' + N + '?', a: F(x), form: 'int', why: p + '% din ' + N + ' înseamnă ' + N + ' · ' + fr(p, 100) + ' = ' + x + '.', hint: 'Înlocuiește procentul cu o fracție.' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

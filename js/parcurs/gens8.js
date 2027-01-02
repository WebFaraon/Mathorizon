/* ============================================================
   Parcurs: generatoare pentru clasa a 8-a, capitolul 1 (Numere reale), temele 1 - 3.
   Ordinea și noțiunile sunt cele din manual, exercițiile sunt proprii. Se adaugă în același obiect G din gens.js.
   Tipurile noi (magic, word, scale, pop, chain) sunt descrise în games.js; ajutoarele comune sunt în PG.h9 și PG.h8.
   Notații: ℝ_+ = numerele reale nenegative, ℝ_− = nepozitive, ℝ^{*} = fără 0.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens9b.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, F = PM.F, fs = PM.fmtF, fd = PM.fmtDec;
  var fr = H.fr, I = H.I, P = H.P, some = H.some, swipe = H.swipe, st = H.st, maze = H.maze, memory = H.memory, nonSq = H.nonSq, cmp3 = H.cmp3, frac = H.frac;
  var X = PG.h8 = {};
  var vf = PM.val;

  /* ---------- ajutoare pentru jocurile noi ---------- */
  var WORDS = X.WORDS = [
    [['EULER', 'matematician elvețian care a făcut cunoscută litera π'], ['GAUSS', 'matematician german, numit „prințul matematicienilor”'], ['HERON', 'inventator grec, cunoscut pentru formula ariei unui triunghi'], ['VIETE', 'matematician francez care a pus litere în calcule']],
    [['EUCLID', 'matematician grec, autorul lucrării „Elementele”'], ['THALES', 'unul dintre primii matematicieni greci, din orașul Milet'], ['NEWTON', 'savant englez care a descris legea atracției universale'], ['PASCAL', 'savant francez care a construit o mașină de calculat'], ['FERMAT', 'matematician francez, cunoscut pentru „marea teoremă”']],
    [['HIPATIA', 'matematiciană și astronomă din Alexandria'], ['ARHIMEDE', 'savant grec care a găsit o aproximare foarte bună a lui π'], ['PITAGORA', 'matematician grec. Teorema lui leagă laturile triunghiului dreptunghic'], ['NOETHER', 'matematiciană germană, una dintre marile algebriste ale lumii']]
  ];
  /* gen() dă {t, v}; numerele alese sunt la distanță de cel puțin gap unul de altul */
  X.word = function (R, lvl, q, gen, gap, why, hint) {
    var w = R.pick(WORDS[lvl]), n = w[0].length, L = [], g = 0;
    while (L.length < n && g++ < 4000) { var x = gen(L.length); if (L.every(function (y) { return Math.abs(y.v - x.v) > gap && y.t !== x.t; })) L.push(x); }
    L.sort(function (a, b) { return a.v - b.v; }); var ds = lvl > 0 && R.bool(0.35); if (ds) L.reverse();
    return { t: 'word', q: q, items: L.map(function (x) { return x.t; }), word: w[0], about: w[1], desc: ds, why: why, hint: hint };
  };
  X.pop = function (R, q, rule, good, bad, why, hint, k) {
    k = k || R.int(4, 5); var gs = some(R, good, k), bs = some(R, bad, 9 - gs.length);
    return { t: 'pop', q: q, rule: rule, items: R.shuffle(gs.map(function (t) { return { t: t, ok: true }; }).concat(bs.map(function (t) { return { t: t, ok: false }; }))), why: why, hint: hint };
  };
  X.scale = function (q, left, tiles, ans, why, hint) { return { t: 'scale', q: q, left: left, tiles: tiles, ans: ans, why: why, hint: hint }; };
  /* operația unui lanț: semnul și numărul */
  var op = X.op = function (o, n) { var f = n && n.d ? n : F(n || 0); return { o: o, n: f, t: o === '√' ? '√x' : o === '^' ? 'x^2' : o + ' ' + PM.par(f, false) }; };
  var opd = X.opd = function (o, f) { return { o: o, n: f, t: o + ' ' + PM.par(f, true) }; };
  X.chain = function (q, start, ops, hide, extra) {
    var v = [start]; ops.forEach(function (z, i) { var a = v[i], n = z.n; v.push(z.o === '+' ? PM.add(a, n) : z.o === '−' ? PM.sub(a, n) : z.o === '·' ? PM.mul(a, n) : z.o === ':' ? PM.div(a, n) : z.o === '^' ? PM.mul(a, a) : PM.sqrtF(a)); });
    var o = { t: 'chain', q: q, vals: v, ops: ops, hide: hide }; for (var k in extra) o[k] = extra[k]; return o;
  };
  /* se poate completa pătratul doar din ce se vede? */
  var LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function magOk(hide, sum) { var k = []; for (var i = 0; i < 9; i++) k.push(hide.indexOf(i) < 0); for (var z = 0; z < 9; z++) LN.forEach(function (L) { var u = L.filter(function (i) { return !k[i]; }); if (!u.length) sum = true; if (sum && u.length === 1) k[u[0]] = true; }); return k.every(Boolean); }
  X.magic = function (R, lvl, c, unit, base) {
    var a, b, hide, k = tier(lvl, 3, 4, 5), show = lvl < 2; do { a = R.int(-5, 5); b = R.int(-5, 5); } while (!a || !b || Math.abs(a) === Math.abs(b) || Math.abs(a) === 2 * Math.abs(b) || Math.abs(b) === 2 * Math.abs(a));
    var v = [-a, a + b, -b, a - b, 0, b - a, b, -a - b, a].map(function (x) { return PM.mul(F(c + x), unit); }), g = 0;
    do { hide = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, k).sort(); } while (!magOk(hide, show) && g++ < 500);
    var o = { t: 'magic', v: v, hide: hide }, S = PM.mul(F(3 * c), unit); if (show) o.s = S; if (base) o.base = base; else if (unit.d === 10) o.dec = true; o.S = S; return o;
  };

  /* ================= 1.1 Submulțimile lui ℝ ================= */
  var BS = ['ℕ', 'ℤ', 'ℚ', 'ℝ'];
  /* un număr cu felul (0 natural, 1 întreg negativ, 2 rațional, 3 irațional) și semnul lui */
  function real(R, lvl) {
    if (R.bool(0.16)) return { t: '0', k: 0, s: 0 };
    var k = R.int(0, 3), neg = k === 1 || (k > 1 && R.bool()), c = R.int(2, 9), t;
    if (k < 2) t = R.pick([String(R.int(1, 30)), '√' + c * c]); else if (k === 2) t = R.pick([fs(frac(R, 9, 9)), '0,(' + R.int(1, 8) + ')', R.int(1, 9) + ',' + R.int(1, 9)]); else t = R.pick(['√' + nonSq(R, 2, 40), 'π', R.int(2, 4) + '√' + R.pick([2, 3, 5])]);
    return { t: (neg ? '−' : '') + t, k: k, s: neg ? -1 : 1 };
  }
  function setOf(R, lvl) { var b = R.int(0, 3), sg = b === 0 ? '' : R.pick(['', '_+', '_−']), z = R.bool() || !sg; if (lvl === 0 && sg) z = false; return { b: b, sg: sg, z: z, t: BS[b] + sg + (z ? '^{*}' : '') }; }
  function inSet(x, s) { return x.k <= s.b && !(s.z && x.s === 0) && !(s.sg === '_+' && x.s < 0) && !(s.sg === '_−' && x.s > 0); }
  var NOTE = 'Steluța scoate numărul 0. Semnul + păstrează numerele pozitive și pe 0, iar semnul − păstrează numerele negative și pe 0.';
  G.subSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 40; i++) { var x = real(R, lvl), s = setOf(R, lvl), n = R.bool(0.3); (inSet(x, s) !== n ? T : W).push({ t: x.t + (n ? ' ∉ ' : ' ∈ ') + s.t }); }
    return swipe(R, 'Adevărat sau fals?', T, W, NOTE, 'Verifică întâi ce fel de număr este, apoi semnul lui.');
  };
  G.subPop = function (R, lvl) {
    var s; do { s = setOf(R, lvl); } while (s.b === 0 || (s.b === 3 && !s.sg));   /* o mulțime cu destule numere și în ea, și în afara ei */
    var pk = function (inn) { return function () { var x, g = 0; do { x = real(R, lvl); } while (inSet(x, s) !== inn && g++ < 400); return x.t; }; };
    return X.pop(R, 'Sparge baloanele cu numere din mulțimea ' + s.t + '.', { k: 'sub', s: s.t }, pk(true), pk(false), NOTE, 'Citește întâi litera, apoi semnele de lângă ea.');
  };
  G.subMatch = function (R, lvl) {
    var L = [['ℕ', '⟨0, 1, 2, …⟩'], ['ℕ^{*}', '⟨1, 2, 3, …⟩'], ['ℤ_−', '⟨…, −2, −1, 0⟩'], ['ℤ_−^{*}', '⟨…, −3, −2, −1⟩'], ['ℤ^{*}', '⟨…, −2, −1, 1, 2, …⟩']];
    return { t: 'match', kind: 'subset', q: 'Unește fiecare notație cu mulțimea ei.', pairs: R.shuffle(L).slice(0, lvl === 0 ? 4 : 5), why: NOTE, hint: 'Uită-te dacă 0 este în mulțime.' };
  };

  /* ================= 1.2 Fracții și zecimale ================= */
  G.formMaze = function (R, lvl) {
    var f; do { f = F(R.int(1, 9), R.pick(lvl === 0 ? [2, 4, 5] : lvl === 1 ? [4, 5, 8] : [3, 6, 9])); } while (f.d === 1 || vf(f) > 2);
    var good = function (i) { var k = R.int(2, 12), z = R.int(0, 9); if (z === 0) return fd(f); if (z === 1) { var a = F(R.int(1, 3), f.d), b = PM.sub(f, a); if (b.n > 0) return fs(b) + ' + ' + fs(a); } if (z === 2) return fs(PM.add(f, F(1))) + ' − 1'; return fr(f.n * k, f.d * k); };
    var bad = function () { var k = R.int(2, 9), z = R.int(0, 3); if (z === 0) { var q = PM.add(f, F(R.pick([1, 2, 3, 5, 10]), 100)); return PM.decInfo(q).per ? '0,' + R.int(1, 9) + R.int(1, 9) : fd(q); } return fr(f.n * k + (z === 1 ? 1 : 0), f.d * k + (z === 1 ? 0 : z)); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe scrieri ale numărului **' + fs(f) + '**.', { k: 'eq', v: fs(f) }, good, bad, 'Același număr se poate scrie în multe feluri. Amplificăm fracția sau facem împărțirea: ' + fs(f) + ' = ' + fd(f) + '.', 'Simplifică fiecare fracție.');
  };
  G.decWord = function (R, lvl) {
    var gen = function () { var f = R.bool(0.5) ? F(R.int(-30, 40), 10) : frac(R, 11, 9); if (lvl && R.bool(0.4)) f = PM.neg(f); return { t: R.bool() || PM.decInfo(f).per.length > 1 ? fs(f) : fd(f), v: vf(f) }; };
    return X.word(R, lvl, 'Așază numerele în ordine și află cuvântul.', gen, 0.04, 'Scriem toate numerele ca zecimale și le comparăm. Dintre două numere negative, mai mic este cel mai depărtat de 0.', 'Transformă fracțiile în numere zecimale.');
  };
  G.perCmp = function (R, lvl) {
    var d = R.int(1, 8), k = R.int(0, lvl === 0 ? 1 : 3), a = '0,(' + d + ')', b = k === 0 ? '0,' + d + d : k === 1 ? '0,' + d + (d + 1) : k === 2 ? fr(d, 9) : '0,' + d + '(' + d + ')', w = PM.F(d, 9), v = k === 0 ? F(11 * d, 100) : k === 1 ? F(10 * d + d + 1, 100) : w, sw = R.bool();
    return cmp3('Ce semn punem?', sw ? b + '  ▢  ' + a : a + '  ▢  ' + b, (vf(w) - vf(v)) * (sw ? -1 : 1), a + ' = 0,' + d + d + d + d + '… Cifra ' + d + ' se repetă fără sfârșit. ' + (k > 1 ? 'Cele două scrieri arată același număr, ' + fr(d, 9) + '.' : 'Comparăm cifră cu cifră.'), 'Scrie mai multe zecimale ale numărului periodic.');
  };

  /* ================= 1.3 Modulul ================= */
  G.distAx = function (R, lvl) {
    var u = lvl === 0 ? 1 : R.pick([1, 2, 10]), a, b; do { a = F(R.int(-9 * u, 2 * u), u); b = F(R.int(-4 * u, 9 * u), u); } while (PM.eq(a, b) || a.n === 0 || b.n === 0 || (lvl > 0 && a.n > 0)); var d = PM.sub(b, a); if (d.n < 0) d = PM.neg(d);
    return { t: 'num', q: R.pick(['Ce distanță este pe axă între ' + fd(a) + ' și ' + fd(b) + '?', 'Două puncte de pe axă au coordonatele ' + fd(a) + ' și ' + fd(b) + '. Ce distanță este între ele?']), eq2: '|' + PM.par(a, true) + ' − ' + PM.par(b, true) + '|', a: d, form: d.d === 1 ? 'int' : 'dec', why: 'Distanța dintre două numere este modulul diferenței lor: |' + PM.par(a, true) + ' − ' + PM.par(b, true) + '| = ' + fd(d) + '.', hint: 'Scade numerele, apoi ia modulul.' };
  };
  G.modPop = function (R, lvl) {
    var n = R.int(3, 7), less = lvl === 0 || R.bool();
    var mk = function (inn) { return function () { var x, v, g = 0; do { var z = R.int(0, 3), s = R.sign(); if (z === 0) { v = R.int(0, 11); x = String(v); } else if (z === 1) { v = R.int(2, 80); x = '√' + v; v = Math.sqrt(v); } else { v = R.int(5, 110); if (v % 10 === 0) v++; x = fd(F(v, 10)); v /= 10; } } while ((Math.abs(v - n) < 0.04 || (v < n) !== (inn === less)) && g++ < 400); return (s < 0 && v ? '−' : '') + x; }; };
    return X.pop(R, 'Sparge baloanele cu numere x pentru care **|x| ' + (less ? '<' : '>') + ' ' + n + '**.', { k: less ? 'modlt' : 'modgt', v: n }, mk(true), mk(false), '|x| este distanța până la 0. ' + (less ? 'Ne trebuie numerele dintre −' + n + ' și ' + n + '.' : 'Ne trebuie numerele mai mici decât −' + n + ' sau mai mari decât ' + n + '.'), 'Nu te uita la semn, ci la distanța până la 0.');
  };
  /* o scriere cu modul, cu valoarea v */
  function modT(R, v, lvl) { var k = R.int(1, 9), z = R.int(0, lvl === 0 ? 1 : 3); return z === 0 ? '|−' + v + '|' : z === 1 ? '|' + k + ' − ' + (k + v) + '|' : z === 2 ? '|−' + (v + k) + ' + ' + k + '|' : '√[(−' + v + ')^2]'; }
  function weights(R, lvl, text) {
    var a, b, c, d; do { a = R.int(2, 9); b = R.int(2, 9); c = R.int(1, a + b - 1); d = a + b - c; } while (c === d || c === a || c === b); var extra = some(R, function () { var x; do { x = R.int(1, 12); } while (x === c || x === d || x === a + b); return x; }, tier(lvl, 2, 3, 3));
    var used = {}, tx = function (v) { var t, g = 0; do { t = text(v); } while (used[t] && g++ < 50); used[t] = 1; return { t: t, v: v }; }, L = [tx(a), tx(b)], T = [tx(c), tx(d)].concat(extra.map(tx));
    return { left: L, tiles: T, ans: T[0].t + ' + ' + T[1].t, s: a + b, a: a, b: b, c: c, d: d };
  }
  G.modScale = function (R, lvl) {
    var w = weights(R, lvl, function (v) { return modT(R, v, lvl); });
    return X.scale('Pune greutățile potrivite, ca balanța să stea dreaptă.', w.left, w.tiles, w.ans, 'În stânga sunt ' + w.a + ' + ' + w.b + ' = ' + w.s + '. În dreapta se potrivesc ' + w.ans + ' = ' + w.c + ' + ' + w.d + ' = ' + w.s + '.', 'Scrie valoarea fiecărui modul.');
  };

  /* ================= 1.4 Compararea ================= */
  G.realWord = function (R, lvl) {
    var gen = function () { var z = R.int(0, 3), s = R.bool(tier(lvl, 0.2, 0.4, 0.5)) ? -1 : 1, v, t; if (z === 0) { v = R.int(1, 9); t = String(v); } else if (z === 1) { v = nonSq(R, 2, 80); t = '√' + v; v = Math.sqrt(v); } else if (z === 2) { v = R.int(11, 89); if (v % 10 === 0) v++; t = fd(F(v, 10)); v /= 10; } else { v = R.int(2, 4); var r = R.pick([2, 3, 5]); t = v + '√' + r; v *= Math.sqrt(r); } return { t: (s < 0 ? '−' : '') + t, v: s * v }; };
    return X.word(R, lvl, 'Așază numerele în ordine și află cuvântul.', gen, 0.12, 'Ca să comparăm, punem totul sub radical: 3 = √9, iar 2√5 = √20. Numerele negative sunt mai mici decât cele pozitive.', 'Compară pătratele numerelor pozitive.');
  };
  G.shopCmp = function (R, lvl) {
    var e = R.int(12, 90), r = R.pick([19, 20, F(39, 2)]), rt = r.d ? r : F(r), v = PM.mul(F(e), rt), same = R.bool(0.2), lei; do { lei = Math.round(vf(v)) + (same ? 0 : R.sign() * R.int(3, 40)); } while (!same && lei === vf(v)); if (same && v.d !== 1) { e++; v = PM.mul(F(e), rt); lei = vf(v); }
    var th = R.pick(['Un ghiozdan', 'O bicicletă de copii', 'O pereche de căști', 'Un ceas']), d = vf(v) - lei;
    return { t: 'mc', kind: 'shop', e: e, r: rt, lei: lei, fixed: true, q: th + ' costă ' + PM.pl(e, 'euro', 'euro') + ' în primul magazin și ' + PM.pl(lei, 'leu', 'lei') + ' în al doilea. Un euro valorează ' + fd(rt) + ' lei. Unde este mai ieftin?', opts: ['În primul magazin', 'În al doilea magazin', 'Prețul este același'], a: d < 0 ? 0 : d > 0 ? 1 : 2, why: 'Scriem prețurile în aceeași monedă: ' + e + ' · ' + fd(rt) + ' = ' + fd(v) + '. Comparăm ' + fd(v) + ' lei cu ' + lei + ' lei.', hint: 'Transformă euro în lei.' };
  };

  /* ================= 2.1 Adunarea și scăderea ================= */
  G.magSum = function (R, lvl) {
    var u = tier(lvl, F(1), R.pick([F(1), F(1, 10)]), R.pick([F(1), F(1, 10), F(1, 2)])), o = X.magic(R, lvl, lvl === 0 ? R.int(-2, 6) : R.int(-6, 6), u), f = o.dec ? fd : fs;
    o.q = 'Completează pătratul magic.'; o.why = 'Suma de pe fiecare linie este ' + f(o.S) + '. Numărul din mijloc este a treia parte din ea, adică ' + f(o.v[4]) + '.'; o.hint = lvl < 2 ? 'Începe cu o linie în care lipsește un singur număr.' : 'Caută întâi o linie completă. Ea îți dă suma.'; return o;
  };
  G.sumPop = function (R, lvl) {
    var mk = function (neg) { return function () { var a, b, u = lvl === 0 ? 1 : R.pick([1, 10]), s, g = 0; do { a = R.int(-12, 12); b = R.int(-12, 12); s = a + b; } while ((!a || !b || !s || (s < 0) !== neg || (a > 0 && b > 0)) && g++ < 300); return fd(F(a, u)) + (b < 0 && R.bool() ? ' + (' + fd(F(b, u)) + ')' : b < 0 ? ' − ' + fd(F(-b, u)) : ' + ' + fd(F(b, u))); }; };
    return X.pop(R, 'Sparge baloanele cu rezultat **negativ**.', { k: 'neg' }, mk(true), mk(false), 'La semne diferite, rezultatul are semnul numărului cu modulul mai mare. De exemplu, −9 + 4 = −5.', 'Compară modulele celor două numere.');
  };
  G.addChain = function (R, lvl) {
    var n = tier(lvl, 3, 4, 4), u = lvl === 0 ? 1 : 10, ops = [], i; for (i = 0; i < n; i++) { var f; do { f = F(R.int(-9 * u, 12 * u), u); } while (f.n === 0); ops.push(opd(R.pick(['+', '−']), f)); }
    var hide = []; for (i = 1; i <= n; i++) hide.push(i); var s = F(R.int(-9 * u, 9 * u), u), o = X.chain('Completează lanțul, pas cu pas.', s, ops, hide, { dec: true, hint: 'A scădea un număr înseamnă a aduna opusul lui.' });
    o.why = 'Rezultatele sunt, pe rând: ' + o.vals.slice(1).map(fd).join('; ') + '. A scădea un număr negativ înseamnă a aduna opusul lui.'; return o;
  };
  G.tempNum = function (R, lvl) {
    var u = lvl === 0 ? 1 : 2, a, b, c; do { a = R.int(-15 * u, -2 * u); b = R.int(3 * u, 14 * u); c = R.int(2 * u, 12 * u); } while (a + b - c === 0 || a + b - c > 0 && lvl === 2); var z = [a, b, c].map(function (x) { return F(x, u); }), v = F(a + b - c, u), t = z.map(fd), A = PM.par(z[0], true);
    return { t: 'num', q: R.pick(['Dimineața erau ' + t[0] + ' grade. Până la prânz temperatura a crescut cu ' + t[1] + ' grade, iar seara a scăzut cu ' + t[2] + '. Câte grade sunt seara?', 'Un submarin este la ' + t[0] + ' metri față de nivelul mării. Urcă ' + t[1] + ' metri, apoi coboară ' + t[2] + ' metri. La ce nivel ajunge?'].slice(0, a + b < 0 ? 2 : 1)), eq2: A + ' + ' + t[1] + ' − ' + t[2], a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Calculăm pe rând: ' + t[0] + ' + ' + t[1] + ' = ' + fd(PM.add(z[0], z[1])) + ', apoi scădem ' + t[2] + ' și obținem ' + fd(v) + '.', hint: 'Creșterea se adună, scăderea se scade.' };
  };

  /* ================= 2.2 Înmulțirea și împărțirea ================= */
  G.signMaze = function (R, lvl) {
    var mk = function (neg) { return function () { var k = R.int(2, lvl === 0 ? 2 : 3), a = [], s = 1, i, dv = lvl > 0 && k === 2 && R.bool(0.4); for (i = 0; i < k; i++) { var x = R.int(1, 9) * R.sign(); a.push(x); s *= x < 0 ? -1 : 1; } if ((s < 0) !== neg) a[0] = -a[0]; if (dv) a[0] *= Math.abs(a[1]); return a.map(function (x, j) { return j ? P(x) : I(x); }).join(dv ? ' : ' : ' · '); }; };
    var neg = R.bool(0.65); return maze(R, 'Du bufnița la cadou. Calcă doar pe rezultate **' + (neg ? 'negative' : 'pozitive') + '**.', { k: neg ? 'neg' : 'pos' }, mk(neg), mk(!neg), 'Numărăm factorii negativi. Dacă sunt în număr impar, rezultatul este negativ. Dacă sunt în număr par, rezultatul este pozitiv.', 'Nu calcula. Numără doar semnele minus.');
  };
  G.mulChain = function (R, lvl) {
    var b = R.int(2, 6), a = R.int(2, 5), c = R.int(2, 5), s = b * R.int(1, 5) * R.sign(), ops = [op(':', F(-b)), op('·', F(R.sign() * a)), op('+', F(R.int(1, 9) * R.sign()))]; if (lvl) ops.push(op('·', F(-c)));
    if (lvl === 2) { ops[1] = op('·', F(R.sign() * a, 2)); ops[3] = op('·', F(-2)); }
    var o = X.chain('Completează lanțul, pas cu pas.', F(s), ops, ops.map(function (_, i) { return i + 1; }), { hint: 'Hotărăște întâi semnul, apoi calculează.' });
    if (lvl === 2) { o.dec = true; o.ops[1] = opd('·', o.ops[1].n); } o.why = 'Rezultatele sunt, pe rând: ' + o.vals.slice(1).map(fd).join('; ') + '. Două numere cu semne diferite dau la înmulțire și la împărțire un rezultat negativ.'; return o;
  };
  G.backChain = function (R, lvl) {
    var x = R.int(-6, 9) || 4, a = R.int(2, 5) * (lvl === 2 ? -1 : 1), b = R.int(2, 12) * (lvl ? R.sign() : 1), ops = [op('·', F(a)), op(b < 0 ? '−' : '+', F(Math.abs(b)))], y = x * a + b, k = R.int(2, 4); if (lvl) ops.push(op('·', F(k)));
    var n = ops.length, hide = []; for (var i = 0; i < n; i++) hide.push(i); var o = X.chain('M-am gândit la un număr. Vezi ce am făcut cu el și află numărul.', F(x), ops, hide, { hint: 'Mergi de la sfârșit spre început, cu operațiile inverse.' });
    o.why = 'Mergem înapoi: ' + (lvl ? I(y * k) + ' : ' + k + ' = ' + I(y) + ', apoi ' : '') + I(y) + (b < 0 ? ' + ' : ' − ') + Math.abs(b) + ' = ' + I(x * a) + '. La sfârșit ' + I(x * a) + ' : ' + P(a) + ' = ' + I(x) + '.'; return o;
  };

  /* ================= 2.3 Opusul și inversul ================= */
  function invPair(R, lvl) { var f, z = R.int(0, lvl === 0 ? 1 : 3), s = lvl && R.bool(0.4) ? -1 : 1, g = function (a) { return s < 0 ? PM.neg(a) : a; }; if (z === 0) { do { f = frac(R, 9, 9); } while (f.n === 1); return [fs(g(f)), fs(g(F(f.d, f.n))), vf(g(f))]; } if (z === 1) { f = F(R.int(2, 12)); return [fs(g(f)), fs(g(F(1, f.n))), vf(g(f))]; } if (z === 2) { f = F(R.pick([1, 2, 3, 4, 6, 8, 12]), 10); if (f.n === 1) f = F(R.pick([1, 3]), 4); return [fd(g(f)), fs(g(F(f.d, f.n))), vf(g(f))]; } var w = R.int(1, 3), d = R.int(2, 5), n = R.int(1, d - 1); while (PM.gcd(n, d) > 1) n--; f = F(w * d + n, d); return [(s < 0 ? '−' : '') + w + fr(n, d), fs(g(F(d, f.n))), vf(g(f))]; }
  G.invMem = function (R, lvl) {
    var L = [], g = 0; while (L.length < 6 && g++ < 900) { var z = invPair(R, lvl); if (Math.abs(Math.abs(z[2]) - 1) > 1e-9 && z[0] !== z[1] && L.every(function (y) { return Math.abs(y[2] - z[2]) > 1e-9 && Math.abs(y[2] * z[2] - 1) > 1e-9; })) L.push(z); }
    return memory(R, lvl, 'Găsește perechile de numere **inverse**.', L.map(function (z) { return [z[0], z[1]]; }), 'Două numere sunt inverse dacă produsul lor este 1. La o fracție schimbăm numărătorul cu numitorul: {2/3} · {3/2} = 1.', { kind: 'inv' });
  };
  G.oppSwipe = function (R, lvl) {
    var a = R.int(2, 9), n = nonSq(R, 2, 20), p = frac(R, 7, 9), q = F(R.pick([1, 2, 4, 5, 8]), 10), r = R.pick([2, 3, 5]); if (p.n === 1) p = F(2, 7);
    var o = function (x, y) { return 'Opusul lui ' + x + ' este ' + y; }, v = function (x, y) { return 'Inversul lui ' + x + ' este ' + y; };
    var T = [o(a + ' − √' + n, '√' + n + ' − ' + a), o('−' + fs(p), fs(p)), v(fs(p), fr(p.d, p.n)), v(fd(q), fs(F(q.d, q.n))), v('−' + a, '−' + fr(1, a)), v('√' + r, fr('√' + r, r)), o('−√' + n, '√' + n), v(a, fr(1, a))];
    var W = [o(a + ' − √' + n, a + ' + √' + n), o(fs(p), fr(p.d, p.n)), v(fs(p), '−' + fr(p.d, p.n)), v('−' + a, fr(1, a)), v(fd(q), fd(PM.neg(q))), v(a, '−' + a), o(a + ' + √' + n, a + ' − √' + n)];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), 'Un număr și opusul lui au suma 0. Un număr și inversul lui au produsul 1, deci au același semn.', 'Verifică: suma este 0 sau produsul este 1?');
  };
  G.oppInv = function (R, lvl) {
    var a = R.int(2, 9), f = frac(R, tier(lvl, 5, 7, 9), 6), g = PM.neg(F(a)), h = F(f.d, f.n), z = R.bool(), u = z ? PM.add(g, h) : PM.mul(g, h); if (lvl === 0) { f = F(1, R.int(2, 6)); h = F(f.d); u = z ? PM.add(g, h) : PM.mul(g, h); }
    return { t: 'num', q: (z ? 'Adună' : 'Înmulțește') + ' opusul numărului ' + a + ' cu inversul numărului ' + fs(f) + '.', eq2: '−' + a + (z ? ' + ' : ' · ') + fs(h), a: u, form: u.d === 1 ? 'int' : 'frac', why: 'Opusul lui ' + a + ' este −' + a + '. Inversul lui ' + fs(f) + ' este ' + fs(h) + '. Obținem −' + a + (z ? ' + ' : ' · ') + fs(h) + ' = ' + fs(u) + '.', hint: 'Opusul schimbă semnul. Inversul întoarce fracția.' };
  };

  /* ================= 2.4 Proprietăți, ordinea operațiilor ================= */
  G.distSmart = function (R, lvl) {
    var T = R.pick([10, 100]), b = T === 10 ? R.int(2, 8) : R.int(21, 79), mn = lvl > 0 && R.bool(), c = mn ? T + b : T - b, a = lvl === 0 ? F(R.int(11, 49)) : F(R.pick([13, 17, 23, 27, 37, 48, 125]), 10), A = fd(a), v = PM.mul(a, F(T)), sw = R.bool();
    return { t: 'num', q: R.pick(['Calculează cât mai ușor.', 'Dă factor comun, apoi calculează din cap.']), eq: A + ' · ' + c + (mn ? ' − ' : ' + ') + (sw ? b + ' · ' + A : A + ' · ' + b), a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Factorul comun este ' + A + ': ' + A + ' · (' + c + (mn ? ' − ' : ' + ') + b + ') = ' + A + ' · ' + T + ' = ' + fd(v) + '.', hint: 'Ce număr apare în ambele produse?' };
  };
  /* un calcul scurt cu valoarea v */
  function calc(R, v, lvl) { var z = R.int(0, 3), k = R.int(2, 6), a; if (z === 0) { for (a = 2; a < v; a++) if (v % a === 0) return '(−' + a + ') · (−' + v / a + ')'; } if (z === 1) return v * k + ' : ' + k; if (z === 2) return '−' + k + ' + ' + (v + k); return lvl ? k + ' − (−' + v + ') − ' + k : v + k + ' − ' + k; }
  G.opsScale = function (R, lvl) {
    var w = weights(R, lvl, function (v) { return calc(R, v, 0); }); if (lvl === 0) w.tiles = w.tiles.map(function (x) { return { t: String(x.v), v: x.v }; }); w.ans = lvl === 0 ? w.c + ' + ' + w.d : w.ans;
    return X.scale('Calculează fiecare greutate, apoi echilibrează balanța.', w.left, w.tiles, w.ans, 'În stânga sunt ' + w.a + ' + ' + w.b + ' = ' + w.s + '. În dreapta punem ' + w.c + ' + ' + w.d + ' = ' + w.s + '.', 'Află întâi cât cântărește talerul din stânga.');
  };

  /* ================= 2.5 Raționale din iraționale ================= */
  G.ratPop = function (R, lvl) {
    var S = [2, 3, 5, 6, 7], good = function () { var r = R.pick(S), k = R.int(2, 4), z = R.int(0, 4); return z === 0 ? '√' + r + ' · √' + r * k * k : z === 1 ? '√' + r * k * k + ' : √' + r : z === 2 ? '(√' + r + ')^2' : z === 3 ? '√' + r + ' − √' + r : '(−√' + r + ')^2'; };
    var bad = function () { var r = R.pick(S), q, z = R.int(0, 4); do { q = R.pick(S); } while (q === r); return z === 0 ? '√' + r + ' + √' + q : z === 1 ? R.int(1, 9) + ' + √' + r : z === 2 ? '√' + r + ' · √' + q : z === 3 ? '√' + r + ' + √' + r : R.int(2, 5) + ' · √' + r; };
    return X.pop(R, 'Sparge baloanele care dau un rezultat **rațional**.', { k: 'rat' }, good, bad, 'Din numere iraționale poate ieși un număr rațional: √2 · √8 = √16 = 4. Dar √2 + √3 rămâne irațional.', 'La înmulțire și împărțire pune totul sub un singur radical.');
  };
  G.irrCancel = function (R, lvl) {
    var a = R.int(2, 12), b = R.int(1, 12), k = lvl === 0 ? 1 : R.int(1, 4), n = nonSq(R, 2, 15), r = (k === 1 ? '' : k) + '√' + n, z = R.int(0, lvl === 0 ? 1 : 2), e = z === 0 ? '(' + a + ' + ' + r + ') + (' + b + ' − ' + r + ')' : z === 1 ? '(' + a + ' + ' + r + ') − (' + r + ' − ' + b + ')' : '(' + r + ' − ' + a + ') − (' + r + ' + ' + b + ')', v = z === 2 ? -a - b : a + b;
    return { t: 'num', q: R.pick(['Calculează. Radicalii dispar!', 'Desfă parantezele și calculează.']), eq: e, a: F(v), form: 'int', why: 'După ce desfacem parantezele, ' + r + ' apare o dată cu plus și o dată cu minus, deci se reduce. Rămâne ' + (z === 2 ? '−' + a + ' − ' + b : a + ' + ' + b) + ' = ' + I(v) + '.', hint: 'Minusul din fața parantezei schimbă semnele din ea.' };
  };
  G.irrFill = function (R, lvl) {
    var a = R.int(1, 7), b, n = nonSq(R, 2, 12), s, T; do { b = R.int(1, 8); } while (b === a); s = a + b; T = [a, n, b, n, lvl ? s : nonSq(R, 13, 20)]; if (s === n) T[4] = n + 1;
    var S = [], seen = {}; (function go(L, u) { if (L.length === 4) { var z = L.map(function (i) { return T[i]; }); if (Math.abs(z[0] + Math.sqrt(z[1]) + z[2] - Math.sqrt(z[3]) - s) < 1e-9) { var k = z.join('|'); if (!seen[k]) { seen[k] = 1; S.push(z.map(String)); } } return; } T.forEach(function (_, i) { if (u.indexOf(i) < 0) go(L.concat(i), u.concat(i)); }); })([], []);
    return { t: 'fill', q: 'Alege cardurile, ca egalitatea să fie adevărată.', eqs: ['(▢ + √▢) + (▢ − √▢) = ' + s], tiles: T.map(String), sols: S, why: 'Radicalii se reduc dacă sunt la fel: √' + n + ' − √' + n + ' = 0. Rămâne ' + a + ' + ' + b + ' = ' + s + '.', hint: 'Sub cei doi radicali trebuie să fie același număr.' };
  };
  /* mulțimi cu modul, cu centrul în 0 sau în alt punct */
  G.modSetAx = function (R, lvl) {
    var c = lvl === 0 ? 0 : R.pick([-3, -2, -1, 1, 2, 3]), r = R.int(1, c === 0 ? 5 : 3), e = R.bool(), s = e ? ' ≤ ' : ' < ', L = c === 0 ? '|x|' : '|x ' + (c > 0 ? '− ' + c : '+ ' + -c) + '|', q = L + s + r, a = I(c - r) + s + 'x' + s + I(c + r);
    return { t: 'interval', q: 'Arată pe axă mulțimea ⟨x ∈ ℝ ∣ ' + q + '⟩.', min: -7, max: 7, a: c - r, b: c + r, ca: e, cb: e, cond: q, ans: a, why: L + ' este distanța de la x la ' + I(c) + '. Mergem ' + PM.pl(r, 'unitate', 'unități') + ' în fiecare parte: ' + a + '.' + (e ? ' Capetele sunt incluse.' : ' Capetele nu sunt incluse.'), hint: 'Pornește de la ' + I(c) + ' și mergi ' + r + ' în ambele părți.' };
  };
  G.irrStmt = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 12; i++) {
      var r = R.pick([2, 3, 5, 6, 7]), k = R.int(2, 4), a = R.int(1, 9), b = R.int(1, 9), L = [['√' + r + ' · √' + r * k * k, 1], ['√' + r + ' + ' + a, 0], ['(√' + r + ' − ' + a + ') + (' + b + ' − √' + r + ')', 1], ['√' + r * k * k + ' : √' + r, 1], ['√' + r + ' + √' + r, 0], ['(' + a + ' + √' + r + ') + (' + b + ' + √' + r + ')', 0], [k + ' · √' + r, 0]], z = R.pick(L), y = R.bool(); (!!z[1] === y ? T : W).push({ t: z[0] + (y ? ' ∈ ℚ' : ' ∉ ℚ') });
    }
    if (T.length < 4 || W.length < 4) return G.irrStmt(R, lvl);
    return swipe(R, 'Adevărat sau fals? Semnul ∉ înseamnă „nu aparține”.', T, W, 'Suma sau produsul a două numere iraționale poate fi rațional sau irațional. Trebuie să calculăm de fiecare dată.', 'Calculează întâi, apoi vezi dacă a rămas un radical.');
  };

  /* ================= 3.1 Baza, exponentul, semnul ================= */
  G.powPop = function (R, lvl) {
    var pw = function (b, e) { return (b < 0 ? '(' + I(b) + ')' : b) + '^' + (e > 9 ? '{' + e + '}' : e); }, neg = lvl < 2 || R.bool();
    var N = function () { var z = R.int(0, 2); return z === 0 ? pw(-R.int(1, 5), R.pick([1, 3, 5])) : z === 1 ? '−' + R.int(1, 6) + '^' + R.pick([2, 3, 4]) : lvl ? '−(−' + R.int(1, 5) + ')^' + R.pick([2, 4]) : pw(-1, R.int(5, 20) * 2 + 1); };
    var Y = function () { var z = R.int(0, 3); return z === 0 ? pw(-R.int(1, 6), R.pick([2, 4])) : z === 1 ? pw(R.int(1, 6), R.pick([2, 3])) : z === 2 ? pw(-R.int(1, 9), 0) : lvl ? '−(−' + R.int(1, 5) + ')^3' : pw(-1, R.int(5, 20) * 2); };
    return X.pop(R, 'Sparge baloanele cu valoare **' + (neg ? 'negativă' : 'pozitivă') + '**.', { k: neg ? 'neg' : 'pos' }, neg ? N : Y, neg ? Y : N, 'O bază negativă la exponent par dă un număr pozitiv, iar la exponent impar un număr negativ. Atenție la paranteze: (−3)^2 = 9, dar −3^2 = −9.', 'Este minusul în paranteză sau în afara ei?');
  };
  function powT(R, lvl) { var b = R.int(2, 5), e = R.int(0, b < 4 ? 4 : 2), z = R.int(0, lvl === 0 ? 2 : 3), v = Math.pow(b, e); if (z < 2) return { t: b + '^' + e, v: v }; if (z === 2) return { t: '(−' + b + ')^' + e, v: e % 2 ? -v : v }; return { t: '−' + b + '^' + e, v: -v }; }
  G.powWord = function (R, lvl) { return X.word(R, lvl, 'Calculează puterile, așază-le în ordine și află cuvântul.', function () { return powT(R, lvl); }, 0.5, 'Calculăm fiecare putere, cu atenție la semn: (−2)^3 = −8 și (−2)^4 = 16. Orice bază nenulă la puterea 0 dă 1.', 'Scrie pe caiet valoarea fiecărei puteri.'); };
  G.powRank8 = function (R, lvl) { var L = [], g = 0, n = tier(lvl, 4, 4, 5); while (L.length < n && g++ < 900) { var x = powT(R, lvl); if (L.every(function (y) { return y.v !== x.v; })) L.push(x); } L.sort(function (a, b) { return a.v - b.v; }); return { t: 'rank', q: 'Ordonează crescător, de la cel mai mic.', tiles: L.map(function (x) { return x.t; }), why: 'Valorile sunt, în ordine: ' + L.map(function (x) { return I(x.v); }).join(' < ') + '.', hint: 'Calculează fiecare putere.' }; };
  G.unitSum = function (R, lvl) {
    var e1 = R.int(20, 199), e2 = R.int(20, 199), b = R.int(2, 9), c = R.int(2, 3), d = R.int(2, 3), k = lvl ? R.int(2, 6) : 1, s = R.bool(), u = function (e) { return e % 2 ? -1 : 1; }, v = k * u(e1) + (s ? 1 : -1) * u(e2) + 1 + (lvl === 2 ? Math.pow(c, d) : 0);
    return { t: 'num', q: 'Calculează.', eq: (k > 1 ? k + ' · ' : '') + '(−1)^{' + e1 + '}' + (s ? ' + ' : ' − ') + '(−1)^{' + e2 + '} + ' + b + '^0' + (lvl === 2 ? ' + ' + c + '^' + d : ''), a: F(v), form: 'int', why: '−1 la o putere pară dă 1, iar la o putere impară dă −1. Aici (−1)^{' + e1 + '} = ' + I(u(e1)) + ' și (−1)^{' + e2 + '} = ' + I(u(e2)) + '. De asemenea, ' + b + '^0 = 1.', hint: 'Exponentul este par sau impar?' };
  };

  /* ================= 3.2 Regulile ================= */
  G.powMag = function (R, lvl) {
    var b = R.pick([2, 3, 10, 5]), o = X.magic(R, lvl, R.int(9, 14), F(1), b); o.q = 'Completează pătratul magic cu puteri ale lui ' + b + '.'; o.why = 'La înmulțire exponenții se adună. Pe fiecare linie suma exponenților este ' + o.S.n + ', deci în mijloc este ' + b + '^{' + o.v[4].n + '}.'; o.hint = 'Lucrează doar cu exponenții. Pe fiecare linie au aceeași sumă.'; return o;
  };
  G.powScale = function (R, lvl) {
    var three = lvl === 2 && R.bool(), z, L, T, D; if (three) { z = R.pick([[27, '3^3', ['3^2', '(−3)^2', '9^1', '{3^4/3^2}'], 9], [243, '3^5', ['3^4', '9^2', '(−3)^4', '(3^2)^2'], 81]]); D = [['3^1', 3], ['3^0', 1]]; }
    else { z = R.pick([[32, '2^5', ['2^4', '4^2', '16^1', '(−4)^2'], 16], [128, '2^7', ['2^6', '4^3', '8^2', '(2^3)^2'], 64], [16, '2^4', ['2^3', '8^1', '{2^5/2^2}'], 8]]); D = [['2^1', 2], ['3^2', 9], ['5^0', 1]]; }
    var k = three ? 3 : 2, f = R.shuffle(z[2]).slice(0, k); T = f.map(function (t) { return { t: t, v: z[3] }; }).concat(R.shuffle(D).slice(0, 2).map(function (y) { return { t: y[0], v: y[1] }; }));
    return X.scale('Echilibrează balanța cu puteri.', [{ t: z[1], v: z[0] }], T, f.join(' + '), z[1] + ' = ' + k + ' · ' + z[3] + ' = ' + f.join(' + ') + '. Toate cardurile folosite au valoarea ' + z[3] + '.', 'Calculează ' + z[1] + ', apoi valoarea fiecărui card.');
  };
  G.oneBase = function (R, lvl) {
    var p = R.pick([[2, [[4, 2], [8, 3], [16, 4]]], [3, [[9, 2], [27, 3]]], [5, [[25, 2], [125, 3]]]]), A = R.pick(p[1]), B = R.pick(p[1]), m = R.int(2, 6), n = R.int(2, 5), dv = lvl > 0 && R.bool(), e; if (lvl === 0) B = [p[0], 1]; if (A[1] * m <= B[1] * n) m += 6; e = A[1] * m + (dv ? -1 : 1) * B[1] * n; if (A[0] === B[0]) B = [p[0], 1], e = A[1] * m + (dv ? -1 : 1) * n; if (m > 9) m = 9, e = A[1] * m + (dv ? -1 : 1) * B[1] * n;
    var w = function (Z, x) { return Z[0] + '^' + x; }, u = function (Z, x) { return Z[1] === 1 ? '' : w(Z, x) + ' = (' + p[0] + '^' + Z[1] + ')^' + x + ' = ' + p[0] + '^{' + Z[1] * x + '}'; };
    return { t: 'num', kind: 'expo', q: 'Scrie rezultatul ca putere a lui ' + p[0] + '. Ce exponent lipsește?', eq: w(A, m) + (dv ? ' : ' : ' · ') + w(B, n) + ' = ' + p[0] + '^{▢}', a: F(e), form: 'int', why: u(A, m) + (B[1] === 1 ? '' : ' și ' + u(B, n)) + '. La ' + (dv ? 'împărțire exponenții se scad: ' : 'înmulțire exponenții se adună: ') + A[1] * m + (dv ? ' − ' : ' + ') + B[1] * n + ' = ' + e + '.', hint: 'Scrie ' + A[0] + ' ca putere a lui ' + p[0] + '.' };
  };

  /* ================= 3.3 Comparare și divizibilitate ================= */
  G.cmpPow8 = function (R, lvl) {
    var z = R.pick([[2, 3, 3, 2], [2, 5, 5, 2], [3, 4, 4, 3], [5, 2, 3, 3], [2, 4, 4, 2], [2, 3, 7, 1], [9, 1, 3, 2], [3, 3, 5, 2], [2, 7, 5, 3], [2, 5, 3, 3], [2, 7, 11, 2]].slice(0, tier(lvl, 7, 9, 11))), k = R.int(4, tier(lvl, 8, 12, 15)), sw = R.bool(); if (sw) z = [z[2], z[3], z[0], z[1]];
    var A = Math.pow(z[0], z[1]), B = Math.pow(z[2], z[3]), t = function (b, e) { return b + '^{' + e * k + '}'; }, g = function (b, e, v) { return e === 1 ? '' : t(b, e) + ' = (' + b + '^' + e + ')^{' + k + '} = ' + v + '^{' + k + '}'; }, L = [g(z[0], z[1], A), g(z[2], z[3], B)].filter(Boolean);
    return cmp3('Compară fără să calculezi puterile.', t(z[0], z[1]) + '  ▢  ' + t(z[2], z[3]), A === B ? 0 : A - B, 'Le aducem la același exponent: ' + L.join(' și ') + '. ' + (A === B ? 'Am obținut aceeași putere.' : 'Apoi comparăm bazele ' + A + ' și ' + B + '.'), 'Scrie ambele puteri cu exponentul ' + k + '.');
  };
  G.divPow = function (R, lvl) {
    var b = R.pick([2, 3, 5]), d = b === 2 ? R.int(2, 5) : b === 3 ? R.int(1, 3) : R.int(1, 2), m = R.int(4, b === 2 ? 16 : 8), mn = lvl > 0 && R.bool() && Math.pow(b, d) - 1 > 5, q = Math.pow(b, d) + (mn ? -1 : 1), hi = b + '^{' + (m + d) + '}', of; if (lvl === 2 && b < 5) { m = (b === 2 ? 4 : 2) * R.int(2, 3) - d; if (m < 2) m += b === 2 ? 4 : 2; hi = b === 2 ? '4^{' + (m + d) / 2 + '}' : '9^{' + (m + d) / 2 + '}'; }
    of = hi + (mn ? ' − ' : ' + ') + b + '^{' + m + '}'; var N = Math.pow(b, m) * q, W = R.shuffle([7, 11, 13, 14, 19, 21, 22, 23, 29, 34, 35, 37, 39].filter(function (w) { return N % w; }));
    return mcS(R, 'Cu care dintre numere se împarte exact ' + of + '?', String(q), W.slice(0, 3).map(String), { kind: 'divs', of: of, why: (lvl === 2 && b < 5 ? hi + ' = ' + b + '^{' + (m + d) + '}. ' : '') + 'Dăm factor comun ' + b + '^{' + m + '}: rămâne ' + b + '^{' + m + '} · (' + b + '^' + d + (mn ? ' − ' : ' + ') + '1) = ' + b + '^{' + m + '} · ' + q + '.', hint: 'Dă factor comun puterea mai mică.' });
  };
  G.lastDigit = function (R, lvl) {
    var b = R.pick(tier(lvl, [2, 3], [2, 3, 7, 8], [2, 3, 7, 8, 13, 12])), e = R.int(6, tier(lvl, 16, 50, 99)), c = [1, 2, 3, 4].map(function (k) { return Math.pow(b % 10, k) % 10; }), r = e % 4;
    return { t: 'num', kind: 'lastd', b: b, e: e, q: 'Care este ultima cifră a numărului ' + b + '^{' + e + '}?', a: F(c[(r + 3) % 4]), form: 'int', why: 'Ultimele cifre ale puterilor lui ' + b + ' se repetă din 4 în 4: ' + c.join(', ') + '. Exponentul ' + e + ' împărțit la 4 dă restul ' + r + ', deci luăm cifra de pe locul ' + (r || 4) + '.', hint: 'Scrie ultima cifră pentru primele patru puteri.' };
  };
  G.bact = function (R, lvl) {
    var z = R.int(0, 2), k, b, q, w; if (z === 0) { k = R.int(1, tier(lvl, 2, 3, 3)); b = 2; w = 3 * k; q = 'O bacterie se împarte în două la fiecare 20 de minute. Pornim cu una singură. Câte bacterii sunt după ' + PM.pl(k, 'oră', 'ore') + '?'; k = w; }
    else if (z === 1) { k = R.int(3, tier(lvl, 5, 6, 8)); b = 2; q = 'Îndoim o foaie de hârtie în două de ' + k + ' ori. Câte straturi de hârtie avem la sfârșit?'; } else { b = R.int(3, 4); k = R.int(2, tier(lvl, 3, 3, 4)); q = 'Ana trimite o glumă la ' + b + ' prieteni. Fiecare o trimite la alți ' + b + ' prieteni, și tot așa. Câți prieteni primesc gluma la pasul ' + k + '?'; }
    return { t: 'num', q: q, eq2: b + '^' + k, a: F(Math.pow(b, k)), form: 'int', why: 'La fiecare pas numărul se înmulțește cu ' + b + '. După ' + k + ' pași avem ' + b + '^' + k + ' = ' + Math.pow(b, k) + '.', hint: 'De câte ori se înmulțește numărul cu ' + b + '?' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);

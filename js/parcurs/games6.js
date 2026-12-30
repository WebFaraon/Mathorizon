/* ============================================================
   Parcurs: jocurile clasei a 6-a, cu divizibilitate și ecuații (încărcat după games5.js; puntea este window.PLZ).
   Tipuri (specificațiile vin din gens6a.js și gens6b.js):
     sieve  {lo, hi, rule}                    ciurul: atingi numerele care respectă regula (rule: mult v | dv v | prime)
     tree   {n}                               copacul factorilor: desfaci numărul până rămân doar numere prime
     frogs  {a, b, max}                       două broaște cu sărituri diferite: prima întâlnire este c.m.m.m.c.
     gifts  {a, b, A, B, blind}               pachete la fel din două feluri de lucruri: cele mai multe pachete, c.m.m.d.c.
     rect   {n}                               toate dreptunghiurile din n pătrățele: perechile de divizori
     dig    {mask, by, sum}                   cifra lipsă: toate cifrele care fac numărul divizibil cu by (o listă)
     bal    {l: [a, b], r: [c, d], ops, x}    balanța ecuației a · x + b = c · x + d: aceeași operație în ambele părți
     build  {tiles, ans}                      construiești o ecuație sau o expresie din cartonașe
     cyc    {b, e}                            roata ultimei cifre
     mach   {f, opts, a, hi, tries}           mașina secretă: afli regula din câteva încercări
   Desene libere pentru paginile „Învață”: PLZ.game({k: 'sieve' | 'tree' | 'frogs' | 'gifts' | 'rect' | 'bal' | 'cyc' | 'mach'}).
   ============================================================ */
(function () {
  'use strict';
  var PLZ = window.PLZ, PM = window.PM, PV = window.PV, H6 = window.PG && window.PG.h6;
  if (!PLZ || !PM || !PV || !H6) return;
  var BUILD = PLZ.BUILD, m = PM.m, h = PV.h, pop = PV.pop, gs = PM.gs;
  var answering = function () { return PLZ.phase() === 'answer'; };
  var note = function (t) { return h('div', 'lz-note', t); };
  function btn(cls, html, label) { var b = h('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
  function key(t, label) { return btn('pv-key', '<span>' + t + '</span>', label); }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function finishSoon(ms) { PLZ.setGo(true); setTimeout(function () { if (answering()) PLZ.finish(); }, ms); }
  function add(p) { [].slice.call(arguments, 1).forEach(function (x) { p.appendChild(x); }); return p; }
  function mix(L) { L = L.slice(); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }
  var rowOf = function () { return add.apply(null, [h('div', 'gm-co__ctl')].concat([].slice.call(arguments))); };

  /* ================= sieve: ciurul ================= */
  var RULE = { mult: function (n, v) { return n % v === 0; }, dv: function (n, v) { return n > 0 && v % n === 0; }, prime: function (n) { return H6.isP(n); } };
  BUILD.sieve = function (sp, el) {
    var on = {}, B = [], g = h('div', 'g6-sv'), say = h('div', 'pv-say'), ok = function (n) { return RULE[sp.rule.k](n, sp.rule.v); };
    for (var n = sp.lo; n <= sp.hi; n++) (function (n) { var b = btn('g6-sv__c', String(n)); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { if (!answering()) return; on[n] = !on[n]; b.classList.toggle('on', on[n]); b.setAttribute('aria-pressed', on[n] ? 'true' : 'false'); pop(b); txt(); }; g.appendChild(b); B.push({ n: n, b: b }); })(n);
    function cnt() { return B.filter(function (x) { return on[x.n]; }).length; }
    function txt() { var k = cnt(); say.textContent = k ? 'Ai ales ' + PM.pl(k, 'număr', 'numere') + '.' : 'Atinge toate numerele potrivite.'; PLZ.setGo(k > 0); }
    add(el, g, say); txt();
    return {
      canCheck: function () { return cnt() > 0; }, isRight: function () { return B.every(function (x) { return !!on[x.n] === ok(x.n); }); }, okEl: function () { return g; },
      mark: function () { say.textContent = ''; B.forEach(function (x) { x.b.disabled = true; var r = ok(x.n); x.b.classList.add(r ? (on[x.n] ? 'ok' : 'miss') : on[x.n] ? 'no' : 'dim'); }); },
      answerText: function () { return B.filter(function (x) { return ok(x.n); }).map(function (x) { return x.n; }).join(', '); },
      extra: function () { var a = B.filter(function (x) { return ok(x.n) && !on[x.n]; }).length, z = B.filter(function (x) { return !ok(x.n) && on[x.n]; }).length; return a || z ? (a ? 'Ți-au scăpat ' + PM.pl(a, 'număr', 'numere') + '. ' : '').replace('Ți-au scăpat 1 număr', 'Ți-a scăpat un număr') + (z ? 'Ai ales ' + (z === 1 ? 'un număr nepotrivit' : PM.pl(z, 'număr nepotrivit', 'numere nepotrivite')) + '.' : '') : ''; }
    };
  };
  /* ciurul lui Eratostene, pas cu pas */
  function eratos(o) {
    var N = o.n || 50, step = 0, P = [2, 3, 5, 7], g = h('div', 'g6-sv g6-sv--l'), say = h('div', 'pv-say', 'Tăiem 1, pentru că nu este nici prim, nici compus. Începem cu 2.'), C = [], go = key('Taie multiplii lui 2'), re = key('De la început'), T = [];
    for (var n = 1; n <= N; n++) { var c = h('span', 'g6-sv__c', String(n)); g.appendChild(c); C[n] = c; }
    function reset() { T.forEach(clearTimeout); T = []; step = 0; for (var n = 1; n <= N; n++) C[n].className = 'g6-sv__c' + (n === 1 ? ' cut' : ''); go.disabled = false; go.firstChild.textContent = 'Taie multiplii lui 2'; }
    go.onclick = function () {
      var p = P[step++], k = 0; C[p].classList.add('pr'); for (var n = 2 * p; n <= N; n += p) (function (n) { if (C[n].classList.contains('cut')) return; T.push(setTimeout(function () { C[n].classList.add('cut'); }, 30 * k++)); })(n);
      if (step < P.length) { go.firstChild.textContent = 'Taie multiplii lui ' + P[step]; say.innerHTML = '<b>' + p + '</b> rămâne, el este prim. Tăiem ' + 2 * p + ', ' + 3 * p + ', ' + 4 * p + ' și așa mai departe.'; }
      else { go.disabled = true; T.push(setTimeout(function () { var L = []; for (var n = 2; n <= N; n++) if (!C[n].classList.contains('cut')) { C[n].classList.add('pr'); L.push(n); } say.innerHTML = 'Au rămas <b>' + PM.pl(L.length, 'număr prim', 'numere prime') + '</b> până la ' + N + '.'; }, 30 * k + 200)); }
    };
    re.onclick = function () { reset(); say.textContent = 'Tăiem 1, pentru că nu este nici prim, nici compus. Începem cu 2.'; }; reset();
    return { el: add(h('div', 'g6-w'), g, say, rowOf(go, re)) };
  }

  /* ================= tree: copacul factorilor ================= */
  function tree(o) {
    var root = { v: o.n }, sel = null, miss = 0, off = false, done = false, wrap = h('div', 'g6-w'), box = h('div', 'g6-tr'), opt = h('div', 'g6-tr__o'), say = h('div', 'pv-say'), hist = [];
    function leaves(x, L) { if (x.k) { leaves(x.k[0], L); leaves(x.k[1], L); } else L.push(x); return L; }
    function node(x) {
      var d = h('div', 'g6-tr__n'), pr = H6.isP(x.v), b = btn('g6-tr__b' + (x.k ? ' in' : pr ? ' pr' : '') + (x === sel ? ' on' : ''), String(x.v), x.k ? x.v + ', desfăcut' : pr ? x.v + ', număr prim' : 'Desfă ' + x.v);
      b.disabled = off || !!x.k; b.onclick = function () { if (off || done) return; if (pr) { shake(b); say.textContent = x.v + ' este număr prim, nu se mai desface.'; return; } sel = sel === x ? null : x; opts(); draw(); }; d.appendChild(b);
      if (x.k) add(d, add(h('div', 'g6-tr__k'), node(x.k[0]), node(x.k[1]))); return d;
    }
    var O = [];
    function opts() {
      O = []; if (!sel) return; var v = sel.v, G = [], W = [], seen = {}, a;
      for (a = 2; a * a <= v; a++) { if (v % a === 0) G.push([a, v / a]); else W.push([a, Math.round(v / a) || a]); }
      W = mix(W).filter(function (p) { var k = p.join(); if (seen[k] || p[1] < 2 || p[0] * p[1] === v) return false; seen[k] = 1; return true; });
      if (!W.length) W = [[2, v / 2 + 1 > 2 && v % 2 === 0 ? v / 2 + 1 : 3]].filter(function (p) { return p[0] * p[1] !== v; });
      O = mix(mix(G).slice(0, 2).map(function (p) { return { p: p, ok: 1 }; }).concat(W.slice(0, o.live ? 0 : G.length > 1 ? 2 : 3).map(function (p) { return { p: p }; })));
    }
    function draw(t) {
      box.innerHTML = ''; box.appendChild(node(root)); opt.innerHTML = '';
      O.forEach(function (z) { var b = btn('g5-k', z.p[0] + ' · ' + z.p[1], sel.v + ' egal cu ' + z.p[0] + ' ori ' + z.p[1]); b.disabled = off || !!z.no; if (z.no) b.classList.add('bad'); b.onclick = function () { choose(z, b); }; opt.appendChild(b); });
      var L = leaves(root, []); say.innerHTML = t || (done ? m('**' + gs(o.n) + ' = ' + H6.facS(o.n) + '**') : sel ? 'Ce înmulțire dă ' + sel.v + '?' : L.length === 1 ? 'Atinge numărul ca să îl desfaci.' : 'Desfă și numerele violet. Cele verzi sunt prime.');
    }
    function choose(z, b) {
      if (off || done || !sel) return; if (!z.ok) { miss++; z.no = 1; draw(m(z.p[0] + ' · ' + z.p[1] + ' = ' + z.p[0] * z.p[1] + ', nu ' + sel.v + '.')); shake(opt); return; }
      hist.push(sel); sel.k = [{ v: z.p[0] }, { v: z.p[1] }]; sel = null; O = []; done = leaves(root, []).every(function (x) { return H6.isP(x.v); }); draw(); if (done && o.ondone) o.ondone();
    }
    draw(); add(wrap, box, opt, say);
    if (o.live) { var re = key('De la început'); re.onclick = function () { root = { v: o.n }; sel = null; O = []; done = false; draw(); }; wrap.appendChild(rowOf(re)); }
    return { el: wrap, box: box, done: function () { return done; }, miss: function () { return miss; }, lock: function () { off = true; sel = null; O = []; draw(done ? '' : ' '); } };
  }
  BUILD.tree = function (sp, el) {
    var t = tree({ n: sp.n, ondone: function () { finishSoon(900); } }); el.appendChild(t.el);
    return { canCheck: t.done, isRight: function () { return t.done() && t.miss() < 2; }, mark: function () { t.lock(); }, okEl: function () { return t.box; }, answerText: function () { return sp.n + ' = ' + H6.facS(sp.n); }, extra: function () { return t.miss() > 1 ? 'Ai ales ' + t.miss() + ' înmulțiri greșite. O mai facem o dată la final.' : ''; } };
  };

  /* ================= frogs: două broaște pe drum ================= */
  function frogs(o) {
    var NS = 'http://www.w3.org/2000/svg', s = function (t, a, tx) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (tx !== undefined) e.textContent = tx; return e; };
    var st = [o.a, o.b], p = [0, 0], off = false, met = false, X = function (v) { return 16 + v * 300 / o.max; }, Y = [58, 134], wrap = h('div', 'g6-w'), bx = h('div', 'g6-fr'), svg = s('svg', { viewBox: '0 0 332 160', role: 'img', 'aria-label': 'Două broaște care sar pe drum' }), say = h('div', 'pv-say'), F = [], M = s('g');
    svg.appendChild(M);
    [0, 1].forEach(function (i) {
      svg.appendChild(s('line', { x1: 10, y1: Y[i], x2: 324, y2: Y[i], class: 'rd' })); var g = s('g', { class: 'fg f' + i });
      g.appendChild(s('ellipse', { cx: 0, cy: -9, rx: 13, ry: 9 })); g.appendChild(s('circle', { cx: -6, cy: -18, r: 5 })); g.appendChild(s('circle', { cx: 6, cy: -18, r: 5 })); [-6, 6].forEach(function (x) { g.appendChild(s('circle', { cx: x, cy: -18.5, r: 2.6, class: 'w' })); g.appendChild(s('circle', { cx: x, cy: -18.5, r: 1.3, class: 'k' })); }); g.appendChild(s('path', { d: 'M-5 -7 Q0 -3 5 -7', class: 'sm' }));
      var t = s('text', { y: Y[i] + 20, class: 'lb' }); svg.appendChild(g); svg.appendChild(t); F.push({ g: g, t: t });
    });
    bx.appendChild(svg);
    var B = [0, 1].map(function (i) { var b = btn('g6-fr__b f' + i, '<b>+ ' + st[i] + '</b><small>' + (i ? 'broasca portocalie' : 'broasca verde') + '</small>', (i ? 'Broasca portocalie' : 'Broasca verde') + ' sare ' + st[i]); b.onclick = function () { hop(i); }; return b; }), re = key('De la început');
    function draw(t) {
      F.forEach(function (f, i) { f.g.style.transform = 'translate(' + X(p[i]) + 'px,' + Y[i] + 'px)'; f.t.setAttribute('x', Math.max(20, Math.min(312, X(p[i])))); f.t.textContent = p[i]; });
      say.innerHTML = t || 'Fă-le să ajungă pe același număr.'; B.forEach(function (b, i) { b.disabled = off || met || p[i] + st[i] > o.max; }); re.disabled = off || (!p[0] && !p[1]);
    }
    function dot(i) { M.appendChild(s('circle', { cx: X(p[i]), cy: Y[i], r: 3.6, class: 'dt f' + i })); }
    function hop(i) {
      if (off || met) return; p[i] += st[i]; dot(i);
      if (p[0] === p[1]) { met = true; draw(m('S-au întâlnit la **' + p[0] + '**! ' + p[0] + ' este multiplu și pentru ' + st[0] + ', și pentru ' + st[1] + '.')); bx.classList.add('ok'); if (o.ondone) o.ondone(); return; }
      draw(p[0] + st[0] > o.max && p[1] + st[1] > o.max ? 'Au trecut una pe lângă alta. Ia-o de la început.' : '');
    }
    re.onclick = function () { if (off) return; p = [0, 0]; met = false; M.innerHTML = ''; bx.classList.remove('ok'); draw(); };
    draw(); add(wrap, bx, add(h('div', 'g6-fr__r'), B[0], B[1]), say, rowOf(re));
    return { el: wrap, box: bx, met: function () { return met; }, lock: function (ok) { off = true; draw(ok ? say.innerHTML : ' '); if (!ok) bx.classList.add('no'); } };
  }
  BUILD.frogs = function (sp, el) {
    var f = frogs({ a: sp.a, b: sp.b, max: sp.max, ondone: function () { finishSoon(1100); } }); el.appendChild(f.el);
    return { canCheck: f.met, isRight: f.met, mark: function (ok) { f.lock(ok); }, okEl: function () { return f.box; }, answerText: function () { return '[' + sp.a + ', ' + sp.b + '] = ' + H6.lcm(sp.a, sp.b); } };
  };

  /* ================= gifts: pachete la fel ================= */
  function gifts(o) {
    var g = 1, off = false, touched = false, hi = Math.min(o.a, o.b), wrap = h('div', 'g6-w'), bags = h('div', 'g6-gf'), ctl = h('div', 'g6-st'), dn = btn('g5-k', '−', 'Mai puține pachete'), up = btn('g5-k', '+', 'Mai multe pachete'), val = h('b', '', '1'), say = h('div', 'pv-say');
    var bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="e" d="M3 10h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path class="b" d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path class="r" d="M10.4 9h3.2v12h-3.2z"/><path class="t" d="M12 8C8 8 6 6.6 6.6 4.6 7.3 2.6 11 3.600 12 8c1-4.400 4.700-5.400 5.400-3.400C18 6.600 16 8 12 8z"/></svg>';
    function part(n, w) { return n % g ? 'rămân ' + PM.pl(n % g, w[0], w[1]) : PM.pl(n / g, w[0], w[1]) + ' în fiecare'; }
    function draw() {
      bags.innerHTML = new Array(g + 1).join(bag); bags.classList.toggle('sm', g > 12); val.textContent = g; ctl.querySelector('small').textContent = g === 1 ? 'pachet' : 'pachete'; dn.disabled = off || g <= 1; up.disabled = off || g >= hi;
      var A = o.a % g === 0, B = o.b % g === 0; bags.classList.toggle('good', !o.blind && A && B && touched);
      say.innerHTML = o.blind ? 'Gândește-te: fiecare pachet trebuie să fie la fel și nimic să nu rămână.' : m((A ? '' : '✗ ') + part(o.a, o.A)) + '<br>' + m((B ? '' : '✗ ') + part(o.b, o.B));
    }
    function set(d) { if (off) return; g = Math.max(1, Math.min(hi, g + d)); touched = true; draw(); if (o.onchange) o.onchange(); }
    dn.onclick = function () { set(-1); }; up.onclick = function () { set(1); }; add(ctl, dn, add(h('div', 'g6-st__v'), val, h('small', '', 'pachet')), up); add(wrap, bags, ctl, say); draw();
    return { el: wrap, box: bags, get: function () { return g; }, touched: function () { return touched; }, lock: function (ok) { off = true; o.blind = false; draw(); bags.classList.add(ok ? 'ok' : 'no'); } };
  }
  BUILD.gifts = function (sp, el) {
    var g = gifts({ a: sp.a, b: sp.b, A: sp.A, B: sp.B, blind: sp.blind, onchange: function () { PLZ.setGo(true); } }), D = H6.gcd(sp.a, sp.b); el.appendChild(g.el);
    return { canCheck: g.touched, isRight: function () { return g.get() === D; }, mark: function (ok) { g.lock(ok); }, okEl: function () { return g.box; }, answerText: function () { return '(' + sp.a + ', ' + sp.b + ') = ' + D; }, extra: function () { var x = g.get(); return x < D && D % x === 0 ? 'Cu ' + PM.pl(x, 'pachet', 'pachete') + ' nu rămâne nimic, dar se pot face și mai multe. O mai facem o dată la final.' : ''; } };
  };

  /* ================= rect: dreptunghiuri din pătrățele ================= */
  function rect(o) {
    var r = 1, off = false, got = [], hi = Math.floor(Math.sqrt(o.n)) + 1, wrap = h('div', 'g6-w'), bx = h('div', 'g6-rc'), g = h('div', 'g6-rc__g'), ctl = h('div', 'g6-st'), dn = btn('g5-k', '−', 'Mai puține rânduri'), up = btn('g5-k', '+', 'Mai multe rânduri'), val = h('b', '', '1'), sv = btn('g5-go', 'Notează'), say = h('div', 'pv-say'), L = h('div', 'g5-tg__l');
    for (var i = 0; i < o.n; i++) g.appendChild(h('i'));
    function draw(t) {
      var c = Math.ceil(o.n / r), full = o.n % r === 0; g.style.setProperty('--c', c); [].forEach.call(g.children, function (x, i) { x.className = !full && i >= (r - 1) * c ? 'l' : ''; }); g.classList.toggle('tight', c > 24);
      val.textContent = r; ctl.querySelector('small').textContent = r === 1 ? 'rând' : 'rânduri'; dn.disabled = off || r <= 1; up.disabled = off || r >= hi; sv.disabled = off; L.innerHTML = got.slice().sort(function (a, b) { return a - b; }).map(function (a) { return '<span>' + m(a + ' · ' + o.n / a) + '</span>'; }).join('');
      say.innerHTML = t || (o.live && got.length && got.length === H6.divs(o.n).filter(function (d) { return d * d <= o.n; }).length ? m('Divizorii lui ' + o.n + ': **' + H6.divs(o.n).join(', ') + '**') : full ? 'Dreptunghi întreg: ' + m(r + ' · ' + c) : 'Ultimul rând nu este plin.');
    }
    function set(d) { if (off) return; r = Math.max(1, Math.min(hi, r + d)); draw(); }
    dn.onclick = function () { set(-1); }; up.onclick = function () { set(1); };
    sv.onclick = function () { if (off) return; if (o.n % r) { shake(bx); draw('Nu este un dreptunghi întreg, deci nu îl notăm.'); return; } var a = Math.min(r, o.n / r); if (got.indexOf(a) >= 0) { draw(m('Perechea ' + a + ' · ' + o.n / a + ' este deja notată.')); return; } got.push(a); draw(); if (o.onchange) o.onchange(); };
    bx.appendChild(g); add(ctl, dn, add(h('div', 'g6-st__v'), val, h('small', '', 'rând')), up, sv); add(wrap, bx, ctl, say, L); draw();
    return { el: wrap, box: bx, got: function () { return got; }, lock: function (ok) { off = true; draw(' '); bx.classList.add(ok ? 'ok' : 'no'); } };
  }
  BUILD.rect = function (sp, el) {
    var t = rect({ n: sp.n, onchange: function () { PLZ.setGo(true); } }), P = H6.divs(sp.n).filter(function (d) { return d * d <= sp.n; }); el.appendChild(t.el);
    return { canCheck: function () { return t.got().length > 0; }, isRight: function () { return t.got().length === P.length; }, mark: function (ok) { t.lock(ok); }, okEl: function () { return t.box; }, answerText: function () { return P.map(function (a) { return a + ' · ' + sp.n / a; }).join(' ; '); }, extra: function () { var k = P.length - t.got().length; return k ? (k === 1 ? 'Mai era un dreptunghi.' : 'Mai erau ' + k + ' dreptunghiuri.') + ' O mai facem o dată la final.' : ''; } };
  };

  /* ================= dig: cifra lipsă ================= */
  BUILD.dig = function (sp, el) {
    var on = {}, B = [], num = h('div', 'g6-dg__n'), pad = h('div', 'g6-dg__p'), say = h('div', 'pv-say'), last = null, good = H6.digs(sp.mask, sp.by);
    function draw() {
      num.innerHTML = sp.mask.split('').map(function (c) { return c === '▢' ? '<span class="h">' + (last === null ? '?' : last) + '</span>' : '<span>' + c + '</span>'; }).join('');
      if (sp.sum) { var s = sp.mask.replace('▢', '').split('').map(Number); say.innerHTML = last === null ? 'Atinge o cifră ca să vezi numărul.' : m(s.concat(last).join(' + ') + ' = **' + s.concat(last).reduce(function (a, x) { return a + x; }, 0) + '**'); } else say.textContent = 'Pot fi mai multe cifre bune. Alege-le pe toate.';
      PLZ.setGo(B.some(function (_, d) { return on[d]; }));
    }
    for (var d = 0; d < 10; d++) (function (d) { var b = btn('g5-k', String(d), 'Cifra ' + d); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { if (!answering()) return; on[d] = !on[d]; last = on[d] ? d : null; b.classList.toggle('on', on[d]); b.setAttribute('aria-pressed', on[d] ? 'true' : 'false'); draw(); if (last !== null) pop(num.querySelector('.h')); }; pad.appendChild(b); B[d] = b; })(d);
    add(el, add(h('div', 'g6-w g6-dg'), num, pad, say)); draw();
    return {
      canCheck: function () { return B.some(function (_, d) { return on[d]; }); }, isRight: function () { return B.every(function (_, d) { return !!on[d] === (good.indexOf(d) >= 0); }); }, okEl: function () { return num; },
      mark: function (ok) { num.classList.add(ok ? 'ok' : 'no'); say.textContent = ''; B.forEach(function (b, d) { b.disabled = true; var r = good.indexOf(d) >= 0; if (r) b.classList.add('ok'); else if (on[d]) b.classList.add('bad'); }); if (!ok) { last = good[0]; num.querySelector('.h').textContent = last; } },
      answerText: function () { return good.join(', '); }
    };
  };

  /* ================= bal: balanța ecuației ================= */
  function side(a, b) { return (a ? (a === 1 ? '' : a) + 'x' : '') + (a && b ? ' + ' : '') + (b || !a ? b : ''); }
  function bal(o) {
    var L = o.l.slice(), R = o.r.slice(), hist = [], off = false, done = false, wrap = h('div', 'g6-w'), bx = h('div', 'g6-bl'), pans = h('div', 'g6-bl__p'), eq = h('div', 'g6-bl__e'), ops = h('div', 'g6-bl__o'), say = h('div', 'pv-say'), un = key('Înapoi'), re = key('De la început');
    var txt = function (l, r) { return side(l[0], l[1]) + ' = ' + side(r[0], r[1]); };
    function pan(s) { var t = ''; for (var i = 0; i < s[0]; i++) t += '<i>x</i>'; return '<div class="g6-bl__s">' + t + (s[1] || !s[0] ? '<b>' + s[1] + '</b>' : '') + '</div>'; }
    function use(op, s) { var a = s[0], b = s[1]; if (op === '−x') a--; else if (op.charAt(0) === '−') b -= +op.slice(1); else { a /= +op.slice(1); b /= +op.slice(1); } return a < 0 || b < 0 || a % 1 || b % 1 ? null : [a, b]; }
    var OB = o.ops.map(function (op) { var b = btn('g5-k', op.replace(/^(.)(.*)$/, '$1 $2'), (op.charAt(0) === ':' ? 'Împarte ambele părți la ' : 'Scade din ambele părți ') + op.slice(1)); b.onclick = function () { act(op, b); }; ops.appendChild(b); return b; });
    function draw(t) {
      pans.innerHTML = pan(L) + '<span class="q">=</span>' + pan(R); eq.innerHTML = hist.map(function (x) { return '<span><b>' + m(txt(x.L, x.R)) + '</b><em>' + x.op.replace(/^(.)(.*)$/, '$1 $2') + '</em></span>'; }).join('') + '<span class="now"><b>' + m(txt(L, R)) + '</b></span>';
      OB.forEach(function (b) { b.disabled = off || done; }); un.disabled = re.disabled = off || (done && !o.live) || !hist.length; say.innerHTML = t || (done ? m('x = **' + (L[0] ? R[1] : L[1]) + '**. Pe un taler a rămas un singur\u00a0x.') : 'Alege ce faci cu ambele talere.');
    }
    function act(op, b) {
      if (off || done) return; var l = use(op, L), r = use(op, R);
      if (!l || !r) { shake(b); draw(op === '−x' ? 'Nu este câte un x pe ambele talere.' : op.charAt(0) === ':' ? 'Nu toate greutățile se împart exact la ' + op.slice(1) + '.' : 'Pe un taler nu este destul ca să scazi ' + op.slice(1) + '.'); return; }
      hist.push({ L: L, R: R, op: op }); L = l; R = r; done = (L[0] === 1 && !L[1] && !R[0]) || (R[0] === 1 && !R[1] && !L[0]); draw(); pop(pans); if (done) { bx.classList.add('ok'); if (o.ondone) o.ondone(); }
    }
    un.onclick = function () { if (off || !hist.length) return; var x = hist.pop(); L = x.L; R = x.R; done = false; bx.classList.remove('ok'); draw(); }; re.onclick = function () { if (off || !hist.length) return; L = hist[0].L; R = hist[0].R; hist = []; done = false; bx.classList.remove('ok'); draw(); };
    add(bx, pans, h('div', 'g6-bl__b')); draw(); add(wrap, bx, eq, ops, say, rowOf(un, re));
    return { el: wrap, box: bx, done: function () { return done; }, lock: function (ok) { off = true; draw(ok ? '' : ' '); if (!ok) bx.classList.add('no'); } };
  }
  BUILD.bal = function (sp, el) {
    var b = bal({ l: sp.l, r: sp.r, ops: sp.ops, ondone: function () { finishSoon(1000); } }); el.appendChild(b.el);
    return { canCheck: b.done, isRight: b.done, mark: function (ok) { b.lock(ok); }, okEl: function () { return b.box; }, answerText: function () { return 'x = ' + sp.x; } };
  };

  /* ================= build: constructorul de ecuații ================= */
  BUILD.build = function (sp, el) {
    var put = [], off = false, line = h('div', 'g6-bd'), bank = h('div', 'lz-bank gm-fi__bank'), msg = h('div', 'lz-msg'), eq = / = /.test(sp.ans), T = mix(sp.tiles.map(function (_, i) { return i; }));
    function draw() {
      line.innerHTML = ''; put.forEach(function (ti, k) { var b = btn('lz-tile', m(sp.tiles[ti]), 'Scoate ' + sp.tiles[ti]); b.disabled = off; b.onclick = function () { if (!answering()) return; put.splice(k, 1); msg.textContent = ''; draw(); }; line.appendChild(b); });
      if (!put.length) line.appendChild(h('span', 'gm-sc__e', eq ? 'Aici apare ecuația.' : 'Aici apare expresia.')); C.forEach(function (c) { var u = put.indexOf(c.i) >= 0; c.b.classList.toggle('used', u); c.b.disabled = off || u; }); PLZ.setGo(put.length > 2);
    }
    var C = T.map(function (ti) { var b = btn('lz-tile', m(sp.tiles[ti])); b.onclick = function () { if (!answering() || put.indexOf(ti) >= 0) return; put.push(ti); msg.textContent = ''; draw(); pop(line.lastChild); }; bank.appendChild(b); return { i: ti, b: b }; });
    add(el, line, msg, bank, note('Atinge cartonașele în ordine. Atinge unul de sus ca să îl scoți. Nu trebuie să le folosești pe toate.')); draw();
    return {
      canCheck: function () { return put.length > 2; }, okEl: function () { return line; }, answerText: function () { return sp.ans; },
      isRight: function () { var r = H6.same(put.map(function (i) { return sp.tiles[i]; }).join(' '), sp.ans); if (r === null) { msg.textContent = eq ? 'Mai lipsește ceva: scrierea nu este încă o ecuație.' : 'Mai lipsește ceva: scrierea nu este întreagă.'; shake(line); return null; } return r; },
      mark: function (ok) { off = true; draw(); line.classList.add(ok ? 'ok' : 'no'); }
    };
  };

  /* ================= cyc: roata ultimei cifre ================= */
  function cyc(o) {
    var C = [], d = o.b % 10; do { C.push(d); d = d * o.b % 10; } while (d !== C[0]);
    var k = 1, wrap = h('div', 'g6-w'), wh = h('div', 'g6-cy'), say = h('div', 'pv-say'), go = key('Încă o dată · ' + o.b), re = key('De la început'), P = C.map(function (x, i) { var a = 2 * Math.PI * i / C.length - Math.PI / 2, e = h('b', '', '?'); e.style.left = 50 + (C.length > 1 ? 36 * Math.cos(a) : 0) + '%'; e.style.top = 50 + (C.length > 1 ? 36 * Math.sin(a) : 0) + '%'; wh.appendChild(e); return e; });
    function draw() { P.forEach(function (e, i) { e.classList.toggle('on', (k - 1) % C.length === i); if (i < k) e.textContent = C[i]; else e.textContent = '?'; }); say.innerHTML = m(o.b + '^{' + k + '}') + ' se termină în <b>' + C[(k - 1) % C.length] + '</b>.' + (o.live && k > C.length ? '<br>Cifrele se repetă din ' + C.length + ' în ' + C.length + '.' : ''); go.disabled = o.off || k >= 12; re.disabled = o.off || k === 1; }
    go.onclick = function () { k++; draw(); pop(P[(k - 1) % C.length]); }; re.onclick = function () { k = 1; draw(); }; draw(); add(wrap, wh, say, rowOf(go, re));
    return { el: wrap, C: C, lock: function () { o.off = true; k = Math.max(k, C.length); draw(); } };
  }
  BUILD.cyc = function (sp, el) {
    var c = cyc({ b: sp.b }), v = c.C[(sp.e - 1) % c.C.length], pick = null, pad = h('div', 'g6-dg__p'), B = [], lab = h('div', 'g6-cy__q', m(sp.b + '^{' + sp.e + '}') + ' se termină în:'); el.appendChild(c.el);
    for (var d = 0; d < 10; d++) (function (d) { var b = btn('g5-k', String(d), 'Cifra ' + d); b.onclick = function () { if (!answering()) return; pick = d; B.forEach(function (x, i) { x.classList.toggle('on', i === d); }); PLZ.setGo(true); }; pad.appendChild(b); B[d] = b; })(d);
    add(el, lab, pad);
    return { canCheck: function () { return pick !== null; }, isRight: function () { return pick === v; }, okEl: function () { return pad; }, answerText: function () { return String(v); }, mark: function () { c.lock(); B.forEach(function (b, i) { b.disabled = true; if (i === v) b.classList.add('ok'); else if (i === pick) b.classList.add('bad'); }); } };
  };

  /* ================= mach: mașina secretă ================= */
  function mach(o) {
    var x = 1, used = [], off = false, wrap = h('div', 'g6-w'), bx = h('div', 'g6-mc'), ctl = h('div', 'g6-st'), dn = btn('g5-k', '−', 'Număr mai mic'), up = btn('g5-k', '+', 'Număr mai mare'), val = h('b', '', '1'), go = btn('g5-go', 'Pornește'), out = h('b', 'g6-mc__o', '?'), L = h('div', 'g5-tg__l');
    var t = o.tries || 99; function draw() { val.textContent = x; dn.disabled = off || x <= 0; up.disabled = off || x >= o.hi; go.disabled = off || used.length >= t; L.innerHTML = used.map(function (z) { return '<span>' + z + ' → ' + H6.ex(o.f, z) + '</span>'; }).join('') || '<span>' + (o.live ? 'Încearcă mai multe numere.' : 'Ai ' + t + ' încercări.') + '</span>'; }
    dn.onclick = function () { x--; out.textContent = '?'; draw(); }; up.onclick = function () { x++; out.textContent = '?'; draw(); }; go.onclick = function () { if (off) return; if (used.indexOf(x) < 0) used.push(x); if (o.live && used.length > 6) used.shift(); out.textContent = H6.ex(o.f, x); bx.classList.remove('run'); void bx.offsetWidth; bx.classList.add('run'); draw(); };
    add(ctl, dn, add(h('div', 'g6-st__v'), val, h('small', '', 'intră')), up); add(bx, ctl, h('span', 'g6-mc__g', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.300 2h3.400l.5 2.600 1.900.8 2.200-1.500 2.400 2.400-1.500 2.200.8 1.900 2.600.5v3.400l-2.600.5-.8 1.900 1.500 2.200-2.400 2.400-2.200-1.500-1.900.8-.5 2.600h-3.400l-.5-2.600-1.900-.8-2.200 1.500-2.400-2.400 1.500-2.200-.8-1.900L1.400 13.700v-3.400l2.600-.5.8-1.900-1.500-2.200 2.400-2.400 2.200 1.500 1.900-.8z"/><circle cx="12" cy="12" r="3.600"/></svg>'), add(h('div', 'g6-st__v'), out, h('small', '', 'iese'))); add(wrap, bx, go, L); draw();
    return { el: wrap, lock: function () { off = true; draw(); } };
  }
  BUILD.mach = function (sp, el) {
    var a = mach({ f: sp.f, hi: sp.hi, tries: sp.tries }), q = BUILD.mc(sp, (el.appendChild(a.el), el.appendChild(h('div', 'g6-cy__q', 'Ce face mașina cu x?')), el)), mk = q.mark; q.mark = function () { a.lock(); return mk.apply(q, arguments); }; return q;
  };

  var old = PLZ.game;
  PLZ.game = function (o) {
    if (o.k === 'sieve') return eratos(o);
    if (o.k === 'tree') return tree({ n: o.n, live: true });
    if (o.k === 'frogs') return frogs({ a: o.a, b: o.b, max: o.max, live: true });
    if (o.k === 'gifts') return gifts({ a: o.a, b: o.b, A: o.A, B: o.B });
    if (o.k === 'rect') return rect({ n: o.n, live: true });
    if (o.k === 'bal') return bal({ l: o.l, r: o.r, ops: o.ops, live: true });
    if (o.k === 'cyc') return cyc({ b: o.b, live: true });
    if (o.k === 'mach') return mach({ f: o.f, hi: o.hi || 12, live: true });
    return old(o);
  };
})();

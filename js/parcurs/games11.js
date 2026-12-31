/* ============================================================
   Parcurs: jocurile clasei a 11-a, cu șiruri și progresii (încărcat după games10.js; puntea este window.PLZ).
   Tipuri (specificațiile vin din gens11a.js și gens11b.js):
     stairs  {vals, hide, top}              treptele sunt termenii: tragi treptele care lipsesc la înălțimea potrivită
     gauss   {vals, s, show, prod}          atingi perechi cu aceeași sumă (prod: același produs)
     river   {first, rows: [{o, k}]}        treci râul: din trei pietre, una este termenul următor
     band    {v, a, eps, n}                 punctele șirului și banda din jurul limitei: linia stă la primul rang bun
     chess   {n, goal, sum}                 tabla de șah cu boabe: atingi pătratul potrivit
     trend   {rounds: [{v, k}], labels}     cinci grafice: spui cum este șirul
     intr    {vals, bad, right}             atingi termenul scris greșit
     seats   {a, r, n, goal, max}           amfiteatrul: câte rânduri dau numărul de locuri
     halves  {n, max, rest, goal}           pătratul din care se colorează mereu jumătate din rest
   Desene libere pentru paginile „Învață”: PLZ.game({k: 'look' | 'prog' | 'seats' | 'chess' | 'halves' | 'band' | 'pairs' | 'euler'}).
   ============================================================ */
(function () {
  'use strict';
  var PLZ = window.PLZ, PM = window.PM, PV = window.PV;
  if (!PLZ || !PM || !PV) return;
  var BUILD = PLZ.BUILD, m = PM.m, h = PV.h, pop = PV.pop;
  var reduce = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var answering = function () { return PLZ.phase() === 'answer'; };
  function btn(cls, html, label) { var b = h('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
  function key(t, label) { return btn('pv-key', '<span>' + t + '</span>', label); }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function finishSoon(ms) { PLZ.setGo(true); setTimeout(function () { if (answering()) PLZ.finish(); }, ms); }
  function add(p) { [].slice.call(arguments, 1).forEach(function (x) { p.appendChild(x); }); return p; }
  function mixUp(L) { L = L.slice(); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }
  var rowOf = function () { return add.apply(null, [h('div', 'gm-co__ctl')].concat([].slice.call(arguments))); };
  var state = function (el, r) { el.classList.remove('ok', 'no'); el.classList.add(r ? 'ok' : 'no'); };
  var neg = function (n) { return String(n).replace('-', '−'); };
  var sup = function (b, e) { return b + '^{' + e + '}'; };
  function stepper(unit, less, more, on) {
    var a = btn('g5-k', '−', less), z = btn('g5-k', '+', more), v = h('b'), u = h('small', '', unit);
    a.onclick = function () { on(-1); }; z.onclick = function () { on(1); };
    return { el: add(h('div', 'g6-st'), a, add(h('div', 'g6-st__v'), v, u), z), set: function (t, lo, hi, un) { v.innerHTML = t; a.disabled = lo; z.disabled = hi; if (un) u.innerHTML = un; } };
  }
  function drag(el, on, move) {
    var id = null;
    el.addEventListener('pointerdown', function (e) { if (!on() || id !== null) return; id = e.pointerId; try { el.setPointerCapture(id); } catch (x) { /* fără captură merge oricum */ } move(e.clientX, e.clientY); });
    el.addEventListener('pointermove', function (e) { if (e.pointerId === id && on()) move(e.clientX, e.clientY); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { el.addEventListener(t, function (e) { if (e.pointerId === id) id = null; }); });
  }

  /* ================= stairs: scara termenilor ================= */
  BUILD.stairs = function (sp, el) {
    var V = sp.vals, N = V.length, H = 190, off = false, touched = {}, cur = sp.hide[0], got = {}, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g11-sr'), g = h('div', 'g11-sr__g'), C = [], st;
    var all = function () { return sp.hide.every(function (i) { return touched[i]; }); };
    g.style.setProperty('--n', N);
    V.forEach(function (v, i) {
      var hid = sp.hide.indexOf(i) >= 0, c = h('div', 'g11-sr__c' + (hid ? ' hd' : '')), t = h('b', '', String(v)), bar = h('i'); add(c, t, bar); add(c, h('small', '', String(i + 1))); g.appendChild(c); C.push({ c: c, t: t, b: bar });
      if (hid) {
        got[i] = 1; c.tabIndex = 0; c.setAttribute('role', 'slider'); c.setAttribute('aria-label', 'Treapta ' + (i + 1)); c.setAttribute('aria-valuemin', 0); c.setAttribute('aria-valuemax', sp.top);
        drag(c, function () { return !off; }, function (x, y) { cur = i; var r = c.getBoundingClientRect(), base = r.bottom - 25; set(i, Math.round((base - y) / H * sp.top)); });
        c.addEventListener('focus', function () { if (!off) { cur = i; draw(); } });
        c.addEventListener('keydown', function (e) { var d = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0; if (d) { e.preventDefault(); cur = i; set(i, got[i] + d); } });
      }
    });
    function set(i, v) { if (off) return; got[i] = Math.max(1, Math.min(sp.top, v)); touched[i] = true; draw(); if (answering()) PLZ.setGo(all()); }
    function draw() {
      C.forEach(function (x, i) { var hid = got[i] !== undefined, v = hid ? got[i] : V[i]; x.b.style.height = Math.max(3, v / sp.top * H) + 'px'; if (hid) { x.t.textContent = touched[i] || off ? v : '?'; x.c.classList.toggle('on', !off && i === cur); x.c.setAttribute('aria-valuenow', v); } });
      st.set(touched[cur] || off ? String(got[cur]) : '?', off || got[cur] <= 1, off || got[cur] >= sp.top, 'treapta ' + (cur + 1));
    }
    st = stepper('', 'Mai jos', 'Mai sus', function (d) { set(cur, got[cur] + d); });
    add(bx, g); add(wrap, h('div', 'lz-note', 'Trage treapta colorată în sus sau în jos. Butoanele o mută cu câte 1.'), bx, st.el); el.appendChild(wrap); draw();
    return {
      canCheck: all, isRight: function () { return sp.hide.every(function (i) { return got[i] === V[i]; }); }, okEl: function () { return bx; }, answerText: function () { return sp.hide.map(function (i) { return V[i]; }).join(' și '); },
      mark: function (r) { off = true; sp.hide.forEach(function (i) { C[i].c.classList.add(got[i] === V[i] ? 'ok' : 'no'); got[i] = V[i]; C[i].c.tabIndex = -1; }); draw(); state(bx, r); }
    };
  };

  /* ================= gauss: perechile ================= */
  function pairs(o) {
    var V = o.vals, sel = -1, left = V.length, miss = 0, found = [], wrap = h('div', 'g6-w'), gr = h('div', 'g11-ga'), done = h('div', 'g11-ga__d'), say = h('div', 'pv-say'), B, sg = o.prod ? ' · ' : ' + ';
    function deal() {
      gr.innerHTML = ''; done.innerHTML = ''; sel = -1; left = V.length; found = [];
      B = V.map(function (v, i) {
        var b = btn('g11-ga__c', String(v)); gr.appendChild(b);
        b.onclick = function () {
          if (!o.on()) return; if (sel === i) { sel = -1; b.classList.remove('on'); return; }
          if (sel < 0) { sel = i; b.classList.add('on'); say.innerHTML = m(v + sg + '?'); return; }
          var j = sel, w = V[j], r = o.prod ? w * v : w + v; sel = -1; B[j].classList.remove('on');
          if (r !== o.s) { miss++; shake(b); shake(B[j]); say.innerHTML = m(w + sg + v + ' = ' + r) + (found.length || o.show ? ', dar trebuie ' + m(String(o.s)) : '. Încearcă primul și ultimul număr') + '.'; return; }
          [i, j].forEach(function (k) { B[k].disabled = true; B[k].classList.add('gone'); }); left -= 2; found.push([Math.min(v, w), Math.max(v, w)]);
          var p = h('span', '', m(Math.min(v, w) + sg + Math.max(v, w) + ' = ' + r)); done.appendChild(p); pop(p);
          say.innerHTML = left ? 'Mai sunt ' + PM.pl(left, 'număr', 'numere') + '.' : (o.prod ? 'Toate produsele sunt ' + m(String(o.s)) + '.' : m(V.length / 2 + ' · ' + o.s + ' = ' + V.length / 2 * o.s)); if (!left) o.end();
        }; return b;
      });
      say.innerHTML = o.show ? (o.prod ? 'Produsul' : 'Suma') + ' unei perechi este ' + m(String(o.s)) + '.' : 'Ce ' + (o.prod ? 'produs' : 'sumă') + ' are fiecare pereche?';
    }
    deal(); add(wrap, gr, say, done); return { el: wrap, left: function () { return left; }, miss: function () { return miss; }, deal: deal, gr: gr, done: done, say: say };
  }
  BUILD.gauss = function (sp, el) {
    var g = pairs({ vals: sp.vals, s: sp.s, prod: sp.prod, show: sp.show, on: answering, end: function () { finishSoon(reduce() ? 50 : 700); } }); el.appendChild(g.el);
    return {
      canCheck: function () { return !g.left(); }, isRight: function () { return !g.left() && g.miss() <= 1; }, okEl: function () { return g.done; },
      mark: function (r) { var V = sp.vals, n = V.length, D = g.done; g.gr.remove(); D.innerHTML = ''; for (var i = 0; i < n / 2; i++) D.appendChild(h('span', r ? 'ok' : '', m(V[i] + (sp.prod ? ' · ' : ' + ') + V[n - 1 - i] + ' = ' + sp.s))); if (!r) g.say.textContent = 'Perechile corecte'; },
      extra: function () { return !g.left() && g.miss() > 1 ? 'Ai încercat ' + PM.pl(g.miss(), 'pereche nepotrivită', 'perechi nepotrivite') + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= river: pietrele ================= */
  BUILD.river = function (sp, el) {
    var at = 0, miss = 0, wrap = h('div', 'g6-w'), path = h('div', 'g11-rv__p'), wat = h('div', 'g11-rv'), say = h('div', 'pv-say'), owl = '<img src="assets/images/avatar-owl.svg" alt="" width="34" height="34">';
    function step(t, cls) { var s = h('span', cls || '', m(t)); path.appendChild(s); return s; }
    function here() { [].forEach.call(path.children, function (x) { x.classList.remove('me'); var i = x.querySelector('img'); if (i) i.remove(); }); var l = path.lastChild; l.classList.add('me'); l.insertAdjacentHTML('afterbegin', owl); }
    function deal() {
      wat.innerHTML = ''; var r = sp.rows[at]; say.textContent = 'Piatra ' + (at + 1) + ' din ' + sp.rows.length;
      r.o.forEach(function (t, i) {
        var b = btn('g11-rv__s', m(t)); wat.appendChild(b);
        b.onclick = function () {
          if (!answering()) return; if (i !== r.k) { miss++; b.disabled = true; b.classList.add('sink'); say.innerHTML = m(t) + ' s-a scufundat. Mai încearcă.'; return; }
          at++; step(t); here(); pop(path.lastChild); if (at < sp.rows.length) deal(); else { wat.remove(); say.textContent = 'Ai trecut râul!'; finishSoon(reduce() ? 50 : 500); }
        };
      });
    }
    step(sp.first); here(); add(wrap, path, wat, say); el.appendChild(wrap); deal();
    return {
      canCheck: function () { return at === sp.rows.length; }, isRight: function () { return at === sp.rows.length && miss <= 1; }, okEl: function () { return path; },
      mark: function (r) { path.innerHTML = ''; step(sp.first); sp.rows.forEach(function (x) { step(x.o[x.k], r ? 'ok' : ''); }); wat.remove(); say.textContent = r ? '' : 'Drumul corect'; },
      extra: function () { return at === sp.rows.length && miss > 1 ? 'Ai călcat pe ' + PM.pl(miss, 'piatră greșită', 'pietre greșite') + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= grafice cu puncte ================= */
  function dots(V, o) {
    o = o || {}; var W = 340, HH = o.h || 200, L = 14, B = 16, lo = Math.min.apply(null, V.concat(o.y || [0])), hi = Math.max.apply(null, V.concat(o.y || [0])); if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    var pad = (hi - lo) * 0.1; lo -= pad; hi += pad; var X = function (i) { return L + (i + 0.5) / V.length * (W - 2 * L); }, Y = function (v) { return 8 + (hi - v) / (hi - lo) * (HH - B - 8); }, s = '';
    if (o.band) s += '<rect class="bd" x="0" width="' + W + '" y="' + Y(o.a + o.band).toFixed(1) + '" height="' + (Y(o.a - o.band) - Y(o.a + o.band)).toFixed(1) + '"/>';
    if (lo < 0 && hi > 0) s += '<path class="ax" d="M4 ' + Y(0).toFixed(1) + 'H' + (W - 4) + '"/>';
    if (o.a !== undefined) s += '<path class="lm" d="M0 ' + Y(o.a).toFixed(1) + 'H' + W + '"/>';
    V.forEach(function (v, i) { s += '<path class="st" d="M' + X(i).toFixed(1) + ' ' + Y(lo < 0 && hi > 0 ? 0 : lo).toFixed(1) + 'V' + Y(v).toFixed(1) + '"/>'; });
    V.forEach(function (v, i) { s += '<circle class="pt" cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="' + (V.length > 14 ? 5 : 6.5) + '"/>'; if (o.num) s += '<text x="' + X(i).toFixed(1) + '" y="' + (HH - 1) + '">' + (V.length < 11 || i % 5 === 4 || !i ? i + 1 : '') + '</text>'; });
    return { svg: '<svg viewBox="0 0 ' + W + ' ' + (HH + (o.num ? 4 : 0)) + '" role="img" aria-label="Graficul șirului">' + s + '</svg>', X: X, Y: Y, W: W, H: HH, L: L };
  }

  /* ================= trend ================= */
  BUILD.trend = function (sp, el) {
    var Q = sp.rounds, at = 0, busy = false, got = [], wrap = h('div', 'g6-w'), dt = h('div', 'gm-sw__dots'), gx = h('div', 'g10-p g11-gr'), ks = h('div', 'g11-tr'), say = h('div', 'pv-say');
    Q.forEach(function () { dt.appendChild(h('i')); }); var bad = function () { return got.filter(function (x) { return x === false; }).length; };
    var K = sp.labels.map(function (t, i) { var b = btn('g11-tr__k', t); ks.appendChild(b); b.onclick = function () { pick(i); }; return b; });
    function deal() { gx.innerHTML = dots(Q[at].v, { y: [] }).svg; say.textContent = 'Graficul ' + (at + 1) + ' din ' + Q.length; K.forEach(function (b) { b.classList.remove('ok', 'no'); }); [].forEach.call(dt.children, function (d, i) { d.className = got[i] === undefined ? (i === at ? 'cur' : '') : got[i] ? 'ok' : 'no'; }); }
    function pick(i) {
      if (busy || !answering() || at >= Q.length) return; busy = true; var k = Q[at].k, ok = i === k; got[at] = ok; K[k].classList.add('ok'); if (!ok) { K[i].classList.add('no'); shake(K[i]); } else pop(gx.firstChild);
      say.textContent = ok ? 'Corect!' : 'Răspuns: ' + sp.labels[k].toLowerCase() + '.'; dt.children[at].className = ok ? 'ok' : 'no';
      setTimeout(function () { busy = false; if (!answering()) return; at++; if (at < Q.length) deal(); else finishSoon(60); }, reduce() ? (ok ? 350 : 900) : ok ? 650 : 1500);
    }
    add(wrap, dt, gx, ks, say); el.appendChild(wrap); deal();
    return {
      canCheck: function () { return at >= Q.length; }, isRight: function () { return at >= Q.length && bad() <= 1; }, okEl: function () { return wrap; },
      mark: function () { var L = h('div', 'g11-tr__l'); Q.forEach(function (q, i) { L.appendChild(h('div', got[i] === false ? 'no' : 'ok', dots(q.v, { y: [] }).svg + '<span>' + sp.labels[q.k] + '</span>')); }); wrap.innerHTML = ''; wrap.appendChild(L); },
      extra: function () { return at >= Q.length && bad() > 1 ? 'Ai greșit la ' + bad() + ' din ' + Q.length + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= band: vecinătatea limitei ================= */
  function band(o) {
    var N = o.v.length, at = o.at || 1, eps = o.eps, off = false, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g11-bd'), say = h('div', 'pv-say'), st, G;
    var inside = function (v) { return Math.abs(v - o.a) < eps - 1e-9; };
    bx.tabIndex = 0; bx.setAttribute('role', 'slider'); bx.setAttribute('aria-label', 'Linia de la care numărăm termenii'); bx.setAttribute('aria-valuemin', 1); bx.setAttribute('aria-valuemax', N);
    function draw() {
      G = dots(o.v, { a: o.a, band: eps, num: true, h: 220, y: [o.a + eps, o.a - eps] }); bx.innerHTML = G.svg; var svg = bx.firstChild, x = G.X(at - 1) - (G.W - 2 * G.L) / N / 2;
      svg.insertAdjacentHTML('beforeend', '<path class="cut" d="M' + x.toFixed(1) + ' 2V' + (G.H - 14) + '"/><circle class="hd" cx="' + x.toFixed(1) + '" cy="12" r="9"/>');
      [].forEach.call(svg.querySelectorAll('.pt'), function (p, i) { if (i < at - 1) p.classList.add('old'); else p.classList.add(inside(o.v[i]) ? 'in' : 'out'); });
      var out = 0; for (var i = at - 1; i < N; i++) if (!inside(o.v[i])) out++;
      st.set(m('n = ' + at), off || at <= 1, off || at >= N, 'începând cu'); bx.setAttribute('aria-valuenow', at);
      say.innerHTML = out ? 'La dreapta liniei, ' + (out === 1 ? 'un punct este' : out + ' puncte sunt') + ' în afara benzii.' : 'Toate punctele din dreapta liniei sunt în bandă.';
    }
    function go(v) { v = Math.max(1, Math.min(N, v)); if (off || v === at) return; at = v; draw(); if (o.on) o.on(at); }
    st = stepper('începând cu', 'Linia la stânga', 'Linia la dreapta', function (d) { go(at + d); });
    drag(bx, function () { return !off; }, function (cx) { var r = bx.firstChild.getBoundingClientRect(); go(Math.round(((cx - r.left) / r.width * G.W - G.L) / (G.W - 2 * G.L) * N) + 1); });
    bx.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); } });
    add(wrap, bx, say, st.el); draw();
    return { el: wrap, box: bx, get: function () { return at; }, eps: function (e) { eps = e; draw(); }, lock: function (n) { off = true; at = n; draw(); } };
  }
  BUILD.band = function (sp, el) {
    var moved = false, mine = 0, b = band({ v: sp.v, a: sp.a, eps: sp.eps, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(b.el);
    return {
      canCheck: function () { return moved; }, isRight: function () { return b.get() === sp.n; }, okEl: function () { return b.box; }, answerText: function () { return 'n = ' + sp.n; },
      mark: function (r) { mine = b.get(); b.lock(sp.n); state(b.box, r); },
      extra: function () { return moved && mine > sp.n ? 'La n = ' + mine + ' toate punctele sunt în bandă, dar nu este primul rang bun.' : moved && mine < sp.n ? 'După n = ' + mine + ' mai este cel puțin un punct în afara benzii.' : ''; }
    };
  };

  /* ================= chess: boabele de grâu ================= */
  /* puterile lui 2 mari se scriu exact (numerele obișnuite pierd ultimele cifre după 2^53) */
  var big2 = function (e, less) { return String(BigInt(2) ** BigInt(e) - BigInt(less || 0)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); };
  function chess(o) {
    var sel = 0, off = false, wrap = h('div', 'g6-w'), bd = h('div', 'g11-ch'), say = h('div', 'pv-say'), C = [], i;
    var tx = function (k) { var v = Math.pow(2, k - 1); return v < 1000 ? String(v) : ''; };
    for (i = 1; i <= 64; i++) (function (k) {
      var b = btn('g11-ch__c' + ((Math.floor((k - 1) / 8) + k) % 2 ? ' d' : ''), '', 'Pătratul ' + k); bd.appendChild(b); C.push(b);
      b.onclick = function () { if (off || !o.on()) return; sel = k; C.forEach(function (x, j) { x.classList.toggle('on', j === k - 1); }); draw(); o.pick(k); };
    })(i);
    function fill(to) { C.forEach(function (x, j) { x.classList.toggle('f', j < to); x.innerHTML = j < to ? '<span>' + tx(j + 1) + '</span>' : ''; }); }
    function draw() { say.innerHTML = o.live ? (sel ? 'Pe pătratul ' + sel + ':<br><span class="g11-ch__n">' + m(sup(2, sel - 1)) + ' = ' + big2(sel - 1) + '</span><br>În total până aici:<br><span class="g11-ch__n">' + m(sup(2, sel) + ' − 1') + ' = ' + big2(sel, 1) + '</span>' : 'Atinge un pătrat.') : sel ? 'Ai ales pătratul ' + sel + '.' : 'Atinge pătratul potrivit. Le numărăm pe rânduri, de la stânga la dreapta.'; if (o.live) fill(sel); }
    if (!o.live) fill(4); add(wrap, bd, say); draw();
    return { el: wrap, bd: bd, get: function () { return sel; }, lock: function (n) { off = true; fill(n); C.forEach(function (x, j) { x.disabled = true; x.classList.remove('on'); x.classList.toggle('ok', j === n - 1); x.classList.toggle('no', j === sel - 1 && sel !== n); }); } };
  }
  BUILD.chess = function (sp, el) {
    var c = chess({ on: answering, pick: function () { PLZ.setGo(true); } }); el.appendChild(c.el);
    return {
      canCheck: function () { return c.get() > 0; }, isRight: function () { return c.get() === sp.n; }, okEl: function () { return c.bd; }, answerText: function () { return 'pătratul ' + sp.n; }, mark: function () { c.lock(sp.n); },
      extra: function () { var k = c.get(); return k && k !== sp.n && k < 25 ? (sp.sum ? 'Până la pătratul ' + k + ' sunt în total ' + PM.gs(Math.pow(2, k) - 1) : 'Pe pătratul ' + k + ' sunt ' + PM.gs(Math.pow(2, k - 1))) + (k > 5 ? ' de boabe.' : k === 1 ? ' bob.' : ' boabe.') : ''; }
    };
  };

  /* ================= intr: intrusul ================= */
  BUILD.intr = function (sp, el) {
    var sel = -1, wrap = h('div', 'g6-w'), g = h('div', 'g11-in'), say = h('div', 'pv-say', 'Care număr strică regula?'), B = sp.vals.map(function (t, i) { var b = btn('g11-in__c', m(t)); add(g, b); b.onclick = function () { if (!answering()) return; sel = i; B.forEach(function (x, j) { x.classList.toggle('on', j === i); }); PLZ.setGo(true); }; return b; });
    add(wrap, g, say); el.appendChild(wrap);
    return {
      canCheck: function () { return sel >= 0; }, isRight: function () { return sel === sp.bad; }, okEl: function () { return B[sp.bad]; }, answerText: function () { return 'termenul ' + (sp.bad + 1) + ', corect ' + sp.right; },
      mark: function (r) { B.forEach(function (b) { b.disabled = true; b.classList.remove('on'); }); if (!r && sel >= 0) B[sel].classList.add('no'); B[sp.bad].classList.add('ok'); B[sp.bad].innerHTML = '<s>' + m(sp.vals[sp.bad]) + '</s><b>' + m(sp.right) + '</b>'; say.textContent = ''; }
    };
  };

  /* ================= seats: amfiteatrul ================= */
  function seats(o) {
    var k = o.live ? 2 : 1, off = false, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g11-se'), say = h('div', 'pv-say'), st;
    var at = function (i) { return o.a + (i - 1) * o.r; }, S = function (n) { return n * (o.a + at(n)) / 2; };
    function draw(anim) {
      var s = '<path class="sc" d="M126 206h68l-9 16h-50z"/>', i, j; for (i = 1; i <= k; i++) { var R = 34 + i * 20, n = at(i), A = Math.min(0.92, 0.42 + i * 0.07) * Math.PI, rr = Math.min(7.2, R * A / n * 0.42); for (j = 0; j < n; j++) { var a = Math.PI / 2 + A / 2 - (n === 1 ? A / 2 : A * j / (n - 1)); s += '<circle class="' + (i % 2 ? 'o' : 'e') + (anim && i === k ? ' nw' : '') + '" cx="' + (160 + R * Math.cos(a)).toFixed(1) + '" cy="' + (204 - R * Math.sin(a)).toFixed(1) + '" r="' + rr.toFixed(1) + '"/>'; } }
      var W = Math.max(160, 44 + 20 * o.max); /* rândul din spate încape întreg */
      bx.innerHTML = '<svg viewBox="' + (160 - W) + ' 0 ' + 2 * W + ' 226" role="img" aria-label="Amfiteatru cu ' + k + ' rânduri">' + s + '</svg>'; st.set(String(k), off || k <= 1, off || k >= o.max, k === 1 ? 'rând' : 'rânduri');
      var L = []; for (i = 1; i <= k; i++) L.push(at(i)); say.innerHTML = o.live ? (k > 1 ? m('S_' + k + ' = ' + (k > 5 ? L.slice(0, 2).join(' + ') + ' + … + ' + L[k - 1] : L.join(' + ')) + ' = ' + S(k)) : m('S_1 = ' + o.a)) : off ? m((k > 5 ? L.slice(0, 2).join(' + ') + ' + … + ' + L[k - 1] : L.join(' + ')) + ' = ' + S(k)) : 'Ultimul rând are ' + PM.pl(at(k), 'loc', 'locuri') + '.';
    }
    st = stepper('rânduri', 'Un rând mai puțin', 'Încă un rând', function (d) { k = Math.max(1, Math.min(o.max, k + d)); draw(d > 0); if (o.on) o.on(k); });
    add(wrap, bx, say, st.el); draw(); return { el: wrap, box: bx, S: S, get: function () { return k; }, lock: function (n) { off = true; k = n; draw(); } };
  }
  BUILD.seats = function (sp, el) {
    var moved = false, mine = 0, g = seats({ a: sp.a, r: sp.r, max: sp.max, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(g.el);
    return {
      canCheck: function () { return moved; }, isRight: function () { return g.get() === sp.n; }, okEl: function () { return g.box; }, answerText: function () { return PM.pl(sp.n, 'rând', 'rânduri'); }, mark: function (r) { mine = g.get(); g.lock(sp.n); state(g.box, r); },
      extra: function () { return moved && mine !== sp.n ? (mine === 1 ? 'Un rând are ' : mine + ' rânduri au ') + PM.pl(g.S(mine), 'loc', 'locuri') + '.' : ''; }
    };
  };

  /* ================= halves: jumătate din rest ================= */
  function halves(o) {
    var k = 0, off = false, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g11-hv'), say = h('div', 'pv-say'), st, col = ['#4B2C82', '#7CB800', '#6A4BA3', '#A6E22E'];
    function draw(anim) {
      var x = 0, y = 0, w = 200, hh = 200, s = '', i; for (i = 1; i <= k; i++) { var v = i % 2 === 1, W = v ? w / 2 : w, HH = v ? hh : hh / 2; s += '<rect class="' + (anim && i === k ? 'nw' : '') + '" x="' + x + '" y="' + y + '" width="' + W + '" height="' + HH + '" fill="' + col[i % 4] + '"/>'; if (i < 5) s += '<text class="' + (i % 2 ? 'l' : '') + '" x="' + (x + W / 2) + '" y="' + (y + HH / 2 + 5) + '">1/' + Math.pow(2, i) + '</text>'; if (v) { x += w / 2; w /= 2; } else { y += hh / 2; hh /= 2; } }
      bx.innerHTML = '<svg viewBox="-2 -2 204 204" role="img" aria-label="Pătrat colorat după ' + k + ' pași"><rect class="bg" x="0" y="0" width="200" height="200"/>' + s + '</svg>'; st.set(String(k), off || k <= 0, off || k >= o.max, k === 1 ? 'pas' : 'pași');
      var d = Math.pow(2, k); say.innerHTML = o.live || off ? (k ? 'Colorat: ' + m('{' + (d - 1) + '/' + d + '}') + ', rămâne alb ' + m('{1/' + d + '}') : 'Pătratul este alb.') : 'Cât din pătrat este alb acum?';
    }
    st = stepper('pași', 'Înapoi un pas', 'Încă un pas', function (d) { k = Math.max(0, Math.min(o.max, k + d)); draw(d > 0); if (o.on) o.on(k); });
    add(wrap, bx, say, st.el); draw(); return { el: wrap, box: bx, get: function () { return k; }, lock: function (n) { off = true; k = n; draw(); } };
  }
  BUILD.halves = function (sp, el) {
    var g = halves({ max: sp.max, on: function (k) { if (answering()) PLZ.setGo(k > 0); } }), mine = 0; el.appendChild(g.el);
    return { canCheck: function () { return g.get() > 0; }, isRight: function () { return g.get() === sp.n; }, okEl: function () { return g.box; }, answerText: function () { return PM.pl(sp.n, 'pas', 'pași'); }, mark: function (r) { mine = g.get(); g.lock(sp.n); state(g.box, r); }, extra: function () { return mine && mine !== sp.n ? 'După ' + PM.pl(mine, 'pas', 'pași') + ' rămâne alb {1/' + Math.pow(2, mine) + '}.' : ''; } };
  };

  /* ================= desene pentru „Învață” ================= */
  /* look: alegi o formulă și vezi punctele și primii termeni; list = [{t, f, a}], a = limita, dacă se arată */
  function look(o) {
    var cur = 0, wrap = h('div', 'g6-w'), ks = h('div', 'g11-lk'), bx = h('div', 'g10-p g11-gr'), say = h('div', 'pv-say'), N = o.n || 8;
    var B = o.list.map(function (z, i) { var b = btn('g11-lk__k', m('x_n = ' + z.t)); ks.appendChild(b); b.onclick = function () { cur = i; draw(); }; return b; });
    function draw() {
      var z = o.list[cur], V = [], i; for (i = 1; i <= N; i++) V.push(z.f(i)); B.forEach(function (b, j) { b.classList.toggle('on', j === cur); b.setAttribute('aria-pressed', j === cur); });
      bx.innerHTML = dots(V, { num: true, a: z.a }).svg; say.innerHTML = z.s ? m(z.s) : ''; PM.glue(say);
    }
    add(wrap, ks, bx, say); PM.glue(ks); draw(); return { el: wrap };
  }
  /* prog: primul termen și rația se schimbă, termenii se văd ca trepte */
  function prog(o) {
    var geo = o.m === 'g', a = o.a, q = o.q, Q = [-2, -1, 0.5, 1, 2, 3], N = geo ? 5 : 6, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g11-gr'), say = h('div', 'pv-say'), s1, s2;
    var f = function (v) { return PM.fmtF(PM.F(Math.round(v * 32), 32)); }, wr = function (v) { return m(f(v)); };
    function draw() {
      var V = [], i; for (i = 0; i < N; i++) V.push(geo ? a * Math.pow(q, i) : a + i * q); bx.innerHTML = dots(V, { num: true }).svg; s1.set(wr(a), a <= o.lo, a >= o.hi, m(geo ? 'b_1' : 'a_1')); s2.set(wr(q), geo ? q === Q[0] : q <= -5, geo ? q === Q[5] : q >= 6, geo ? 'rația q' : 'rația r');
      say.innerHTML = m(V.map(f).join(', ') + ', …') + '<br>' + (geo ? (q < 0 ? 'Semnele alternează: nu este monotonă.' : q === 1 ? 'Toți termenii sunt egali.' : q > 1 ? 'Termenii cresc tot mai repede.' : 'Termenii scad spre 0.') : q > 0 ? 'Rația este pozitivă: termenii cresc.' : q < 0 ? 'Rația este negativă: termenii scad.' : 'Rația este 0: toți termenii sunt egali.'); PM.glue(say);
    }
    s1 = stepper('', 'Primul termen mai mic', 'Primul termen mai mare', function (d) { a += d; draw(); }); s2 = stepper('', 'Rație mai mică', 'Rație mai mare', function (d) { q = geo ? Q[Q.indexOf(q) + d] : q + d; draw(); });
    add(wrap, bx, say, add(h('div', 'g11-two'), s1.el, s2.el)); draw(); return { el: wrap };
  }
  /* euler: banii la 100% dobândă, împărțită în n părți */
  function euler() {
    var L = [[1, 'o dată pe an'], [2, 'la 6 luni'], [4, 'la 3 luni'], [12, 'în fiecare lună'], [52, 'în fiecare săptămână'], [365, 'în fiecare zi'], [8760, 'în fiecare oră']], k = 0, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g11-eu'), say = h('div', 'pv-say'), go = key('Mai des'), re = key('De la început');
    function draw() {
      bx.innerHTML = ''; L.forEach(function (z, i) { var v = Math.pow(1 + 1 / z[0], z[0]), c = h('div', 'g11-eu__c' + (i <= k ? ' on' : '')), b = h('i'); b.style.height = i <= k ? (v - 1.5) / 1.4 * 100 + '%' : '0'; add(c, h('small', '', i <= k ? v.toFixed(i > 3 ? 3 : 2).replace('.', ',') : ''), add(h('div', ''), b), h('b', '', String(z[0]))); bx.appendChild(c); });
      var n = L[k][0]; say.innerHTML = 'Dobânda se adaugă ' + L[k][1] + '.<br>' + m('(1 + {1/' + n + '})^{' + n + '} ' + (n < 3 ? '=' : '≈') + ' ' + Math.pow(1 + 1 / n, n).toFixed(n < 3 ? 2 : 4).replace('.', ',').replace('2,00', '2')) + (k === L.length - 1 ? '<br>Ne apropiem de e ≈ 2,71828.' : ''); PM.glue(say); go.disabled = k === L.length - 1; re.disabled = !k;
    }
    go.onclick = function () { k++; draw(); }; re.onclick = function () { k = 0; draw(); }; add(wrap, bx, say, rowOf(go, re)); draw(); return { el: wrap };
  }
  var old = PLZ.game;
  PLZ.game = function (o) {
    if (o.k === 'look') return look(o);
    if (o.k === 'prog') return prog(o);
    if (o.k === 'euler') return euler();
    if (o.k === 'seats') return seats({ a: o.a, r: o.r, max: 8, live: true });
    if (o.k === 'halves') return halves({ max: 9, live: true });
    if (o.k === 'chess') return chess({ live: true, on: function () { return true; }, pick: function () { } });
    if (o.k === 'pairs') { var re = key('De la început'), g = pairs({ vals: o.vals, s: o.s, prod: o.prod, show: true, on: function () { return true; }, end: function () { } }); re.onclick = function () { g.deal(); }; g.el.appendChild(rowOf(re)); return g; }
    if (o.k === 'epsband') {
      var V = []; for (var i = 1; i <= 20; i++) V.push(o.f(i)); var b = band({ v: V, a: o.a, eps: o.eps[0], at: 1 }), r = h('div', 'g11-lk'), K = o.eps.map(function (e, j) { var x = btn('g11-lk__k' + (j ? '' : ' on'), m('ε = ' + neg(e).replace('.', ','))); x.onclick = function () { K.forEach(function (y) { y.classList.toggle('on', y === x); }); b.eps(e); }; r.appendChild(x); return x; }); b.el.insertBefore(r, b.el.firstChild); return b;
    }
    return old(o);
  };
})();

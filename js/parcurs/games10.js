/* ============================================================
   Parcurs: jocurile clasei a 10-a, cu radicali, puteri și logaritmi (încărcat după games6.js; puntea este window.PLZ).
   Tipuri (specificațiile vin din gens10a.js și gens10b.js):
     grow    {b, n, goal, max, blind}         colonia de bacterii: după câte ore ajunge la goal (blind: numărul nu se arată)
     bank    {base, p, goal, n, max}          dobânda compusă: primul an în care suma trece de goal
     cube    {v, s, max}                      cubul din cubulețe: latura este radicalul de ordin 3
     curve   {b, k, at, lo, hi, v}            graficul lui b^x: tragi punctul, pasul lui x este 1/k
     domino  {dom: [[stânga, dreapta], …]}    piese de domino în ordinea bună: capetele care se ating sunt egale
     duel    {rounds: [{a, b, w}]}            atingi numărul mai mare (w: 0 sau 1)
     wheels  {form, w: [[…], […], […]], ans}  trei roți: orice egalitate adevărată este bună (root | pow | log | int)
     mix     {a, b, total, names}             împarți un amestec în raportul a : b
   Desene libere pentru paginile „Învață”: PLZ.game({k: 'grow' | 'bank' | 'cube' | 'curve' | 'mix'}).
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
  var num = function (s) { var r = PM.parseAnswer(String(s)); return r ? r.f.n / r.f.d : NaN; };
  var state = function (el, r) { el.classList.remove('ok', 'no'); el.classList.add(r ? 'ok' : 'no'); };
  var ex = function (b, e) { return b + '^{' + e + '}'; };
  /* o valoare între două taste, minus și plus */
  function stepper(unit, less, more, on) {
    var a = btn('g5-k', '−', less), z = btn('g5-k', '+', more), v = h('b'), u = h('small', '', unit);
    a.onclick = function () { on(-1); }; z.onclick = function () { on(1); };
    return { el: add(h('div', 'g6-st'), a, add(h('div', 'g6-st__v'), v, u), z), set: function (t, lo, hi, un) { v.textContent = t; a.disabled = lo; z.disabled = hi; if (un) u.textContent = un; } };
  }
  /* tragere pe orizontală, cu mouse-ul sau cu degetul; derularea pe verticală rămâne liberă */
  function slide(el, on, move) {
    var id = null;
    el.addEventListener('pointerdown', function (e) { if (!on() || id !== null) return; id = e.pointerId; try { el.setPointerCapture(id); } catch (x) { /* fără captură merge oricum */ } move(e.clientX); });
    el.addEventListener('pointermove', function (e) { if (e.pointerId === id && on()) move(e.clientX); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { el.addEventListener(t, function (e) { if (e.pointerId === id) id = null; }); });
  }

  /* ================= grow: colonia de bacterii ================= */
  function grow(o) {
    var k = 0, off = false, show = !o.blind, wrap = h('div', 'g6-w'), dish = h('div', 'g10-p g10-gr'), say = h('div', 'pv-say'), st;
    function draw(anim) {
      var n = Math.pow(o.b, k), old = k ? n / o.b : 0, R = 92, s = '', r = Math.max(2.6, Math.min(13, 0.62 * R / Math.sqrt(n))), i, a, d;
      for (i = 0; i < n; i++) { a = i * 2.39996; d = n === 1 ? 0 : (R - r) * Math.sqrt((i + 0.5) / n); s += '<circle class="' + (anim && i >= old ? 'nw' : '') + '" cx="' + (100 + d * Math.cos(a)).toFixed(1) + '" cy="' + (100 + d * Math.sin(a)).toFixed(1) + '" r="' + r.toFixed(1) + '"/>'; }
      dish.innerHTML = '<svg viewBox="0 0 200 200" role="img" aria-label="Colonia de bacterii"><circle class="ds" cx="100" cy="100" r="97"/>' + s + '</svg>';
      st.set(k, off || k <= 0, off || k >= o.max, k === 1 ? 'oră' : 'ore');
      say.innerHTML = show ? 'Acum: <b>' + m(PM.pl(n, 'bacterie', 'bacterii')) + '</b>' + (o.live ? '. ' + m(ex(o.b, k) + ' = ' + n + ', deci log_' + o.b + ' ' + n + ' = ' + k) : '') : 'În fiecare oră numărul se înmulțește cu <b>' + o.b + '</b>.';
    }
    st = stepper('ore', 'Cu o oră mai puțin', 'Încă o oră', function (d) { k = Math.max(0, Math.min(o.max, k + d)); draw(d > 0); if (o.on) o.on(k); });
    add(wrap, dish, say, st.el); draw();
    return { el: wrap, get: function () { return k; }, dish: dish, lock: function (v) { off = true; show = true; k = v; draw(); } };
  }
  BUILD.grow = function (sp, el) {
    var g = grow({ b: sp.b, max: sp.max, blind: sp.blind, on: function (k) { if (answering()) PLZ.setGo(k > 0); } }), mine = 0; el.appendChild(g.el);
    return {
      canCheck: function () { return g.get() > 0; }, isRight: function () { return g.get() === sp.n; }, okEl: function () { return g.dish; },
      answerText: function () { return PM.pl(sp.n, 'oră', 'ore'); },
      mark: function (r) { mine = g.get(); g.lock(sp.n); state(g.dish, r); },
      extra: function () { return mine && mine !== sp.n ? 'După ' + PM.pl(mine, 'oră', 'ore') + ' sunt ' + ex(sp.b, mine) + ' = ' + Math.pow(sp.b, mine) + '.' : ''; }
    };
  };

  /* ================= bank: dobânda compusă ================= */
  function bank(o) {
    var N = o.max, V = [], C = [], sel = -1, open = 0, off = false, wrap = h('div', 'g6-w'), box = h('div', 'g10-p g10-bk'), g = h('div', 'g10-bk__g'), say = h('div', 'pv-say'), i, top;
    for (i = 0; i <= N; i++) V.push(i ? V[i - 1] * (100 + o.p) / 100 : o.base);
    top = V[N] * 1.04; g.style.setProperty('--n', N + 1);
    V.forEach(function (v, i) {
      var c = o.live || !i ? h('div', 'g10-bk__c') : btn('g10-bk__c', '', 'După ' + PM.pl(i, 'an', 'ani')), bar = h('div', 'g10-bk__b'), f = h('i'), t = h('small', '', '?');
      add(bar, f); add(c, t, bar, h('b', '', String(i))); g.appendChild(c); C.push({ c: c, f: f, t: t });
      if (!o.live && i) c.onclick = function () { if (off || !answering()) return; sel = i; C.forEach(function (x, j) { x.c.classList.toggle('on', j === i); }); PLZ.setGo(true); say.textContent = 'Ai ales: după ' + PM.pl(i, 'an', 'ani') + '.'; };
    });
    function show(to) { C.forEach(function (x, j) { var y = j <= to; x.c.classList.toggle('sh', y); x.f.style.height = y ? 100 * V[j] / top + '%' : ''; x.t.textContent = y ? Math.round(V[j]) : '?'; }); }
    if (o.goal) { var l = h('div', 'g10-bk__l'); l.style.bottom = 100 * o.goal / top + '%'; l.innerHTML = '<span>' + PM.pl(o.goal, 'leu', 'lei') + '</span>'; g.appendChild(add(h('div', 'g10-bk__z'), l)); }
    show(0); add(box, g, h('div', 'g10-bk__x', 'ani')); add(wrap, box, say);
    if (o.live) {
      var go = key('Încă un an'), re = key('De la început'), txt = function () { say.innerHTML = open ? 'După ' + PM.pl(open, 'an', 'ani') + ': <b>' + m(PM.fmtDec(PM.F(Math.round(V[open] * 100), 100))) + ' lei</b>. Dobânda din acest an: ' + m(PM.fmtDec(PM.F(Math.round((V[open] - V[open - 1]) * 100), 100))) + ' lei.' : 'La început ai ' + PM.pl(o.base, 'leu', 'lei') + '.'; go.disabled = open >= N; re.disabled = !open; };
      go.onclick = function () { open++; show(open); txt(); }; re.onclick = function () { open = 0; show(0); txt(); }; txt(); wrap.appendChild(rowOf(go, re));
    } else say.textContent = 'Atinge anul potrivit.';
    return { el: wrap, box: box, get: function () { return sel; }, V: V, lock: function (n) { off = true; show(N); say.textContent = ''; C.forEach(function (x, j) { if (x.c.tagName === 'BUTTON') x.c.disabled = true; x.c.classList.toggle('ok', j === n); x.c.classList.toggle('no', j === sel && sel !== n); }); } };
  }
  BUILD.bank = function (sp, el) {
    var b = bank({ base: sp.base, p: sp.p, goal: sp.goal, max: sp.max }); el.appendChild(b.el);
    return { canCheck: function () { return b.get() > 0; }, isRight: function () { return b.get() === sp.n; }, okEl: function () { return b.box; }, answerText: function () { return 'după ' + PM.pl(sp.n, 'an', 'ani'); }, mark: function (r) { b.lock(sp.n); state(b.box, r); } };
  };

  /* ================= cube: cubul din cubulețe ================= */
  function cube(o) {
    var s = o.s || 1, off = false, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g10-cb'), say = h('div', 'pv-say'), st;
    function draw() {
      var u = 112 / o.max, X = 0.866 * u, Y = u / 2, cx = 110, by = 232, P = '', i, j;
      var face = function (cls, x, y, ax, ay, bx2, by2) { P += '<path class="' + cls + '" d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + ax.toFixed(2) + ' ' + ay.toFixed(2) + 'l' + bx2.toFixed(2) + ' ' + by2.toFixed(2) + 'l' + (-ax).toFixed(2) + ' ' + (-ay).toFixed(2) + 'z"/>'; };
      var ty = by - 2 * s * u;                                        /* vârful din spate al feței de sus */
      for (i = 0; i < s; i++) for (j = 0; j < s; j++) {
        face('t', cx + (i - j) * X, ty + (i + j) * Y, X, Y, -X, Y);
        face('l', cx - s * X + i * X, ty + s * Y + i * Y + j * u, X, Y, 0, u);
        face('r', cx + i * X, ty + 2 * s * Y - i * Y + j * u, X, -Y, 0, u);
      }
      bx.innerHTML = '<svg viewBox="0 0 220 240" role="img" aria-label="Cub cu latura ' + s + '">' + P + '</svg>';
      st.set(s, off || s <= 1, off || s >= o.max);
      say.innerHTML = o.live || off ? m(s + ' · ' + s + ' · ' + s + ' = ' + s * s * s) + (o.live ? ', deci ' + m('³√' + s * s * s + ' = ' + s) : '') : 'Câte cubulețe are?';
    }
    st = stepper('latura', 'Latură mai mică', 'Latură mai mare', function (d) { s = Math.max(1, Math.min(o.max, s + d)); draw(); if (o.on) o.on(s); });
    add(wrap, bx, say, st.el); draw();
    return { el: wrap, box: bx, get: function () { return s; }, lock: function (v) { off = true; s = v; draw(); } };
  }
  BUILD.cube = function (sp, el) {
    var moved = false, mine = 0, c = cube({ max: sp.max, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(c.el);
    return {
      canCheck: function () { return moved; }, isRight: function () { return c.get() === sp.s; }, okEl: function () { return c.box; }, answerText: function () { return 'latura ' + sp.s; },
      mark: function (r) { mine = c.get(); c.lock(sp.s); state(c.box, r); },
      extra: function () { return moved && mine !== sp.s ? 'Cubul tău cu latura ' + mine + ' are ' + mine + ' · ' + mine + ' · ' + mine + ' = ' + mine * mine * mine + (mine === 1 ? ' cubuleț.' : ' cubulețe.') : ''; }
    };
  };

  /* ================= curve: graficul puterii ================= */
  function curve(o) {
    var at = o.at || 0, D = o.d, off = false, tgt = null, W = 360, H = 250, L = 34, Rr = 14, B = 26, T = 14, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g10-cv'), say = h('div', 'pv-say');
    var f = function (a) { return Math.pow(o.b, a / D); }, top = Math.max(f(o.lo), f(o.hi)) * 1.05;
    var X = function (a) { return L + (a - o.lo) / (o.hi - o.lo) * (W - L - Rr); }, Y = function (v) { return H - B - v / top * (H - B - T); };
    var frac = function (a) { var q = PM.F(a, D); return (q.n < 0 ? '−' : '') + Math.abs(q.n) + (q.d > 1 ? '/' + q.d : ''); }, xs = function (a) { var q = PM.F(a, D); return PM.fmtF(q); };
    var bt = String(o.b).replace('.', ',');
    function val(a) { var v = f(a), r = Math.round(v * 100) / 100; if (Math.abs(v - Math.round(v)) < 1e-9) return ' = ' + Math.round(v); return (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? ' = ' : ' ≈ ') + String(Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? Math.round(v * 1000) / 1000 : r).replace('.', ','); }
    var s = '', i, last = 1e9, x0 = X(0);
    for (i = Math.ceil(o.lo / D); i * D <= o.hi; i++) { s += '<path class="gr" d="M' + X(i * D).toFixed(1) + ' ' + T + 'V' + (H - B) + '"/><text x="' + X(i * D).toFixed(1) + '" y="' + (H - 8) + '">' + String(i).replace('-', '−') + '</text>'; }
    var Q = []; for (i = Math.ceil(o.lo / D); i * D <= o.hi; i++) if (f(i * D) >= 1) Q.push(f(i * D)); Q.sort(function (a, z) { return z - a; }).forEach(function (v) { var y = Y(v); if (last - y > -13 && last !== 1e9) return; last = y; s += '<path class="gr" d="M' + L + ' ' + y.toFixed(1) + 'H' + (W - Rr) + '"/><text class="ly" x="' + (L - 6) + '" y="' + (y + 4).toFixed(1) + '">' + v + '</text>'; });
    s += '<path class="ax" d="M' + L + ' ' + (H - B) + 'H' + (W - Rr) + 'M' + x0.toFixed(1) + ' ' + (H - B) + 'V' + T + '"/>';
    var d = ''; for (i = 0; i <= 80; i++) { var a = o.lo + (o.hi - o.lo) * i / 80; d += (i ? 'L' : 'M') + X(a).toFixed(1) + ' ' + Y(f(a)).toFixed(1); }
    s += '<path class="cu" d="' + d + '"/><path class="tg"/><path class="pr"/><circle class="hl" r="17"/><circle class="pt" r="9"/>';
    bx.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" tabindex="0" role="slider" aria-label="Punctul de pe grafic">' + s + '</svg>';
    var svg = bx.firstChild, q = function (c) { return svg.querySelector(c); }, l = btn('g5-k', '‹', 'Punctul la stânga'), r = btn('g5-k', '›', 'Punctul la dreapta'), rd = h('div', 'g10-cv__x');
    function draw() {
      var x = X(at), y = Y(f(at)); ['.pt', '.hl'].forEach(function (c) { q(c).setAttribute('cx', x); q(c).setAttribute('cy', y); });
      q('.pr').setAttribute('d', 'M' + x.toFixed(1) + ' ' + (H - B) + 'V' + y.toFixed(1) + (o.live || off ? 'H' + L : '')); if (tgt !== null) q('.tg').setAttribute('d', 'M' + X(tgt).toFixed(1) + ' ' + (H - B) + 'V' + Y(f(tgt)).toFixed(1) + 'H' + L);
      rd.innerHTML = '<span>' + m('x = ' + xs(at)) + '</span>'; say.innerHTML = o.live || off ? m(ex(bt, frac(at)) + val(at)) : 'Pasul este de ' + m('{1/' + D + '}') + '.';
      l.disabled = off || at <= o.lo; r.disabled = off || at >= o.hi; svg.setAttribute('aria-valuenow', at / D); svg.setAttribute('aria-valuetext', 'x = ' + frac(at));
    }
    function go(a) { a = Math.max(o.lo, Math.min(o.hi, a)); if (off || a === at) return; at = a; draw(); if (o.on) o.on(at); }
    slide(svg, function () { return !off; }, function (cx) { var b = svg.getBoundingClientRect(); go(Math.round(o.lo + ((cx - b.left) * W / b.width - L) / (W - L - Rr) * (o.hi - o.lo))); });
    svg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); } });
    l.onclick = function () { go(at - 1); }; r.onclick = function () { go(at + 1); };
    add(wrap, bx, add(h('div', 'g6-st'), l, rd, r), say); draw();
    return { el: wrap, box: bx, get: function () { return at; }, frac: frac, xs: xs, val: val, lock: function (t) { off = true; tgt = t; at = t; draw(); } };
  }
  BUILD.curve = function (sp, el) {
    var moved = false, mine = 0, c = curve({ b: sp.b, d: sp.k, at: sp.at === 0 ? 1 : 0, lo: sp.lo, hi: sp.hi, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(c.el);
    return {
      canCheck: function () { return moved; }, isRight: function () { return c.get() === sp.at; }, okEl: function () { return c.box; }, answerText: function () { return 'x = ' + c.xs(sp.at); },
      mark: function (r) { mine = c.get(); c.lock(sp.at); state(c.box, r); },
      extra: function () { return moved && mine !== sp.at ? 'Punctul tău: ' + ex(sp.b, c.frac(mine)) + c.val(mine) + '.' : ''; }
    };
  };

  /* ================= domino ================= */
  BUILD.domino = function (sp, el) {
    var D = sp.dom, at = 1, miss = 0, wrap = h('div', 'g6-w'), ch = h('div', 'g10-dm'), tray = h('div', 'g10-dm g10-dm--t'), say = h('div', 'pv-say');
    var face = function (p) { return '<span>' + m(p[0]) + '</span><i></i><span>' + m(p[1]) + '</span>'; }, K = mixUp(D.map(function (_, i) { return i; }).slice(1));
    if (K.length > 2 && K[0] === 1) K.push(K.shift());
    function put(i, cls) { var p = h('div', 'g10-dm__p' + (cls ? ' ' + cls : ''), face(D[i])); ch.appendChild(p); PM.glue(p); return p; }
    function txt() { say.innerHTML = at < D.length ? (sp.ask || 'Ce piesă începe cu un număr egal cu') + ' ' + m(D[at - 1][1]) + '?' : ''; }
    put(0, 'free');
    K.forEach(function (i) {
      var b = btn('g10-dm__p', face(D[i])); tray.appendChild(b);
      b.onclick = function () {
        if (!answering()) return;
        if (i !== at) { miss++; shake(b); say.innerHTML = m(D[i][0]) + ' ' + (sp.nope || 'nu este egal cu') + ' ' + m(D[at - 1][1]) + '.'; return; }
        b.remove(); ch.querySelectorAll('.free').forEach(function (x) { x.classList.remove('free'); }); at++; pop(put(i, at < D.length ? 'free' : '')); txt();
        if (at === D.length) { tray.remove(); finishSoon(reduce() ? 50 : 420); }
      };
    });
    add(wrap, ch, say, tray); el.appendChild(wrap); txt();
    return {
      canCheck: function () { return at === D.length; }, isRight: function () { return at === D.length && miss <= 1; }, okEl: function () { return ch; },
      mark: function (r) { ch.innerHTML = ''; D.forEach(function (_, i) { put(i, r ? 'ok' : i < at ? '' : 'miss'); }); tray.remove(); say.textContent = r ? '' : 'Lanțul corect'; },
      extra: function () { return at === D.length && miss > 1 ? 'Ai încercat ' + PM.pl(miss, 'piesă nepotrivită', 'piese nepotrivite') + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= duel ================= */
  BUILD.duel = function (sp, el) {
    var Q = sp.rounds, at = 0, busy = false, got = [], wrap = h('div', 'g6-w'), dots = h('div', 'gm-sw__dots'), ar = h('div', 'g10-du'), say = h('div', 'pv-say');
    Q.forEach(function () { dots.appendChild(h('i')); }); var bad = function () { return got.filter(function (x) { return x === false; }).length; };
    function deal() {
      ar.innerHTML = ''; say.textContent = 'Care este mai mare?'; [].forEach.call(dots.children, function (d, i) { d.className = got[i] === undefined ? (i === at ? 'cur' : '') : got[i] ? 'ok' : 'no'; });
      var q = Q[at], P = [q.a, q.b].map(function (t, i) { var b = btn('g10-du__c' + (/ \+ .+ \+ /.test(t) ? ' wr' : ''), '<span class="t">' + m(t) + '</span>'); b.onclick = function () { pick(i); }; return b; }), v = h('i', 'g10-du__v', '?'); add(ar, P[0], v, P[1]); PM.glue(ar);
      function pick(i) {
        if (busy || !answering()) return; busy = true; var ok = i === q.w; got[at] = ok; P[q.w].classList.add('ok'); if (!ok) { P[i].classList.add('no'); shake(P[i]); } else pop(P[i]);
        v.textContent = q.w ? '<' : '>'; say.textContent = ok ? 'Corect!' : 'Era invers.'; dots.children[at].className = ok ? 'ok' : 'no';
        setTimeout(function () { busy = false; if (!answering()) return; at++; if (at < Q.length) deal(); else finishSoon(60); }, reduce() ? (ok ? 350 : 900) : ok ? 650 : 1300);
      }
    }
    add(wrap, dots, ar, say); el.appendChild(wrap); deal();
    return {
      canCheck: function () { return at >= Q.length; }, isRight: function () { return at >= Q.length && bad() <= 1; }, okEl: function () { return wrap; },
      key: function (k) { if (k === 'ArrowLeft' && ar.children[0]) ar.children[0].click(); if (k === 'ArrowRight' && ar.children[2]) ar.children[2].click(); },
      mark: function () { var L = h('div', 'gm-sw__list'); Q.forEach(function (q, i) { L.appendChild(h('div', 'gm-sw__li ' + (got[i] === false ? 'fa miss' : 'tr'), '<i>' + (got[i] === false ? '✕' : '✓') + '</i><span>' + m(q.a + (q.w ? ' < ' : ' > ') + q.b) + '</span>')); }); wrap.innerHTML = ''; wrap.appendChild(L); PM.glue(L); },
      extra: function () { return at >= Q.length && bad() > 1 ? 'Ai greșit la ' + bad() + ' din ' + Q.length + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= wheels: roțile ================= */
  var IDX = '⁰¹²³⁴⁵⁶⁷⁸⁹', FORM = {
    root: { n: ['ordinul', 'sub radical', 'rezultatul'], t: function (w) { return (w[0] === '2' ? '' : w[0].split('').map(function (c) { return IDX[+c]; }).join('')) + '√' + w[1] + ' = ' + w[2]; }, ok: function (w) { return Math.abs(Math.pow(num(w[2]), num(w[0])) - num(w[1])) < 1e-7 && num(w[2]) >= 0; } },
    pow: { n: ['baza', 'exponentul', 'rezultatul'], t: function (w) { return w[0] + '^{' + w[1] + '} = ' + w[2]; }, ok: function (w) { return Math.abs(Math.pow(num(w[0]), num(w[1])) - num(w[2])) < 1e-7; } },
    log: { n: ['baza', 'numărul', 'rezultatul'], t: function (w) { return 'log_{' + w[0] + '} ' + w[1] + ' = ' + w[2]; }, ok: function (w) { return Math.abs(Math.pow(num(w[0]), num(w[2])) - num(w[1])) < 1e-7; } },
    int: { n: ['coeficientul', 'exponentul', 'rezultatul'], t: function (w) { return '∫ ' + (w[0] === '1' ? '' : w[0]) + 'x^{' + w[1] + '} dx = ' + w[2] + ' + C'; }, ok: function (w) { var r = /^(\d*)x\^\{?(\d+)/.exec(w[2]); return !!r && +(r[1] || 1) * r[2] === +w[0] && +r[2] - 1 === +w[1]; } }
  };
  BUILD.wheels = function (sp, el) {
    var F = FORM[sp.form], W = sp.w, at = [0, 0, 0], off = false, moved = false, wrap = h('div', 'g6-w'), eq = h('div', 'g10-wh__e'), box = h('div', 'g10-wh'), C = [];
    var cur = function () { return W.map(function (L, i) { return L[at[i]]; }); }, small = function (t) { return m(/\//.test(t) ? '{' + t + '}' : t); };
    for (var z = 0; z < 64 && F.ok(cur()); z++) at = [z % 4, (z >> 2) % 4, (z >> 4) % 4];
    W.forEach(function (L, i) {
      var c = h('div', 'g10-wh__c'), up = btn('g5-k', '▲', 'Învârte în sus: ' + F.n[i]), dn = btn('g5-k', '▼', 'Învârte în jos: ' + F.n[i]), v = h('div', 'g10-wh__v');
      var turn = function (d) { if (off || !answering()) return; at[i] = (at[i] + d + L.length) % L.length; moved = true; PLZ.setGo(true); draw(i, d); };
      up.onclick = function () { turn(-1); }; dn.onclick = function () { turn(1); }; add(c, up, v, dn, h('small', '', F.n[i])); box.appendChild(c); C.push({ v: v, b: [up, dn] });
    });
    function draw(i, d) { W.forEach(function (L, j) { var g = function (k) { return small(L[(at[j] + k + L.length) % L.length]); }; if (i === undefined || i === j) C[j].v.innerHTML = '<i>' + g(-1) + '</i><b class="' + (d > 0 ? 'dn' : d < 0 ? 'up' : '') + '">' + g(0) + '</b><i>' + g(1) + '</i>'; }); eq.innerHTML = '<span>' + m(F.t(cur())) + '</span>'; }
    add(wrap, eq, box); el.appendChild(wrap); draw();
    return {
      canCheck: function () { return moved; }, isRight: function () { return F.ok(cur()); }, okEl: function () { return eq; }, answerText: function () { return sp.ans; },
      mark: function (r) { off = true; C.forEach(function (c) { c.b.forEach(function (b) { b.disabled = true; }); }); state(eq, r); if (!r) eq.innerHTML = '<span>' + m(F.t(cur()).replace(' = ', ' ≠ ')) + '</span>'; }
    };
  };

  /* ================= mix: amestecul ================= */
  function blend(o) {
    var N = o.total, want = N * o.a / (o.a + o.b), at = o.live ? Math.round(N / 2) : Math.round(N / 10), off = false, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g10-mx'), bar = h('div', 'g10-mx__b'), p = h('i', 'a'), q = h('i', 'b'), hd = h('span', 'g10-mx__h'), tx = h('div', 'g10-mx__t'), say = h('div', 'pv-say'), st;
    if (at === want) at++; bar.tabIndex = 0; bar.setAttribute('role', 'slider'); bar.setAttribute('aria-label', 'Linia dintre ' + o.names[0] + ' și ' + o.names[1]); bar.setAttribute('aria-valuemin', 1); bar.setAttribute('aria-valuemax', N - 1);
    var gcd = function (x, y) { return y ? gcd(y, x % y) : x; };
    function draw() {
      p.style.width = 100 * at / N + '%'; q.style.width = 100 - 100 * at / N + '%'; hd.style.left = 100 * at / N + '%'; bar.setAttribute('aria-valuenow', at);
      tx.innerHTML = '<span class="a"><b>' + at + ' kg</b>' + o.names[0] + '</span><span class="b"><b>' + (N - at) + ' kg</b>' + o.names[1] + '</span>'; st.set(at + ' kg', off || at <= 1, off || at >= N - 1);
      if (o.live) { var g = gcd(at, N - at), ok = at === want; say.innerHTML = 'Raportul este <b>' + m(at / g + ' : ' + (N - at) / g) + '</b>' + (ok ? '. Exact cât trebuie!' : ''); bx.classList.toggle('ok', ok); } else if (off) say.innerHTML = m(at + ' : ' + (N - at) + ' = ' + o.a + ' : ' + o.b); else say.textContent = 'În total: ' + N + ' kg.';
    }
    function go(v) { v = Math.max(1, Math.min(N - 1, v)); if (off || v === at) return; at = v; draw(); if (o.on) o.on(at); }
    st = stepper(o.names[0], 'Cu un kg mai puțin', 'Cu un kg mai mult', function (d) { go(at + d); });
    slide(bar, function () { return !off; }, function (cx) { var r = bar.getBoundingClientRect(); go(Math.round((cx - r.left) / r.width * N)); });
    bar.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); } });
    add(bar, p, q, hd); add(bx, bar, tx); add(wrap, bx, say, st.el); draw();
    return { el: wrap, box: bx, want: want, get: function () { return at; }, lock: function () { off = true; at = want; draw(); } };
  }
  BUILD.mix = function (sp, el) {
    var moved = false, mine = 0, x = blend({ a: sp.a, b: sp.b, total: sp.total, names: sp.names, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(x.el);
    return {
      canCheck: function () { return moved; }, isRight: function () { return x.get() === x.want; }, okEl: function () { return x.box; },
      answerText: function () { return x.want + ' kg de ' + sp.names[0] + ' și ' + (sp.total - x.want) + ' kg de ' + sp.names[1]; },
      mark: function (r) { mine = x.get(); x.lock(); state(x.box, r); },
      extra: function () { return moved && mine !== x.want ? 'Tu ai pus ' + mine + ' kg de ' + sp.names[0] + '.' : ''; }
    };
  };

  var old = PLZ.game;
  PLZ.game = function (o) {
    if (o.k === 'grow') return grow({ b: o.b, max: o.max, live: true });
    if (o.k === 'bank') return bank({ base: o.base, p: o.p, max: 6, live: true });
    if (o.k === 'cube') return cube({ s: o.s, max: o.max, live: true });
    if (o.k === 'curve') return curve({ b: o.b, d: o.d, at: o.at, lo: o.lo, hi: o.hi, live: true });
    if (o.k === 'mix') return blend({ a: o.a, b: o.b, total: o.total, names: o.names, live: true });
    return old(o);
  };
})();

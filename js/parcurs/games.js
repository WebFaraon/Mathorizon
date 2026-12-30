/* ============================================================
   Parcurs: exerciții în formă de joc (încărcat după engine.js și inter.js; puntea este window.PLZ).
   Tipuri (specificațiile vin din gens9.js):
     swipe  {items: [{t, ok}]}                       cartonașe: glisezi la dreapta dacă e adevărat, la stânga dacă e fals (o greșeală e permisă)
     maze   {n, cells: [{t, ok}], path: [indici]}    labirint: mergi din colț în colț călcând doar pe căsuțele care respectă regula
     memory {pairs: [[a, b]]}                        întorci câte două cartonașe și cauți perechile egale
     fill   {eqs: [scrieri cu ▢], tiles, sols}       pui cardurile în casetele libere (sols = toate așezările bune)
     comma  {digits, p0, p, e, live}                 muți virgula ca să obții a · 10^n (live = exponentul se scrie singur)
     hyp    {n, w, h}                                tragi colțul unui triunghi dreptunghic până ipotenuza este √n
     pyr    {rows: [[F]], hide: [[r, c]], op, base}  piramidă: fiecare cărămidă este suma (produsul) celor două de sub ea
     pct    {base, to, max, step, unit}              tragi eticheta până la prețul nou
     abr    {a: {a, b}, r, sg}                       răspuns de forma a + b√r, cu două casete
   PLZ.game({k: 'pw' | 'hyp' | 'comma' | 'pct'}) = aceleași desene, libere, pentru paginile „Învață”.
   ============================================================ */
(function () {
  'use strict';
  var PLZ = window.PLZ, PM = window.PM, PV = window.PV;
  if (!PLZ || !PM || !PV) return;
  var BUILD = PLZ.BUILD, m = PM.m, h = PV.h, pop = PV.pop;
  var answering = function () { return PLZ.phase() === 'answer'; };
  var reduce = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var I = function (n) { return (n < 0 ? '−' : '') + Math.abs(n); };
  var note = function (t) { return h('div', 'lz-note', t); };
  function btn(cls, html, label) { var b = h('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function finishSoon(ms) { PLZ.setGo(true); setTimeout(function () { if (answering()) PLZ.finish(); }, ms); }
  function mix(L) { L = L.slice(); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }

  /* ================= swipe: adevărat sau fals ================= */
  BUILD.swipe = function (sp, el) {
    var items = sp.items, at = 0, miss = 0, got = [], busy = false, wrap = h('div', 'gm-sw'), dots = h('div', 'gm-sw__dots'), deck = h('div', 'gm-sw__deck'), row = h('div', 'gm-sw__row'), card = null;
    items.forEach(function () { dots.appendChild(h('i')); });
    var no = btn('gm-sw__b no', '<span aria-hidden="true">✕</span>Fals'), yes = btn('gm-sw__b ok', '<span aria-hidden="true">✓</span>Adevărat');
    row.appendChild(no); row.appendChild(yes); wrap.appendChild(dots); wrap.appendChild(deck); wrap.appendChild(row); el.appendChild(wrap);
    var tip = note('Trage cartonașul la dreapta dacă e adevărat, la stânga dacă e fals. O greșeală e permisă.'); el.appendChild(tip);
    function deal() {
      deck.innerHTML = '';
      if (at + 1 < items.length) deck.appendChild(h('div', 'gm-sw__c back'));
      card = h('div', 'gm-sw__c', '<div class="t">' + items[at].t.split('\n').map(m).join('<br>') + '</div><b class="tag l">Fals</b><b class="tag r">Adevărat</b>'); deck.appendChild(card); PM.glue(card); fitCard(); bind(card);
      [].forEach.call(dots.children, function (d, i) { d.classList.toggle('cur', i === at); });
    }
    function fitCard() { var t = card.querySelector('.t'), fs = 1.7, g = 0; while (t.scrollWidth > t.clientWidth + 1 && fs > 0.95 && g++ < 20) { fs -= 0.06; t.style.fontSize = fs + 'rem'; } }
    function put(dx) { card.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 18 + 'deg)'; card.classList.toggle('goR', dx > 30); card.classList.toggle('goL', dx < -30); }
    function bind(c) {
      var sx = 0, on = null;
      c.addEventListener('pointerdown', function (e) { if (!answering() || busy) return; on = e.pointerId; sx = e.clientX; try { c.setPointerCapture(on); } catch (x) { /* ok */ } c.classList.add('held'); e.preventDefault(); });
      c.addEventListener('pointermove', function (e) { if (on === e.pointerId) put(e.clientX - sx); });
      var up = function (e) { if (on !== e.pointerId) return; on = null; c.classList.remove('held'); var dx = e.clientX - sx; if (e.type === 'pointerup' && Math.abs(dx) > 70) say(dx > 0); else put(0); };
      c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    }
    function say(v) {
      if (!answering() || busy || at >= items.length) return; busy = true;
      var good = v === !!items[at].ok; got[at] = good; if (!good) miss++;
      put(v ? 60 : -60); card.classList.add(good ? 'good' : 'bad'); dots.children[at].className = good ? 'ok' : 'no';
      var c = card, wait = reduce() ? 250 : good ? 260 : 900;
      if (!good) { shake(deck); c.querySelector('.t').insertAdjacentHTML('beforeend', '<small>' + (items[at].ok ? 'Este adevărat' : 'Este fals') + '</small>'); }
      setTimeout(function () {
        c.classList.add('fly'); c.style.transform = 'translateX(' + (v ? 460 : -460) + 'px) rotate(' + (v ? 24 : -24) + 'deg)';
        setTimeout(function () { busy = false; at++; if (at < items.length && answering()) deal(); else if (answering()) finishSoon(120); }, reduce() ? 0 : 200);
      }, wait);
    }
    no.onclick = function () { say(false); }; yes.onclick = function () { say(true); };
    deal();
    return {
      fit: function () { if (card) fitCard(); },
      canCheck: function () { return at >= items.length; }, isRight: function () { return miss <= 1; },
      mark: function () {
        var L = h('div', 'gm-sw__list'); items.forEach(function (x, i) { L.appendChild(h('div', 'gm-sw__li ' + (x.ok ? 'tr' : 'fa') + (got[i] === false ? ' miss' : ''), '<i>' + (x.ok ? '✓' : '✕') + '</i><span>' + x.t.split('\n').map(m).join(', ') + '</span>')); });
        wrap.innerHTML = ''; wrap.appendChild(L); PM.glue(L); tip.remove();
      },
      key: function (k) { if (k === 'ArrowLeft') say(false); if (k === 'ArrowRight') say(true); },
      okEl: function () { return wrap; },
      extra: function () { return at >= items.length ? 'Ai greșit la ' + miss + ' din ' + items.length + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= maze: labirintul bufniței ================= */
  BUILD.maze = function (sp, el) {
    var n = sp.n, pos = sp.path[0], end = sp.path[sp.path.length - 1], miss = 0, bad = {}, g = h('div', 'gm-mz'), cs = [], owl = h('img', 'gm-mz__owl'), gift = h('img', 'gm-mz__gift');
    owl.src = 'assets/images/avatar-owl.svg'; owl.alt = 'Bufnița'; gift.src = 'assets/images/gamification/cadou-mini.svg'; gift.alt = 'Finiș';
    g.style.gridTemplateColumns = 'repeat(' + n + ', minmax(0, 1fr))';
    var near = function (a, b) { var x = Math.abs(a % n - b % n), y = Math.abs(Math.floor(a / n) - Math.floor(b / n)); return x + y === 1; };
    sp.cells.forEach(function (c, i) { var b = btn('gm-mz__c', '<span>' + m(c.t) + '</span>'); b.onclick = function () { go(i); }; g.appendChild(b); cs.push(b); });
    cs[end].appendChild(gift); el.appendChild(g); var tip = note('Ești în colțul din stânga sus. Atinge o căsuță vecină ca să pășești pe ea. Ajungi la cadou fără greșeală?'); el.appendChild(tip);
    function paint() { cs.forEach(function (b, i) { b.classList.toggle('here', i === pos); b.classList.toggle('next', answering() && near(i, pos) && !bad[i] && !b.classList.contains('been')); }); cs[pos].appendChild(owl); }
    function go(i) {
      if (!answering() || i === pos) return;
      if (!near(i, pos)) { shake(cs[pos]); return; }
      if (!sp.cells[i].ok) { if (!bad[i]) { miss++; bad[i] = 1; cs[i].classList.add('no'); } shake(cs[i]); paint(); return; }
      cs[pos].classList.add('been'); pos = i; paint(); pop(cs[i]);
      if (pos === end) { cs[pos].classList.add('been'); finishSoon(420); }
    }
    cs[pos].classList.add('been'); setTimeout(paint, 0); cs[pos].appendChild(owl);
    return {
      canCheck: function () { return pos === end; }, isRight: function () { return miss === 0; },
      mark: function () { cs.forEach(function (b, i) { b.disabled = true; b.classList.remove('next'); if (sp.path.indexOf(i) >= 0) b.classList.add('way'); }); tip.remove(); },
      key: function (k) { var d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[k]; if (d && cs[pos + d]) go(pos + d); },
      okEl: function () { return g; },
      extra: function () { return miss ? 'Ai călcat pe ' + (miss === 1 ? 'o căsuță greșită' : miss + ' căsuțe greșite') + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= memory: găsește perechile ================= */
  BUILD.memory = function (sp, el) {
    var L = [], open = [], done = 0, moves = 0, lock = false, g = h('div', 'gm-me' + (sp.pairs.length > 4 ? ' six' : '')), say = note('');
    sp.pairs.forEach(function (p, i) { L.push({ t: p[0], p: i }); L.push({ t: p[1], p: i }); }); L = mix(L);
    L.forEach(function (c, i) {
      c.b = btn('gm-me__c', '<span class="in"><span class="bk"><img src="assets/images/teorema-owl.svg" alt=""></span><span class="fc"><span class="tx">' + m(c.t) + '</span></span></span>', 'Cartonașul ' + (i + 1));
      c.b.onclick = function () { flip(c); }; g.appendChild(c.b);
    });
    function txt() { say.textContent = done === sp.pairs.length ? 'Toate perechile, din ' + moves + ' încercări!' : moves ? 'Perechi găsite: ' + done + ' din ' + sp.pairs.length + '. Încercări: ' + moves + '.' : 'Întoarce câte două cartonașe. Caută perechile și ține minte unde sunt.'; }
    function show(c, on) { c.b.classList.toggle('up', on); c.b.setAttribute('aria-label', on ? PM.plain(c.t) : 'Cartonaș întors'); }
    function flip(c) {
      if (!answering() || lock || c.ok || open.indexOf(c) >= 0) return;
      show(c, true); open.push(c); if (open.length < 2) return;
      moves++; lock = true; var a = open[0], b = open[1];
      setTimeout(function () {
        if (a.p === b.p) { a.ok = b.ok = true; a.b.classList.add('ok'); b.b.classList.add('ok'); pop(a.b); pop(b.b); done++; if (done === sp.pairs.length) finishSoon(500); }
        else { a.b.classList.add('no'); b.b.classList.add('no'); setTimeout(function () { [a, b].forEach(function (x) { x.b.classList.remove('no'); if (answering()) show(x, false); }); lock = false; }, 850); }
        if (a.p === b.p) lock = false; open = []; txt();
      }, reduce() ? 60 : 380);
    }
    el.appendChild(g); el.appendChild(say); txt();
    /* un text lung (module, puteri) se micșorează cât să încapă pe cartonaș, pe ecranele înguste */
    function fit() { L.forEach(function (c) { var f = c.b.querySelector('.fc'), t = f.firstChild, w = f.clientWidth - 6; if (w > 0 && t.offsetWidth > w) t.style.fontSize = Math.max(0.68, w / t.offsetWidth) + 'em'; }); }
    return {
      fit: fit,
      canCheck: function () { return done === sp.pairs.length; }, isRight: function () { return done === sp.pairs.length; },
      mark: function () { L.forEach(function (c) { show(c, true); c.b.disabled = true; c.b.classList.add('ok'); }); },
      okEl: function () { return g; }
    };
  };

  /* ================= fill: completează casetele cu cardurile ================= */
  BUILD.fill = function (sp, el) {
    var sol = sp.sols[0], box = h('div', 'gm-fi'), bank = h('div', 'lz-bank gm-fi__bank'), slots, put = [], tiles = mix(sp.tiles.map(function (_, i) { return i; })), chips = [];
    sp.eqs.forEach(function (e) { box.appendChild(h('div', 'lz-eq', m(e))); }); el.appendChild(box); el.appendChild(bank);
    el.appendChild(note('Atinge cardurile în ordine sau trage-le în casete. Atinge o casetă ca să o golești.'));
    slots = [].slice.call(box.querySelectorAll('.bx')); slots.forEach(function (s, i) { put[i] = null; s.classList.add('gm-slot'); s.setAttribute('role', 'button'); s.tabIndex = 0; s.onclick = function () { if (answering() && put[i] != null) { put[i] = null; draw(); } }; s.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); s.onclick(); } }; });
    function full() { return put.every(function (x) { return x != null; }); }
    function draw() {
      slots.forEach(function (s, i) { s.innerHTML = put[i] == null ? '' : m(sp.tiles[put[i]]); s.classList.toggle('has', put[i] != null); });
      chips.forEach(function (c) { var used = put.indexOf(c.i) >= 0; c.b.classList.toggle('used', used); c.b.disabled = used || !answering(); });
      PM.fit(box); PLZ.setGo(full());
    }
    function place(t, s) { if (!answering()) return; if (s == null) s = put.indexOf(null); if (s < 0) return; put[s] = t; draw(); pop(slots[s]); }
    tiles.forEach(function (ti) {
      var b = btn('lz-tile', m(sp.tiles[ti])); bank.appendChild(b); chips.push({ i: ti, b: b });
      PLZ.drag(b, { tap: function () { if (put.indexOf(ti) < 0) place(ti); }, move: function (x, y, t) { slots.forEach(function (s) { s.classList.toggle('over', near(s, x, y)); }); },
        end: function () { slots.forEach(function (s) { s.classList.remove('over'); }); }, drop: function (t, x, y) { for (var i = 0; i < slots.length; i++) if (near(slots[i], x, y)) { place(ti, i); return; } } });
    });
    function near(s, x, y) { var r = s.getBoundingClientRect(); return x > r.left - 16 && x < r.right + 16 && y > r.top - 18 && y < r.bottom + 18; }
    var key = function () { return put.map(function (i) { return sp.tiles[i]; }).join('|'); };
    var good = function () { var k = key(); return sp.sols.some(function (s) { return s.join('|') === k; }); };
    draw();
    return {
      canCheck: full, isRight: good,
      /* la greșeală comparăm cu soluția cea mai apropiată de ce a pus elevul (altfel toate casetele ar putea părea bune) */
      mark: function (right) {
        var hits = function (z) { return z.filter(function (t, i) { return put[i] != null && t === sp.tiles[put[i]]; }).length; }, best = sp.sols.slice().sort(function (a, b) { return hits(b) - hits(a); })[0]; sol = best;
        chips.forEach(function (c) { c.b.disabled = true; }); slots.forEach(function (s, i) { s.classList.add(right || (put[i] != null && best[i] === sp.tiles[put[i]]) ? 'ok' : 'no'); });
      },
      okEl: function () { return box; },
      answerText: function () { var k = 0, L = sp.eqs.map(function (e) { return e.replace(/▢/g, function () { return sol[k++]; }); }); return L.join(' ; '); }
    };
  };

  /* ================= comma: mută virgula, scrierea a · 10^n ================= */
  function comma(o) {
    var D = o.digits, p = o.p0, e = 0, touched = false, off = false, wrap = h('div', 'gm-co'), row = h('div', 'gm-co__row'), eq = h('div', 'gm-co__eq'), ctl = h('div', 'gm-co__ctl'), cells = [], dot = h('span', 'gm-co__dot', ',');
    var num = function (at) { var a = D.slice(0, at).replace(/^0+(?=\d)/, ''), b = D.slice(at).replace(/0+$/, ''); return (a || '0') + (b ? ',' + b : ''); };
    D.split('').forEach(function (d) { var c = h('span', 'gm-co__d', d); row.appendChild(c); cells.push(c); });
    row.setAttribute('role', 'slider'); row.setAttribute('aria-label', 'Poziția virgulei'); row.tabIndex = 0;
    var L = btn('pv-key', '<span>← virgula</span>', 'Mută virgula la stânga'), R = btn('pv-key', '<span>virgula →</span>', 'Mută virgula la dreapta');
    var em = btn('gm-co__s', '−', 'Micșorează exponentul'), ep = btn('gm-co__s', '+', 'Mărește exponentul'), step = h('div', 'gm-co__step', '<small>exponentul</small>'), ev = h('b', '', '0');
    ctl.appendChild(L); ctl.appendChild(R); step.appendChild(em); step.appendChild(ev); step.appendChild(ep);
    wrap.appendChild(row); wrap.appendChild(ctl); wrap.appendChild(eq); if (!o.live) wrap.appendChild(step);
    function draw() {
      row.insertBefore(dot, cells[p] || null);
      cells.forEach(function (c, i) { c.classList.toggle('dim', (i < p && /^0*$/.test(D.slice(0, i + 1)) && i < p - 1) || (i >= p && /^0*$/.test(D.slice(i)))); });
      var x = o.live ? o.p0 - p : e; ev.textContent = I(e); row.setAttribute('aria-valuetext', num(p));
      eq.innerHTML = '<span class="a">' + m(num(o.p0)) + '</span> <span class="mt">=</span> <span class="b">' + m(num(p) + ' · 10^{' + I(x) + '}') + '</span>' + (o.free && p !== o.p0 ? '<small>Virgula a mers ' + PM.pl(Math.abs(p - o.p0), 'loc', 'locuri') + ' spre ' + (p > o.p0 ? 'dreapta, exponentul scade' : 'stânga, exponentul crește') + '.</small>' : '');
    }
    function mv(x) { if (off) return; x = Math.max(1, Math.min(D.length, x)); if (x === p) return; p = x; touched = true; draw(); if (o.onchange) o.onchange(); }
    function ex(d) { if (off) return; e = Math.max(-12, Math.min(12, e + d)); touched = true; draw(); pop(ev); if (o.onchange) o.onchange(); }
    L.onclick = function () { mv(p - 1); }; R.onclick = function () { mv(p + 1); }; em.onclick = function () { ex(-1); }; ep.onclick = function () { ex(1); };
    row.addEventListener('keydown', function (v) { if (v.key === 'ArrowLeft') { v.preventDefault(); mv(p - 1); } if (v.key === 'ArrowRight') { v.preventDefault(); mv(p + 1); } });
    var on = false, at = function (v) { var best = 1, bd = 1e9; for (var i = 1; i <= D.length; i++) { var r = cells[i - 1].getBoundingClientRect(), d = Math.abs(v.clientX - r.right); if (d < bd) { bd = d; best = i; } } mv(best); };
    row.addEventListener('pointerdown', function (v) { if (off) return; on = true; try { row.setPointerCapture(v.pointerId); } catch (x) { /* ok */ } at(v); v.preventDefault(); });
    row.addEventListener('pointermove', function (v) { if (on) at(v); }); ['pointerup', 'pointercancel'].forEach(function (k) { row.addEventListener(k, function () { on = false; }); });
    draw();
    return { el: wrap, touched: function () { return touched; }, get: function () { return { p: p, e: o.live ? o.p0 - p : e }; }, lock: function (ok) { off = true; wrap.classList.add(ok ? 'ok' : 'no'); [L, R, em, ep].forEach(function (b) { b.disabled = true; }); } };
  }
  function host(el, v, t) { var b = h('div', 'lz-vis'); b.appendChild(v.el); el.appendChild(b); if (t) el.appendChild(note(t)); }
  BUILD.comma = function (sp, el) {
    var v = comma({ digits: sp.digits, p0: sp.p0, live: sp.live, onchange: function () { PLZ.setGo(true); } });
    host(el, v, sp.live ? 'Trage virgula. Exponentul se schimbă singur, ca egalitatea să rămână adevărată.' : 'Trage virgula, apoi alege exponentul.');
    return { canCheck: v.touched, isRight: function () { var g = v.get(); return g.p === sp.p && g.e === sp.e; }, mark: function (ok) { v.lock(ok); }, okEl: function () { return v.el; }, answerText: function () { return sp.ans; } };
  };

  /* ================= hyp: ipotenuza de lungime √n ================= */
  var NS = 'http://www.w3.org/2000/svg';
  function sv(t, a, txt) { var x = document.createElementNS(NS, t); for (var k in a) x.setAttribute(k, a[k]); if (txt != null) x.textContent = txt; return x; }
  function hyp(o) {
    var W = o.w || 6, H = o.h || 5, U = 46, P = 24, a = o.a || 1, b = o.b || 1, touched = false, off = false, wrap = h('div', 'gm-hy'), VW = W * U + 2 * P + 18, VH = H * U + 2 * P + 14;
    var svg = sv('svg', { viewBox: '0 0 ' + VW + ' ' + VH, class: 'gm-hy__svg', role: 'img', 'aria-label': 'Triunghi dreptunghic pe caroiaj' }), X = function (x) { return P + x * U; }, Y = function (y) { return VH - P - 14 - y * U; }, i;
    for (i = 0; i <= W; i++) svg.appendChild(sv('line', { x1: X(i), x2: X(i), y1: Y(0), y2: Y(H), class: 'gr' }));
    for (i = 0; i <= H; i++) svg.appendChild(sv('line', { x1: X(0), x2: X(W), y1: Y(i), y2: Y(i), class: 'gr' }));
    svg.appendChild(sv('line', { x1: X(0), x2: VW - 4, y1: Y(0), y2: Y(0), class: 'ax' }));
    for (i = 0; i <= W; i++) svg.appendChild(sv('text', { x: X(i), y: Y(0) + 19, 'text-anchor': 'middle', class: 'tk' }, i));
    var tri = sv('path', { class: 'tri' }), arc = sv('path', { class: 'arc' }), hy = sv('path', { class: 'hy' }), la = sv('text', { 'text-anchor': 'middle', class: 'lb' }), lb = sv('text', { class: 'lb' }), lc = sv('text', { 'text-anchor': 'end', class: 'lb c' }), sq = sv('path', { class: 'rt' }), pt = sv('circle', { r: 7, class: 'pt' }), hd = sv('g', { class: 'hd' });
    hd.appendChild(sv('circle', { r: 26, class: 'halo' })); hd.appendChild(sv('circle', { r: 12, class: 'kn' }));
    [tri, arc, hy, sq, la, lb, lc, pt, hd].forEach(function (x) { svg.appendChild(x); }); wrap.appendChild(svg);
    var say = h('div', 'pv-say'), ctl = h('div', 'gm-hy__ctl'), mk = function (t, l, f) { var k = btn('pv-key', '<span>' + t + '</span>', l); k.onclick = f; ctl.appendChild(k); return k; };
    var ks = [mk('lat −', 'Mai îngust', function () { mv(a - 1, b); }), mk('lat +', 'Mai lat', function () { mv(a + 1, b); }), mk('înalt −', 'Mai scund', function () { mv(a, b - 1); }), mk('înalt +', 'Mai înalt', function () { mv(a, b + 1); })];
    wrap.appendChild(say); wrap.appendChild(ctl);
    function draw() {
      var c2 = a * a + b * b, c = Math.sqrt(c2), sh = o.live || off;
      tri.setAttribute('d', 'M' + X(0) + ' ' + Y(0) + 'L' + X(a) + ' ' + Y(0) + 'L' + X(a) + ' ' + Y(b) + 'Z'); hy.setAttribute('d', 'M' + X(0) + ' ' + Y(0) + 'L' + X(a) + ' ' + Y(b));
      sq.setAttribute('d', 'M' + (X(a) - 11) + ' ' + Y(0) + 'v-11h11'); la.setAttribute('x', (X(0) + X(a)) / 2); la.setAttribute('y', Y(0) - 7); la.textContent = a; lb.setAttribute('x', X(a) + 9); lb.setAttribute('y', (Y(0) + Y(b)) / 2 + 5); lb.textContent = b;
      lc.setAttribute('x', (X(0) + X(a)) / 2 - 8); lc.setAttribute('y', (Y(0) + Y(b)) / 2 - 8); lc.textContent = sh ? (Number.isInteger(c) ? c : '√' + c2) : '?';
      hd.setAttribute('transform', 'translate(' + X(a) + ',' + Y(b) + ')');
      var on = sh && c <= W + 0.25; arc.style.display = pt.style.display = on ? '' : 'none';
      if (on) { arc.setAttribute('d', 'M' + X(a) + ' ' + Y(b) + 'A' + c * U + ' ' + c * U + ' 0 0 1 ' + X(c) + ' ' + Y(0)); pt.setAttribute('cx', X(c)); pt.setAttribute('cy', Y(0)); }
      say.innerHTML = o.live ? m(a + '^2 + ' + b + '^2 = ' + c2 + ', deci ipotenuza este ' + (Number.isInteger(c) ? c : '√' + c2) + '.') + (on ? ' Compasul o așază pe axă.' : '') : m('Catetele sunt ' + a + ' și ' + b + '.');
    }
    function mv(x, y) { if (off) return; x = Math.max(1, Math.min(W, x)); y = Math.max(1, Math.min(H, y)); if (x === a && y === b) return; a = x; b = y; touched = true; draw(); if (o.onchange) o.onchange(); }
    var on = false, at = function (v) { var r = svg.getBoundingClientRect(), k = VW / r.width; mv(Math.round(((v.clientX - r.left) * k - P) / U), Math.round((VH - P - 14 - (v.clientY - r.top) * k) / U)); };
    svg.addEventListener('pointerdown', function (v) { if (off) return; on = true; try { svg.setPointerCapture(v.pointerId); } catch (x) { /* ok */ } at(v); v.preventDefault(); });
    svg.addEventListener('pointermove', function (v) { if (on) at(v); }); ['pointerup', 'pointercancel'].forEach(function (k) { svg.addEventListener(k, function () { on = false; }); });
    draw();
    return { el: wrap, svg: svg, touched: function () { return touched; }, get: function () { return a * a + b * b; }, lock: function (ok) { off = true; wrap.classList.add(ok ? 'ok' : 'no'); ks.forEach(function (b) { b.disabled = true; }); draw(); } };
  }
  BUILD.hyp = function (sp, el) {
    var v = hyp({ w: sp.w, h: sp.h, onchange: function () { PLZ.setGo(true); } }); host(el, v);
    return { canCheck: v.touched, isRight: function () { return v.get() === sp.n; }, mark: function (ok) { v.lock(ok); }, okEl: function () { return v.svg; }, answerText: function () { return sp.ans; } };
  };

  /* ================= pyr: piramida ================= */
  BUILD.pyr = function (sp, el) {
    var g = h('div', 'gm-py'), ins = [], msg = h('div', 'lz-msg'), hid = {}; sp.hide.forEach(function (x) { hid[x.join()] = 1; });
    var show = function (f) { return sp.base ? sp.base + '^{' + PM.fmtF(f) + '}' : sp.dec ? PM.fmtDec(f) : PM.fmtF(f); };
    sp.rows.forEach(function (r, ri) {
      var row = h('div', 'gm-py__r'); r.forEach(function (f, ci) {
        var c = h('div', 'gm-py__c'); if (!hid[ri + ',' + ci]) c.innerHTML = m(show(f)); else {
          var i = PLZ.smallIn('Cărămida ' + (ci + 1) + ' din rândul ' + (ri + 1), sp.base ? /[^0-9-]/g : /[^0-9,\/-]/g, false); i.maxLength = 6; c.classList.add('hole');
          if (sp.base) { c.classList.add('pw'); c.appendChild(h('span', 'mt', String(sp.base))); } c.appendChild(i); ins.push({ i: i, f: f, c: c });
        } row.appendChild(c);
      }); g.appendChild(row);
    });
    el.appendChild(g); el.appendChild(msg); el.appendChild(note(sp.op === '+' ? 'Fiecare cărămidă este suma celor două de sub ea.' : 'Fiecare cărămidă este produsul celor două de sub ea.' + (sp.base ? ' Scrie doar exponenții.' : '')));
    var W = PLZ.wireIns(ins.map(function (x) { return x.i; }), msg), val = function (x) { return PM.parseAnswer(x.i.value); };
    return {
      canCheck: W.filled, focus: W.focus,
      isRight: function () { for (var k = 0; k < ins.length; k++) if (!val(ins[k])) return W.bad('Scrie un număr în fiecare cărămidă goală.', ins[k].i); return ins.every(function (x) { return PM.eq(val(x).f, x.f); }); },
      mark: function () { ins.forEach(function (x) { var v = val(x), ok = v && PM.eq(v.f, x.f); x.i.readOnly = true; x.c.classList.add(ok ? 'ok' : 'no'); if (!ok) { x.c.innerHTML = m(show(x.f)); } }); },
      okEl: function () { return g; }
    };
  };

  /* ================= pct: trage prețul ================= */
  function pct(o) {
    var v = o.base, touched = false, off = false, max = o.max, st = o.step, wrap = h('div', 'gm-pc'), tag = h('div', 'gm-pc__tag'), bar = h('div', 'gm-pc__bar', '<i></i><u></u><em>' + m('100%') + '</em>'), r = h('input', 'gm-pc__in'), say = h('div', 'pv-say'), money = function (x) { return String(x).replace('.', ',') + ' ' + o.unit; };
    r.type = 'range'; r.min = 0; r.max = max; r.step = st; r.value = v; r.setAttribute('aria-label', 'Valoarea nouă'); bar.appendChild(r); bar.style.setProperty('--bn', o.base / max);
    var row = h('div', 'gm-co__ctl'), L = btn('pv-key', '<span>− ' + money(st) + '</span>', 'Mai puțin'), R = btn('pv-key', '<span>+ ' + money(st) + '</span>', 'Mai mult'); row.appendChild(L); row.appendChild(R);
    wrap.appendChild(tag); wrap.appendChild(bar); wrap.appendChild(say); wrap.appendChild(row);
    function draw() {
      bar.style.setProperty('--v', v / max * 100 + '%'); tag.style.setProperty('--v', v / max); tag.innerHTML = m(money(v)); var d = Math.round((v - o.base) / o.base * 100);
      say.innerHTML = o.live ? (d === 0 ? m('Prețul de pornire: ' + money(o.base) + ' = 100%.') : m((d > 0 ? 'Creștere cu ' : 'Reducere cu ') + Math.abs(d) + '%: noul preț este ' + (100 + d) + '% din cel vechi.')) : m('Prețul de pornire: ' + money(o.base) + '.');
    }
    function set(x) { if (off) return; x = Math.max(0, Math.min(max, x)); v = x; r.value = x; touched = true; draw(); if (o.onchange) o.onchange(); }
    r.oninput = function () { set(+r.value); }; L.onclick = function () { set(v - st); }; R.onclick = function () { set(v + st); };
    draw(); return { el: wrap, touched: function () { return touched; }, get: function () { return v; }, lock: function (ok) { off = true; r.disabled = L.disabled = R.disabled = true; wrap.classList.add(ok ? 'ok' : 'no'); } };
  }
  BUILD.pct = function (sp, el) {
    var v = pct({ base: sp.base, max: sp.max, step: sp.step, unit: sp.unit, onchange: function () { PLZ.setGo(true); } }); host(el, v, 'Trage eticheta până la valoarea potrivită.');
    return { canCheck: v.touched, isRight: function () { return v.get() === sp.to; }, mark: function (ok) { v.lock(ok); }, okEl: function () { return v.el; }, answerText: function () { return sp.to + ' ' + sp.unit; } };
  };

  /* ================= abr: a + b√r ================= */
  BUILD.abr = function (sp, el) {
    var wrap = h('div', 'lz-num lz-frac'), row = h('div', 'lz-mrow gm-ab'), msg = h('div', 'lz-msg'), i1 = PLZ.smallIn('Numărul fără radical', /[^0-9,\/-]/g, false), i2 = PLZ.smallIn('Numărul din fața radicalului', /[^0-9,\/-]/g, true);
    row.appendChild(i1); row.appendChild(h('span', 'gm-ab__s', m(sp.sg || '+'))); row.appendChild(i2); row.appendChild(h('span', 'gm-ab__r', m('√' + sp.r))); wrap.appendChild(row); wrap.appendChild(msg); el.appendChild(wrap);
    var W = PLZ.wireIns([i1, i2], msg);
    return {
      canCheck: W.filled, focus: W.focus, mark: W.mark, okEl: function () { return row; },
      isRight: function () { var x = PM.parseAnswer(i1.value), y = PM.parseAnswer(i2.value); if (!x) return W.bad('Scrie un număr aici.', i1); if (!y) return W.bad('Scrie un număr în fața radicalului.', i2); return PM.eq(x.f, sp.a.a) && PM.eq(y.f, sp.a.b); },
      answerText: function () { return sp.ans; }
    };
  };

  /* ================= pentru paginile „Învață” ================= */
  /* scara puterilor: fiecare pas la stânga împarte la bază */
  function pw(o) {
    var B = o.base, wrap = h('div', 'gm-pw'), row = h('div', 'gm-pw__row'), say = h('div', 'pv-say'), bs = [];
    var val = function (n) { var v = Math.pow(B, Math.abs(n)); return n < 0 ? '{1/' + v + '}' : String(v); };
    for (var n = o.lo; n <= o.hi; n++) (function (n) {
      var b = btn('gm-pw__c', '<b>' + m(B + '^{' + I(n) + '}') + '</b><span>' + m(val(n)) + '</span>');
      b.onclick = function () { bs.forEach(function (x) { x.classList.toggle('on', x === b); }); pop(b); say.innerHTML = m(n === 0 ? '**' + B + '^0 = 1**. Aici se întâlnesc cele două părți ale scării.' : n > 0 ? '**' + B + '^{' + n + '} = ' + val(n) + '**. Un pas la dreapta înmulțește cu ' + B + '.' : '**' + B + '^{' + I(n) + '} = {1/' + B + '^{' + -n + '}} = ' + val(n) + '**. Un pas la stânga împarte la ' + B + '.'); };
      row.appendChild(b); bs.push(b);
    })(n);
    wrap.appendChild(row); wrap.appendChild(say); say.innerHTML = 'Atinge o treaptă.'; return { el: wrap };
  }
  PLZ.game = function (o) {
    if (o.k === 'pw') return pw(o);
    if (o.k === 'hyp') return hyp({ live: true, w: o.w, h: o.h, a: o.a, b: o.b });
    if (o.k === 'comma') return comma({ live: true, free: true, digits: o.digits, p0: o.p0 });
    if (o.k === 'pct') return pct({ live: true, base: o.base, max: o.max, step: o.step, unit: o.unit });
    return null;
  };
})();

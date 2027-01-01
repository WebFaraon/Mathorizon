/* ============================================================
   Parcurs: exerciții în formă de joc (încărcat după engine.js și inter.js; puntea este window.PLZ).
   Tipuri (specificațiile vin din gens9.js și gens8.js):
     swipe  {items: [{t, ok}]}                       cartonașe: glisezi la dreapta dacă e adevărat, la stânga dacă e fals (o greșeală e permisă)
     maze   {n, cells: [{t, ok}], path: [indici]}    labirint: mergi din colț în colț călcând doar pe căsuțele care respectă regula
     memory {pairs: [[a, b]]}                        întorci câte două cartonașe și cauți perechile egale
     fill   {eqs: [scrieri cu ▢], tiles, sols}       pui cardurile în casetele libere (sols = toate așezările bune)
     comma  {digits, p0, p, e, live}                 muți virgula ca să obții a · 10^n (live = exponentul se scrie singur)
     hyp    {n, w, h}                                tragi colțul unui triunghi dreptunghic până ipotenuza este √n
     pyr    {rows: [[F]], hide: [[r, c]], op, base}  piramidă: fiecare cărămidă este suma (produsul) celor două de sub ea
     pct    {base, to, max, step, unit}              tragi eticheta până la prețul nou
     abr    {a: {a, b}, r, sg}                       răspuns de forma a + b√r, cu două casete
     magic  {v: [9 F], hide: [i], s, base}           pătrat magic 3 x 3 (cu base se scriu exponenții, iar produsul e magic)
     word   {items: [în ordine], word, about}        atingi numerele în ordine, literele ascunse formează un cuvânt
     scale  {left: [{t, v}], tiles: [{t, v}], ans}   balanța: alegi greutățile până stă dreaptă
     pop    {items: [{t, ok}], rule}                 spargi baloanele care respectă regula (o greșeală e permisă)
     chain  {vals: [F], ops: [{t, o, n}], hide: [i]} lanț de operații cu numere lipsă
   PLZ.game({k: 'pw' | 'hyp' | 'comma' | 'pct' | 'drop' | 'bab'}) = aceleași desene, libere, pentru paginile „Învață”.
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
      fit: function () { cs.forEach(function (b) { var t = b.firstChild, w = b.clientWidth - 6; if (w <= 0 || t.scrollWidth <= w) return; b.classList.add('wr'); if (t.scrollWidth > w) t.style.fontSize = Math.max(0.7, w / t.scrollWidth) + 'em'; }); },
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
      c.b = btn('gm-me__c', '<span class="in"><span class="bk"><img src="assets/images/teorema-owl.svg" alt=""></span><span class="fc"><span class="tx' + (/^[\d+−·:() ]{9,}$/.test(c.t) ? ' w' : /∫|\+ C$/.test(c.t) ? ' i' : '') + '">' + m(c.t) + '</span></span></span>', 'Cartonașul ' + (i + 1));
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

  /* ================= magic: pătratul magic ================= */
  BUILD.magic = function (sp, el) {
    var g = h('div', 'gm-mg'), ins = [], msg = h('div', 'lz-msg'), show = function (f) { return sp.base ? sp.base + '^{' + PM.fmtF(f) + '}' : sp.dec ? PM.fmtDec(f) : PM.fmtF(f); };
    sp.v.forEach(function (f, i) {
      var c = h('div', 'gm-py__c');
      if (sp.hide.indexOf(i) < 0) c.innerHTML = m(show(f)); else {
        var x = PLZ.smallIn('Rândul ' + (Math.floor(i / 3) + 1) + ', coloana ' + (i % 3 + 1), sp.base ? /[^0-9-]/g : /[^0-9,\/-]/g, false); x.maxLength = 6; c.classList.add('hole');
        if (sp.base) { c.classList.add('pw'); c.appendChild(h('span', 'mt', String(sp.base))); } c.appendChild(x); ins.push({ i: x, f: f, c: c });
      } g.appendChild(c);
    });
    if (sp.s) el.appendChild(h('div', 'gm-mg__s', (sp.base ? 'Produsul magic: ' : 'Suma magică: ') + '<b>' + m(show(sp.s)) + '</b>'));
    el.appendChild(g); el.appendChild(msg); el.appendChild(note((sp.base ? 'Produsul' : 'Suma') + ' este la fel pe fiecare rând, pe fiecare coloană și pe cele două diagonale.' + (sp.base ? ' Scrie doar exponenții.' : '')));
    var W = PLZ.wireIns(ins.map(function (x) { return x.i; }), msg), val = function (x) { return PM.parseAnswer(x.i.value); };
    return {
      canCheck: W.filled, focus: W.focus,
      isRight: function () { for (var k = 0; k < ins.length; k++) if (!val(ins[k])) return W.bad('Scrie un număr în fiecare căsuță goală.', ins[k].i); return ins.every(function (x) { return PM.eq(val(x).f, x.f); }); },
      mark: function () { ins.forEach(function (x) { var v = val(x), ok = v && PM.eq(v.f, x.f); x.i.readOnly = true; x.c.classList.add(ok ? 'ok' : 'no'); if (!ok) x.c.innerHTML = m(show(x.f)); }); },
      okEl: function () { return g; }
    };
  };

  /* ================= word: numerele în ordine dau un cuvânt ================= */
  BUILD.word = function (sp, el) {
    var n = sp.items.length, at = 0, miss = 0, top = h('div', 'gm-wd__w'), g = h('div', 'gm-wd'), cs = [], slots = [];
    sp.items.forEach(function () { var s = h('span', '', ''); top.appendChild(s); slots.push(s); });
    mix(sp.items.map(function (_, i) { return i; })).forEach(function (i) { var b = btn('gm-wd__c', '<span class="tx">' + m(sp.items[i]) + '</span>'); b.onclick = function () { go(i, b); }; g.appendChild(b); cs[i] = b; });
    el.appendChild(top); el.appendChild(g); var tip = note('Atinge numerele pe rând, ' + (sp.desc ? 'de la cel mai mare la cel mai mic' : 'de la cel mai mic la cel mai mare') + '. Fiecare număr ascunde o literă. O greșeală e permisă.'); el.appendChild(tip);
    function open(i) { slots[i].textContent = sp.word.charAt(i); slots[i].classList.add('on'); cs[i].classList.add('ok'); cs[i].disabled = true; cs[i].insertAdjacentHTML('beforeend', '<i>' + sp.word.charAt(i) + '</i>'); }
    function go(i, b) {
      if (!answering() || cs[i].disabled) return;
      if (i !== at) { miss++; shake(b); b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 700); return; }
      open(i); pop(slots[i]); at++; if (at === n) finishSoon(650);
    }
    return {
      canCheck: function () { return at === n; }, isRight: function () { return at === n && miss <= 1; },
      mark: function () { for (var i = at; i < n; i++) open(i); tip.innerHTML = '<b>' + sp.word + '</b>: ' + m(sp.about); },
      okEl: function () { return top; }, fit: function () { cs.forEach(function (b) { var t = b.firstChild, w = b.clientWidth - 10; if (w > 0 && t.offsetWidth > w) t.style.fontSize = Math.max(0.7, w / t.offsetWidth) + 'em'; }); },
      extra: function () { return miss > 1 ? 'Ai atins de ' + miss + ' ori un număr nepotrivit. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= scale: balanța ================= */
  BUILD.scale = function (sp, el) {
    var on = [], wrap = h('div', 'gm-sc'), beam = h('div', 'gm-sc__beam', '<i></i>'), A = h('div', 'gm-sc__pan l'), B = h('div', 'gm-sc__pan r'), bank = h('div', 'lz-bank gm-fi__bank'), say = h('div', 'pv-say'), chips = [], sum = function (L) { return L.reduce(function (a, x) { return a + x; }, 0); }, goal = sum(sp.left.map(function (x) { return x.v; }));
    var pa = h('div', 'in'), pb = h('div', 'in'); A.appendChild(pa); B.appendChild(pb); sp.left.forEach(function (x) { pa.appendChild(h('span', 'gm-sc__w', m(x.t))); });
    wrap.appendChild(beam); wrap.appendChild(h('div', 'gm-sc__leg')); wrap.appendChild(A); wrap.appendChild(B); el.appendChild(wrap); el.appendChild(say); el.appendChild(bank); el.appendChild(note('Atinge sau trage greutățile pe talerul din dreapta. Atinge una de pe taler ca să o iei jos.'));
    var tot = function () { return sum(on.map(function (i) { return sp.tiles[i].v; })); }, even = function () { return on.length > 0 && Math.abs(tot() - goal) < 1e-9; };
    function draw() {
      var d = tot() - goal, t = even() || !on.length && !goal ? 0 : Math.max(-1, Math.min(1, d / Math.max(1, Math.abs(goal)) * 1.6)); if (t && Math.abs(t) < 0.22) t = t < 0 ? -0.22 : 0.22;
      wrap.style.setProperty('--d', t); wrap.classList.toggle('even', even()); pb.innerHTML = '';
      on.forEach(function (i) { var b = btn('gm-sc__w', m(sp.tiles[i].t), 'Ia jos ' + PM.plain(sp.tiles[i].t)); b.onclick = function () { if (!answering()) return; on.splice(on.indexOf(i), 1); draw(); }; pb.appendChild(b); });
      if (!on.length) pb.appendChild(h('span', 'gm-sc__e', 'gol')); chips.forEach(function (c) { var u = on.indexOf(c.i) >= 0; c.b.classList.toggle('used', u); c.b.disabled = u || !answering(); });
      say.textContent = !on.length ? 'Balanța nu este în echilibru.' : even() ? 'Echilibru!' : t > 0 ? 'Prea greu în dreapta.' : 'Prea ușor în dreapta.'; PLZ.setGo(on.length > 0);
    }
    function put(i) { if (!answering() || on.indexOf(i) >= 0) return; on.push(i); draw(); pop(pb.lastChild); }
    var hit = function (x, y) { var r = B.getBoundingClientRect(); return x > r.left - 20 && x < r.right + 20 && y > r.top - 60 && y < r.bottom + 30; };
    mix(sp.tiles.map(function (_, i) { return i; })).forEach(function (i) { var b = btn('lz-tile', m(sp.tiles[i].t)); bank.appendChild(b); chips.push({ i: i, b: b }); PLZ.drag(b, { tap: function () { put(i); }, move: function (x, y) { B.classList.toggle('over', hit(x, y)); }, end: function () { B.classList.remove('over'); }, drop: function (t, x, y) { if (hit(x, y)) put(i); } }); });
    draw();
    return {
      canCheck: function () { return on.length > 0; }, isRight: even,
      mark: function (ok) { wrap.classList.add(ok ? 'ok' : 'no'); chips.forEach(function (c) { c.b.disabled = true; }); }, okEl: function () { return wrap; }, answerText: function () { return sp.ans; }
    };
  };

  /* ================= pop: sparge baloanele potrivite ================= */
  BUILD.pop = function (sp, el) {
    var left = sp.items.filter(function (x) { return x.ok; }).length, miss = 0, g = h('div', 'gm-bl'), bs = [], say = note('');
    sp.items.forEach(function (x, i) { var b = btn('gm-bl__b c' + i % 3, '<span class="sk"><span class="tx">' + m(x.t) + '</span></span>'); b.style.setProperty('--t', (i * 0.37 % 2.4).toFixed(2) + 's'); b.onclick = function () { hit(i); }; g.appendChild(b); bs.push(b); });
    el.appendChild(g); el.appendChild(say);
    function txt() { say.textContent = left ? 'Mai ' + (left === 1 ? 'este 1 balon' : 'sunt ' + left + ' baloane') + ' de spart. O greșeală e permisă.' : 'Le-ai spart pe toate!'; }
    function hit(i) {
      var b = bs[i]; if (!answering() || b.disabled) return; b.disabled = true;
      if (!sp.items[i].ok) { miss++; b.classList.add('no'); shake(b); return; }
      b.classList.add('boom'); for (var k = 0; k < 8; k++) { var s = h('i'); s.style.setProperty('--a', k * 45 + 'deg'); b.appendChild(s); }
      left--; txt(); if (!left) finishSoon(560);
    }
    txt();
    return {
      canCheck: function () { return !left; }, isRight: function () { return !left && miss <= 1; },
      mark: function () { bs.forEach(function (b, i) { b.disabled = true; b.classList.remove('boom', 'no'); b.classList.add('still', sp.items[i].ok ? 'good' : 'dim'); }); say.remove(); },
      fit: function () { bs.forEach(function (b) { var t = b.querySelector('.tx'), w = b.clientWidth - 16; if (w > 0 && t.offsetWidth > w) t.style.fontSize = Math.max(0.66, w / t.offsetWidth) + 'em'; }); },
      okEl: function () { return g; }, extra: function () { return miss > 1 ? 'Ai atins ' + miss + ' baloane nepotrivite. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= chain: lanțul de operații ================= */
  BUILD.chain = function (sp, el) {
    var g = h('div', 'gm-ch'), ins = [], msg = h('div', 'lz-msg'), show = function (f) { return sp.dec ? PM.fmtDec(f) : PM.fmtF(f); };
    sp.vals.forEach(function (f, i) {
      if (i) g.appendChild(h('div', 'gm-ch__o', '<span>' + m(sp.ops[i - 1].t) + '</span>'));
      var c = h('div', 'gm-ch__v'); if (sp.hide.indexOf(i) < 0) c.innerHTML = m(show(f)); else { var x = PLZ.smallIn('Numărul ' + (i + 1) + ' din lanț', /[^0-9,\/-]/g, false); x.maxLength = 7; c.classList.add('hole'); c.appendChild(x); ins.push({ i: x, f: f, c: c }); }
      g.appendChild(c);
    });
    el.appendChild(g); el.appendChild(msg);
    var W = PLZ.wireIns(ins.map(function (x) { return x.i; }), msg), val = function (x) { return PM.parseAnswer(x.i.value); };
    return {
      canCheck: W.filled, focus: W.focus,
      isRight: function () { for (var k = 0; k < ins.length; k++) if (!val(ins[k])) return W.bad('Scrie un număr în fiecare casetă goală.', ins[k].i); return ins.every(function (x) { return PM.eq(val(x).f, x.f); }); },
      mark: function () { ins.forEach(function (x) { var v = val(x), ok = v && PM.eq(v.f, x.f); x.i.readOnly = true; x.c.classList.add(ok ? 'ok' : 'no'); if (!ok) x.c.innerHTML = m(show(x.f)); }); },
      okEl: function () { return g; }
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
  /* țurțurele: alegi înălțimea, îl lași să cadă; t = √(h/5) */
  function drop(o) {
    var H = o.hs, at = 0, wrap = h('div', 'gm-dr'), sky = h('div', 'gm-dr__sky', '<div class="roof"></div><div class="ice"></div><div class="gnd"></div>'), ice = sky.querySelector('.ice'), clock = h('b', 'gm-dr__t', '0 s'), row = h('div', 'gm-co__ctl'), say = h('div', 'pv-say'), bs = [], run = null, rows = h('div', 'gm-dr__in');
    var top = Math.max.apply(null, H), lab = h('span', 'gm-dr__h'); sky.appendChild(lab); var y0 = function () { return 100 - H[at] / top * 84 - 8; };
    H.forEach(function (x, i) { var b = btn('pv-key', '<span>' + x + ' m</span>', 'Înălțimea ' + x + ' metri'); b.onclick = function () { at = i; reset(); }; row.appendChild(b); bs.push(b); });
    var go = btn('pv-key gm-dr__go', '<span>Lasă-l să cadă</span>'); go.onclick = fall; rows.appendChild(row); rows.appendChild(go); rows.appendChild(clock); wrap.appendChild(sky); wrap.appendChild(rows); wrap.appendChild(say);
    function reset() { if (run) cancelAnimationFrame(run); run = null; bs.forEach(function (b, i) { b.classList.toggle('on', i === at); }); ice.style.top = y0() + '%'; lab.style.top = 'max(38px, calc(' + y0() + '% + 6px))'; lab.textContent = H[at] + ' m'; clock.textContent = '0 s'; say.innerHTML = 'Cât timp crezi că va cădea?'; }
    function fall() {
      if (run) return; var T = Math.sqrt(H[at] / 5), s = null, a = y0(), done = function () { run = null; ice.style.top = '92%'; clock.textContent = T + ' s'; say.innerHTML = m('√[' + H[at] + ' : 5] = √' + H[at] / 5 + ' = ' + T + '. A căzut în ' + PM.pl(T, 'secundă', 'secunde') + '.'); pop(clock); };
      if (reduce()) return done();
      var tick = function (now) { if (s === null) s = now; var t = (now - s) / 1000; if (!wrap.isConnected) { run = null; return; } if (t >= T) return done(); ice.style.top = a + (92 - a) * t * t / (T * T) + '%'; clock.textContent = t.toFixed(1).replace('.', ',') + ' s'; run = requestAnimationFrame(tick); }; run = requestAnimationFrame(tick);
    }
    reset(); return { el: wrap };
  }
  /* dreptunghiul de arie N ale cărui laturi se apropie una de alta până devine pătrat (metoda babiloniană) */
  function bab(o) {
    var N = o.n, a, k, wrap = h('div', 'gm-bb'), box = h('div', 'gm-bb__box', '<div class="r"><span></span></div><em class="w"></em><em class="h"></em>'), say = h('div', 'pv-say'), row = h('div', 'gm-co__ctl'), r = box.querySelector('.r'), go = btn('pv-key', '<span>Media laturilor</span>'), re = btn('pv-key', '<span>De la început</span>'), d = function (x) { return String(Math.round(x * 10000) / 10000).replace('.', ','); };
    row.appendChild(go); row.appendChild(re); wrap.appendChild(box); wrap.appendChild(say); wrap.appendChild(row);
    function draw() { var b = N / a, U = 150 / Math.max(o.a, N / o.a); r.style.width = a * U + 'px'; r.style.height = b * U + 'px'; box.querySelector('span').textContent = 'aria ' + N; var ew = box.querySelector('.w'), eh = box.querySelector('.h'); ew.textContent = d(a); ew.style.top = 'calc(50% + ' + (b * U / 2 + 5) + 'px)'; eh.textContent = d(b); eh.style.left = 'calc(50% + ' + (a * U / 2 + 9) + 'px)'; var same = Math.abs(a - b) < 0.0005; go.disabled = same; say.innerHTML = same ? m('Laturile sunt aproape egale, deci √' + N + ' ≈ ' + d(a) + '. Au fost de ajuns ' + PM.pl(k, 'pas', 'pași') + '!') : k ? 'Laturile s-au apropiat. Aria a rămas ' + N + '.' : 'Aria este ' + N + ', dar laturile sunt diferite.'; }
    go.onclick = function () { a = (a + N / a) / 2; k++; draw(); }; re.onclick = function () { a = o.a; k = 0; draw(); }; a = o.a; k = 0; draw(); return { el: wrap };
  }
  PLZ.game = function (o) {
    if (o.k === 'pw') return pw(o);
    if (o.k === 'drop') return drop(o);
    if (o.k === 'bab') return bab(o);
    if (o.k === 'hyp') return hyp({ live: true, w: o.w, h: o.h, a: o.a, b: o.b });
    if (o.k === 'comma') return comma({ live: true, free: true, digits: o.digits, p0: o.p0 });
    if (o.k === 'pct') return pct({ live: true, base: o.base, max: o.max, step: o.step, unit: o.unit });
    return null;
  };
})();

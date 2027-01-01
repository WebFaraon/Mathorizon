/* ============================================================
   Teorema — Class Detail Page
   Routing: class.html?id=<uuid>[#tab]
   Tabs: flux | teme | simulari | membri
   ============================================================ */

(function () {
  'use strict';

  // NB: `icon` is currently unused — _tabLabel() below only ever returns
  // t.label, the tab bar renders text-only. Kept as data (now icon() calls
  // instead of raw emoji) in case a future pass wires up tab-bar icons.
  // "sumar" is teacherOnly: a student's TABS list (see _visibleTabs) never
  // includes it, so they can neither see nor reach it via a typed/bookmarked
  // #sumar hash — renderPage() falls that back to 'flux' the same way any
  // other unknown hash already does.
  // the illustrated board icon (assets/images/class/tabla.svg, made by scripts/make-tabla-icon.py)
  const tablaIco = (px, light) => `<img class="cd-keyico cd-keyico--tabla" src="assets/images/class/tabla${light ? '-light' : ''}.svg" alt="" width="${px}" height="${px}" style="width:${px}px;height:${px}px">`;

  const TABS = [
    { id: 'sumar',    label: 'Sumar',     icon: icon('chart-column', { size: 16 }), teacherOnly: true },
    { id: 'flux',     label: 'Mesaje',    icon: icon('message-circle', { size: 16 }) },
    { id: 'teme',     label: 'Teme',      icon: icon('file-text', { size: 16 }) },
    { id: 'simulari', label: 'Simulări',  icon: icon('target', { size: 16 }) },
    { id: 'tabla',    label: 'Tablă',     icon: tablaIco(16) },
    { id: 'membri',   label: 'Membri',    icon: icon('users', { size: 16 }) }
  ];

  function _visibleTabs(isTeacher) {
    return TABS.filter(t => !t.teacherOnly || isTeacher);
  }

  // The "membri" tab has grown into a results/gradebook view that reads very
  // differently for each role — a full class roster for the teacher vs. just
  // your own progress for a student — so its tab label is role-aware even
  // though the id/hash stays "membri" for routing.
  /* illustrated icons of the class page (assets/images/class/*.svg, made by scripts/make-class-icons.py) */
  const crIco = (name, px) => `<img class="cr-ico cr-ico--${name.replace('/', '-')}" src="assets/images/${name.indexOf('/') > -1 ? name : 'class/' + name}.svg" alt="" width="${px}" height="${px}">`;

  function _tabLabel(t) {
    if (t.id === 'membri') return BMAuth.role === 'profesor' ? 'Catalog' : 'Cabinet Personal';
    return t.label;
  }

  let classData  = null;
  // Fetched once per page load (see _fetchTeacherProfile) and reused both to
  // patch the header avatar once it resolves and to fill the read-only
  // "Vezi profilul" modal without a second round-trip.
  let teacherProfilePromise = null;
  let activeTab  = 'flux';
  let temeCache  = [];
  let wz         = null;
  let simCache   = [];
  let simWiz     = null;
  let simPicker  = null;
  let tablaCache = [];
  // Persists across loadMembriTab() reloads (e.g. realtime-triggered ones)
  // within the same visit so a teacher's chosen sort doesn't reset itself;
  // key is 'avg' or a simulation id, dir is 'desc' | 'asc' | null.
  let catalogSortState = { key: null, dir: null };
  // Which sub-view of the teacher's Catalog tab is showing — 'note' (the
  // existing grade table) or 'prezenta' (attendance). Persists across
  // reloads the same way catalogSortState does.

  /* ─── Bootstrap ─────────────────────────────────────────────────── */
  function init() {
    BM.initScrollTop();

    const classId = new URLSearchParams(location.search).get('id');
    if (!classId) { hardRedirect(); return; }

    if (window._bmAuthReady) {
      handleAuthReady(classId);
    } else {
      document.addEventListener('bmauth:ready', () => handleAuthReady(classId), { once: true });
    }
  }

  /* ─── Auth gate ─────────────────────────────────────────────────── */
  function handleAuthReady(classId) {
    if (!BMAuth.user) {
      window.location.replace(
        'auth.html?from=' + encodeURIComponent('class.html?id=' + classId)
      );
      return;
    }
    /* Role is set after bmauth:synced — may already be available */
    if (BMAuth.role) {
      checkAccess(classId);
    } else {
      showLoading('Se verifică accesul...');
      document.addEventListener('bmauth:synced', () => checkAccess(classId), { once: true });
    }
  }

  /* ─── The Google Meet room of the teacher, in the header ─────────────────────────────────────────────────────────────
     The link is typed once in the teacher's register and the database gives it (class_meet_link): to the teacher whenever, to an active student only from
     10 minutes before the lesson until 10 minutes before it ends. Outside that window the button is off and says when it opens. The page asks again when
     the window opens or closes, and when the tab comes back to the screen. */
  let _meetTimer = null;
  const _meetWhen = iso => new Date(iso).toLocaleString('ro-RO', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Chisinau' });
  const _meetHour = iso => new Date(iso).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Chisinau' });

  async function _loadMeet() {
    const box = document.getElementById('cdMeet');
    if (!box) return;
    if (_meetTimer) { clearTimeout(_meetTimer); _meetTimer = null; }
    const btn = document.getElementById('cdMeetBtn'), note = document.getElementById('cdMeetNote'), label = document.getElementById('cdMeetLabel');
    let r = null;
    try {
      const { data, error } = await BMAuth.supabase.rpc('class_meet_link', { p_class: classData.id });
      if (!error) r = data;
    } catch (e) { /* the migration is not run yet: no block */ }
    if (!r || r.status === 'denied') { box.hidden = true; return; }
    const teacher = BMAuth.role === 'profesor';
    if (r.status === 'offline') {
      // no Meet room (the group is not online): the box holds only the lesson changes. The teacher has the key to change them; a student sees the box only when there
      // is a change to show (the lessons set that when they load)
      box.className = 'cd-meet cd-meet--offline';
      btn.hidden = true; note.textContent = '';
      box.hidden = !teacher;
      const k = document.getElementById('cdLessonsBtn');
      if (k) { k.hidden = !(teacher || BMAuth.role === 'admin'); k.onclick = _openLessonsDialog; }
      _loadLessons();
      return;
    }
    box.hidden = false;
    box.className = 'cd-meet cd-meet--' + r.status;
    const how = document.getElementById('cdMeetHow');                     // the guide for a student (a teacher knows the room)
    if (how) { how.hidden = !!(r.teacher || teacher || BMAuth.role === 'admin') || !window.BMLessonGuide; how.onclick = () => window.BMLessonGuide && window.BMLessonGuide.open(); }
    const editKey = document.getElementById('cdLessonsBtn');
    if (editKey) { editKey.hidden = !(r.teacher || teacher); editKey.onclick = _openLessonsDialog; }
    _loadLessons();
    const again = iso => {
      const ms = new Date(iso).getTime() - Date.now() + 1500;
      if (ms > 0) _meetTimer = setTimeout(_loadMeet, Math.min(ms, 6 * 3600 * 1000));
    };
    if (r.status === 'open') {
      btn.href = r.url; btn.removeAttribute('aria-disabled'); btn.hidden = false;
      if (r.teacher || teacher) {
        label.textContent = 'Deschide sala Meet';
        note.textContent = '';
      } else {
        label.textContent = 'Intră la lecție';
        note.textContent = r.closes_at ? 'Sala e deschisă până la ' + _meetHour(r.closes_at) + '.' : 'Sala e deschisă.';
        if (r.closes_at) again(r.closes_at);
      }
    } else if (r.status === 'closed') {
      btn.removeAttribute('href'); btn.setAttribute('aria-disabled', 'true'); btn.hidden = false;
      label.textContent = 'Intră la lecție';
      note.textContent = '';                                   // the rule (opens 10 minutes before) is written in the guide
      if (r.opens_at) again(r.opens_at);
    } else {                                                   // no_link
      btn.hidden = true;
      if (!teacher) note.textContent = 'Profesorul nu a adăugat încă linkul de lecție. Întreabă managerul tău.';
      else if (r.why === 'invalid') note.textContent = 'Linkul din registru nu e o adresă Google Meet (trebuie să înceapă cu meet.google.com). Corectează-l în fila Disponibilitate, în caseta de lângă „Link Google Meet”.';
      else if (r.why === 'new') note.textContent = 'Adresa „meet.google.com/new” deschide o sală nouă la fiecare click. Folosește linkul unei întâlniri create pentru mai târziu și scrie-l în fila Disponibilitate, lângă „Link Google Meet”.';
      else if (r.why === 'missing') note.textContent = 'Linkul Meet nu e completat. Scrie-l în registrul tău, fila Disponibilitate, în caseta de lângă „Link Google Meet”.';
      else note.textContent = 'Linkul din registru nu a ajuns încă în platformă. Dacă l-ai scris în fila Disponibilitate, apare aici în câteva minute.';
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && document.getElementById('cdMeet')) _loadMeet(); });

  /* The header is a drawing plate: the navbar blue with a fine white grid and a thin technical drawing (the trigonometric circle with its angle, a right triangle, three
     formulas set in the display font). Pure decoration (aria-hidden), behind the content; the text is white on it (css/class-detail.css, "the plate"). */
  const _CD_ART = `<div class="cd-art" aria-hidden="true"><div class="cd-art__box"><svg viewBox="-200 0 960 330" width="960" height="330" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g class="cd-art__fig" stroke-width="1.6" transform="translate(-215 0)">
      <circle cx="330" cy="170" r="110"/>
      <path class="cd-art__ax" d="M190 170H470M330 40V300" stroke-width="1.2"/>
      <path class="cd-art__hi" d="M330 170L412 96" stroke-width="2.4"/>
      <path class="cd-art__dash" d="M412 96V170M412 170H330" stroke-dasharray="5 6"/>
      <path class="cd-art__hi" d="M368 170A38 38 0 0 0 360 148"/>
      <circle class="cd-art__dot" cx="412" cy="96" r="4.5" stroke="none"/>
    </g>
    <g class="cd-art__tx">
      <text x="157" y="190">t</text>
      <text x="270" y="224">sin²x + cos²x = 1</text><text x="270" y="250">Δ = b² − 4ac</text><text x="270" y="276">∫ f(x)dx = F(b)−F(a)</text>
    </g></svg></div></div>`;

  /* ─── Lesson changes: move one lesson, add an extra one, cancel one (online groups) ──────────────────────────────────
     The base schedule stays in the register. Only the exceptions live here (table class_lesson_changes, functions class_lesson_set / class_lesson_remove /
     class_upcoming_lessons): the teacher changes them directly, the Meet window follows them (class_meet_at), and the class gets a message and a push.
     Times are wall-clock Chisinau strings "YYYY-MM-DDTHH:MM", read and shown as they are (never converted through the browser's own time zone). */
  let _lessons = [];
  const _pad2 = n => String(n).padStart(2, '0');
  const _wall = s => { const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : null; };
  const _wallStr = d => d.getFullYear() + '-' + _pad2(d.getMonth() + 1) + '-' + _pad2(d.getDate()) + 'T' + _pad2(d.getHours()) + ':' + _pad2(d.getMinutes());
  const _wallPlus = (s, min) => { const d = _wall(s); d.setMinutes(d.getMinutes() + min); return _wallStr(d); };
  const _wallDay = s => { const d = _wall(s); return d ? d.toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' }) : ''; };
  const _wallHM = s => { const d = _wall(s); return d ? d.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }) : ''; };
  const _wallFull = s => _wallDay(s) + ', ' + _wallHM(s);
  const _nowWall = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Chisinau', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).replace(' ', 'T');
  const _hoursWord = n => (n === 1 ? '1 oră' : n + ' ore');
  const _cap = t => t.charAt(0).toUpperCase() + t.slice(1);

  async function _loadLessons() {
    let list = null;
    try {
      const { data, error } = await BMAuth.supabase.rpc('class_upcoming_lessons', { p_class: classData.id, p_days: 28 });
      if (!error && Array.isArray(data)) list = data;
    } catch (e) { /* the migration is not run yet: no changes shown */ }
    _lessons = list || [];
    _paintLessonChanges();
    if (document.getElementById('lessonsModal') && !document.querySelector('#lsBody .cd-ls__reveal')) _paintLessonsDialog();
  }

  function _changeLine(l) {
    if (l.kind === 'moved') return 'Lecția de ' + _wallFull(l.orig_start) + ' a fost mutată: ' + _wallFull(l.start) + '.';
    if (l.kind === 'extra') return 'Lecție în plus: ' + _wallFull(l.start) + ' (' + _hoursWord(l.hours) + ').';
    if (l.kind === 'cancelled') return 'Lecția de ' + _wallFull(l.start) + ' a fost anulată.';
    return '';
  }

  /* what is different from the usual schedule in the next two weeks, in the header: the same lines for the teacher and the students */
  function _paintLessonChanges() {
    const box = document.getElementById('cdMeetChg');
    if (!box) return;
    const now = _nowWall(), lim = _wallPlus(now, 14 * 24 * 60), from = _wallPlus(now, -180);
    const ch = _lessons.filter(l => l.kind !== 'regular' && l.start >= from && l.start <= lim).slice(0, 4);
    box.hidden = !ch.length;
    const meet = document.getElementById('cdMeet');
    if (meet && meet.classList.contains('cd-meet--offline') && BMAuth.role !== 'profesor') meet.hidden = !ch.length;
    box.innerHTML = ch.map(l => `<li class="cd-meet__chgrow cd-meet__chgrow--${l.kind}">${icon('calendar', { size: 14 })}<span>${BM.esc(_changeLine(l))}</span></li>`).join('');
  }

  const _LESSON_ERR = {
    'too late': 'Lecția începe în mai puțin de o oră sau a trecut deja, nu mai poate fi schimbată.',
    'too soon': 'Noua oră trebuie să fie peste cel puțin o oră de acum.',
    'too far': 'Data e prea departe. Poți programa cel mult 90 de zile înainte.',
    'overlap': 'Se suprapune cu altă lecție a grupei. Alege altă oră.',
    'not allowed': 'Nu ai dreptul să schimbi lecțiile acestei clase.',
    'no lesson that day': 'În ziua aceea nu e nicio lecție în program.',
    'bad hours': 'Lecția poate dura între 1 și 3 ore.',
    'reason required': 'Scrie motivul anulării (cel puțin 3 litere).'
  };
  const _lessonErr = e => {
    const m = String((e && e.message) || e || '');
    const k = Object.keys(_LESSON_ERR).find(x => m.includes(x));
    if (k) return _LESSON_ERR[k];
    if (/Could not find|schema cache|does not exist/i.test(m)) return 'Funcția nu e pusă în funcțiune în baza de date încă.';
    return 'Nu s-a salvat: ' + m;
  };

  /* a message in the class and a push, so the students know the new time */
  async function _announceLessonChange(text) {
    try {
      await BMAuth.supabase.from('class_posts').insert({
        class_id: classData.id, author_id: BMAuth.user.id, author_name: BMAuth.displayName(),
        author_avatar_url: BMAuth.avatarUrl() || null, title: null, content: text
      });
      BMPush?.sendClassPush(classData.id, 'message', { snippet: text.slice(0, 140) });
    } catch (e) { console.warn('[lessons] announce error:', e); }
  }

  /* The panels (the form, the "are you sure") open and close with a height animation: .cd-ls__reveal goes from 0fr to 1fr rows.
     Only the panel is touched when it opens or closes, never the whole list, so nothing jumps. The pickers are the site's own: flatpickr (like the due date of a
     homework and the start of a simulation) and BM.makeCustomSelect (like every other dropdown). */
  let _lsPickers = [];
  function _lsDestroyPickers(root) {
    _lsPickers = _lsPickers.filter(p => {
      if (root && !root.contains(p.input)) return true;
      try { p.destroy(); } catch (e) { /* already gone */ }
      return false;
    });
  }

  function _lsReveal(host, html) {
    const el = document.createElement('div');
    el.className = 'cd-ls__reveal';
    el.innerHTML = `<div class="cd-ls__reveal-in">${html}</div>`;
    host.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-open')));
    return el;
  }

  function _lsConceal(el, then) {
    if (!el || !el.isConnected) { if (then) then(); return; }
    _lsDestroyPickers(el);
    el.classList.remove('is-open');
    let done = false;
    const fin = () => { if (done) return; done = true; el.remove(); if (then) then(); };
    el.addEventListener('transitionend', e => { if (e.target === el && e.propertyName === 'grid-template-rows') fin(); });
    setTimeout(fin, 450);
  }

  /* one panel at a time: opening another closes the open one; tapping the same key again closes it */
  function _lsTogglePanel(host, kind, html, onShown) {
    const body = document.getElementById('lsBody');
    const same = host.querySelector(':scope > .cd-ls__reveal[data-kind="' + kind + '"]');
    body.querySelectorAll('.cd-ls__reveal').forEach(el => { if (el !== same) _lsConceal(el); });
    body.querySelectorAll('[data-act][aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (same) { _lsConceal(same); return false; }
    const el = _lsReveal(host, html);
    el.dataset.kind = kind;
    if (onShown) onShown(el);
    return true;
  }

  const _lsKey = l => l.kind + '|' + (l.change || l.orig_date);

  const _MONTHS_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

  /* the hour: a small panel with two columns (hours, minutes), built like the site's dropdowns; a tap on the hour sets it, a tap on the minutes sets them and closes */
  function _lsTimePicker(input) {
    const pop = document.createElement('div');
    pop.className = 'cd-tp';
    const col = (name, list) => `<div class="cd-tp__col" data-col="${name}">${list.map(v => `<button type="button" class="cd-tp__opt" data-v="${v}">${v}</button>`).join('')}</div>`;
    pop.innerHTML = col('h', Array.from({ length: 24 }, (_, i) => _pad2(i))) + col('m', Array.from({ length: 12 }, (_, i) => _pad2(i * 5)));
    let open = false;
    const cur = () => { const m = /^(\d\d):(\d\d)$/.exec(input.value); return m ? [m[1], m[2]] : [null, null]; };
    const mark = () => {
      const [h, m] = cur();
      pop.querySelectorAll('.cd-tp__opt').forEach(o => o.classList.toggle('cd-tp__opt--sel', o.dataset.v === (o.parentElement.dataset.col === 'h' ? h : m)));
    };
    const place = () => {
      const r = input.getBoundingClientRect(), w = Math.max(r.width, 168), room = window.innerHeight - r.bottom;
      pop.style.width = w + 'px';
      pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
      if (room < 244 && r.top > room) { pop.style.top = 'auto'; pop.style.bottom = (window.innerHeight - r.top + 5) + 'px'; }
      else { pop.style.bottom = 'auto'; pop.style.top = (r.bottom + 5) + 'px'; }
    };
    const hide = () => { if (!open) return; open = false; pop.classList.remove('is-open'); input.classList.remove('is-open'); pop.remove(); };
    const show = () => {
      if (open) return;
      BM._closeAllCsels();
      document.querySelectorAll('.cd-tp').forEach(x => { if (x !== pop && x._hide) x._hide(); });
      document.body.appendChild(pop); place(); mark();
      open = true; pop.classList.add('is-open'); input.classList.add('is-open');
      pop.querySelectorAll('.cd-tp__opt--sel').forEach(o => { o.parentElement.scrollTop = Math.max(0, o.offsetTop - 90); });
    };
    pop._hide = hide;
    pop.addEventListener('click', e => {
      const o = e.target.closest('.cd-tp__opt');
      if (!o) return;
      e.stopPropagation();
      let [h, m] = cur();
      const hourCol = o.parentElement.dataset.col === 'h';
      if (hourCol) { h = o.dataset.v; m = m || '00'; } else { m = o.dataset.v; h = h || '18'; }
      input.value = h + ':' + m;
      mark();
      if (!hourCol) hide();
    });
    input.addEventListener('click', e => { e.stopPropagation(); if (open) hide(); else show(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); show(); } });
    const away = e => { if (open && !pop.contains(e.target) && e.target !== input) hide(); };
    const scrolled = e => { if (open && !pop.contains(e.target)) hide(); };       // the dialog scrolls under it
    document.addEventListener('click', away);
    document.addEventListener('scroll', scrolled, true);
    _lsPickers.push({ input, destroy() { hide(); document.removeEventListener('click', away); document.removeEventListener('scroll', scrolled, true); } });
  }

  function _lessonFormHTML(l, mode) {
    const startVal = l ? l.start : '';
    return `<form class="cd-ls__form" data-form="${mode}" novalidate>
      <div class="cd-ls__fields">
        <div class="cls-form-field cd-ls__f-date"><label class="cls-form-label">Ziua</label>
          <input type="text" name="date" class="cls-form-input" placeholder="Alege ziua" readonly value="${BM.esc(startVal.slice(0, 10))}"></div>
        <div class="cls-form-field cd-ls__f-time"><label class="cls-form-label">Ora</label>
          <input type="text" name="time" class="cls-form-input" placeholder="Alege ora" readonly value="${BM.esc(startVal.slice(11, 16))}"></div>
        <div class="cls-form-field cd-ls__f-hours"><label class="cls-form-label">Durata</label>
          <select name="hours" class="cls-form-select">${[1, 2, 3].map(h => `<option value="${h}"${h === (l ? l.hours : 1) ? ' selected' : ''}>${_hoursWord(h)}</option>`).join('')}</select></div>
      </div>
      <p class="cd-ls__warn" data-warn hidden>Data e peste 14 zile de acum. Verifică încă o dată ziua.</p>
      <p class="cd-ls__err" data-err role="alert"></p>
      <div class="cd-ls__formacts">
        <button type="button" class="btn btn--surface btn--sm" data-act="close-panel">Renunță</button>
        <button type="submit" class="btn btn--primary btn--sm">${mode === 'extra' ? 'Adaugă lecția' : 'Salvează'}</button>
      </div>
    </form>`;
  }

  /* the pickers of a freshly opened form */
  function _lsInitForm(root) {
    const f = root.querySelector('form');
    if (!f) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const ro = (window.flatpickr && window.flatpickr.l10ns && window.flatpickr.l10ns.ro) || 'default';
    const warn = f.querySelector('[data-warn]');
    const check = () => { const d = f.elements.date.value; warn.hidden = !(d && d > _wallPlus(_nowWall(), 14 * 24 * 60).slice(0, 10)); };
    if (window.flatpickr) {
      const iso = d => d.getFullYear() + '-' + _pad2(d.getMonth() + 1) + '-' + _pad2(d.getDate());
      _lsPickers.push(flatpickr(f.elements.date, {
        locale: ro, dateFormat: 'Y-m-d', altInput: true, altFormat: 'j F Y', altInputClass: 'cls-form-input',
        formatDate: (d, fmt) => (fmt === 'Y-m-d' ? iso(d) : d.getDate() + ' ' + _MONTHS_RO[d.getMonth()] + ' ' + d.getFullYear()),
        minDate: _nowWall().slice(0, 10), defaultDate: f.elements.date.value || null,
        disableMobile: true, allowInput: false, theme: dark ? 'dark' : 'light', onChange: check
      }));
    }
    _lsTimePicker(f.elements.time);
    BM.initCustomSelects(f);
    check();
  }

  function _lsConfirmHTML(l, kind) {
    const text = kind === 'del'
      ? 'Ștergi lecția în plus de ' + _wallFull(l.start) + '?'
      : 'Anulezi lecția de ' + _wallFull(l.start) + '? Elevii primesc un mesaj.';
    const reason = kind === 'del' ? '' : `<div class="cd-ls__reason">
        <label class="cls-form-label" for="lsReason">Motivul anulării</label>
        <input type="text" id="lsReason" name="reason" class="cls-form-input" maxlength="300" placeholder="De ce se anulează lecția?" autocomplete="off">
        <span class="cd-ls__hint">Îl văd managerii, nu elevii.</span>
        <div class="cd-ls__err" data-err role="alert"></div>
      </div>`;
    return `<div class="cd-ls__confirm">
      <p>${BM.esc(text)}</p>
      ${reason}
      <div class="cd-ls__confirmacts">
        <button type="button" class="btn btn--surface btn--sm" data-act="close-panel">Renunță</button>
        <button type="button" class="btn btn--danger btn--sm" data-act="${kind === 'del' ? 'confirm-del' : 'confirm-cancel'}">${kind === 'del' ? 'Confirmă ștergerea' : 'Confirmă anularea'}</button>
      </div>
    </div>`;
  }

  function _openLessonsDialog() {
    document.getElementById('lessonsModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'lessonsModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog cd-ls" role="dialog" aria-modal="true" aria-labelledby="lsTitle">
        <div class="classes-modal__head">
          <h3 id="lsTitle"><img class="cd-keyico cd-keyico--head" src="assets/images/class/program.svg" alt="" width="30" height="30"> Orarul lecțiilor</h3>
          <button class="icon-btn cd-x" id="lsClose" title="Închide" aria-label="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body" id="lsBody"></div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const close = () => {
      _lsDestroyPickers();
      modal.remove();
      document.documentElement.style.overflow = ''; document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey, true);
    };
    // Escape closes the dialog, unless a calendar or a dropdown is open (it closes that first); listened in the capture phase, before flatpickr closes its own calendar
    const onKey = e => {
      if (e.key !== 'Escape') return;
      const tp = document.querySelector('.cd-tp.is-open');
      if (tp) { tp._hide(); return; }
      if (document.querySelector('.cls-csel--open')) { BM._closeAllCsels(); return; }
      if (document.querySelector('.flatpickr-calendar.open')) return;
      close();
    };
    document.addEventListener('keydown', onKey, true);
    modal.querySelector('.classes-modal__backdrop').onclick = close;
    modal.querySelector('#lsClose').onclick = close;
    const body = modal.querySelector('#lsBody');
    body.addEventListener('click', _lsClick);
    body.addEventListener('submit', _lsSubmit);
    _paintLessonsDialog();
    _loadLessons();
  }

  function _paintLessonsDialog() {
    const body = document.getElementById('lsBody');
    if (!body) return;
    _lsDestroyPickers();
    const now = _nowWall(), soon = _wallPlus(now, 60), from = _wallPlus(now, -180);
    const rows = _lessons.filter(l => l.start >= from);
    const key = (a, cls, t, extra) => `<button type="button" class="btn btn--sm ${cls}" data-act="${a}"${extra || ''}>${t}</button>`;
    body.innerHTML = `
      <p class="cd-ls__lede">Mută sau anulează o lecție, ori adaugă una în plus. Elevii primesc un mesaj în clasă și o notificare, iar managerii elevilor sunt anunțați. Orarul obișnuit și prezențele rămân în registru.${classData.lesson_type === 'offline' ? ' La o lecție față în față cabinetul rămâne același: verifică să fie liber la noua oră.' : ''}</p>
      ${rows.length ? `<ul class="cd-ls__list">${rows.map(l => {
        const editable = l.kind === 'cancelled' || l.kind === 'moved' ? (l.orig_start || l.start) >= soon : l.start >= soon;
        const moveOk = l.start >= soon;
        const tag = l.kind === 'moved' ? `Mutată din ${_wallFull(l.orig_start)}` : l.kind === 'extra' ? 'În plus' : l.kind === 'cancelled' ? 'Anulată' : '';
        const acts = [];
        if ((l.kind === 'regular' || l.kind === 'moved') && moveOk) acts.push(key('move', 'btn--surface', 'Mută', ' aria-expanded="false"'), key('cancel', 'btn--warn', 'Anulează', ' aria-expanded="false"'));
        if (l.kind === 'moved' && editable) acts.push(key('undo', 'btn--surface', 'Ora obișnuită'));
        if (l.kind === 'cancelled' && editable) acts.push(key('undo', 'btn--surface', 'Restabilește'));
        if (l.kind === 'extra' && moveOk) acts.push(key('del', 'btn--warn', 'Șterge', ' aria-expanded="false"'));
        return `<li class="cd-ls__row cd-ls__row--${l.kind}" data-key="${BM.esc(_lsKey(l))}">
          <div class="cd-ls__main">
            <div class="cd-ls__when"><b>${BM.esc(_cap(_wallDay(l.start)))}</b><span>${BM.esc(_wallHM(l.start))}-${BM.esc(_wallHM(l.end))} · ${BM.esc(_hoursWord(l.hours))}</span></div>
            ${tag ? `<span class="cd-ls__tag">${BM.esc(tag)}</span>` : ''}
          </div>
          ${acts.length ? `<div class="cd-ls__acts">${acts.join('')}</div>` : ''}
        </li>`;
      }).join('')}</ul>` : `<p class="cd-ls__none">Nu sunt lecții în următoarele săptămâni. Grupa trebuie să aibă un program în registru.</p>`}
      <div class="cd-ls__extra">
        <button type="button" class="btn btn--surface btn--sm" data-act="extra" aria-expanded="false">${icon('plus', { size: 14 })} Lecție în plus</button>
      </div>`;
  }

  function _lsClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const row = b.closest('.cd-ls__row');
    const l = row ? _lessons.find(x => _lsKey(x) === row.dataset.key) : null;
    const toggle = (host, kind, html, onShown) => b.setAttribute('aria-expanded', String(_lsTogglePanel(host, kind, html, onShown)));
    if (act === 'close-panel') { _lsConceal(b.closest('.cd-ls__reveal')); document.querySelectorAll('#lsBody [aria-expanded="true"]').forEach(x => x.setAttribute('aria-expanded', 'false')); return; }
    if (act === 'extra') { toggle(b.parentElement, 'form', `<h4 class="cd-ls__h">Lecție în plus</h4>` + _lessonFormHTML(null, 'extra'), _lsInitForm); return; }
    if (!l) return;
    if (act === 'move') { toggle(row, 'form', _lessonFormHTML(l, 'move'), _lsInitForm); return; }
    if (act === 'cancel') { toggle(row, 'confirm', _lsConfirmHTML(l, 'cancel')); return; }
    if (act === 'del') { toggle(row, 'confirm', _lsConfirmHTML(l, 'del')); return; }
    if (act === 'confirm-cancel') {
      const panel = b.closest('.cd-ls__confirm'), input = panel && panel.querySelector('[name="reason"]'), err = panel && panel.querySelector('[data-err]');
      const why = ((input && input.value) || '').trim();
      if (why.length < 3) { if (err) err.textContent = _LESSON_ERR['reason required']; if (input) input.focus(); return; }
      _runLessonAction(b, async () => {
      const r = await _rpcLesson('class_lesson_set', { p_class: classData.id, p_kind: 'cancelled', p_orig: l.orig_date, p_new_start: null, p_hours: null, p_reason: why });
      return 'Lecția de ' + _wallFull(r.orig_start) + ' a fost anulată.';
      });
    }
    if (act === 'confirm-del' || act === 'undo') _runLessonAction(b, async () => {
      const r = await _rpcLesson('class_lesson_remove', { p_change: l.change });
      return l.kind === 'extra' ? 'Lecția în plus de ' + _wallFull(r.new_start) + ' a fost anulată.' : 'Lecția de ' + _wallFull(r.orig_start) + ' se ține la ora obișnuită.';
    });
  }

  async function _lsSubmit(e) {
    const f = e.target.closest('form[data-form]');
    if (!f) return;
    e.preventDefault();
    const err = f.querySelector('[data-err]'), go = f.querySelector('[type="submit"]');
    const d = f.elements.date.value, t = f.elements.time.value, h = +f.elements.hours.value;
    err.textContent = '';
    if (!d || !t) { err.textContent = 'Alege ziua și ora.'; return; }
    const wall = d + 'T' + t;
    if (wall < _wallPlus(_nowWall(), 60)) { err.textContent = _LESSON_ERR['too soon']; return; }
    const extra = f.dataset.form === 'extra';
    const row = f.closest('.cd-ls__row');
    const l = extra ? null : _lessons.find(x => row && _lsKey(x) === row.dataset.key);
    if (!extra && !l) return;
    go.disabled = true;
    try {
      const r = await _rpcLesson('class_lesson_set', extra
        ? { p_class: classData.id, p_kind: 'extra', p_orig: null, p_new_start: wall, p_hours: h }
        : { p_class: classData.id, p_kind: 'moved', p_orig: l.orig_date, p_new_start: wall, p_hours: h });
      const text = extra
        ? 'Lecție în plus: ' + _wallFull(r.new_start) + ' (' + _hoursWord(r.hours) + ').'
        : 'Lecția de ' + _wallFull(r.orig_start) + ' a fost mutată: ' + _wallFull(r.new_start) + ' (' + _hoursWord(r.hours) + ').';
      await _lessonsChanged(text);
    } catch (ex) { err.textContent = _lessonErr(ex); go.disabled = false; }
  }

  async function _rpcLesson(fn, args) {
    const { data, error } = await BMAuth.supabase.rpc(fn, args);
    if (error) throw error;
    return data;
  }

  async function _runLessonAction(btn, run) {
    btn.disabled = true;
    try { await _lessonsChanged(await run()); }
    catch (e) { BM.toast(_lessonErr(e), 'error'); btn.disabled = false; }
  }

  async function _lessonsChanged(text) {
    BM.toast('Schimbarea a fost salvată.', 'success');
    _announceLessonChange(text);
    document.querySelectorAll('#lsBody .cd-ls__reveal').forEach(el => el.remove());
    _lsDestroyPickers();
    await _loadLessons();
    _loadMeet();
  }

  /* the students see a change the moment it is saved (own channel: a missing table must not break the class channel) */
  let _lessonsChannel = null;
  function _watchLessons() {
    if (_lessonsChannel) BMAuth.supabase.removeChannel(_lessonsChannel);
    _lessonsChannel = BMAuth.supabase.channel('class-lessons-' + classData.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'class_lesson_changes', filter: 'class_id=eq.' + classData.id }, () => _loadMeet())
      .subscribe();
  }

  /* ─── Access control ────────────────────────────────────────────── */
  async function checkAccess(classId) {
    showLoading('Se verifică accesul...');

    /* 1. Fetch the class */
    let cls = null;
    try {
      const { data, error } = await BMAuth.supabase
        .from('classes')
        .select('*')
        .eq('id', classId)
        .maybeSingle();
      if (error) throw error;
      cls = data;
    } catch (e) {
      hardRedirect();
      return;
    }

    if (!cls) { hardRedirect(); return; }

    /* 2. Role-based access check */
    if (BMAuth.role === 'profesor') {
      if (cls.teacher_id !== BMAuth.user.id) { hardRedirect(); return; }

      // Self-heal (same idea as the student_name backfill below): teacher_name
      // is a snapshot taken at class-creation time, so renaming yourself in
      // Settings afterward left every existing class showing the old name
      // forever. Whenever the teacher themselves opens one of their classes,
      // quietly bring that class's snapshot back in sync — updates this
      // render immediately (not just the next page load) and persists for
      // every other viewer (students) from then on.
      const currentName = BMAuth.displayName();
      if (currentName && cls.teacher_name !== currentName) {
        cls.teacher_name = currentName;
        BMAuth.supabase.from('classes')
          .update({ teacher_name: currentName })
          .eq('id', classId).eq('teacher_id', BMAuth.user.id)
          .select('id')
          .then(({ data, error }) => {
            if (error) console.warn('[class-page] teacher_name self-heal failed:', error.message);
            else if (!data || data.length === 0) console.warn('[class-page] teacher_name self-heal matched 0 rows (permission gap?)');
          });
      }
    } else {
      /* Student: must be in class_members */
      try {
        const { data: membership } = await BMAuth.supabase
          .from('class_members')
          .select('id, student_name')
          .eq('class_id', classId)
          .eq('student_id', BMAuth.user.id)
          .maybeSingle();
        if (!membership) { hardRedirect(); return; }

        /* Self-heal: some older memberships predate the student_name column
           (or were added before BMAuth.displayName() was captured at join
           time) and show up as "Elev N" in the Membri catalog. Backfill it
           silently whenever a student with a missing name visits their class. */
        if (!membership.student_name) {
          BMAuth.supabase.from('class_members')
            .update({ student_name: BMAuth.displayName() })
            .eq('class_id', classId).eq('student_id', BMAuth.user.id)
            .then(() => {}, () => {});
        }
      } catch {
        hardRedirect();
        return;
      }
    }

    classData = cls;
    // Fired here (not awaited) so the page renders immediately with the
    // initials fallback — the header/modal patch themselves once this
    // resolves instead of delaying first paint for a profile lookup. Left
    // as the RAW promise (rejects on failure) so _openTeacherProfileModal
    // can show the real server error instead of a generic message; the
    // .catch right below only exists so a student who never opens the
    // modal doesn't get an "Uncaught (in promise)" in their console.
    teacherProfilePromise = _fetchTeacherProfile(cls.teacher_id);
    teacherProfilePromise.catch(e => console.warn('[class-page] teacher profile fetch failed:', e.message));
    renderPage();
  }

  async function _fetchTeacherProfile(teacherId) {
    const { data: { session } } = await BMAuth.supabase.auth.getSession();
    const profile = await BM.postJson('/api/teacher-profile', {
      accessToken: session?.access_token,
      teacherId
    });
    const avatarEl = document.getElementById('cdTeacherAvatar');
    if (avatarEl && profile.avatar_url) {
      avatarEl.innerHTML = `<img src="${BM.esc(profile.avatar_url)}" alt="">`;
    }
    return profile;
  }

  // Read-only "Vezi profilul" modal for a student looking at their
  // teacher — reuses the exact same .prof-bizcard header markup/CSS as the
  // teacher's own profile.html, minus every edit affordance and minus the
  // password/reviews-list sections that live outside the header there.
  async function _openTeacherProfileModal() {
    document.getElementById('teacherProfileModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'teacherProfileModal';
    modal.className = 'wz-overlay';
    modal.innerHTML = `
      <div class="wz-backdrop" id="tpBackdrop"></div>
      <div class="wz-dialog tp-dialog" role="dialog">
        <div class="wz-head">
          <span class="wz-head__title">Profilul profesorului</span>
          <button class="icon-btn cd-x" id="tpCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="wz-body" id="tpBody">
          <div class="classes-loading"><div class="classes-spinner"></div><p>Se încarcă…</p></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.querySelector('#tpBackdrop').onclick = close;
    modal.querySelector('#tpCloseBtn').onclick = close;

    let profile = null, reviewsAgg = { avg: null, count: 0 }, errorMsg = null;
    try {
      [profile, reviewsAgg] = await Promise.all([
        teacherProfilePromise,
        _fetchTeacherReviewsAgg(classData.teacher_id)
      ]);
    } catch (e) {
      errorMsg = e.message;
    }

    const body = document.getElementById('tpBody');
    if (!body) return; // modal was closed before the fetch resolved
    if (errorMsg || !profile) {
      // Shows the real server message (e.g. a missing service-role key or an
      // auth failure) instead of a dead-end generic line — the previous
      // version swallowed this, which made a real misconfiguration
      // indistinguishable from "nothing to show" from the outside.
      body.innerHTML = `<p class="cls-form-hint">Nu am putut încărca profilul profesorului.${errorMsg ? ` (${BM.esc(errorMsg)})` : ''}</p>`;
      return;
    }
    body.innerHTML = _renderTeacherProfileHeader(profile, reviewsAgg);
  }

  // teacher_reviews is publicly select-able to any authenticated user (see
  // its migration) — unlike the profile fields, this doesn't need the
  // service-role endpoint at all.
  async function _fetchTeacherReviewsAgg(teacherId) {
    try {
      const { data, error } = await BMAuth.supabase
        .from('teacher_reviews').select('rating').eq('teacher_id', teacherId);
      if (error) throw error;
      const rows = data || [];
      const avg = rows.length ? rows.reduce((s, r) => s + r.rating, 0) / rows.length : null;
      return { avg, count: rows.length };
    } catch {
      return { avg: null, count: 0 };
    }
  }

  function _tpStarsHTML(rating, size) {
    const filled = rating == null ? 0 : Math.round(rating);
    let out = '';
    for (let i = 1; i <= 5; i++) {
      out += `<span class="prof-star${i <= filled ? ' prof-star--filled' : ''}">${icon('star', { size })}</span>`;
    }
    return out;
  }

  function _renderTeacherProfileHeader(profile, reviewsAgg) {
    const name = BM.esc(profile.name || 'Profesor');
    const parts = (profile.name || '').split(/\s+/).filter(Boolean);
    const initials = parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : (profile.name || '?').slice(0, 2).toUpperCase();
    const memberSince = profile.created_at
      ? new Date(profile.created_at).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })
      : '-';
    const socialDisplay = profile.social_url
      ? profile.social_url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '')
      : '';

    return `
      <div class="prof-bizcard tp-bizcard">
        <div class="prof-cover${profile.cover_url ? '' : ' prof-cover--placeholder'}"${profile.cover_url ? ` style="background-image:url('${BM.esc(profile.cover_url)}')"` : ''}></div>
        <div class="prof-bizcard-body">
          <div class="prof-bizcard-top">
            <div class="prof-avatar-wrap prof-avatar-wrap--cover">
              <div class="prof-avatar-lg">
                ${profile.avatar_url
                  ? `<img src="${BM.esc(profile.avatar_url)}" alt="${name}" class="prof-avatar-img">`
                  : `<img src="${BM.DEFAULT_AVATAR}" alt="${name}" class="prof-avatar-img">`}
              </div>
            </div>
            <div class="prof-bizcard-info">
              <div class="prof-bizcard-info__row1">
                <div>
                  <h1 class="prof-name">${name}</h1>
                  <div class="prof-badges">
                    <span class="prof-badge prof-badge--purple">${icon('presentation', { size: 16 })} Profesor</span>
                    ${profile.status === 'active' ? `<span class="prof-badge prof-badge--green">${icon('circle-check', { size: 16 })} Aprobat</span>` : ''}
                  </div>
                </div>
              </div>

              <div class="prof-rating-row">
                <span class="prof-stars">${_tpStarsHTML(reviewsAgg.avg, 20)}</span>
                ${reviewsAgg.count
                  ? `<span class="prof-rating-num">${reviewsAgg.avg.toFixed(1)}</span><span class="prof-rating-count">(${reviewsAgg.count} recenzi${reviewsAgg.count === 1 ? 'e' : 'i'})</span>`
                  : `<span class="prof-rating-count">Nicio recenzie încă</span>`}
              </div>

              <div class="prof-contact-row">
                ${profile.country ? `<span class="prof-contact-item"><span class="prof-contact-icon prof-contact-icon--blue">${icon('map-pin', { size: 16 })}</span> ${BM.esc(profile.country)}</span>` : ''}
                ${profile.social_url ? `<a class="prof-contact-item prof-contact-item--link" href="${BM.esc(profile.social_url)}" target="_blank" rel="noopener noreferrer"><span class="prof-contact-icon prof-contact-icon--teal">${icon('link', { size: 16 })}</span> ${BM.esc(socialDisplay)}</a>` : ''}
                <span class="prof-contact-item"><span class="prof-contact-icon">${icon('calendar', { size: 16 })}</span> Membru din ${memberSince}</span>
              </div>

              <p class="prof-bio${profile.bio ? '' : ' prof-bio--empty'}">${profile.bio ? BM.esc(profile.bio) : 'Profesorul nu a adăugat încă o descriere.'}</p>
            </div>
          </div>
        </div>
      </div>`;
  }

  function hardRedirect() {
    window.location.replace('classes.html');
  }

  /* ─── Live program display (hero) ─────────────────────────────────
     The week as seven cells, the class's own days lit, today marked, and
     a clock counting down to the next lesson in stepped seconds. It uses
     the same _nextLessonDate as the Sumar tab. */
  const CD_WEEK = [['Lu', 'Luni'], ['Ma', 'Marți'], ['Mi', 'Miercuri'], ['Jo', 'Joi'], ['Vi', 'Vineri'], ['Sâ', 'Sâmbătă'], ['Du', 'Duminică']];
  let _cdClockTimer = null;

  function _liveProgramHTML() {
    const days = Array.isArray(classData.schedule_days) ? classData.schedule_days : [];
    const todayIso = ((new Date().getDay() + 6) % 7) + 1;
    const type = classData.lesson_type;
    const hasNext = !!_nextLessonDate(days, classData.schedule_time);
    return `
      <div class="cd-live" role="group" aria-label="Program">
        <div class="cd-live__head">
          <span class="cd-live__ic" aria-hidden="true">${icon('calendar', { size: 18 })}</span>
          <span class="cd-live__k">Program</span>
          ${type ? `<span class="cd-live__type cd-live__type--${type}"><i></i>${type === 'online' ? 'Online' : 'Offline'}</span>` : ''}
        </div>
        <div class="cd-week" role="img" aria-label="Zilele lecțiilor: ${days.length ? days.map(d => CD_WEEK[d - 1][1]).join(', ') : 'nespecificate'}">
          ${CD_WEEK.map(([l, full], i) => `<span class="cd-week__d${days.includes(i + 1) ? ' is-on' : ''}${todayIso === i + 1 ? ' is-today' : ''}" title="${full}">${l}</span>`).join('')}
        </div>
        ${hasNext ? `
          <div class="cd-live__next">
            <span class="cd-live__k">Următoarea lecție</span>
            <span class="cd-live__clock" id="cdClock" aria-live="off">--</span>
          </div>` : ''}
      </div>`;
  }

  function _cdTickClock() {
    const el = document.getElementById('cdClock');
    if (!el) { clearInterval(_cdClockTimer); _cdClockTimer = null; return; }
    const next = _nextLessonDate(classData.schedule_days, classData.schedule_time);
    if (!next) { el.textContent = '--'; return; }
    let left = Math.max(0, Math.floor((next - new Date()) / 1000));
    const d = Math.floor(left / 86400); left -= d * 86400;
    const h = String(Math.floor(left / 3600)).padStart(2, '0'); left %= 3600;
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const sec = String(left % 60).padStart(2, '0');
    el.innerHTML = (d ? `${d}<small>z</small> ` : '') + `${h}<span class="cl-colon">:</span>${m}<span class="cl-colon">:</span>${sec}`;
  }

  function _cdStartClock() {
    clearInterval(_cdClockTimer);
    _cdTickClock();
    _cdClockTimer = setInterval(_cdTickClock, 1000);
  }

  // New content is dealt in only right after the page or a tab is opened;
  // later refreshes of the same tab (realtime, tab visibility) stay still.
  let _cdFreshTimer = null;
  function _cdMarkFresh() {
    document.body.dataset.cdFresh = '1';
    clearTimeout(_cdFreshTimer);
    _cdFreshTimer = setTimeout(() => { delete document.body.dataset.cdFresh; }, 1600);
  }

  /* A tab opening replays the entrance of its own content only: the header, the tab bar and the LCD displays stay still (body[data-cd-tab], not data-cd-fresh). */
  let _cdTabTimer = null;
  function _cdMarkTab() {
    document.body.dataset.cdTab = '1';
    clearTimeout(_cdTabTimer);
    _cdTabTimer = setTimeout(() => { delete document.body.dataset.cdTab; }, 1600);
  }

  /* The figures on the class displays (Pulsul grupei, the Catalog totals,
     the student's cabinet) count up to their value in a few stepped frames,
     like a display refreshing, but only while a tab is freshly opened. */
  const CD_TICK_SEL = '.sumar-kpi-card__val, .catalog-stat-card__val, .cs-stat__val, .cv-fig__val';

  function _cdTickValue(el) {
    if (el._cdTicked) return;
    el._cdTicked = true;
    const nodes = [...el.childNodes].filter(n => n.nodeType === 3 && /\d/.test(n.nodeValue));
    if (!nodes.length) return;
    const finals = nodes.map(n => n.nodeValue);
    const steps = 9;
    let k = 0;
    const render = f => nodes.forEach((n, i) => {
      n.nodeValue = finals[i].replace(/\d+(?:\.\d+)?/g, m => parseFloat(m * f).toFixed((m.split('.')[1] || '').length));
    });
    render(0);
    const t = setInterval(() => {
      k++;
      if (k >= steps) { clearInterval(t); nodes.forEach((n, i) => { n.nodeValue = finals[i]; }); return; }
      render(k / steps);
    }, 46);
  }

  // Panels and cells that act on click are divs: give them a tab stop and a
  // button role, and let Enter / Space press them.
  const CD_CLICKABLE_SEL = '.sumar-upnext__card--clickable, .teme-assignment--clickable, .csim-card--clickable, .catalog-td--clickable, .catalog-th--clickable, .catalog-th--sortable, .catalog-td--rowlabel-clickable, .cd-info-card__detail--clickable';
  function _cdMakeReachable(el) {
    if (el.hasAttribute('tabindex')) return;
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
  }

  function _cdWatchNumbers() {
    const root = document.getElementById('classRoot');
    if (!root || root._cdObs) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root._cdObs = new MutationObserver(muts => {
      muts.forEach(m => m.addedNodes.forEach(n => {
        if (n.nodeType !== 1) return;
        if (n.matches(CD_CLICKABLE_SEL)) _cdMakeReachable(n);
        n.querySelectorAll(CD_CLICKABLE_SEL).forEach(_cdMakeReachable);
        if (reduced || !(document.body.dataset.cdFresh || document.body.dataset.cdTab)) return;
        if (n.matches(CD_TICK_SEL)) _cdTickValue(n);
        n.querySelectorAll(CD_TICK_SEL).forEach(_cdTickValue);
      }));
    });
    root._cdObs.observe(root, { childList: true, subtree: true });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = e.target.closest && e.target.closest(CD_CLICKABLE_SEL);
      if (!el || el !== e.target) return;
      e.preventDefault();
      el.click();
    });
  }

  // The tab bar's real height drives the chat panel's size, and the open tab
  // is kept in view when the row scrolls (a phone).
  function _cdSyncTabs() {
    const wrap = document.getElementById('cdTabsWrap');
    if (wrap) document.documentElement.style.setProperty('--cd-tabs-h', wrap.offsetHeight + 'px');
    const tabs = document.querySelector('.cd-tabs');
    const active = tabs && tabs.querySelector('.cd-tab--active');
    if (tabs && active) tabs.scrollLeft = Math.max(0, active.offsetLeft - (tabs.clientWidth - active.offsetWidth) / 2);
  }

  /* ─── Page render ───────────────────────────────────────────────── */
  function renderPage() {
    const isTeacher = BMAuth.role === 'profesor';
    const visibleTabs = _visibleTabs(isTeacher);
    const defaultTab = isTeacher ? 'sumar' : 'flux';

    activeTab = (location.hash.replace('#', '') || defaultTab);
    if (!visibleTabs.find(t => t.id === activeTab)) activeTab = defaultTab;

    document.title = BM.esc(classData.name) + ' | Teorema';

    /* Split "Matematică · Miercuri · 15:30" into parts for richer display */
    const nameParts  = classData.name.split(' · ');
    const subject    = nameParts[0] || classData.name;

    /* Fallback shown in the header avatar until (or unless) the teacher's
       real photo loads — see _fetchTeacherProfile, which patches #cdTeacherAvatar. */
    const teacherNameParts = (classData.teacher_name || '').split(/\s+/).filter(Boolean);
    const teacherInitials = teacherNameParts.length >= 2
      ? (teacherNameParts[0][0] + teacherNameParts[1][0]).toUpperCase()
      : (classData.teacher_name || '?').slice(0, 2).toUpperCase();
    const scheduleStr = nameParts.slice(1).join(' · ');

    document.getElementById('classRoot').innerHTML = `
      <div class="cd-wrap">

        <!-- ── Header ─────────────────────────────────────── -->
        <div class="cd-header">
          ${_CD_ART}
          <div class="container" style="position:relative;z-index:1">
            <a class="cd-back" href="classes.html">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              Clase
            </a>

            <div class="cd-header__body">
              <div class="cd-header__info">
                <div class="cd-title-wrap">
                  <h1 class="cd-title">${BM.esc(classData.name)}</h1>
                </div>
                <div class="cd-meta">
                  <span class="cd-meta__teacher">
                    <span class="cd-teacher-avatar" id="cdTeacherAvatar">
                      <img src="${BM.DEFAULT_AVATAR}" alt="">
                    </span>
                    <span class="cd-teacher-txt"><small>Profesor</small><b>${BM.esc(classData.teacher_name)}</b></span>
                  </span>
                  <button type="button" class="cd-meta__teacher-viewbtn cd-meta__ibtn" id="cdViewTeacherBtn" aria-label="Vezi profilul" title="Vezi profilul">
                    <img src="assets/images/class/vezi-profil.svg" alt="" width="30" height="30">
                  </button>
                  <button type="button" class="cd-meta__teacher-viewbtn cd-meta__ibtn cd-meta__notif" id="cdNotifBtn" aria-label="Notificări" title="Notificări" hidden>
                    <img src="assets/images/class/notificari.svg" alt="" width="30" height="30">
                  </button>
                </div>
                ${classData.reg_group_id ? `
                <div class="cd-meet" id="cdMeet" hidden>
                  <a class="cd-meet__btn" id="cdMeetBtn" target="_blank" rel="noopener noreferrer" aria-disabled="true"><img class="cd-keyico" src="assets/images/class/meet.svg" alt="" width="26" height="26"> <span id="cdMeetLabel">Intră la lecție</span></a>
                  <button type="button" class="cd-meet__edit" id="cdLessonsBtn" hidden><img class="cd-keyico" src="assets/images/class/program.svg" alt="" width="26" height="26"> Modifică lecțiile</button>
                  <button type="button" class="cd-meet__how" id="cdMeetHow" hidden>Cum intru la lecție?</button>
                  <span class="cd-meet__note" id="cdMeetNote" role="status" aria-live="polite"></span>
                  <ul class="cd-meet__chg" id="cdMeetChg" hidden aria-label="Schimbări de program"></ul>
                </div>` : ''}
              </div>

              <div class="cd-header__side">
                ${isTeacher ? `
                  <div class="cd-invite">
                    <img class="cd-invite__ico" src="assets/images/class/cod.svg" alt="" width="38" height="38">
                    <div class="cd-invite__txt">
                      <span class="cd-invite__label">Cod invitație</span>
                      <span class="cd-invite__code">${classData.invite_code}</span>
                    </div>
                    <button class="cd-invite__copy" onclick="cdCopyCode('${classData.invite_code}')"
                            title="Copiază codul și trimite-l elevilor" aria-label="Copiază codul">${icon('copy', { size: 16 })}</button>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
          <div class="cd-tabs-wrap" id="cdTabsWrap">
            <div class="container">
              <nav class="cd-tabs" role="tablist">
                ${visibleTabs.map(t => `
                  <button class="cd-tab${t.id === activeTab ? ' cd-tab--active' : ''}"
                          data-tab="${t.id}" role="tab"
                          aria-selected="${t.id === activeTab}">
                    ${_tabLabel(t)}
                  </button>
                `).join('')}
              </nav>
            </div>
          </div>
        </div>

        <!-- ── Tab content ────────────────────────────────── -->
        <div class="container">
          <div class="cd-content" id="cdContent">
            ${renderTab(activeTab)}
          </div>
        </div>

      </div>
    `;

    _cdMarkFresh();
    _cdStartClock();
    _cdWatchNumbers();
    _cdSyncTabs();
    window.addEventListener('resize', _cdSyncTabs);

    /* Tab click handlers */
    document.querySelectorAll('.cd-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // The teacher viewing their own class jumps straight to their real,
    // editable profile — the read-only modal below is only for someone
    // looking at someone ELSE's teacher (a student).
    document.getElementById('cdViewTeacherBtn')?.addEventListener('click', () => {
      if (isTeacher) window.location.href = 'profile.html';
      else _openTeacherProfileModal();
    });

    _loadMeet();
    _watchLessons();
    _setupRealtime();
    _initNotifications();
  }

  /* ─── Real-time subscriptions ───────────────────────────────────── */
  let _realtimeChannel = null;
  let _reloadTemeTimer = null;
  let _reloadMembriTimer = null;
  let _reloadSimulariTimer = null;
  let _reloadTablaTimer = null;
  let _reloadSumarTimer = null;

  function _debouncedSumar() {
    clearTimeout(_reloadSumarTimer);
    _reloadSumarTimer = setTimeout(() => { if (activeTab === 'sumar') loadSumarTab(); }, 500);
  }

  function _debouncedTeme() {
    clearTimeout(_reloadTemeTimer);
    _reloadTemeTimer = setTimeout(() => { if (activeTab === 'teme') loadTemeTab(); }, 350);
  }

  function _debouncedMembri() {
    clearTimeout(_reloadMembriTimer);
    _reloadMembriTimer = setTimeout(() => { if (activeTab === 'membri') loadMembriTab(); }, 500);
  }

  function _debouncedSimulari() {
    clearTimeout(_reloadSimulariTimer);
    _reloadSimulariTimer = setTimeout(() => { if (activeTab === 'simulari' && !_simExamActive) loadSimulariTab(); }, 350);
  }

  function _debouncedTabla() {
    clearTimeout(_reloadTablaTimer);
    _reloadTablaTimer = setTimeout(() => { if (activeTab === 'tabla') loadTablaTab(); }, 350);
  }

  function _setupRealtime() {
    if (_realtimeChannel) BMAuth.supabase.removeChannel(_realtimeChannel);

    _realtimeChannel = BMAuth.supabase
      .channel('class-live-' + classData.id)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'class_posts',
        filter: 'class_id=eq.' + classData.id
      }, e => { _handleFluxPostChange(e); _debouncedSumar(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'message_reactions'
      }, e => {
        if (activeTab !== 'flux') return;
        const postId = e.new?.post_id || e.old?.post_id;
        if (postId) _fluxRefreshReactionsForPost(postId);
      })
      .on('broadcast', { event: 'flux-typing' }, ({ payload }) => {
        if (activeTab !== 'flux' || !payload || payload.user_id === BMAuth.user?.id) return;
        _fluxRegisterTyping(payload.user_id, payload.name);
      })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'assignments',
        filter: 'class_id=eq.' + classData.id
      }, e => { _debouncedTeme(); _debouncedSumar(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'homework_submissions'
      }, e => { _debouncedTeme(); _debouncedMembri(); _debouncedSumar(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'class_members',
        filter: 'class_id=eq.' + classData.id
      }, e => { _debouncedMembri(); _debouncedSumar(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'simulations',
        filter: 'class_id=eq.' + classData.id
      }, e => { _debouncedSimulari(); _debouncedSumar(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'simulation_attempts'
      }, e => { _debouncedSimulari(); _debouncedMembri(); _debouncedSimLive(); _debouncedSumar(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'simulation_answers'
      }, e => { _debouncedSimulari(); _debouncedSimLive(); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'whiteboard_sessions',
        filter: 'class_id=eq.' + classData.id
      }, e => { _debouncedTabla(); _debouncedTablaLive(e); })
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'whiteboard_participants'
      }, e => { _onParticipantChange(e); })
      .subscribe((status, err) => {
        // Silent failures here (a dropped/errored channel with no visible
        // symptom besides "stopped updating live") are hard to tell apart
        // from a genuine backend bug — this at least surfaces it in devtools.
        // A single misconfigured table anywhere in this channel's listener
        // list (e.g. missing from the supabase_realtime publication) can
        // silently break delivery for every OTHER table bound to it too —
        // see the class_members incident, 20260904140000 migration.
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.error('[class-page] realtime channel', status, err);
        }
      });

    window.addEventListener('beforeunload', () => {
      BMAuth.supabase.removeChannel(_realtimeChannel);
    }, { once: true });
  }

  /* Reîncarcă datele și reconectează realtime când pagina revine în prim-plan */
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      _setupRealtime();
      if (activeTab === 'sumar') loadSumarTab();
      else if (activeTab === 'flux') loadFluxTab();
      else if (activeTab === 'teme') loadTemeTab();
      else if (activeTab === 'membri') loadMembriTab();
      else if (activeTab === 'simulari' && !_simExamActive) loadSimulariTab();
      else if (activeTab === 'tabla') loadTablaTab();
    }
  });

  /* ─── Tab switching ─────────────────────────────────────────────── */
  function switchTab(tabId) {
    if (tabId === activeTab) return;
    if (activeTab === 'flux' && _fluxFullscreen) _fluxToggleFullscreen();
    activeTab = tabId;

    history.replaceState(null, '', location.pathname + location.search + '#' + tabId);

    document.querySelectorAll('.cd-tab').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('cd-tab--active', active);
      btn.setAttribute('aria-selected', active);
    });
    _cdSyncTabs();

    _cdMarkTab();
    _cdChatFocusPending = true;
    _cdSwapContent(tabId);
  }

  /* The content changes without the page blinking. The old one fades out while the box keeps its height; the new one is built while still invisible
     (its loaders run there, so a spinner is never seen), and when it is loaded the box grows or shrinks to it and the content fades in. A tab that takes
     longer than 1.8 s to load is shown with its loader anyway. */
  let _cdSwapToken = 0;
  function _cdWhenGone(els, max) {
    return new Promise(resolve => {
      const t0 = Date.now();
      const tick = () => { if (els.every(e => !e.isConnected) || Date.now() - t0 > max) resolve(); else setTimeout(tick, 40); };
      tick();
    });
  }
  function _cdSwapContent(tabId) {
    const content = document.getElementById('cdContent');
    if (!content) return;
    const token = ++_cdSwapToken;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { content.innerHTML = renderTab(tabId); return; }
    content.classList.remove('cd-content--sizing');
    const from = content.offsetHeight;
    content.style.height = from + 'px';
    content.classList.add('cd-content--switching');
    setTimeout(() => {
      if (token !== _cdSwapToken) return;
      content.innerHTML = renderTab(tabId);
      const holders = [...content.querySelectorAll('.classes-loading, .cd-sidebar-shimmer')];
      _cdWhenGone(holders, 1800).then(() => {
        if (token !== _cdSwapToken) return;
        content.style.height = 'auto';
        const to = content.offsetHeight;            // the natural height of the new content
        content.style.height = from + 'px';
        void content.offsetHeight;
        content.classList.add('cd-content--sizing');
        requestAnimationFrame(() => {
          content.style.height = to + 'px';
          content.classList.remove('cd-content--switching');
        });
        let done = false;
        const finish = () => {
          if (done || token !== _cdSwapToken) return;
          done = true;
          content.classList.remove('cd-content--sizing');
          content.style.height = '';
        };
        content.addEventListener('transitionend', e => { if (e.target === content && e.propertyName === 'height') finish(); });
        setTimeout(finish, 520);
      });
    }, 160);
  }

  /* ─── Tab content ───────────────────────────────────────────────── */
  function renderTab(tabId) {
    if (tabId === 'sumar') {
      requestAnimationFrame(() => loadSumarTab());
      return `
        <div class="cd-tab-layout">
          <div id="sumarMain" class="sumar-main">
            <div class="classes-loading">
              <div class="classes-spinner"></div>
              <p>Se încarcă sumarul...</p>
            </div>
          </div>
          <aside class="cd-sidebar" id="sumarSidebar">
            <div class="cd-sidebar-shimmer">
              <div class="cd-sidebar-shimmer__block"></div>
              <div class="cd-sidebar-shimmer__block" style="height:80px"></div>
            </div>
          </aside>
        </div>`;
    }

    if (tabId === 'flux') {
      requestAnimationFrame(() => loadFluxTab());
      return `
        <div id="fluxFeed" class="flux-feed">
          <div class="classes-loading">
            <div class="classes-spinner"></div>
            <p>Se încarcă mesajele...</p>
          </div>
        </div>`;
    }

    if (tabId === 'teme') {
      requestAnimationFrame(() => loadTemeTab());
      return `
        <div class="cd-tab-layout">
          <div id="temeFeed" class="teme-feed">
            <div class="classes-loading">
              <div class="classes-spinner"></div>
              <p>Se încarcă temele...</p>
            </div>
          </div>
          <aside class="cd-sidebar" id="temeSidebar">
            <div class="cd-sidebar-shimmer">
              <div class="cd-sidebar-shimmer__block"></div>
              <div class="cd-sidebar-shimmer__block" style="height:80px"></div>
            </div>
          </aside>
        </div>`;
    }

    if (tabId === 'membri') {
      requestAnimationFrame(() => loadMembriTab());
      return `<div class="classes-loading"><div class="classes-spinner"></div><p>Se încarcă catalogul...</p></div>`;
    }

    if (tabId === 'tabla') {
      requestAnimationFrame(() => loadTablaTab());
      return `<div class="classes-loading"><div class="classes-spinner"></div><p>Se încarcă tabla...</p></div>`;
    }

    requestAnimationFrame(() => loadSimulariTab());
    return `<div class="classes-loading"><div class="classes-spinner"></div><p>Se încarcă simulările...</p></div>`;
  }

  /* ═══════════════════════════════════════════════════════════════
     SUMAR TAB — teacher-only class overview. All aggregate numbers
     (medie clasă, prezență medie, lecții, teme active) come from
     js/catalog-stats.js — the exact same functions the Catalog tab
     itself uses — so this dashboard can never show a different number
     than what a teacher would see by clicking through to Catalog.
  ═══════════════════════════════════════════════════════════════ */

  // Next occurrence of classData.schedule_days/schedule_time (ISO weekday
  // ints 1=Luni..7=Duminică + a "HH:MM[:SS]" time-of-day) from now. Returns
  // null if either field is missing (older class predating the schedule
  // columns, or backfill couldn't parse it) — callers show a fallback.
  function _nextLessonDate(days, timeStr) {
    if (!days || !days.length || !timeStr) return null;
    const [hh, mm] = timeStr.split(':').map(Number);
    const now = new Date();
    let best = null;
    days.forEach(isoDay => {
      const jsDay = isoDay % 7; // 7 (Duminică) → 0, 1..6 unchanged
      for (let add = 0; add < 8; add++) {
        const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add, hh, mm, 0, 0);
        if (candidate.getDay() === jsDay && candidate >= now) {
          if (!best || candidate < best) best = candidate;
          break;
        }
      }
    });
    return best;
  }

  function _sumarRelDay(date) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const d0 = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const diff = Math.round((d0 - today) / 86400000);
    if (diff === 0) return 'azi';
    if (diff === 1) return 'mâine';
    return `peste ${diff} zile`;
  }

  function _sumarFormatLesson(date) {
    const dayName = date.toLocaleDateString('ro-RO', { weekday: 'long' });
    const cap = dayName.charAt(0).toUpperCase() + dayName.slice(1);
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${cap}, ${hh}:${mm} · ${_sumarRelDay(date)}`;
  }

  function _sumarShortDate(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
  }

  /* the register moves on its own (the teacher types in Sheets): the Sumar looks at the group's last sync stamp every half minute while it is on screen
     and reloads only when it changed */
  let _sumarReg = null, _sumarWatch = null;
  function _watchSumarRegister() {
    if (_sumarWatch) { clearInterval(_sumarWatch); _sumarWatch = null; }
    if (!_sumarReg || !window.ClassRegistryView) return;
    _sumarWatch = setInterval(async () => {
      if (document.hidden || activeTab !== 'sumar' || !_sumarReg) return;
      const now = await window.ClassRegistryView.stamp(BMAuth.supabase, classData.reg_group_id);
      if (now && now !== _sumarReg.stamp) loadSumarTab();
    }, 30000);
  }

  async function loadSumarTab() {
    const main = document.getElementById('sumarMain');
    if (!main) return;

    try {
      const catalogData = await BM.CatalogStats.fetchCatalogData(classData.id, true);
      const { members, nameMap, assignments, subMatrix, sims, simMatrix, sessions, attMatrix, stats } = catalogData;
      const reg = classData.reg_group_id && window.ClassRegistryView ? await window.ClassRegistryView.load(BMAuth.supabase, classData) : null;
      _sumarReg = reg;

      const ctx = {
        members, nameMap, assignments, subMatrix, sims, simMatrix, sessions, attMatrix, stats, reg,
        attendance:   BM.CatalogStats.attendanceStats(members, sessions, attMatrix),
        lessons:      BM.CatalogStats.lessonStats(sessions),
        homework:     BM.CatalogStats.assignmentStats(assignments),
        simulations:  BM.CatalogStats.simulationStats(sims, members, simMatrix)
      };

      main.innerHTML = `
        <section>${_renderSumarUpNext(ctx)}</section>
        <section>
          <div class="sumar-section__title">Pulsul grupei</div>
          ${_renderSumarKpis(ctx)}
        </section>
        <section>
          <div class="sumar-section__title">Toți elevii</div>
          ${_renderSumarRoster(ctx)}
        </section>
      `;
      _wireSumarMain(main);
      _wireSumarRoster(main);
      BM.initCustomSelects(main);
      _watchSumarRegister();

      _paintSumarSidebar();
    } catch (e) {
      main.innerHTML = `
        <div class="cd-placeholder">
          <div class="cd-placeholder__icon">${icon('triangle-alert', { size: 48, className: 'icon--warning' })}</div>
          <h3 class="cd-placeholder__title">Eroare la încărcare</h3>
          <p class="cd-placeholder__desc">${BM.esc(e.message)}</p>
        </div>`;
    }
  }

  /* the right column of Sumar: the general info card and, for a class made from a register group, a big key that opens the group's Google Sheet */
  function _renderRegistryKey() {
    const reg = _sumarReg;
    if (!reg || !reg.url) return '';
    const sub = reg.group && reg.group.syncedAt ? 'Sincronizat ' + relTime(reg.group.syncedAt) : 'Se deschide în Google Sheets';
    return `
      <a class="cd-regkey" id="cdRegKey" href="${BM.esc(reg.url)}" target="_blank" rel="noopener" title="Deschide registrul grupei în Google Sheets">
        <span class="cd-regkey__ico"><img src="assets/images/class/registru.svg" alt="" width="44" height="44"></span>
        <span class="cd-regkey__txt"><b>Registrul grupei</b><small>${BM.esc(sub)}</small></span>
        <span class="cd-regkey__go" aria-hidden="true">${icon('external-link', { size: 18 })}</span>
      </a>`;
  }
  function _paintSumarSidebar() {
    const sidebar = document.getElementById('sumarSidebar');
    if (!sidebar) return;
    sidebar.innerHTML = _renderClassInfoCard() + _renderRegistryKey();
    document.getElementById('nivelDetailRow')?.addEventListener('click', openNivelModal);
  }

  /* ─── A. Ce urmează ──────────────────────────────────────────────── */
  function _renderSumarUpNext(ctx) {
    const { members, subMatrix, homework, simulations } = ctx;

    const next = _nextLessonDate(classData.schedule_days, classData.schedule_time);
    const lessonCard = `
      <div class="sumar-upnext__card">
        <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('lectie', 46)}</span>
        <div class="sumar-upnext__body">
          <div class="sumar-upnext__lbl">Următoarea lecție</div>
          ${next
            ? `<div class="sumar-upnext__val">${BM.esc(_sumarFormatLesson(next))}</div>`
            : `<div class="sumar-upnext__val sumar-upnext__val--muted">Orar indisponibil</div>`}
        </div>
      </div>`;

    let temeBody;
    if (homework.active === 0) {
      temeBody = `
        <div class="sumar-upnext__val sumar-upnext__val--muted">Nicio temă activă</div>
        <span class="sumar-upnext__action" data-assign-teme>${crIco('plus', 20)} Atribuie una</span>`;
    } else {
      const nearest = homework.upcoming[0];
      const notDone = nearest ? members.filter(m => !(subMatrix[m.student_id] || {})[nearest.id]).length : 0;
      temeBody = `
        <div class="sumar-upnext__val">${homework.active} ${homework.active === 1 ? 'temă activă' : 'teme active'}</div>
        ${nearest ? `<div class="sumar-upnext__sub">„${BM.esc(nearest.title)}” · ${dueBadge(nearest.due_date).text} · ${notDone} nu au predat</div>` : ''}`;
    }
    const temeCard = `
      <div class="sumar-upnext__card sumar-upnext__card--clickable" data-goto-teme>
        <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('teme', 46)}</span>
        <div class="sumar-upnext__body">
          <div class="sumar-upnext__lbl">Teme</div>
          ${temeBody}
        </div>
      </div>`;

    let simBody;
    if (simulations.activeCount === 0) {
      simBody = `
        <div class="sumar-upnext__val sumar-upnext__val--muted">Nicio simulare activă</div>
        <span class="sumar-upnext__action" data-assign-sim>${crIco('plus', 20)} Creează una</span>`;
    } else if (simulations.activeCount === 1) {
      const only = simulations.active[0];
      simBody = `
        <div class="sumar-upnext__val">1 simulare activă</div>
        <div class="sumar-upnext__sub">„${BM.esc(only.sim.title)}” · ${only.finished} din ${only.total} au finalizat</div>`;
    } else {
      const totalFinished = simulations.active.reduce((t, a) => t + a.finished, 0);
      const totalMembers  = simulations.active.reduce((t, a) => t + a.total, 0);
      simBody = `
        <div class="sumar-upnext__val">${simulations.activeCount} simulări active</div>
        <div class="sumar-upnext__sub">${totalFinished} din ${totalMembers} finalizări în total</div>`;
    }
    const simCard = `
      <div class="sumar-upnext__card sumar-upnext__card--clickable" data-goto-simulari>
        <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('simulari', 46)}</span>
        <div class="sumar-upnext__body">
          <div class="sumar-upnext__lbl">Simulări</div>
          ${simBody}
        </div>
      </div>`;

    return `<div class="sumar-upnext">${lessonCard}${temeCard}${simCard}</div>`;
  }

  /* ─── B. Pulsul grupei ───────────────────────────────────────────── */
  // Purely informational — these used to click through to Catalog, but with
  // only two destinations behind five cards (and Catalog one tab away
  // regardless) the navigation didn't earn its keep. No data-goto-* here.
  function _renderSumarKpis(ctx) {
    const { members, sessions, attMatrix, stats, reg } = ctx;
    const attendance = reg ? { classRate: reg.rate } : ctx.attendance;
    const lessons = reg ? reg.lessons : ctx.lessons;
    const shown = reg ? reg.enrolled : members.length;
    const maxEl = reg && reg.group.size ? reg.group.size : classData.max_students;
    const fillPct = maxEl ? Math.min(100, Math.round((shown / maxEl) * 100)) : null;

    const attTier = BM.CatalogStats.attendanceTier(attendance.classRate);
    const avgNum = stats.classAvg != null ? parseFloat(stats.classAvg) : null;
    const gradeTier = BM.CatalogStats.gradeTier(avgNum);
    const avgPresent = reg ? reg.presentPerLesson : BM.CatalogStats.avgPresentPerLesson(members, sessions, attMatrix);

    return `
      <div class="sumar-kpibar">
        <div class="sumar-kpi-card">
          <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('admin/elevi', 46)}</span>
          <div class="sumar-kpi-card__body">
            <div class="sumar-kpi-card__val">${shown}${maxEl ? ' / ' + maxEl : ''}</div>
            <div class="sumar-kpi-card__lbl">Elevi</div>
            ${maxEl ? `<div class="sumar-kpi-card__bar"><div class="sumar-kpi-card__bar-fill" style="width:${fillPct}%"></div></div>` : ''}
          </div>
        </div>
        <div class="sumar-kpi-card">
          <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('prezenta', 46)}</span>
          <div class="sumar-kpi-card__body">
            <div class="sumar-kpi-card__val${attTier ? ' catalog-td--tone-' + attTier : ''}">${attendance.classRate != null ? attendance.classRate + '%' : '-'}</div>
            <div class="sumar-kpi-card__lbl">Prezență medie</div>
            ${attendance.classRate == null ? `<div class="sumar-kpi-card__sub">Fără lecții încă</div>` : ''}
          </div>
        </div>
        <div class="sumar-kpi-card">
          <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('elevi-ora', 46)}</span>
          <div class="sumar-kpi-card__body">
            <div class="sumar-kpi-card__val">${avgPresent != null ? avgPresent.toFixed(2) : '-'}</div>
            <div class="sumar-kpi-card__lbl">Media elevilor / oră</div>
            ${avgPresent == null ? `<div class="sumar-kpi-card__sub">Fără lecții încă</div>` : ''}
          </div>
        </div>
        <div class="sumar-kpi-card">
          <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('medie', 46)}</span>
          <div class="sumar-kpi-card__body">
            <div class="sumar-kpi-card__val${gradeTier ? ' catalog-td--tone-' + gradeTier : ''}">${stats.classAvg || '-'}</div>
            <div class="sumar-kpi-card__lbl">Medie clasă</div>
            ${!stats.classAvg ? `<div class="sumar-kpi-card__sub">Fără note confirmate</div>` : ''}
          </div>
        </div>
        <div class="sumar-kpi-card">
          <span class="sumar-icon-badge sumar-icon-badge--pic">${crIco('tabs/clase', 46)}</span>
          <div class="sumar-kpi-card__body">
            <div class="sumar-kpi-card__val">${lessons.count}</div>
            <div class="sumar-kpi-card__lbl">Lecții ținute</div>
            <div class="sumar-kpi-card__sub">${lessons.lastDate ? 'Ultima: ' + _sumarShortDate(lessons.lastDate) : 'Fără lecții încă'}</div>
          </div>
        </div>
      </div>`;
  }

  /* ─── Toți elevii ─────────────────────────────────────────────────────
     A class made from a register group lists the group's students as the register has them: status, manager, when they started and when they left,
     and whether they have an account. None of it is edited here (it is typed in Sheets). Accounts not tied to a student of the register come after,
     for the teacher to tie. A class made by hand (no register group) keeps the old roster, where status and manager are edited here. ─── */
  const _plainName = s => window.ClassRegistryView ? window.ClassRegistryView.plain(s) : String(s || '').trim().toLowerCase();

  function _fmtDay(iso) { return iso ? _sumarShortDate(iso) : ''; }
  function relTime(ts) {
    const s = Math.max(0, Math.floor((Date.now() - new Date(ts)) / 1000));
    if (s < 90) return 'acum';
    if (s < 3600) return 'acum ' + Math.round(s / 60) + ' min';
    if (s < 86400) return 'acum ' + Math.round(s / 3600) + ' ore';
    return 'acum ' + Math.round(s / 86400) + ' zile';
  }

  function _renderSumarRoster(ctx) {
    const { members, nameMap, reg } = ctx;
    if (reg) return _renderRegRoster(reg);
    if (!members.length) {
      return `<div class="sumar-attention-empty">${icon('users', { size: 20 })} Niciun elev înscris încă.</div>`;
    }
    return `
      <div class="sumar-roster">
        <div class="sumar-roster__row sumar-roster__row--head">
          <span>Elev</span><span>Status</span><span>Manager</span>
        </div>
        ${members.map((m, idx) => {
          const name = nameMap[m.student_id] || ('Elev ' + (idx + 1));
          const active = m.status !== 'inactiv';
          return `
            <div class="sumar-roster__row">
              <div class="sumar-roster__name">
                <span class="catalog-avatar">${_catalogInitials(name)}</span>
                <span class="catalog-name-text">${BM.esc(name)}</span>
              </div>
              <button type="button" class="sumar-roster__status sumar-roster__status--${active ? 'activ' : 'inactiv'}"
                      data-roster-status="${m.student_id}" data-current="${active ? 'activ' : 'inactiv'}">
                <span class="sumar-roster__status-dot"></span>${active ? 'Activ' : 'Inactiv'}
              </button>
              <input type="text" class="sumar-roster__manager" data-roster-manager="${m.student_id}"
                     placeholder="Atribuie manager" value="${BM.esc(m.manager_name || '')}">
            </div>`;
        }).join('')}
      </div>`;
  }

  function _renderRegRoster(reg) {
    const inGroup = reg.students.filter(s => s.status.enrolled), left = reg.students.filter(s => !s.status.enrolled);
    const row = s => {
      const period = s.status.enrolled
        ? (s.first ? 'din ' + _fmtDay(s.first) : 'fără lecții încă')
        : (s.first ? _fmtDay(s.first) + ' - ' + _fmtDay(s.last) : 'a plecat');
      const acc = s.member
        ? `<span class="sumar-roster__acc sumar-roster__acc--yes" title="Contul ${BM.esc(s.member.student_name || '')} este legat de acest elev">${icon('circle-check', { size: 14 })} Cont legat</span><button type="button" class="sumar-roster__unlink" data-roster-unlink="${s.member.student_id}" title="Scoate legătura cu contul">Dezleagă</button>`
        : `<span class="sumar-roster__acc" title="Elevul intră în clasă cu codul de invitație">Fără cont</span>`;
      return `
        <div class="sumar-roster__row${s.status.enrolled ? '' : ' sumar-roster__row--left'}">
          <div class="sumar-roster__name">
            <span class="catalog-avatar">${_catalogInitials(s.name)}</span>
            <span class="catalog-name-text">${BM.esc(s.name)}</span>
          </div>
          <span class="sumar-roster__chip sumar-roster__chip--${s.status.id}"><i aria-hidden="true"></i>${s.status.label}</span>
          <span class="sumar-roster__mgr">${s.manager ? BM.esc(s.manager) : '<em>fără manager</em>'}</span>
          <span class="sumar-roster__when">${period}</span>
          <span class="sumar-roster__accwrap">${acc}</span>
        </div>`;
    };
    const head = `<div class="sumar-roster__row sumar-roster__row--head"><span>Elev</span><span>Status</span><span>Manager</span><span>În grupă</span><span>Cont</span></div>`;
    const loose = reg.loose.length ? `
      <div class="sumar-loose">
        <p class="sumar-loose__t">${icon('users', { size: 16 })} <span><b>${reg.loose.length === 1 ? 'Un cont' : reg.loose.length + ' conturi'} de pe platformă ${reg.loose.length === 1 ? 'nu e legat' : 'nu sunt legate'} de un elev din registru.</b> Alege cine e fiecare, ca prezențele și statutul să vină din registru.</span></p>
        ${reg.loose.map(m => `
          <div class="sumar-loose__row">
            <span class="catalog-avatar">${_catalogInitials(m.name)}</span>
            <span class="sumar-loose__n"><b>${BM.esc(m.name)}</b><small>${m.lost ? 'numele din registru s-a schimbat (era ' + BM.esc(m.reg_student_name) + ')' : 'cont intrat ' + BM.formatDate(m.joined_at)}</small></span>
            <select class="sumar-roster__reg cls-form-select" data-roster-reg="${m.student_id}" data-current="" aria-label="Elevul din registru pentru ${BM.esc(m.name)}">
              <option value="">Nelegat de registru</option>
              ${reg.freeNames.map(n => `<option value="${BM.esc(n)}">${BM.esc(n)}</option>`).join('')}
            </select>
          </div>`).join('')}
      </div>` : '';
    const empty = !reg.students.length ? `<div class="sumar-attention-empty">${icon('users', { size: 20 })} Niciun elev în registrul grupei încă.</div>` : `
      <div class="sumar-roster sumar-roster--reg">
        ${head}
        ${inGroup.map(row).join('')}
        ${left.length ? `<div class="sumar-roster__sep">Au plecat din grupă</div>${left.map(row).join('')}` : ''}
      </div>`;
    const sync = reg.group.syncedAt ? `<p class="sumar-roster__sync"><i class="sumar-roster__sync-led" aria-hidden="true"></i><span>Din registru, la zi ${relTime(reg.group.syncedAt)}. O schimbare făcută în Sheets apare aici în câteva secunde.</span></p>` : '';
    return empty + loose + sync;
  }

  function _wireSumarRoster(main) {
    main.querySelectorAll('[data-roster-unlink]').forEach(btn => {
      btn.addEventListener('click', async () => {
        btn.disabled = true;
        try {
          const { error } = await BMAuth.supabase.rpc('set_member_reg_link', { p_class: classData.id, p_student: btn.dataset.rosterUnlink, p_reg_name: null });
          if (error) throw error;
          BM.toast('Legătura cu registrul a fost scoasă.', 'info');
          loadSumarTab();
        } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); btn.disabled = false; }
      });
    });
    main.querySelectorAll('[data-roster-reg]').forEach(sel => {
      sel.addEventListener('change', async () => {
        if (!sel.value) return;
        sel.disabled = true;
        try {
          const { error } = await BMAuth.supabase.rpc('set_member_reg_link', { p_class: classData.id, p_student: sel.dataset.rosterReg, p_reg_name: sel.value });
          if (error) throw error;
          BM.toast('Elevul a fost legat de registru.', 'success');
          loadSumarTab();
        } catch (e) { sel.value = ''; BM.toast('Eroare: ' + e.message, 'error'); sel.disabled = false; }
      });
    });
    main.querySelectorAll('[data-roster-status]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const studentId = btn.dataset.rosterStatus;
        const next = btn.dataset.current === 'activ' ? 'inactiv' : 'activ';
        btn.dataset.current = next;
        btn.className = 'sumar-roster__status sumar-roster__status--' + next;
        btn.innerHTML = `<span class="sumar-roster__status-dot"></span>${next === 'activ' ? 'Activ' : 'Inactiv'}`;
        try {
          const { error } = await BMAuth.supabase.from('class_members')
            .update({ status: next }).eq('class_id', classData.id).eq('student_id', studentId);
          if (error) throw error;
        } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
      });
    });
    main.querySelectorAll('[data-roster-manager]').forEach(input => {
      const save = async () => {
        const studentId = input.dataset.rosterManager;
        try {
          const { error } = await BMAuth.supabase.from('class_members')
            .update({ manager_name: input.value.trim() || null }).eq('class_id', classData.id).eq('student_id', studentId);
          if (error) throw error;
        } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
      };
      input.addEventListener('blur', save);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });
    });
  }

  /* ─── Wiring ──────────────────────────────────────────────────────── */
  function _wireSumarMain(main) {
    main.querySelectorAll('[data-goto-teme]').forEach(el => el.addEventListener('click', () => switchTab('teme')));
    main.querySelectorAll('[data-goto-simulari]').forEach(el => el.addEventListener('click', () => switchTab('simulari')));
    main.querySelectorAll('[data-goto-catalog-note]').forEach(el => el.addEventListener('click', () => switchTab('membri')));
    main.querySelectorAll('[data-assign-teme]').forEach(el => el.addEventListener('click', e => {
      e.stopPropagation(); openAssignmentWizard();
    }));
    main.querySelectorAll('[data-assign-sim]').forEach(el => el.addEventListener('click', e => {
      e.stopPropagation(); openSimulationWizard();
    }));
  }

  /* ═══════════════════════════════════════════════════════════════
     FLUX TAB
  ═══════════════════════════════════════════════════════════════ */

  // Curated reaction set — kept small and fixed (no free-form emoji
  // picker) so the reaction bar never wraps awkwardly and stays quick to
  // scan across a whole class thread.
  const FLUX_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '👏'];

  // post_id -> array of { id, user_id, user_name, emoji } rows. Rebuilt
  // wholesale on loadFluxTab(), patched per-post by _fluxRefreshReactionsForPost.
  let _fluxReactionsByPost = {};
  // userId -> { name, timer } — ephemeral "is typing" state from the
  // 'flux-typing' broadcast, never persisted.
  const _fluxTypingUsers = new Map();
  let _fluxTypingSentAt = 0;
  // Every loadFluxTab() rebuilds #fluxList from scratch, which would reset
  // scroll to the top by default — capture where the reader was before the
  // rebuild so _renderFluxPanel can put them back, instead of always
  // jumping to the newest message on every tab switch / visibility change.
  let _fluxHasLoadedOnce   = false;
  let _fluxPendingScrollTop = null;

  async function loadFluxTab() {
    const container = document.getElementById('fluxFeed');
    if (!container) return;

    const prevList = document.getElementById('fluxList');
    _fluxPendingScrollTop = prevList ? prevList.scrollTop : null;

    const isTeacher = BMAuth.role === 'profesor';
    let posts = [];
    let reactionsByPost = {};

    try {
      const postsRes = await BMAuth.supabase
        .from('class_posts')
        .select('*')
        .eq('class_id', classData.id)
        .order('created_at', { ascending: false })
        .limit(200);
      if (postsRes.error) throw postsRes.error;
      posts = (postsRes.data || []).slice().reverse(); // oldest → newest, chat order

      const ids = posts.map(p => p.id);
      if (ids.length) {
        const reactRes = await BMAuth.supabase
          .from('message_reactions')
          .select('id, post_id, user_id, user_name, emoji')
          .in('post_id', ids);
        if (reactRes.error) throw reactRes.error;
        (reactRes.data || []).forEach(r => {
          (reactionsByPost[r.post_id] ||= []).push(r);
        });
      }
    } catch (e) {
      container.innerHTML = `
        <div class="flux-empty">
          <div class="flux-empty__icon">${icon('triangle-alert', { size: 48, className: 'icon--warning' })}</div>
          <h3>Eroare la încărcare</h3>
          <p>${BM.esc(e.message)}</p>
        </div>`;
      return;
    }

    _fluxReactionsByPost = reactionsByPost;
    _renderFluxPanel(posts, isTeacher);
  }

  function _renderFluxPanel(posts, isTeacher) {
    const container = document.getElementById('fluxFeed');
    if (!container) return;

    _fluxCloseMenu();
    container.innerHTML = `
      <div class="msg-panel">
        <div class="msg-panel__header">
          <span class="msg-panel__header-title">${crIco('mesaje', 30)} Mesaje</span>
          <div class="msg-panel__header-actions">
            <button class="icon-btn" id="fluxFullscreenBtn" title="Ecran complet">${icon('maximize', { size: 16 })}</button>
          </div>
        </div>
        <div class="msg-panel__list" id="fluxList">
          ${posts.length === 0 ? _fluxEmptyHTML() : _fluxRenderMessages(posts)}
        </div>
        <button type="button" class="msg-panel__jump" id="fluxJumpBtn" hidden>
          ${icon('chevron-down', { size: 14 })} Mesaje noi
        </button>
        <div class="msg-panel__typing" id="fluxTypingIndicator" hidden></div>
        <form class="msg-panel__composer" id="fluxComposerForm">
          <div class="msg-panel__reply" id="fluxReplyBar" hidden></div>
          <label class="msg-panel__label" for="fluxComposerInput">Scrie un mesaj clasei</label>
          <div class="msg-panel__row">
            <textarea id="fluxComposerInput" class="msg-panel__input" rows="1" maxlength="4000"
                      placeholder="Scrie un mesaj…"></textarea>
            <button type="submit" class="msg-panel__send" id="fluxSendBtn" disabled title="Trimite">
              <span>Trimite</span>
            </button>
          </div>
          <span class="msg-panel__hint">Enter trimite, Shift + Enter trece pe rândul următor</span>
        </form>
      </div>
    `;

    document.getElementById('fluxFullscreenBtn')?.addEventListener('click', _fluxToggleFullscreen);
    document.getElementById('fluxJumpBtn')?.addEventListener('click', () => _fluxScrollToBottom(true));
    document.getElementById('fluxList')?.addEventListener('scroll', _fluxOnListScroll);
    document.querySelectorAll('#fluxList .msg-bubble').forEach(_wireFluxMessageEl);
    _wireFluxComposer();

    // A reload (tab switch back, visibilitychange) rebuilds this panel from
    // scratch, which would silently drop fullscreen mode — reapply it.
    if (_fluxFullscreen) _fluxApplyFullscreenState();

    _cdBringChatIntoView();

    if (!_fluxHasLoadedOnce) {
      _fluxHasLoadedOnce = true;
      _fluxScrollToBottom(false);
    } else {
      const list = document.getElementById('fluxList');
      if (list) {
        list.scrollTop = _fluxPendingScrollTop ?? list.scrollHeight;
        if (_fluxIsNearBottom(list)) document.getElementById('fluxJumpBtn')?.setAttribute('hidden', '');
      }
    }
  }

  /* Opening Mesaje lifts the page until the tab bar sits under the navbar,
     so the whole panel, and with it the box you type in, is on screen at
     once instead of hanging below the fold. Once per opening of the tab,
     not on every realtime refresh. */
  let _cdChatFocusPending = true;
  function _cdBringChatIntoView() {
    if (!_cdChatFocusPending) return;
    _cdChatFocusPending = false;
    const panel = document.querySelector('.msg-panel');
    const tabs  = document.getElementById('cdTabsWrap');
    if (!panel || !tabs || _fluxFullscreen) return;
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const rect = panel.getBoundingClientRect();
    if (rect.bottom <= window.innerHeight - 8) return;
    const delta = rect.top - (navH + tabs.offsetHeight + 12);
    if (delta > 0) window.scrollTo({ top: window.scrollY + delta, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  /* ─── Fullscreen mode — the message panel alone fills the viewport, so
     only its own list scrolls (not the surrounding page/tab). ────────── */
  let _fluxFullscreen = false;

  function _fluxApplyFullscreenState() {
    const panel = document.querySelector('.msg-panel');
    const btn   = document.getElementById('fluxFullscreenBtn');
    if (!panel || !btn) return;
    panel.classList.toggle('msg-panel--fullscreen', _fluxFullscreen);
    btn.innerHTML = icon(_fluxFullscreen ? 'minimize' : 'maximize', { size: 16 });
    btn.title = _fluxFullscreen ? 'Ieși din ecran complet' : 'Ecran complet';
    document.documentElement.style.overflow = _fluxFullscreen ? 'hidden' : '';
    document.body.style.overflow = _fluxFullscreen ? 'hidden' : '';
    document.body.classList.toggle('flux-fs', _fluxFullscreen);
  }

  function _fluxEscHandler(e) {
    if (e.key === 'Escape' && _fluxFullscreen) _fluxToggleFullscreen();
  }

  function _fluxToggleFullscreen() {
    _fluxFullscreen = !_fluxFullscreen;
    _fluxApplyFullscreenState();
    if (_fluxFullscreen) document.addEventListener('keydown', _fluxEscHandler);
    else document.removeEventListener('keydown', _fluxEscHandler);
  }

  function _fluxEmptyHTML() {
    return `
      <div class="flux-empty">
        <div class="flux-empty__icon"><span class="owl owl--md" data-owl="idle" data-owl-theme="dark" aria-hidden="true"></span></div>
        <h3>Niciun mesaj încă</h3>
        <p>Fiți primul care scrie ceva clasei.</p>
      </div>
    `;
  }

  function _fluxRenderMessages(posts) {
    let html = '';
    let prev = null;
    posts.forEach(p => {
      const grouped = !!prev
        && prev.author_id === p.author_id
        && (new Date(p.created_at) - new Date(prev.created_at)) < 5 * 60 * 1000;
      html += _fluxMessageHTML(p, grouped);
      prev = p;
    });
    return html;
  }

  function _fluxAvatarHTML(post) {
    if (post.author_avatar_url) {
      return `<img class="msg-bubble__avatar" src="${BM.esc(post.author_avatar_url)}" alt="">`;
    }
    return `<img class="msg-bubble__avatar" src="${BM.DEFAULT_AVATAR}" alt="">`;
  }

  function _fluxMessageHTML(post, grouped) {
    const isTeacherAuthor = post.author_id === classData.teacher_id;
    const mine       = BMAuth.user && post.author_id === BMAuth.user.id;
    const date    = new Date(post.created_at);
    const timeStr = date.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
    const fullStr = date.toLocaleString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    const contentHTML = BM.esc(post.content || '').replace(/\n/g, '<br>');
    const titleHTML   = post.title ? `<div class="msg-bubble__title">${BM.esc(post.title)}</div>` : '';

    // a reply carries a snapshot of the message it answers (author and a short snippet), so it still reads right after the original is deleted
    const replyHTML = (post.reply_to || post.reply_snippet) ? `
            <button type="button" class="msg-bubble__reply" data-reply-to="${post.reply_to || ''}" title="Vezi mesajul la care răspunde">
              <b>${BM.esc(post.reply_author || 'Mesaj')}</b><span>${BM.esc(post.reply_snippet || '')}</span>
            </button>` : '';

    return `
      <div class="msg-bubble${grouped ? ' msg-bubble--grouped' : ''}${mine ? ' msg-bubble--mine' : ''}${isTeacherAuthor ? ' msg-bubble--teacher' : ''}"
           data-post-id="${post.id}" data-author-id="${post.author_id}" data-author-name="${BM.esc(post.author_name || '')}" data-created-at="${post.created_at}">
        <div class="msg-bubble__gutter">${grouped
          ? `<span class="msg-bubble__time-hover">${timeStr}</span>`
          : _fluxAvatarHTML(post)}</div>
        <div class="msg-bubble__main">
          ${grouped ? '' : `
            <div class="msg-bubble__head">
              <span class="msg-bubble__author">${BM.esc(post.author_name)}</span>
              ${isTeacherAuthor ? `<span class="msg-bubble__role-badge">Profesor</span>` : ''}
              <span class="msg-bubble__time" title="${BM.esc(fullStr)}">${timeStr}</span>
            </div>
          `}
          <div class="msg-bubble__box">
            ${replyHTML}
            ${titleHTML}
            <div class="msg-bubble__content">${contentHTML}</div>
          </div>
          <div class="msg-bubble__reactions" id="fluxReactions-${post.id}">
            ${_fluxReactionsHTML(post.id)}
          </div>
        </div>
      </div>
    `;
  }

  function _fluxReactionsHTML(postId) {
    const list    = _fluxReactionsByPost[postId] || [];
    const byEmoji = {};
    list.forEach(r => {
      const d = (byEmoji[r.emoji] ||= { count: 0, mine: false, names: [] });
      d.count++;
      d.names.push(r.user_name);
      if (BMAuth.user && r.user_id === BMAuth.user.id) d.mine = true;
    });

    const chips = Object.keys(byEmoji).map(emoji => {
      const d = byEmoji[emoji];
      return `
        <button type="button" class="msg-reaction-chip${d.mine ? ' msg-reaction-chip--mine' : ''}"
                data-post-id="${postId}" data-emoji="${emoji}" title="${BM.esc(d.names.join(', '))}">
          <span>${emoji}</span><span class="msg-reaction-chip__count">${d.count}</span>
        </button>`;
    }).join('');

    // reacting, replying, copying and deleting live in the menu of the message (right click, or a long press on a phone); only the reactions already given show here
    return chips;
  }

  function _wireFluxReactionEl(el) {
    if (!el) return;
    el.querySelectorAll('.msg-reaction-chip').forEach(btn => {
      btn.addEventListener('click', () => _fluxToggleReaction(btn.dataset.postId, btn.dataset.emoji));
    });
  }

  function _wireFluxMessageEl(bubbleEl) {
    _wireFluxReactionEl(bubbleEl.querySelector('.msg-bubble__reactions'));
    bubbleEl.querySelector('.msg-bubble__reply')?.addEventListener('click', function () {
      _fluxJumpToMessage(this.dataset.replyTo);
    });

    // right click on a computer
    bubbleEl.addEventListener('contextmenu', e => {
      e.preventDefault();
      if (Date.now() - _fluxLongPressAt < 900) return;         // a long press already opened it (Android also fires contextmenu)
      _fluxOpenMenu(bubbleEl, e.clientX, e.clientY);
    });

    // a long press on a phone or tablet
    let timer = null, sx = 0, sy = 0;
    const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
    bubbleEl.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || e.target.closest('.msg-reaction-chip, .msg-bubble__reply')) return;
      sx = e.clientX; sy = e.clientY;
      cancel();
      timer = setTimeout(() => {
        timer = null;
        _fluxLongPressAt = Date.now();
        if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) { /* ignore */ } }
        _fluxOpenMenu(bubbleEl, sx, sy);
      }, 460);
    });
    bubbleEl.addEventListener('pointermove', e => { if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => bubbleEl.addEventListener(t, cancel));
    // lifting the finger after the long press must not also tap a reaction or the quoted message under it
    bubbleEl.addEventListener('click', e => {
      if (Date.now() - _fluxLongPressAt < 700) { e.stopPropagation(); e.preventDefault(); }
    }, true);
  }

  /* ─── The menu of a message: Reply, React, Copy, Delete (only yours) ─────────────────────────────────────────────── */
  let _fluxLongPressAt = 0;
  let _fluxMenuEl = null, _fluxMenuOff = null;
  const MSG_MENU_ICO = {
    reply: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17l-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>',
    react: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="14" height="14" rx="3"/><path d="M4 16c-1.1 0-2-.9-2-2V5c0-1.7 1.3-3 3-3h9c1.1 0 2 .9 2 2"/></svg>'
  };

  function _fluxCloseMenu() {
    if (_fluxMenuEl) { _fluxMenuEl.remove(); _fluxMenuEl = null; }
    document.querySelectorAll('.msg-bubble--menu').forEach(b => b.classList.remove('msg-bubble--menu'));
    if (_fluxMenuOff) { _fluxMenuOff(); _fluxMenuOff = null; }
  }

  function _fluxPlaceMenu(menu, x, y) {
    const pad = 10;
    const w = menu.offsetWidth, h = menu.offsetHeight;
    let left = x, top = y;
    if (left + w > window.innerWidth - pad) left = x - w;               // not enough room at the right: open to the left of the pointer
    if (top + h > window.innerHeight - pad) top = y - h;                // and upwards when near the bottom
    menu.style.left = Math.max(pad, Math.min(left, window.innerWidth - w - pad)) + 'px';
    menu.style.top = Math.max(pad, Math.min(top, window.innerHeight - h - pad)) + 'px';
  }

  function _fluxMessageText(bubbleEl) {
    const sel = window.getSelection ? String(window.getSelection()) : '';
    const content = bubbleEl.querySelector('.msg-bubble__content');
    if (sel.trim() && content && window.getSelection().anchorNode && content.contains(window.getSelection().anchorNode)) return sel;
    return (content ? content.innerText : '').trim();
  }

  async function _fluxCopyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (err) { /* ignore */ }
      ta.remove();
    }
    BM.toast('Mesajul a fost copiat.', 'success');
  }

  function _fluxOpenMenu(bubbleEl, x, y) {
    _fluxCloseMenu();
    if (!bubbleEl.isConnected) return;
    const postId = bubbleEl.dataset.postId;
    const mine = !!BMAuth.user && bubbleEl.dataset.authorId === BMAuth.user.id;
    const text = _fluxMessageText(bubbleEl);

    const menu = document.createElement('div');
    menu.className = 'msg-menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = `
      <button type="button" class="msg-menu__item" role="menuitem" data-act="reply">${MSG_MENU_ICO.reply}<span>Răspunde</span></button>
      <button type="button" class="msg-menu__item" role="menuitem" data-act="react">${MSG_MENU_ICO.react}<span>Reacționează</span></button>
      <button type="button" class="msg-menu__item" role="menuitem" data-act="copy">${MSG_MENU_ICO.copy}<span>Copiază</span></button>
      ${mine ? `<span class="msg-menu__sep" role="separator"></span>
      <button type="button" class="msg-menu__item msg-menu__item--danger" role="menuitem" data-act="delete">${icon('trash-2', { size: 20 })}<span>Șterge</span></button>` : ''}`;
    document.body.appendChild(menu);
    _fluxMenuEl = menu;
    bubbleEl.classList.add('msg-bubble--menu');
    _fluxPlaceMenu(menu, x, y);
    menu.querySelector('.msg-menu__item')?.focus({ preventScroll: true });

    const showEmojis = () => {
      const mineReact = (_fluxReactionsByPost[postId] || []).find(r => r.user_id === BMAuth.user?.id);
      menu.classList.add('msg-menu--emojis');
      menu.innerHTML = `<div class="msg-menu__emojis" role="group" aria-label="Alege o reacție">${FLUX_REACTIONS.map(em =>
        `<button type="button" class="msg-menu__emoji${mineReact && mineReact.emoji === em ? ' is-on' : ''}" data-emoji="${em}" aria-label="${em}">${em}</button>`).join('')}</div>`;
      _fluxPlaceMenu(menu, x, y);
      menu.querySelector('.msg-menu__emoji')?.focus({ preventScroll: true });
    };

    menu.addEventListener('click', e => {
      const emoji = e.target.closest('.msg-menu__emoji');
      if (emoji) { _fluxCloseMenu(); _fluxToggleReaction(postId, emoji.dataset.emoji); return; }
      const item = e.target.closest('.msg-menu__item');
      if (!item) return;
      const act = item.dataset.act;
      if (act === 'react') { showEmojis(); return; }
      _fluxCloseMenu();
      if (act === 'reply') _fluxStartReply({ id: postId, author: bubbleEl.dataset.authorName || 'Mesaj', snippet: text.replace(/\s+/g, ' ').slice(0, 120) });
      else if (act === 'copy') _fluxCopyText(text);
      else if (act === 'delete' && mine) _fluxDeleteMessage(postId);
    });
    menu.addEventListener('keydown', e => {
      const items = [...menu.querySelectorAll('button')];
      const i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });

    // closes on anything else: a click elsewhere, Escape, scrolling, resizing
    const onDown = e => { if (!menu.contains(e.target)) _fluxCloseMenu(); };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); _fluxCloseMenu(); } };
    const onAway = () => _fluxCloseMenu();
    setTimeout(() => {
      if (_fluxMenuEl !== menu) return;
      document.addEventListener('pointerdown', onDown, true);
      document.addEventListener('contextmenu', onDown, true);
    }, 0);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onAway);
    window.addEventListener('scroll', onAway, true);
    _fluxMenuOff = () => {
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('contextmenu', onDown, true);
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('resize', onAway);
      window.removeEventListener('scroll', onAway, true);
    };
  }

  /* scroll to the message a reply points at and flash it */
  function _fluxJumpToMessage(postId) {
    const el = postId ? document.querySelector(`.msg-bubble[data-post-id="${postId}"]`) : null;
    if (!el) { BM.toast('Mesajul original nu mai este în listă.', 'info'); return; }
    el.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.classList.remove('msg-bubble--flash');
    void el.offsetWidth;
    el.classList.add('msg-bubble--flash');
    setTimeout(() => el.classList.remove('msg-bubble--flash'), 1800);
  }

  /* ─── The unsent message and the reply in progress survive a reload of the panel (switching to another browser tab and back rebuilds it) ─── */
  let _fluxReply = null;          // { id, author, snippet } while a reply is being written
  const _fluxDraftKey = () => 'bm_flux_draft_' + (classData ? classData.id : '') + '_' + (BMAuth.user ? BMAuth.user.id : '');
  function _fluxSaveDraft() {
    const input = document.getElementById('fluxComposerInput');
    const text = input ? input.value : '';
    try {
      if (!text.trim() && !_fluxReply) localStorage.removeItem(_fluxDraftKey());
      else localStorage.setItem(_fluxDraftKey(), JSON.stringify({ text, reply: _fluxReply, ts: Date.now() }));
    } catch (e) { /* storage may be blocked */ }
  }
  function _fluxLoadDraft() {
    try {
      const d = JSON.parse(localStorage.getItem(_fluxDraftKey()) || 'null');
      if (d && typeof d.text === 'string') return d;
    } catch (e) { /* ignore */ }
    return null;
  }
  function _fluxPaintReplyBar() {
    const bar = document.getElementById('fluxReplyBar');
    if (!bar) return;
    bar.hidden = !_fluxReply;
    if (!_fluxReply) { bar.innerHTML = ''; return; }
    bar.innerHTML = `
      <span class="msg-reply__ico">${MSG_MENU_ICO.reply}</span>
      <span class="msg-reply__txt"><b>Răspunzi lui ${BM.esc(_fluxReply.author)}</b><span>${BM.esc(_fluxReply.snippet)}</span></span>
      <button type="button" class="msg-reply__x" id="fluxReplyCancel" aria-label="Renunță la răspuns" title="Renunță la răspuns">${icon('x', { size: 14 })}</button>`;
    document.getElementById('fluxReplyCancel').onclick = () => { _fluxCancelReply(); document.getElementById('fluxComposerInput')?.focus(); };
  }
  function _fluxStartReply(r) {
    _fluxReply = r;
    _fluxPaintReplyBar();
    _fluxSaveDraft();
    const input = document.getElementById('fluxComposerInput');
    if (input) { input.focus({ preventScroll: false }); }
  }
  function _fluxCancelReply() {
    _fluxReply = null;
    _fluxPaintReplyBar();
    _fluxSaveDraft();
  }

  async function _fluxToggleReaction(postId, emoji) {
    if (!BMAuth.user) return;
    // One reaction per user per message — picking a different emoji swaps
    // it rather than stacking (see 20260909100000_message_reactions_single.sql).
    const mine = (_fluxReactionsByPost[postId] || []).find(r => r.user_id === BMAuth.user.id);
    try {
      if (mine && mine.emoji === emoji) {
        const { error } = await BMAuth.supabase.from('message_reactions').delete().eq('id', mine.id);
        if (error) throw error;
      } else {
        const { error } = await BMAuth.supabase.from('message_reactions')
          .upsert({ post_id: postId, user_id: BMAuth.user.id, user_name: BMAuth.displayName(), emoji },
                  { onConflict: 'post_id,user_id' });
        if (error) throw error;
      }
      await _fluxRefreshReactionsForPost(postId);
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    }
  }

  async function _fluxRefreshReactionsForPost(postId) {
    try {
      const { data, error } = await BMAuth.supabase
        .from('message_reactions')
        .select('id, post_id, user_id, user_name, emoji')
        .eq('post_id', postId);
      if (error) throw error;
      _fluxReactionsByPost[postId] = data || [];
      const el = document.getElementById('fluxReactions-' + postId);
      if (el) {
        el.innerHTML = _fluxReactionsHTML(postId);
        _wireFluxReactionEl(el);
      }
    } catch (e) {
      console.warn('[flux] reactions refresh error:', e);
    }
  }

  async function _fluxDeleteMessage(postId) {
    const ok = await showConfirmDialog({
      icon:        icon('trash-2', { size: 48, className: 'icon--error' }),
      title:       'Ștergi mesajul?',
      message:     'Mesajul va fi șters definitiv.',
      confirmText: 'Șterge'
    });
    if (!ok) return;

    try {
      const { error } = await BMAuth.supabase.from('class_posts').delete().eq('id', postId);
      if (error) throw error;
      document.querySelector(`.msg-bubble[data-post-id="${postId}"]`)?.remove();
      const list = document.getElementById('fluxList');
      if (list && !list.querySelector('.msg-bubble')) list.innerHTML = _fluxEmptyHTML();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    }
  }

  /* ─── Composer ───────────────────────────────────────────────────── */
  function _wireFluxComposer() {
    const form  = document.getElementById('fluxComposerForm');
    const input = document.getElementById('fluxComposerInput');
    const btn   = document.getElementById('fluxSendBtn');
    if (!form || !input || !btn) return;

    const autoGrow = () => {
      input.style.height = 'auto';
      input.style.overflowY = input.scrollHeight > 140 ? 'auto' : 'hidden';
      input.style.height = Math.min(input.scrollHeight, 140) + 'px';
      btn.disabled = !input.value.trim();
    };
    input.addEventListener('input', () => { autoGrow(); _fluxBroadcastTyping(); _fluxSaveDraft(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
      else if (e.key === 'Escape' && _fluxReply) { e.preventDefault(); e.stopPropagation(); _fluxCancelReply(); }
    });
    form.addEventListener('submit', e => { e.preventDefault(); _fluxSendMessage(); });

    // what was typed but not sent (and the reply in progress) comes back after the panel is rebuilt or the page reloaded
    const draft = _fluxLoadDraft();
    if (draft) {
      if (!input.value) input.value = draft.text;
      if (draft.reply && draft.reply.id && !_fluxReply) _fluxReply = draft.reply;
    }
    _fluxPaintReplyBar();
    autoGrow();
  }

  async function _fluxSendMessage() {
    const input = document.getElementById('fluxComposerInput');
    const btn   = document.getElementById('fluxSendBtn');
    const content = input?.value.trim();
    if (!content) return;

    btn.disabled = true;
    input.disabled = true;
    try {
      const row = {
        class_id:          classData.id,
        author_id:         BMAuth.user.id,
        author_name:       BMAuth.displayName(),
        author_avatar_url: BMAuth.avatarUrl() || null,
        title:             null,
        content
      };
      let replyDropped = false;
      let res;
      if (_fluxReply) {
        res = await BMAuth.supabase.from('class_posts')
          .insert(Object.assign({}, row, { reply_to: _fluxReply.id, reply_author: _fluxReply.author, reply_snippet: _fluxReply.snippet }))
          .select().single();
        // the reply columns come with a migration: until it is run the message still goes out, only without the link to the original
        if (res.error && /reply_/i.test(res.error.message || '')) {
          replyDropped = true;
          res = await BMAuth.supabase.from('class_posts').insert(row).select().single();
        }
      } else {
        res = await BMAuth.supabase.from('class_posts').insert(row).select().single();
      }
      const { data, error } = res;
      if (error) throw error;
      if (replyDropped) BM.toast('Mesajul a fost trimis, dar răspunsul nu se poate lega încă de mesajul original.', 'info');

      input.value = '';
      input.style.height = 'auto';
      _fluxReply = null;
      _fluxPaintReplyBar();
      try { localStorage.removeItem(_fluxDraftKey()); } catch (e) { /* ignore */ }
      BMPush?.sendClassPush(classData.id, 'message', { snippet: content.slice(0, 80) });

      // Realtime normally appends the bubble in well under a second — this
      // is only a safety net for the "channel silently stopped delivering"
      // failure mode this codebase has hit before (see the class_members
      // publication incident, 20260904140000).
      const insertedId = data.id;
      setTimeout(() => {
        if (activeTab === 'flux' && !document.querySelector(`.msg-bubble[data-post-id="${insertedId}"]`)) {
          loadFluxTab();
        }
      }, 1500);
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    } finally {
      input.disabled = false;
      input.focus();
      btn.disabled = !input.value.trim();
    }
  }

  /* ─── Scroll handling ────────────────────────────────────────────── */
  function _fluxIsNearBottom(list) {
    return list.scrollHeight - list.scrollTop - list.clientHeight < 80;
  }

  function _fluxScrollToBottom(smooth) {
    const list = document.getElementById('fluxList');
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    document.getElementById('fluxJumpBtn')?.setAttribute('hidden', '');
  }

  function _fluxOnListScroll(e) {
    if (_fluxIsNearBottom(e.target)) document.getElementById('fluxJumpBtn')?.setAttribute('hidden', '');
  }

  /* ─── Realtime: incremental message insert/delete ───────────────── */
  function _handleFluxPostChange(e) {
    if (activeTab !== 'flux') return;
    const list = document.getElementById('fluxList');
    if (!list) return;

    if (e.eventType === 'INSERT') {
      if (document.querySelector(`.msg-bubble[data-post-id="${e.new.id}"]`)) return;
      list.querySelector('.flux-empty')?.remove();

      const prevBubble = list.querySelector('.msg-bubble:last-child');
      const grouped = !!prevBubble
        && prevBubble.dataset.authorId === e.new.author_id
        && (new Date(e.new.created_at) - new Date(prevBubble.dataset.createdAt)) < 5 * 60 * 1000;
      const wasNearBottom = _fluxIsNearBottom(list);

      const wrapper = document.createElement('div');
      wrapper.innerHTML = _fluxMessageHTML(e.new, grouped);
      const bubble = wrapper.firstElementChild;
      list.appendChild(bubble);
      _wireFluxMessageEl(bubble);

      if (wasNearBottom || e.new.author_id === BMAuth.user?.id) {
        _fluxScrollToBottom(true);
      } else {
        document.getElementById('fluxJumpBtn')?.removeAttribute('hidden');
      }
    } else if (e.eventType === 'DELETE') {
      document.querySelector(`.msg-bubble[data-post-id="${e.old.id}"]`)?.remove();
      if (!list.querySelector('.msg-bubble')) list.innerHTML = _fluxEmptyHTML();
    }
  }

  /* ─── Typing indicator (ephemeral broadcast, never persisted) ────── */
  function _fluxBroadcastTyping() {
    if (!_realtimeChannel || !BMAuth.user) return;
    const now = Date.now();
    if (now - _fluxTypingSentAt < 2000) return;
    _fluxTypingSentAt = now;
    _realtimeChannel.send({
      type: 'broadcast', event: 'flux-typing',
      payload: { user_id: BMAuth.user.id, name: BMAuth.displayName() }
    });
  }

  function _fluxRegisterTyping(userId, name) {
    const existing = _fluxTypingUsers.get(userId);
    if (existing) clearTimeout(existing.timer);
    const timer = setTimeout(() => { _fluxTypingUsers.delete(userId); _renderFluxTyping(); }, 3000);
    _fluxTypingUsers.set(userId, { name, timer });
    _renderFluxTyping();
  }

  function _renderFluxTyping() {
    const el = document.getElementById('fluxTypingIndicator');
    if (!el) return;
    const names = [..._fluxTypingUsers.values()].map(v => v.name);
    if (names.length === 0) { el.hidden = true; el.textContent = ''; return; }
    el.hidden = false;
    if (names.length === 1) el.textContent = `${names[0]} scrie…`;
    else if (names.length === 2) el.textContent = `${names[0]} și ${names[1]} scriu…`;
    else el.textContent = `${names[0]} și încă ${names.length - 1} scriu…`;
  }

  /* ═══════════════════════════════════════════════════════════════
     TEME TAB
  ═══════════════════════════════════════════════════════════════ */

  const WZ_TYPES = [
    { id: 'text',      icon: crIco('tip-text', 52), label: 'Text',           desc: 'Instrucțiuni, explicații' },
    { id: 'pdf',       icon: crIco('tip-pdf', 52),      label: 'PDF / Document',  desc: 'Fișă, manual, referat' },
    { id: 'image',     icon: crIco('tip-imagini', 52),     label: 'Imagini',         desc: 'Poze, scheme, diagrame' },
    { id: 'link',      icon: crIco('profile/link', 52),      label: 'Link extern',     desc: 'Site, articol, resursă' },
    { id: 'exercise',  icon: crIco('admin/culegeri', 52),   label: 'Exerciții',       desc: 'Din culegere, doar enunț' },
    { id: 'ai_import', icon: crIco('tip-ai', 52),       label: 'Import AI',       desc: 'Din poză sau PDF', soon: true },
  ];

  async function loadTemeTab() {
    const container = document.getElementById('temeFeed');
    if (!container) return;

    const isTeacher = BMAuth.role === 'profesor';
    let assignments = [];

    try {
      let query = BMAuth.supabase
        .from('assignments')
        .select('*')
        .eq('class_id', classData.id)
        .order('created_at', { ascending: false });
      /* Draft = vizibil doar profesorului care a creat-o; elevii nu trebuie
         să vadă niciodată o temă nefinalizată. Un rând fără visibility
         (NULL — teme mai vechi decât coloana) e tratat ca publicat, nu
         ascuns implicit. */
      if (!isTeacher) query = query.or('visibility.eq.published,visibility.is.null');
      const { data, error } = await query;
      if (error) throw error;
      assignments = data || [];

      if (assignments.length > 0) {
        const ids = assignments.map(a => a.id);
        const { data: blocksData } = await BMAuth.supabase
          .from('assignment_blocks')
          .select('*')
          .in('assignment_id', ids)
          .order('position', { ascending: true });

        const blocksMap = {};
        (blocksData || []).forEach(b => {
          if (!blocksMap[b.assignment_id]) blocksMap[b.assignment_id] = [];
          blocksMap[b.assignment_id].push(b);
        });
        assignments.forEach(a => { a._blocks = blocksMap[a.id] || []; });

        /* Fetch submission info pentru indicatorul de pe card */
        if (isTeacher) {
          const [{ data: subRows }, { count: memberCount }] = await Promise.all([
            BMAuth.supabase
              .from('homework_submissions')
              .select('assignment_id')
              .in('assignment_id', ids),
            BMAuth.supabase
              .from('class_members')
              .select('*', { count: 'exact', head: true })
              .eq('class_id', classData.id)
          ]);
          const countMap = {};
          (subRows || []).forEach(s => {
            countMap[s.assignment_id] = (countMap[s.assignment_id] || 0) + 1;
          });
          assignments.forEach(a => {
            a._subInfo = { count: countMap[a.id] || 0, total: memberCount || 0 };
          });
        } else {
          const { data: mySubs } = await BMAuth.supabase
            .from('homework_submissions')
            .select('assignment_id, grade, grade_confirmed')
            .eq('student_id', BMAuth.user.id)
            .in('assignment_id', ids);
          const subMap = {};
          (mySubs || []).forEach(s => { subMap[s.assignment_id] = s; });
          assignments.forEach(a => { a._subInfo = subMap[a.id] || null; });
        }
      }
    } catch (e) {
      container.innerHTML = `
        <div class="teme-empty">
          <div class="teme-empty__icon">${icon('triangle-alert', { size: 48, className: 'icon--warning' })}</div>
          <h3>Eroare la încărcare</h3>
          <p>${BM.esc(e.message)}</p>
        </div>`;
      return;
    }

    temeCache = assignments;

    const _ts = BM.CatalogStats.assignmentStats(assignments);
    const _temeSub = assignments.length === 0 ? 'Nicio temă încă'
      : `${_ts.total} ${_ts.total === 1 ? 'temă' : 'teme'}${_ts.active ? ` · ${_ts.active} ${_ts.active === 1 ? 'activă' : 'active'}` : ''}${_ts.overdue ? ` · ${_ts.overdue} ${_ts.overdue === 1 ? 'expirată' : 'expirate'}` : ''}`;
    container.innerHTML = `
      <div class="cr-bar">
        ${crIco('teme', 44)}
        <div class="cr-bar__txt">
          <h2 class="cr-bar__title">Teme</h2>
          <p class="cr-bar__sub">${_temeSub}</p>
        </div>
        ${isTeacher ? `
        <div class="teme-toolbar">
          <button class="btn btn--primary" id="newAssignmentBtn">${crIco('plus', 24)} Temă Nouă</button>
        </div>
        ` : ''}
      </div>
      <div class="teme-list${assignments.length === 0 ? ' teme-list--empty' : ''}" id="temeList">
        ${assignments.length === 0
          ? temeEmpty(isTeacher)
          : assignments.map(a => assignmentCard(a, a._blocks || [], isTeacher)).join('')}
      </div>
    `;

    document.getElementById('newAssignmentBtn')
      ?.addEventListener('click', () => openAssignmentWizard());

    container.querySelectorAll('.teme-assignment__edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const a = temeCache.find(x => x.id === btn.dataset.id);
        if (a) openAssignmentWizard(a);
      });
    });

    container.querySelectorAll('.teme-assignment__delete').forEach(btn => {
      btn.addEventListener('click', () =>
        deleteAssignment(btn.dataset.id, btn.dataset.title));
    });

    container.querySelectorAll('.teme-assignment__archive').forEach(btn => {
      btn.addEventListener('click', () =>
        archiveAssignment(btn.dataset.id, btn.dataset.title));
    });

    container.querySelectorAll('.teme-assignment__publish').forEach(btn => {
      btn.addEventListener('click', () =>
        publishAssignment(btn.dataset.id, btn.dataset.title));
    });

    container.querySelector('#temeList')?.addEventListener('click', e => {
      if (e.target.closest('.teme-assignment__actions')) return;
      const card = e.target.closest('.teme-assignment--clickable');
      if (!card) return;
      const a = temeCache.find(x => x.id === card.dataset.id);
      if (a) openAssignmentView(a, a._blocks || []);
    });

    const sidebar = document.getElementById('temeSidebar');
    if (sidebar) sidebar.innerHTML = renderTemeSidebar(assignments);
  }

  /* "nothing here yet" told by the owl: it sits on the page (no card), a speech bubble says the message, a small icon of the thing floats beside it */
  function _owlEmpty(kind, title, text, look, small) {
    return `
      <div class="cr-owlempty cr-owlempty--${kind}${small ? ' cr-owlempty--sm' : ''}" role="status">
        <div class="cr-owlempty__say">
          <b>${BM.esc(title)}</b>
          <span>${BM.esc(text)}</span>
        </div>
        <div class="cr-owlempty__stage">
          <span class="cr-owlempty__float cr-owlempty__float--a">${crIco({ sim: 'simulari', teme: 'teme', elevi: 'admin/elevi', bank: 'admin/culegeri' }[kind] || 'teme', 46)}</span>
          <span class="cr-owlempty__spark cr-owlempty__spark--a" aria-hidden="true"></span>
          <span class="cr-owlempty__spark cr-owlempty__spark--b" aria-hidden="true"></span>
          <span class="cr-owlempty__owl"><span class="owl" data-owl="idle" data-owl-look="${look}" aria-hidden="true"></span></span>
          <span class="cr-owlempty__ground" aria-hidden="true"></span>
        </div>
      </div>`;
  }

  function temeEmpty(isTeacher) {
    return _owlEmpty('teme',
      isTeacher ? 'Nicio temă creată' : 'Nicio temă disponibilă',
      isTeacher ? 'Adaugă prima temă pentru elevii din clasă.' : 'Profesorul nu a adăugat nicio temă încă.',
      'pencil');
  }

  function dueBadge(dueDateStr) {
    const [y, m, d] = dueDateStr.split('-').map(Number);
    const due  = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((due - today) / (1000 * 60 * 60 * 24));

    if (diff < 0)  return { text: 'Expirat',        cls: 'overdue' };
    if (diff === 0) return { text: 'Azi',            cls: 'urgent'  };
    if (diff === 1) return { text: 'Mâine',          cls: 'urgent'  };
    if (diff <= 3)  return { text: diff + ' zile',   cls: 'soon'    };
    return               { text: diff + ' zile',   cls: 'ok'      };
  }

  function assignmentCard(a, blocks, isTeacher) {
    const badge = dueBadge(a.due_date);
    const [y, m, d] = a.due_date.split('-').map(Number);
    const formattedRaw = new Date(y, m - 1, d).toLocaleDateString('ro-RO', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    const formatted = formattedRaw.charAt(0).toUpperCase() + formattedRaw.slice(1);

    const typeIconMap = {
      text:       icon('file-text', { size: 16 }),
      pdf:        icon('file', { size: 16 }),
      document:   icon('file', { size: 16 }),
      image:      icon('image', { size: 16 }),
      video:      icon('video', { size: 16 }),
      link:       icon('link', { size: 16 }),
      exercise:   icon('library', { size: 16 }),
      ai_import:  icon('bot', { size: 16 }),
      file:       icon('folder', { size: 16 })
    };
    const blockChips = blocks.map(b => {
      const blockIcon = typeIconMap[b.type] || icon('pin', { size: 16 });
      let label;
      if (['pdf', 'image', 'file', 'document'].includes(b.type)) {
        const items = b.data?.items || [];
        if (items.length === 1) {
          label = items[0].filename;
        } else if (items.length > 1) {
          label = `${items[0].filename} +${items.length - 1}`;
        } else {
          label = (WZ_TYPES.find(t => t.id === b.type) || { label: b.type }).label;
        }
      } else if (b.type === 'link') {
        label = b.data?.title || b.data?.url || 'Link extern';
      } else {
        label = (WZ_TYPES.find(t => t.id === b.type) || { label: b.type }).label;
      }
      return `<span class="teme-block-chip" title="${BM.esc(label)}">${blockIcon} ${BM.esc(label)}</span>`;
    }).join('');

    const desc = a.archived_at ? '' : (a.instructions || a.description || '');

    const typeIcon = typeIconMap[blocks[0]?.type] || icon('clipboard-list', { size: 16 });

    const pointerIcon = icon('pointer', { size: 16 });
    let ctaLabel = `${pointerIcon} Apasă pentru exerciții și încărcarea rezolvării`;
    if (a.archived_at) {
      ctaLabel = `${pointerIcon} Apasă pentru detalii și notă`;
    } else if (a._subInfo?.grade_confirmed) {
      ctaLabel = `${pointerIcon} Apasă pentru a vedea nota și comentariul`;
    } else if (a._subInfo) {
      ctaLabel = `${pointerIcon} Apasă pentru a vedea tema trimisă`;
    }

    return `
      <div class="teme-assignment teme-assignment--${badge.cls} teme-assignment--clickable"
           data-id="${a.id}">
        <div class="teme-assignment__main">
          <div class="teme-assignment__top">
            ${crIco('teme', 34)}
            <h3 class="teme-assignment__title">${BM.esc(a.title)}</h3>
            ${isTeacher && a.visibility === 'draft' ? `<span class="teme-draft-badge" title="Vizibilă doar ție, elevii nu o văd până o publici">${icon('eye-off', { size: 16 })} Draft</span>` : ''}
            <span class="teme-assignment__type-icon">${typeIcon}</span>
          </div>
          ${!a.archived_at && blockChips ? `<div class="teme-assignment__chips">${blockChips}</div>` : ''}
          ${desc ? `<p class="teme-assignment__desc">${BM.esc(desc).replace(/\n/g, '<br>')}</p>` : ''}
        </div>
        <div class="teme-assignment__footer teme-assignment__footer--${badge.cls}">
          <div class="teme-assignment__footer-left">
            <span class="teme-assignment__due teme-assignment__due--${badge.cls}">${icon('clock', { size: 16 })} ${badge.text}</span>
            <span class="teme-assignment__date">${icon('calendar', { size: 16 })} ${formatted}</span>
            ${isTeacher
              ? `<span class="teme-sub-counter">${icon('upload', { size: 16 })} ${a._subInfo?.count ?? 0}/${a._subInfo?.total ?? 0} predate</span>`
              : a._subInfo
                ? a._subInfo.grade_confirmed
                  ? `<span class="teme-sub-badge teme-sub-badge--graded" data-sub-badge="${a.id}">${icon('star', { size: 16 })} Notă: ${a._subInfo.grade}</span>`
                  : `<span class="teme-sub-badge teme-sub-badge--done" data-sub-badge="${a.id}">${icon('circle-check', { size: 16 })} Predată</span>`
                : `<span class="teme-sub-badge teme-sub-badge--none" data-sub-badge="${a.id}">${icon('upload', { size: 16 })} Nepredată</span>`
            }
          </div>
          ${isTeacher ? (a.archived_at ? `
            <div class="teme-assignment__actions">
              <span class="teme-assignment__archived-label" title="Fișierele au fost șterse, notele rămân în catalog">${icon('archive', { size: 16 })} Arhivată, doar note</span>
            </div>
          ` : `
            <div class="teme-assignment__actions">
              ${badge.cls === 'overdue' ? `
                <button class="teme-assignment__archive" data-id="${a.id}"
                        data-title="${BM.esc(a.title)}" title="Arhivează (șterge fișierele, păstrează notele)">${icon('archive', { size: 16 })} Arhivează</button>
              ` : ''}
              ${a.visibility === 'draft' ? `
                <button class="teme-assignment__publish" data-id="${a.id}"
                        data-title="${BM.esc(a.title)}" title="Publică tema, o face vizibilă elevilor">${icon('eye', { size: 16 })} Publică</button>
              ` : ''}
              <button class="teme-assignment__edit" data-id="${a.id}" title="Editează">${icon('pencil', { size: 16 })}</button>
              <button class="teme-assignment__delete" data-id="${a.id}"
                      data-title="${BM.esc(a.title)}" title="Șterge">${icon('x', { size: 16 })}</button>
            </div>
          `) : ''}
        </div>
        ${!isTeacher ? `<div class="teme-assignment__cta">${ctaLabel}</div>` : ''}
      </div>
    `;
  }

  /* ─── Sidebar renderers ─────────────────────────────────────────── */
  // The static class-info card (materie, orar, clasă, mărime grupă, nivel) —
  // no per-visit data behind it beyond classData itself, so both the Flux
  // sidebar and the Sumar tab's sidebar render the exact same card from this
  // one function instead of keeping two copies that could drift apart.
  function _renderClassInfoCard() {
    const nameParts = classData.name.split(' · ');
    const subject   = nameParts[0];
    const schedule  = nameParts.slice(1).join(' · ');

    const subjectIcons = {
      'matematică':     icon('sigma', { size: 32 }),
      'fizică':         icon('atom', { size: 32 }),
      'chimie':         icon('flask-conical', { size: 32 }),
      'biologie':       icon('leaf', { size: 32 }),
      'informatică':    icon('monitor', { size: 32 }),
      'istorie':        icon('scroll', { size: 32 }),
      'geografie':      icon('globe', { size: 32 }),
      'limba română':   icon('book-open', { size: 32 }),
      'română':         icon('book-open', { size: 32 }),
      'limba engleză':  icon('languages', { size: 32 }),
      'engleză':        icon('languages', { size: 32 }),
      'franceză':       icon('languages', { size: 32 })
    };
    // Matematică has its own illustrated icon; the other subjects keep the line icons
    const isMath = /^matematic/i.test(subject.trim());
    const subjectIcon = isMath ? crIco('matematica', 52) : (subjectIcons[subject.toLowerCase()] || icon('library', { size: 32 }));

    // No text qualifier ("Foarte bun"/"Slab" etc) on the badge — only the
    // numeric range is shown, so a student never sees a value-judgement
    // word about their own group. Color still carries the same tiering.
    const mathLevelMap = {
      '9-10': { cls: 'cd-level--green' },
      '8-9':  { cls: 'cd-level--green' },
      '7-8':  { cls: 'cd-level--blue'  },
      '6-7':  { cls: 'cd-level--amber' },
      '5-6':  { cls: 'cd-level--red'   },
      '4-5':  { cls: 'cd-level--red'   },
      'Repetat': { cls: 'cd-level--grey' },
    };
    const lvl      = classData.math_level ? mathLevelMap[classData.math_level] : null;
    // a class made from a register group takes its level from the register (cell A6 of the group's tab) at every read: a level typed here would be overwritten, so it is only shown
    const fromRegister = !!classData.reg_group_id;
    const maxEl    = classData.max_students;
    const grade    = classData.school_grade;

    // Always rendered now (not conditioned on maxEl/grade/lvl existing) —
    // Nivel needs to stay reachable/clickable even for an edge-case class
    // predating the max_students/school_grade columns, since it's the one
    // field here you can actually change after creation.
    const detailsHTML = `
      <div class="cd-info-card__details">
        ${grade ? `
        <div class="cd-info-card__detail">
          <span class="cd-info-card__detail-icon">${crIco('roles/elev', 34)}</span>
          <span class="cd-info-card__detail-lbl">Clasa</span>
          <span class="cd-info-card__detail-val">${BM.esc(grade)}</span>
        </div>` : ''}
        ${maxEl ? `
        <div class="cd-info-card__detail">
          <span class="cd-info-card__detail-icon">${crIco('marime', 34)}</span>
          <span class="cd-info-card__detail-lbl">Mărime grupă</span>
          <span class="cd-info-card__detail-val">${maxEl === 1 ? 'Individual' : `${maxEl} elevi`}</span>
        </div>` : ''}
        ${classData.lesson_type ? `
        <div class="cd-info-card__detail">
          <span class="cd-info-card__detail-icon">${crIco('format', 34)}</span>
          <span class="cd-info-card__detail-lbl">Format</span>
          <span class="cd-info-card__detail-val">${classData.lesson_type === 'online' ? 'Online' : 'Offline'}</span>
        </div>` : ''}
        <div class="cd-info-card__detail${fromRegister ? '' : ' cd-info-card__detail--clickable'}"${fromRegister ? ' title="Nivelul grupei se schimbă în registru"' : ' id="nivelDetailRow" title="Click pentru a schimba nivelul grupei"'}>
          <span class="cd-info-card__detail-icon">${crIco('nivel', 34)}</span>
          <span class="cd-info-card__detail-lbl">Nivel</span>
          ${lvl
            ? `<span class="cd-level-badge ${lvl.cls}">${BM.esc(classData.math_level)}</span>`
            : `<span class="cd-info-card__detail-val cd-info-card__detail-val--muted">${fromRegister ? 'Nealeasă' : 'Setează'}</span>`}
        </div>
      </div>`;

    return `
      <div class="cd-info-card">
        <div class="cd-info-card__strip"></div>
        <div class="cd-info-card__inner">
          <div class="cd-info-card__main${isMath ? ' cd-info-card__main--pic' : ''}">
            <div class="cd-info-card__icon">${subjectIcon}</div>
            <div class="cd-info-card__subject">${BM.esc(subject)}</div>
            ${schedule ? `<div class="cd-info-card__schedule">${crIco('orar', 22)} ${BM.esc(schedule)}</div>` : ''}
          </div>
          ${detailsHTML}
        </div>
      </div>
    `;
  }

  // Nivel matematică is the one field on this card a teacher legitimately
  // needs to revisit — a group's level moves up over time — so unlike the
  // rest of class creation (materie, ziua, ora, etc.) this gets its own
  // small always-available editor instead of requiring the class be
  // recreated.
  function openNivelModal() {
    document.getElementById('nivelModal')?.remove();
    const levels = ['9-10', '8-9', '7-8', '6-7', '5-6', '4-5', 'Repetat'];       // the levels of the registers
    const current = classData.math_level;

    const modal = document.createElement('div');
    modal.id = 'nivelModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog">
        <div class="classes-modal__head">
          <h3>${crIco('nivel', 34)} Nivel matematică</h3>
          <button class="icon-btn cd-x" id="nivelCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body">
          <p class="wz-subtitle">Nivelul grupei se poate schimba în timp, actualizează-l oricând nu mai reflectă realitatea.</p>
          <div class="cls-day-picker" id="nivelPicker">
            ${levels.map(l => `<button type="button" class="cls-day-chip${l === current ? ' cls-day-chip--sel' : ''}" data-level="${l}"><span>${l}</span></button>`).join('')}
          </div>
        </div>
        <div class="classes-modal__foot">
          <button class="btn btn--surface" id="nivelCancelBtn">Anulează</button>
          <button class="btn btn--primary" id="nivelSaveBtn">Salvează</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const close = () => {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
    modal.querySelector('.classes-modal__backdrop').onclick = close;
    modal.querySelector('#nivelCloseBtn').onclick = close;
    modal.querySelector('#nivelCancelBtn').onclick = close;

    // Click-to-toggle, same as the create form's Tip lecție picker — clicking
    // the already-selected level clears it back to "no level set".
    modal.querySelectorAll('#nivelPicker .cls-day-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const already = chip.classList.contains('cls-day-chip--sel');
        modal.querySelectorAll('#nivelPicker .cls-day-chip--sel').forEach(c => c.classList.remove('cls-day-chip--sel'));
        if (!already) chip.classList.add('cls-day-chip--sel');
      });
    });

    modal.querySelector('#nivelSaveBtn').onclick = async () => {
      const selected = modal.querySelector('#nivelPicker .cls-day-chip--sel')?.dataset.level || null;
      const btn = modal.querySelector('#nivelSaveBtn');
      btn.disabled = true; btn.textContent = 'Se salvează…';
      try {
        // .select() + a row-count check, not just `if (error)` — an UPDATE
        // whose WHERE/RLS filter matches nothing is NOT an error to
        // Postgrest (200, empty result), so without this a permissions gap
        // would show a false "saved" toast while silently writing nothing.
        const { data, error } = await BMAuth.supabase.from('classes')
          .update({ math_level: selected }).eq('id', classData.id).eq('teacher_id', BMAuth.user.id)
          .select('id');
        if (error) throw error;
        if (!data || data.length === 0) throw new Error('Nu s-a putut actualiza clasa (permisiune lipsă?).');
        classData.math_level = selected;
        BM.toast('Nivelul a fost actualizat.', 'success');
        close();
        _paintSumarSidebar();
      } catch (e) {
        BM.toast('Eroare: ' + e.message, 'error');
        btn.disabled = false; btn.textContent = 'Salvează';
      }
    };
  }

  /* The notifications of the class (messages, homework, simulations): one key in the header, on every tab. It shows whether they are on and opens the dialog
     that turns them on or off. A student is asked once, the first time the class opens on this device (js/push.js); a teacher is never asked. */
  async function _refreshNotifBtn() {
    const b = document.getElementById('cdNotifBtn');
    if (!b) return;
    const ok = ('Notification' in window) && ('serviceWorker' in navigator) && ('PushManager' in window);
    b.hidden = !ok;
    if (!ok) return;
    const on = !!(await window.BMPush?.isSubscribed());
    b.classList.toggle('is-on', on);
  }
  let _notifWired = false;
  function _initNotifications() {
    const b = document.getElementById('cdNotifBtn');
    if (b) b.onclick = () => cdOpenNotifInfo(classData.id);
    _refreshNotifBtn();
    if (!_notifWired) { _notifWired = true; document.addEventListener('bmpush:changed', _refreshNotifBtn); }
    window.BMPush?.init(classData.id, { prompt: BMAuth.role !== 'profesor' });
  }

  /* The notifications of the class: what you get, and one switch. The switch acts at once (it asks the browser for permission when it is turned on). */
  window.cdOpenNotifInfo = async function (classId) {
    document.getElementById('notifInfoModal')?.remove();
    const blocked = ('Notification' in window) && Notification.permission === 'denied';
    const subscribed = !!(await window.BMPush?.isSubscribed());

    const modal = document.createElement('div');
    modal.id = 'notifInfoModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="notifInfoT">
        <div class="classes-modal__head">
          <h3 id="notifInfoT"><img class="cd-keyico cd-keyico--head" src="assets/images/class/notificari.svg" alt="" width="30" height="30"> Notificări pentru această clasă</h3>
          <button class="icon-btn cd-x" id="notifInfoCloseBtn" title="Închide" aria-label="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body">
          <ul class="notif-info__list">
            <li>${crIco('mesaje', 22)} un mesaj nou în clasă</li>
            <li>${crIco('teme', 22)} o temă nouă</li>
            <li>${crIco('simulari', 22)} o simulare programată sau pornită</li>
          </ul>
          <label class="wz-toggle notif-sw${blocked ? ' is-blocked' : ''}">
            <input type="checkbox" id="notifInfoSwitch" ${subscribed ? 'checked' : ''} ${blocked ? 'disabled' : ''}>
            <span class="wz-toggle__track"><span class="wz-toggle__thumb"></span></span>
            <span class="notif-sw__t">Notificări pe acest dispozitiv</span>
          </label>
          ${blocked ? `<p class="notif-info__p notif-info__p--warn">${icon('triangle-alert', { size: 16, className: 'icon--warning' })} Browserul blochează notificările pentru acest site. Permite-le din setările browserului (iconița de lângă bara de adrese).</p>` : ''}
        </div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => { modal.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    modal.querySelector('.classes-modal__backdrop').onclick = close;
    modal.querySelector('#notifInfoCloseBtn').onclick = close;
    const sw = modal.querySelector('#notifInfoSwitch');
    sw.onchange = async () => {
      const want = sw.checked;
      sw.disabled = true;
      try {
        if (want) await window.BMPush?.resubscribe(classId);
        else {
          const ok = await window.BMPush?.unsubscribe(classId);
          BM.toast(ok ? 'Notificările au fost dezactivate.' : 'Eroare la dezactivare.', ok ? 'info' : 'error');
        }
      } catch (e) { /* the real state is read below */ }
      sw.checked = !!(await window.BMPush?.isSubscribed());      // what really happened (the browser may have refused)
      sw.disabled = ('Notification' in window) && Notification.permission === 'denied';
      _refreshNotifBtn();
    };
  };

  function renderTemeSidebar(assignments) {
    const { total, active, overdue, upcoming } = BM.CatalogStats.assignmentStats(assignments);
    const next3 = upcoming.slice(0, 3);

    return `
      <div class="cd-sidebar-widget">
        <div class="cd-sidebar-widget__title">Rezumat Teme</div>
        <div class="cd-sidebar-stat">
          <span class="cd-sidebar-stat__icon">${crIco('teme', 22)}</span>
          <span>${total} ${total === 1 ? 'temă' : 'teme'} total</span>
        </div>
        ${active > 0 ? `
          <div class="cd-sidebar-stat">
            <span class="cd-sidebar-stat__dot cd-sidebar-stat__dot--ok"></span>
            <span>${active} active</span>
          </div>
        ` : ''}
        ${overdue > 0 ? `
          <div class="cd-sidebar-stat">
            <span class="cd-sidebar-stat__dot cd-sidebar-stat__dot--overdue"></span>
            <span>${overdue} expirate</span>
          </div>
        ` : ''}
        ${total === 0 ? `
          <div class="cd-sidebar-stat" style="opacity:0.6">
            <span class="cd-sidebar-stat__icon">-</span>
            <span>Nicio temă adăugată</span>
          </div>
        ` : ''}
      </div>

      ${next3.length > 0 ? `
        <div class="cd-sidebar-widget">
          <div class="cd-sidebar-widget__title">Termene Apropiate</div>
          ${next3.map(a => {
            const badge = dueBadge(a.due_date);
            return `
              <div class="cd-sidebar-deadline">
                <span class="cd-sidebar-deadline__title">${BM.esc(a.title)}</span>
                <span class="teme-assignment__due teme-assignment__due--${badge.cls}"
                      style="font-size:0.72rem;padding:2px 8px">◷ ${badge.text}</span>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}
    `;
  }

  /* ═══════════════════════════════════════════════════════════════
     MEMBRI TAB — electronic gradebook catalog
  ═══════════════════════════════════════════════════════════════ */

  function _catalogInitials(name) {
    const parts = (name || '').split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return (name || '?').slice(0, 2).toUpperCase();
  }

  // Shared red/amber/green tiering for any displayed grade value (single
  // grade cells, per-student Medie, per-column Medie clasă) — delegates to
  // js/catalog-stats.js, the single source of truth also used by Sumar,
  // so the three tiers (and their thresholds) can't drift apart between them.
  function _catalogGradeTier(g) {
    return BM.CatalogStats.gradeTier(g);
  }

  async function loadMembriTab() {
    const content = document.getElementById('cdContent');
    if (!content) return;

    const isTeacher = BMAuth.role === 'profesor';

    // Settle any simulation whose time limit has already elapsed before
    // reading grades. A pg_cron job (see the "expiry_sweep_cron" migration)
    // already does this every minute regardless of any page being open —
    // this call is just a defensive fallback in case that job isn't
    // available on this Supabase plan. Best-effort: a failure here
    // shouldn't block loading whatever grades already exist.
    try { await BMAuth.supabase.rpc('run_simulation_expiry_sweep'); } catch (e) {}

    try {
      /* the register is the source of the attendance, the lessons and the lessons left: a teacher reads the whole group, a student only his own row (rpc student_my_register) */
      const regPromise = isTeacher
        ? (classData.reg_group_id && window.ClassRegistryView ? window.ClassRegistryView.load(BMAuth.supabase, classData) : Promise.resolve(null))
        : Promise.resolve(BMAuth.supabase.rpc('student_my_register', { p_class: classData.id })).then(r => (r && !r.error && r.data) ? r.data : { status: 'unavailable' }, () => ({ status: 'unavailable' }));
      const [{ members, nameMap, assignments, subMatrix, sims, simMatrix, stats: catalogStats }, regData] = await Promise.all([
        BM.CatalogStats.fetchCatalogData(classData.id, isTeacher), regPromise.catch(() => null)
      ]);

      // #cdContent is shared by every tab that doesn't have its own
      // sub-container (membri/simulari/tabla) — if the user already
      // switched away while this fetch was in flight, don't clobber
      // whatever tab is actually showing now.
      if (activeTab !== 'membri') return;

      const hasRegStudents = isTeacher && regData && regData.students && regData.students.length;
      if ((!members || members.length === 0) && !hasRegStudents) {
        content.innerHTML = _owlEmpty('elevi', 'Niciun elev înscris încă', 'Partajează codul de invitație pentru a adăuga elevi în clasă.', 'book');
        return;
      }

      if (window.CatalogView) {
        const me = BMAuth.user.id, mySubs = subMatrix[me] || {};
        const myNotes = _buildStudentNotes(assignments, mySubs, sims, simMatrix[me] || {}).filter(n => n.grade != null);
        const ctx = {
          isTeacher, classData, userId: me, members, nameMap, assignments, subMatrix, sims, simMatrix, stats: catalogStats,
          reg: isTeacher ? regData : null, myReg: isTeacher ? null : regData,
          h: { icon, crIco, owlEmpty: _owlEmpty },
          reload: () => { if (activeTab === 'membri') loadMembriTab(); },
          legacy: {
            studentFigs: {
              avg: myNotes.length ? (myNotes.reduce((t, n) => t + n.grade, 0) / myNotes.length).toFixed(1) : null,
              graded: myNotes.length, submitted: Object.keys(mySubs).length, total: assignments.length
            },
            studentNotesHTML: () => renderCatalogStudent(assignments, mySubs, nameMap[me], sims, simMatrix[me] || {}, true),
            wireStudentNotes: box => { _wireCsSimViewToggle(box); _wireNotesChartTooltip(box); _finalizeNotesChart(box); },
            matrixHTML: () => renderCatalogTeacher(members, nameMap, assignments, subMatrix, catalogStats, sims, simMatrix, catalogSortState),
            wireMatrix: box => {
              box.querySelectorAll('[data-quick-view-attempt]').forEach(cell => cell.addEventListener('click', () => openSimQuickView(cell.dataset.quickViewAttempt)));
              _wireCatalogExport(members, nameMap, assignments, subMatrix, sims, simMatrix, catalogStats, catalogSortState);
            }
          }
        };
        window.CatalogView.mount(content, ctx);
        return;
      }

      const renderCatalog = () => {
        if (isTeacher) {
          content.innerHTML = (classData.reg_group_id ? `<p class="catalog-note">${icon('info', { size: 16 })} Catalogul arată notele elevilor cu cont pe platformă (teme și simulări). Prezența, tema lecției și data lecției se țin în registrul Sheets al grupei.</p>` : '') +
            renderCatalogTeacher(members, nameMap, assignments, subMatrix, catalogStats, sims, simMatrix, catalogSortState);
          content.querySelectorAll('[data-quick-view-attempt]').forEach(cell => {
            cell.addEventListener('click', () => openSimQuickView(cell.dataset.quickViewAttempt));
          });
          _wireCatalogExport(members, nameMap, assignments, subMatrix, sims, simMatrix, catalogStats, catalogSortState);
        } else {
          content.innerHTML = renderCatalogStudent(assignments, subMatrix[BMAuth.user.id] || {}, nameMap[BMAuth.user.id], sims, simMatrix[BMAuth.user.id] || {});
          _wireCsSimViewToggle(content);
          _wireNotesChartTooltip(content);
          _finalizeNotesChart(content);
        }
      };
      renderCatalog();

    } catch (e) {
      if (activeTab !== 'membri') return;
      content.innerHTML = `
        <div class="cd-placeholder">
          <div class="cd-placeholder__icon">${icon('triangle-alert', { size: 48, className: 'icon--warning' })}</div>
          <h3 class="cd-placeholder__title">Eroare la încărcare</h3>
          <p class="cd-placeholder__desc">${BM.esc(e.message)}</p>
        </div>`;
    }
  }

  // Single chronological ordering across both column types, computed once —
  // shared by the on-screen table and the PDF/Excel export. Previously
  // assignments and simulări were each sorted fine on their own but then
  // concatenated (every temă column before every simulare column, always),
  // so a simulare could sit visually after a temă that actually happened
  // weeks later. due_date is a date-only string ("YYYY-MM-DD") built into a
  // local midnight Date the same way the header label itself is formatted,
  // so the sort key always matches what's displayed; a simulare uses
  // whichever of started_at/scheduled_at/created_at it actually shows
  // (see _simColDate).
  function _catalogColumns(assignments, sims) {
    const cols = [
      ...assignments.map(a => {
        const [y, mo, d] = a.due_date.split('-').map(Number);
        return { kind: 'assignment', id: a.id, ref: a, date: new Date(y, mo - 1, d) };
      }),
      ...sims.map(s => ({ kind: 'sim', id: s.id, ref: s, date: new Date(s.started_at || s.scheduled_at || s.created_at) }))
    ];
    cols.sort((a, b) => a.date - b.date);
    return cols;
  }

  // Shared by renderCatalogTeacher (on-screen) and the PDF/Excel export —
  // one source of truth for per-student averages and sort order, so an
  // export can never silently drift from what's actually on screen.
  function _catalogBuildRows(members, nameMap, assignments, sims, subMatrix, simMatrix) {
    return members.map((m, idx) => {
      const name = nameMap[m.student_id] || ('Elev ' + (idx + 1));
      const mySubs = subMatrix[m.student_id] || {};
      const mySims = simMatrix[m.student_id] || {};
      const myGrades = assignments
        .map(a => (mySubs[a.id]?.grade_confirmed ? parseFloat(mySubs[a.id].grade) : null))
        .filter(g => g !== null)
        .concat(sims.map(s => mySims[s.id]?.grade_10 != null ? parseFloat(mySims[s.id].grade_10) : null).filter(g => g !== null));
      const avgNum = myGrades.length ? myGrades.reduce((t, g) => t + g, 0) / myGrades.length : null;
      return { m, idx, name, mySubs, mySims, avgNum };
    });
  }

  function _catalogSortRows(rows, sortState) {
    if (!sortState?.key || !sortState.dir) return rows;
    const valueFor = row => sortState.key === 'avg'
      ? row.avgNum
      : (row.mySims[sortState.key]?.grade_10 != null ? parseFloat(row.mySims[sortState.key].grade_10) : null);
    // Stable: rows with no value for this column always sink to the bottom
    // (in either direction), ties otherwise keep their relative (original)
    // order.
    return rows
      .map((row, i) => ({ row, i, v: valueFor(row) }))
      .sort((a, b) => {
        if (a.v == null && b.v == null) return a.i - b.i;
        if (a.v == null) return 1;
        if (b.v == null) return -1;
        return sortState.dir === 'asc' ? a.v - b.v : b.v - a.v;
      })
      .map(x => x.row);
  }

  // Shared by renderCatalogTeacher and the export functions — the "Medie
  // clasă" row's per-column averages.
  function _catalogColumnStats(members, assignments, sims, subMatrix, simMatrix) {
    const aStats = {};
    assignments.forEach(a => {
      const grades = members
        .map(m => (subMatrix[m.student_id] || {})[a.id])
        .filter(s => s?.grade_confirmed)
        .map(s => parseFloat(s.grade));
      aStats[a.id] = grades.length
        ? (grades.reduce((t, g) => t + g, 0) / grades.length).toFixed(1)
        : '-';
    });
    const sStats = {};
    sims.forEach(s => {
      const grades = members
        .map(m => (simMatrix[m.student_id] || {})[s.id])
        .filter(a => a?.grade_10 != null)
        .map(a => parseFloat(a.grade_10));
      sStats[s.id] = grades.length
        ? (grades.reduce((t, g) => t + g, 0) / grades.length).toFixed(1)
        : '-';
    });
    return { aStats, sStats };
  }

  // Transposed on-screen: elevi run left-to-right as columns (a row of
  // header cells), temă/simulare run top-to-bottom as rows — the opposite
  // of the data's natural student-major shape, which is why _catalogBuildRows
  // (still one entry per student, in the class's natural member order — no
  // interactive sort anymore, an axis swap made "sort students by this
  // column" no longer make sense as a column-header click) is used here as
  // the set of COLUMNS instead of rows. PDF/Excel export is intentionally
  // untouched — it keeps the original student-per-row shape, which reads
  // better as an external document than the on-screen data-entry table does.
  function renderCatalogTeacher(members, nameMap, assignments, subMatrix, stats = {}, sims = [], simMatrix = {}, sortState = {}) {
    const { aStats, sStats } = _catalogColumnStats(members, assignments, sims, subMatrix, simMatrix);
    const lessonCols = _catalogColumns(assignments, sims); // now rendered as ROWS
    const studentCols = _catalogBuildRows(members, nameMap, assignments, sims, subMatrix, simMatrix); // now rendered as COLUMNS

    const studentHeaderCells = studentCols.map(s => `
      <div class="catalog-th"><span class="catalog-th__title">${BM.esc(s.name)}</span></div>`).join('');

    const bodyRows = lessonCols.map(col => {
      const cells = studentCols.map(s => {
        if (col.kind === 'assignment') {
          const sub = s.mySubs[col.id];
          if (!sub) return `<div class="catalog-td catalog-td--none" title="Nepredat">-</div>`;
          if (sub.grade_confirmed) {
            const g = parseFloat(sub.grade);
            const cls = _catalogGradeTier(g);
            return `<div class="catalog-td catalog-td--grade catalog-td--${cls}" title="Notă: ${sub.grade}">${sub.grade}</div>`;
          }
          return `<div class="catalog-td catalog-td--submitted" title="Predat, nenotat">${icon('circle-check', { size: 16, className: 'icon--success' })}</div>`;
        }
        const att = s.mySims[col.id];
        // grade_10 can be null on a finalized attempt for a simulation that
        // ended up with 0 items (now fixed at creation time, but old/broken
        // rows can still exist) — falls back to the same dash as "didn't
        // take it" instead of literally printing "null".
        if (!att || att.grade_10 == null) return `<div class="catalog-td catalog-td--sim catalog-td--none" title="Neparticipat">-</div>`;
        const g = parseFloat(att.grade_10);
        const cls = _catalogGradeTier(g);
        return `<div class="catalog-td catalog-td--sim catalog-td--grade catalog-td--${cls} catalog-td--clickable" data-quick-view-attempt="${att.id}" title="Vezi detalii rapide">${att.grade_10}</div>`;
      }).join('');

      const rowAvg = col.kind === 'assignment' ? aStats[col.id] : sStats[col.id];
      const rowAvgTier = rowAvg !== '-' ? _catalogGradeTier(parseFloat(rowAvg)) : null;
      const rowAvgCls = rowAvgTier ? ` catalog-td--tone-${rowAvgTier}` : '';
      const ds = col.kind === 'assignment'
        ? col.date.toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' })
        : _simColDate(col.ref);
      const kindIcon = col.kind === 'assignment' ? crIco('teme', 20) : crIco('simulari', 20);

      return `
        <div class="catalog-row">
          <div class="catalog-td catalog-td--name catalog-td--rowlabel" title="${BM.esc(col.ref.title)}">
            <span class="catalog-th__title">${kindIcon} ${BM.esc(col.ref.title)}</span>
            <span class="catalog-th__date">${ds}</span>
          </div>
          ${cells}
          <div class="catalog-td catalog-td--avg${rowAvgCls}">${rowAvg}</div>
        </div>`;
    }).join('');

    const statsRow = `
      <div class="catalog-row catalog-row--stats">
        <div class="catalog-td catalog-td--name catalog-td--stats-lbl">Medie elev</div>
        ${studentCols.map(s => {
          const avg = s.avgNum != null ? s.avgNum.toFixed(1) : '-';
          const tier = s.avgNum != null ? _catalogGradeTier(s.avgNum) : null;
          return `<div class="catalog-td catalog-td--stat${tier ? ' catalog-td--tone-' + tier : ''}">${avg}</div>`;
        }).join('')}
        <div class="catalog-td catalog-td--avg"></div>
      </div>`;

    return `
      <div class="catalog-wrap">
        <div class="catalog-statsbar">
          <div class="catalog-stat-card">
            <div class="catalog-stat-card__val">${stats.memberCount ?? members.length}</div>
            <div class="catalog-stat-card__lbl">Elevi</div>
          </div>
          <div class="catalog-stat-card">
            <div class="catalog-stat-card__val">${stats.assignmentCount ?? assignments.length}</div>
            <div class="catalog-stat-card__lbl">Teme</div>
          </div>
          <div class="catalog-stat-card ${stats.classAvg ? 'catalog-stat-card--avg' : ''}">
            <div class="catalog-stat-card__val">${stats.classAvg || '-'}</div>
            <div class="catalog-stat-card__lbl">Medie clasă</div>
          </div>
        </div>
        ${lessonCols.length === 0 ? `
          <div class="cd-placeholder">
            <div class="cd-placeholder__icon">${icon('chart-column', { size: 48 })}</div>
            <h3 class="cd-placeholder__title">Nicio temă sau simulare notată</h3>
            <p class="cd-placeholder__desc">Notele apar aici după ce adaugi teme sau simulări clasei.</p>
          </div>
        ` : `
          <div class="catalog-scroll">
            <div class="catalog-table">
              <div class="catalog-head">
                <div class="catalog-th catalog-th--name">Temă / Simulare</div>
                ${studentHeaderCells}
                <div class="catalog-th catalog-th--avg">Medie</div>
              </div>
              <div class="catalog-body">
                ${bodyRows}
                ${statsRow}
              </div>
            </div>
          </div>
        `}
        <div class="catalog-toolbar">
          <button class="btn btn--surface btn--sm" id="catalogExportPdfBtn">${icon('file', { size: 16 })} Exportă PDF</button>
          <button class="btn btn--surface btn--sm" id="catalogExportXlsxBtn">${icon('chart-column', { size: 16 })} Exportă Excel</button>
        </div>
      </div>`;
  }

  /* ─── Catalog export (PDF / Excel) — reuses the exact same row-building
     and sorting as the on-screen table (_catalogBuildRows/_catalogSortRows)
     so an export can never show different numbers or a different order
     than what the teacher is currently looking at. jsPDF+autoTable and
     SheetJS (xlsx) are loaded via CDN <script> tags in class.html, matching
     how every other third-party library in this project is loaded (no npm
     bundling on the frontend) — nothing else in the codebase already does
     PDF/Excel export to reuse. ─── */
  function _catalogExportColumns(assignments, sims) {
    const cols = [{ label: 'Elev', kind: 'name' }];
    _catalogColumns(assignments, sims).forEach(col => cols.push({ label: col.ref.title, kind: col.kind, id: col.id }));
    cols.push({ label: 'Medie', kind: 'avg' });
    return cols;
  }

  function _catalogExportCellValue(col, row) {
    if (col.kind === 'name') return row.name;
    if (col.kind === 'avg') return row.avgNum != null ? Number(row.avgNum.toFixed(1)) : '';
    if (col.kind === 'assignment') {
      const sub = row.mySubs[col.id];
      if (!sub) return '';
      return sub.grade_confirmed ? Number(parseFloat(sub.grade).toFixed(1)) : '✓';
    }
    const att = row.mySims[col.id];
    return att?.grade_10 != null ? Number(parseFloat(att.grade_10).toFixed(1)) : '';
  }

  function _wireCatalogExport(members, nameMap, assignments, subMatrix, sims, simMatrix, stats, sortState) {
    const pdfBtn  = document.getElementById('catalogExportPdfBtn');
    const xlsxBtn = document.getElementById('catalogExportXlsxBtn');
    if (!pdfBtn || !xlsxBtn) return;

    const cols = _catalogExportColumns(assignments, sims);
    const buildRows = () => _catalogSortRows(
      _catalogBuildRows(members, nameMap, assignments, sims, subMatrix, simMatrix),
      sortState
    );
    // Same "Medie clasă" row shown at the bottom of the on-screen table —
    // per-column averages, not just the single overall stat-card number.
    const buildStatsLine = () => {
      const { aStats, sStats } = _catalogColumnStats(members, assignments, sims, subMatrix, simMatrix);
      return cols.map(col => {
        if (col.kind === 'name') return 'Medie clasă';
        if (col.kind === 'assignment') return aStats[col.id] === '-' ? '' : Number(aStats[col.id]);
        if (col.kind === 'sim') return sStats[col.id] === '-' ? '' : Number(sStats[col.id]);
        return stats?.classAvg ? Number(stats.classAvg) : '';
      });
    };
    const fileBase = `Catalog - ${classData.name} - ${new Date().toLocaleDateString('ro-RO')}`.replace(/[\\/:*?"<>|]/g, '');

    pdfBtn.onclick = () => {
      const jsPDFCtor = window.jspdf?.jsPDF;
      if (!jsPDFCtor || !jsPDFCtor.API?.autoTable) {
        BM.toast('Exportul PDF nu s-a putut încărca, verifică conexiunea și încearcă din nou.', 'error');
        return;
      }
      const rows = buildRows();
      const doc = new jsPDFCtor({ orientation: cols.length > 6 ? 'landscape' : 'portrait' });

      doc.setFontSize(14);
      doc.text(classData.name, 14, 16);
      doc.setFontSize(9);
      doc.setTextColor(120);
      doc.text(`Catalog · generat pe ${new Date().toLocaleDateString('ro-RO')}`, 14, 22);

      doc.autoTable({
        startY: 28,
        head: [cols.map(c => c.label)],
        body: rows.map(row => cols.map(col => String(_catalogExportCellValue(col, row) ?? ''))),
        foot: [buildStatsLine().map(v => String(v ?? ''))],
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [58, 107, 173] },
        footStyles: { fillColor: [240, 240, 240], textColor: [40, 40, 40], fontStyle: 'bold' },
        columnStyles: { 0: { fontStyle: 'bold' } }
      });

      doc.save(`${fileBase}.pdf`);
    };

    xlsxBtn.onclick = () => {
      if (!window.XLSX) {
        BM.toast('Exportul Excel nu s-a putut încărca, verifică conexiunea și încearcă din nou.', 'error');
        return;
      }
      const rows = buildRows();
      const aoa = [cols.map(c => c.label)];
      rows.forEach(row => aoa.push(cols.map(col => _catalogExportCellValue(col, row))));
      aoa.push(buildStatsLine());
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws['!cols'] = cols.map(c => ({ wch: c.kind === 'name' ? 22 : 16 }));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Catalog');
      XLSX.writeFile(wb, `${fileBase}.xlsx`);
    };
  }

  // Persists across re-renders (realtime reloads, visibilitychange, tab
  // revisits) so switching to the chart view doesn't silently snap back to
  // the list the next time loadMembriTab() re-runs in the background.
  let _csNotesView = 'list';

  function _buildStudentNotes(assignments, mySubs, sims, mySimAttempts) {
    const notes = [];
    assignments.forEach(a => {
      const sub = mySubs[a.id];
      notes.push({
        type: 'tema', title: a.title, dateIso: a.due_date,
        grade: sub?.grade_confirmed ? parseFloat(sub.grade) : null,
        status: !sub ? 'none' : sub.grade_confirmed ? 'graded' : 'submitted'
      });
    });
    sims.forEach(s => {
      const att = mySimAttempts[s.id];
      notes.push({
        type: 'simulare', title: s.title, dateIso: s.started_at || s.scheduled_at || s.created_at,
        grade: att?.grade_10 != null ? parseFloat(att.grade_10) : null,
        points: att ? { earned: att.earned_points, total: att.total_points } : null,
        status: !att ? 'none' : att.grade_10 != null ? 'graded' : 'pending'
      });
    });
    return notes;
  }

  function renderCatalogStudent(assignments, mySubs, myName, sims = [], mySimAttempts = {}, bare = false) {
    const notes = _buildStudentNotes(assignments, mySubs, sims, mySimAttempts);
    const gradedNotes = notes.filter(n => n.grade != null);
    const avg = gradedNotes.length
      ? (gradedNotes.reduce((t, n) => t + n.grade, 0) / gradedNotes.length).toFixed(1)
      : null;
    const submitted = Object.keys(mySubs).length;
    const graded    = gradedNotes.length;

    const sortedNotes = notes.slice().sort((a, b) => new Date(b.dateIso) - new Date(a.dateIso));

    const noteRows = sortedNotes.map(n => {
      const ds = new Date(n.dateIso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });
      const rowIcon = n.type === 'simulare' ? crIco('simulari', 20) : crIco('teme', 20);

      let gradeEl = '';
      if (n.status === 'none') {
        gradeEl = `<span class="cs-badge cs-badge--none">${n.type === 'simulare' ? 'Neparticipat' : 'Nepredat'}</span>`;
      } else if (n.status === 'submitted' || n.status === 'pending') {
        gradeEl = `<span class="cs-badge cs-badge--submitted">${n.type === 'simulare' ? 'În lucru' : 'Predat'}</span>`;
      } else {
        const cls = n.grade >= 9 ? 'hi' : n.grade >= 7 ? 'ok' : n.grade >= 5 ? 'mid' : 'lo';
        gradeEl = `
          <span class="cs-grade cs-grade--${cls}">${n.grade}<small>/10</small></span>
          ${n.points ? `<span class="cs-note-pts">${n.points.earned}/${n.points.total}p</span>` : ''}`;
      }

      return `
        <div class="cs-note-row">
          <span class="cs-note-row__icon" title="${n.type === 'simulare' ? 'Simulare' : 'Temă'}">${rowIcon}</span>
          <div class="cs-info">
            <div class="cs-title">${BM.esc(n.title)}</div>
            <div class="cs-date">${icon('calendar', { size: 16 })} ${ds}</div>
          </div>
          <div class="cs-grade-col">${gradeEl}</div>
        </div>`;
    }).join('');

    return `
      <div class="catalog-wrap">
        ${bare ? '' : `<div class="cs-stats">
          <div class="cs-stat${avg ? ' cs-stat--avg' : ''}">
            <div class="cs-stat__val${avg ? ' cs-stat__val--grade' : ''}">${avg || '-'}</div>
            <div class="cs-stat__lbl">Medie generală</div>
          </div>
          <div class="cs-stat">
            <div class="cs-stat__val">${submitted}<span class="cs-stat__total">/${assignments.length}</span></div>
            <div class="cs-stat__lbl">Teme predate</div>
          </div>
          <div class="cs-stat">
            <div class="cs-stat__val">${graded}</div>
            <div class="cs-stat__lbl">Note primite</div>
          </div>
        </div>`}
        <div class="cs-sim-section">
          <div class="cs-sim-section__head">
            <h4 class="cs-sim-section__title">Note curente</h4>
            ${notes.length > 0 ? `
            <div class="cs-view-toggle" id="csSimViewToggle">
              <button type="button" class="cs-view-toggle__btn${_csNotesView === 'list' ? ' cs-view-toggle__btn--active' : ''}" data-view="list">${icon('list', { size: 16 })} Listă</button>
              <button type="button" class="cs-view-toggle__btn${_csNotesView === 'chart' ? ' cs-view-toggle__btn--active' : ''}" data-view="chart">${icon('chart-column', { size: 16 })} Grafic</button>
            </div>` : ''}
          </div>
          ${notes.length === 0
            ? '<p class="cs-empty">Profesorul nu a adăugat teme sau simulări încă.</p>'
            : `
              <div class="cs-list" id="csSimListView" style="${_csNotesView === 'chart' ? 'display:none' : ''}">${noteRows}</div>
              <div class="cs-sim-chart-wrap" id="csSimChartView" style="${_csNotesView === 'chart' ? '' : 'display:none'}">${renderNotesChart(notes)}</div>
            `}
        </div>
      </div>`;
  }

  function _wireCsSimViewToggle(content) {
    const toggle = content.querySelector('#csSimViewToggle');
    if (!toggle) return;
    const listView  = content.querySelector('#csSimListView');
    const chartView = content.querySelector('#csSimChartView');
    toggle.querySelectorAll('.cs-view-toggle__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        _csNotesView = btn.dataset.view;
        toggle.querySelectorAll('.cs-view-toggle__btn').forEach(b => b.classList.remove('cs-view-toggle__btn--active'));
        btn.classList.add('cs-view-toggle__btn--active');
        const isChart = _csNotesView === 'chart';
        listView.style.display  = isChart ? 'none' : '';
        chartView.style.display = isChart ? '' : 'none';
        if (isChart) _finalizeNotesChart(content);
      });
    });
  }

  // Cached so the post-render width fix-up (below) can rebuild the chart
  // against a wider viewBox without re-fetching/recomputing the notes.
  let _lastChartNotes = [];

  // Tracks whichever chart instance is currently live, for the single
  // delegated "tap outside closes it" listener wired once below (see
  // _wireNotesChartTooltip) instead of once per (re)render.
  let _notesChartTip = null;
  let _notesChartOutsideClickWired = false;

  // Single-hue bar chart (one measure — grade over time — so per dataviz
  // convention no legend is needed; temă vs simulare is called out with a
  // small icon + a custom tooltip instead of a second chart color).
  // Real pixel dimensions (not a stretched percent viewBox) so bars keep a
  // fixed width — but the gridlines/axis always span at least minTotalW
  // (the actual on-screen container width, filled in after insertion by
  // _finalizeNotesChart) so a handful of bars don't leave the right side of
  // the card looking empty; once there are enough bars to exceed that width
  // the wrapper scrolls horizontally instead of squeezing them.
  function renderNotesChart(notes, minTotalW) {
    _lastChartNotes = notes;
    const graded = notes
      .filter(n => n.grade != null)
      .sort((a, b) => new Date(a.dateIso) - new Date(b.dateIso));

    if (graded.length === 0) {
      return `<p class="cs-empty">Nicio notă primită încă.</p>`;
    }

    // H is taller than the bars strictly need (260 used to be enough) so
    // plotH/10 — the gap between consecutive Y-axis ticks — has real room
    // to breathe instead of packing all 11 labels into 18px steps.
    const H = 340, padTop = 36, padBottom = 44, padLeft = 34, padRight = 20;
    const bandW = 52, barW = 20;
    const plotH = H - padTop - padBottom;
    const contentW = padLeft + padRight + bandW * graded.length;
    const totalW = Math.max(contentW, minTotalW || 0);

    // 5/10 is Romania's minimum passing grade (nota de trecere) — the one
    // gridline on this chart that isn't just a neutral reference line, so it
    // gets called out (solid + red) instead of blending in with the rest.
    const gridLines = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => {
      const y = padTop + plotH - (v / 10) * plotH;
      const isThreshold = v === 5;
      return `
        <line x1="${padLeft}" y1="${y}" x2="${totalW - padRight}" y2="${y}" class="sim-chart-grid${isThreshold ? ' sim-chart-grid--threshold' : ''}"/>
        <text x="${padLeft - 10}" y="${y + 4}" class="sim-chart-tick${isThreshold ? ' sim-chart-tick--threshold' : ''}">${v}</text>`;
    }).join('');

    // Baseline (0) and y-axis get their own bolder, fully-opaque stroke so
    // they read as the chart's axes instead of blending into the gridlines —
    // and always stretch to totalW, not just to the last bar.
    const baselineY = padTop + plotH;
    const axisLines = `
      <line x1="${padLeft}" y1="${padTop - 8}" x2="${padLeft}" y2="${baselineY}" class="sim-chart-axis"/>
      <line x1="${padLeft}" y1="${baselineY}" x2="${totalW - padRight}" y2="${baselineY}" class="sim-chart-axis"/>
      <text x="${padLeft - 10}" y="${baselineY + 4}" class="sim-chart-tick">0</text>`;

    const bars = graded.map((n, i) => {
      const cx = padLeft + bandW * i + bandW / 2;
      const barH = Math.max((n.grade / 10) * plotH, 2);
      const y = baselineY - barH;
      const dateLabel = new Date(n.dateIso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
      // SVG <text> can't embed the icon() system's <svg> markup (invalid
      // content model), so this tiny type marker uses a plain native SVG
      // shape instead: a circle for "simulare", a small square for "temă" —
      // matching target's round vs file-text's square silhouette without
      // needing to inline path data at 13px.
      const typeMark = n.type === 'simulare'
        ? `<circle cx="${cx}" cy="${H - 26}" r="4" class="sim-chart-icon-mark"></circle>`
        : `<rect x="${cx - 4}" y="${H - 30}" width="8" height="8" rx="1.5" class="sim-chart-icon-mark"></rect>`;
      return `
        <g class="sim-chart-bar-group" data-title="${BM.esc(n.title)}" data-date="${BM.esc(new Date(n.dateIso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }))}"
           data-grade="${n.grade}" data-pts="${n.points ? `${n.points.earned}/${n.points.total}p` : ''}" data-type="${n.type === 'simulare' ? 'Simulare' : 'Temă'}">
          <rect x="${cx - barW / 2}" y="${y}" width="${barW}" height="${barH}" rx="4" class="sim-chart-bar"></rect>
          <text x="${cx}" y="${Math.max(y - 10, 20)}" class="sim-chart-value">${n.grade}</text>
          ${typeMark}
          <text x="${cx}" y="${H - 6}" class="sim-chart-label">${dateLabel}</text>
        </g>`;
    }).join('');

    return `
      <div class="sim-chart-scroll" data-content-w="${contentW}">
        <svg width="${totalW}" height="${H}" viewBox="0 0 ${totalW} ${H}" class="sim-chart" role="img" aria-label="Grafic note în timp">
          ${gridLines}
          ${axisLines}
          ${bars}
        </svg>
        <div class="sim-chart-tooltip" id="simChartTooltip"></div>
      </div>`;
  }

  // The chart is first built against its own content width (bars only take
  // as much room as they need); once it's actually in the DOM we know how
  // wide the card really is, so if there's spare room, rebuild once with the
  // gridlines/axis stretched to fill it instead of stopping short.
  function _finalizeNotesChart(content) {
    const chartWrapEl = content.querySelector('#csSimChartView');
    const scrollEl = chartWrapEl?.querySelector('.sim-chart-scroll');
    if (!chartWrapEl || !scrollEl) return;
    const contentW = Number(scrollEl.dataset.contentW || 0);
    // chartWrapEl (.cs-sim-chart-wrap) is the card — clientWidth includes
    // its own left/right padding, so subtract that to get the width
    // actually available for the chart inside it.
    const wrapStyle = getComputedStyle(chartWrapEl);
    const containerW = chartWrapEl.clientWidth - parseFloat(wrapStyle.paddingLeft) - parseFloat(wrapStyle.paddingRight);
    if (containerW > contentW) {
      chartWrapEl.innerHTML = renderNotesChart(_lastChartNotes, containerW);
      _wireNotesChartTooltip(content);
    }
  }

  function _wireNotesChartTooltip(content) {
    const wrap = content.querySelector('.sim-chart-scroll');
    const tip = content.querySelector('#simChartTooltip');
    if (!wrap || !tip) return;

    const state = { pinned: null };
    _notesChartTip = { tip, state };

    const show = g => {
      tip.innerHTML = `
        <div class="sim-chart-tooltip__type">${BM.esc(g.dataset.type)}</div>
        <div class="sim-chart-tooltip__title">${BM.esc(g.dataset.title)}</div>
        <div class="sim-chart-tooltip__date">${BM.esc(g.dataset.date)}</div>
        <div class="sim-chart-tooltip__grade">Notă: <strong>${g.dataset.grade}</strong>${g.dataset.pts ? ` · ${BM.esc(g.dataset.pts)}` : ''}</div>`;
      tip.classList.add('visible');
      // position:fixed is viewport-relative, so the bar's own rect is all
      // that's needed — then clamp horizontally so the tooltip can't run
      // off-screen for a bar near the left/right edge on a phone.
      const rect = g.getBoundingClientRect();
      const margin = 8;
      const tipW = tip.offsetWidth;
      const maxLeft = Math.max(margin, window.innerWidth - tipW - margin);
      const left = Math.min(Math.max(rect.left + rect.width / 2 - tipW / 2, margin), maxLeft);
      tip.style.left = left + 'px';
      tip.style.top = rect.top + 'px';
    };
    const hide = () => { tip.classList.remove('visible'); state.pinned = null; };

    wrap.querySelectorAll('.sim-chart-bar-group').forEach(g => {
      g.addEventListener('mouseenter', () => { if (!state.pinned) show(g); });
      g.addEventListener('mouseleave', () => { if (!state.pinned) hide(); });
      // Tapping a bar pins its tooltip open (mobile has no hover); tapping
      // it again, tapping elsewhere, or scrolling the chart closes it.
      g.addEventListener('click', e => {
        e.stopPropagation();
        if (state.pinned === g) { hide(); return; }
        state.pinned = g;
        show(g);
      });
    });
    wrap.addEventListener('scroll', () => { if (state.pinned) hide(); });

    if (!_notesChartOutsideClickWired) {
      _notesChartOutsideClickWired = true;
      document.addEventListener('click', () => {
        if (_notesChartTip?.state.pinned) _notesChartTip.tip.classList.remove('visible');
        if (_notesChartTip) _notesChartTip.state.pinned = null;
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     ASSIGNMENT VIEW MODAL
  ═══════════════════════════════════════════════════════════════ */

  function openAssignmentView(a, blocks) {
    document.getElementById('assignmentView')?.remove();

    const isTeacher = BMAuth.role === 'profesor';
    const badge = dueBadge(a.due_date);
    const [y, m, d] = a.due_date.split('-').map(Number);
    const formattedRaw = new Date(y, m - 1, d).toLocaleDateString('ro-RO', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    const formatted = formattedRaw.charAt(0).toUpperCase() + formattedRaw.slice(1);
    const desc = a.archived_at ? '' : (a.instructions || a.description || '');

    const modal = document.createElement('div');
    modal.id = 'assignmentView';
    modal.className = 'classes-modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
      <div class="classes-modal__backdrop" id="avBackdrop"></div>
      <div class="classes-modal__dialog av-dialog">
        <div class="classes-modal__head">
          <h3>${BM.esc(a.title)}</h3>
          <button class="icon-btn cd-x" id="avCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body av-body">
          ${a.archived_at
            ? `<p class="av-empty">${icon('archive', { size: 16 })} Tema a fost arhivată, instrucțiunile și fișierele au fost șterse, doar notele au rămas în catalog.</p>`
            : (blocks.length ? blocks.map(renderBlockView).join('') : '<p class="av-empty">Niciun conținut adăugat.</p>')}
          ${desc ? `
            <div class="av-section">
              <div class="av-section__label">Instrucțiuni</div>
              <p class="av-section__text">${BM.esc(desc).replace(/\n/g, '<br>')}</p>
            </div>
          ` : ''}
          <div class="av-submit-section" id="avSubmitSection">
            <div class="av-sub-loading">Se încarcă…</div>
          </div>
        </div>
        <div class="av-foot">
          <div class="av-foot__meta">
            <span class="teme-assignment__due teme-assignment__due--${badge.cls}" style="font-size:0.78rem">◷ ${badge.text}</span>
            <span class="av-foot__date">${formatted}</span>
          </div>
          <button class="btn btn--surface" id="avCloseFootBtn">Închide</button>
        </div>
      </div>`;

    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    // None of the other block types carry math — only needed since
    // 'exercise' blocks show a KaTeX-source statement (see renderBlockView).
    BM.renderMath(modal);

    function _closeAv() {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    modal.querySelector('#avBackdrop').onclick     = _closeAv;
    modal.querySelector('#avCloseBtn').onclick     = _closeAv;
    modal.querySelector('#avCloseFootBtn').onclick = _closeAv;

    modal.addEventListener('click', async e => {
      const btn = e.target.closest('.av-file-item__dl');
      if (!btn) return;
      const url = btn.dataset.url;
      const filename = btn.dataset.filename;
      try {
        btn.disabled = true;
        btn.textContent = 'Se descarcă…';
        const res = await fetch(url);
        const blob = await res.blob();
        const anchor = document.createElement('a');
        anchor.href = URL.createObjectURL(blob);
        anchor.download = filename;
        anchor.click();
        URL.revokeObjectURL(anchor.href);
      } catch {
        BM.toast('Descărcarea a eșuat.', 'error');
      } finally {
        btn.disabled = false;
        btn.innerHTML = `${icon('download', { size: 16 })} Descarcă`;
      }
    });

    const section = modal.querySelector('#avSubmitSection');
    if (isTeacher) {
      _loadTeacherSubmissions(a.id, section);
    } else {
      _loadStudentSubmission(a.id, section, !!a.archived_at);
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     HOMEWORK SUBMISSIONS — STUDENT
  ═══════════════════════════════════════════════════════════════ */

  async function _loadStudentSubmission(assignmentId, section, archived) {
    try {
      const { data: sub } = await BMAuth.supabase
        .from('homework_submissions')
        .select('*')
        .eq('assignment_id', assignmentId)
        .eq('student_id', BMAuth.user.id)
        .maybeSingle();
      section.innerHTML = _renderStudentSubmitUI(sub, archived);
      if (!archived && !sub?.grade_confirmed) _wireStudentSubmit(assignmentId, sub, section);
    } catch {
      section.innerHTML = '<p class="av-sub-err">Eroare la încărcarea secțiunii de predare.</p>';
    }
  }

  function _renderStudentSubmitUI(sub, archived) {
    const confirmed = sub?.grade_confirmed;

    if (!confirmed && archived) {
      return `
        <div class="av-submit-section__inner">
          <div class="av-submit-section__title">${icon('archive', { size: 16 })} Tema a fost arhivată</div>
          <p class="av-empty">Profesorul a închis această temă, nu mai poți preda sau modifica fișiere.</p>
        </div>`;
    }

    if (confirmed) {
      const filesHtml = (sub.files || []).map(f => `
        <div class="av-sub-file">
          <span class="av-sub-file__icon">${icon('paperclip', { size: 16 })}</span>
          <span class="av-sub-file__name">${BM.esc(f.filename)}</span>
          <span class="av-sub-file__size">${_wzFmtSize(f.size)}</span>
        </div>`).join('');
      return `
        <div class="av-submit-section__inner">
          <div class="av-submit-section__title">${icon('upload', { size: 16 })} Tema predată</div>
          <div class="av-sub-files">${filesHtml || '<span class="av-sub-none">Niciun fișier</span>'}</div>
          <div class="av-sub-grade-result">
            <div class="av-sub-grade-result__badge">${icon('star', { size: 16 })} Nota ta: <strong>${sub.grade}</strong> / 10</div>
            ${sub.teacher_comment ? `
              <div class="av-sub-grade-result__comment">
                <span class="av-sub-grade-result__comment-label">${icon('message-circle', { size: 16 })} Comentariu profesor:</span>
                <p>${BM.esc(sub.teacher_comment)}</p>
              </div>` : ''}
          </div>
        </div>`;
    }

    const existingFilesHtml = sub ? (sub.files || []).map(f => `
      <div class="av-sub-file av-sub-file--existing">
        <span class="av-sub-file__icon">${icon('paperclip', { size: 16 })}</span>
        <span class="av-sub-file__name">${BM.esc(f.filename)}</span>
        <span class="av-sub-file__size">${_wzFmtSize(f.size)}</span>
      </div>`).join('') : '';

    return `
      <div class="av-submit-section__inner">
        <div class="av-submit-section__title">${icon('upload', { size: 16 })} ${sub ? 'Actualizează tema predată' : 'Predă tema'}</div>
        ${sub && existingFilesHtml ? `
          <div class="av-sub-existing-label">Fișiere deja încărcate:</div>
          <div class="av-sub-files av-sub-files--existing">${existingFilesHtml}</div>` : ''}
        <div class="av-sub-drop" id="avSubDrop">
          <span class="av-sub-drop__icon">${icon('paperclip', { size: 24 })}</span>
          <span class="av-sub-drop__text">${sub ? 'Adaugă fișiere noi (vor înlocui cele existente)' : 'Trage fișierele aici sau apasă pentru a alege'}</span>
          <input type="file" id="avSubInput" multiple accept="image/*,.pdf,.doc,.docx,.txt" style="display:none">
        </div>
        <div class="av-sub-pending" id="avSubPending"></div>
        <div class="av-submit-section__actions">
          <button class="btn btn--primary" id="avSubSubmitBtn" disabled>${sub ? 'Actualizează' : 'Predă tema'}</button>
        </div>
      </div>`;
  }

  const _SUB_IMG_MAX_W  = 1500;
  const _SUB_IMG_JPEG_Q = 0.8;

  function _compressSubmissionImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          const scale = img.naturalWidth > _SUB_IMG_MAX_W ? _SUB_IMG_MAX_W / img.naturalWidth : 1;
          const w = Math.max(1, Math.round(img.naturalWidth  * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('compress-failed')),
                         'image/jpeg', _SUB_IMG_JPEG_Q);
        };
        img.onerror = () => reject(new Error('load-failed'));
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error('read-failed'));
      reader.readAsDataURL(file);
    });
  }

  function _wireStudentSubmit(assignmentId, existingSub, section) {
    const drop      = section.querySelector('#avSubDrop');
    const input     = section.querySelector('#avSubInput');
    const pending   = section.querySelector('#avSubPending');
    const submitBtn = section.querySelector('#avSubSubmitBtn');
    if (!drop) return;

    let pendingFiles = [];

    const updatePending = () => {
      pending.innerHTML = pendingFiles.map((f, i) => `
        <div class="av-sub-file">
          <span class="av-sub-file__icon">${icon('paperclip', { size: 16 })}</span>
          <span class="av-sub-file__name">${BM.esc(f.name)}</span>
          <span class="av-sub-file__size">${_wzFmtSize(f.size)}</span>
          <button class="av-sub-file__remove" data-i="${i}">${icon('x', { size: 16 })}</button>
        </div>`).join('');
      submitBtn.disabled = pendingFiles.length === 0;
    };

    drop.addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
      pendingFiles = [...pendingFiles, ...Array.from(input.files)];
      input.value = '';
      updatePending();
    });
    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('av-sub-drop--over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('av-sub-drop--over'));
    drop.addEventListener('drop', e => {
      e.preventDefault();
      drop.classList.remove('av-sub-drop--over');
      pendingFiles = [...pendingFiles, ...Array.from(e.dataTransfer.files)];
      updatePending();
    });
    pending.addEventListener('click', e => {
      const btn = e.target.closest('.av-sub-file__remove');
      if (!btn) return;
      pendingFiles.splice(parseInt(btn.dataset.i), 1);
      updatePending();
    });

    submitBtn.addEventListener('click', async () => {
      if (!pendingFiles.length) return;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Se încarcă…';
      try {
        /* Șterge fișierele vechi din storage înainte de upload */
        if (existingSub?.files?.length) {
          const oldPaths = existingSub.files.map(f => f.storage_path).filter(Boolean);
          if (oldPaths.length) {
            await BMAuth.supabase.storage.from('assignment-files').remove(oldPaths);
          }
        }
        const uploadedItems = [];
        for (const file of pendingFiles) {
          const isImage = file.type.startsWith('image/');
          let toUpload = file;
          let pathName = file.name;
          let compressed = false;
          if (isImage) {
            try {
              toUpload = await _compressSubmissionImage(file);
              pathName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
              compressed = true;
            } catch {
              toUpload = file; /* fallback: upload original if compression fails */
            }
          }
          const path = `submissions/${assignmentId}/${BMAuth.user.id}/${Date.now()}_${pathName}`;
          const { error } = await BMAuth.supabase.storage
            .from('assignment-files').upload(path, toUpload, {
              upsert: true,
              contentType: compressed ? 'image/jpeg' : file.type
            });
          if (error) throw error;
          uploadedItems.push({ filename: file.name, storage_path: path, size: toUpload.size });
        }
        const { error } = await BMAuth.supabase
          .from('homework_submissions')
          .upsert({
            assignment_id: assignmentId,
            student_id:    BMAuth.user.id,
            student_name:  BMAuth.displayName(),
            files:         uploadedItems,
            updated_at:    new Date().toISOString()
          }, { onConflict: 'assignment_id,student_id' });
        if (error) throw error;
        BM.toast('Tema a fost predată!', 'success');
        const badge = document.querySelector(`[data-sub-badge="${assignmentId}"]`);
        if (badge) { badge.className = 'teme-sub-badge teme-sub-badge--done'; badge.innerHTML = `${icon('circle-check', { size: 16 })} Predată`; }
        _loadStudentSubmission(assignmentId, section);
      } catch (e) {
        BM.toast('Eroare: ' + e.message, 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = existingSub ? 'Actualizează' : 'Predă tema';
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     HOMEWORK SUBMISSIONS — TEACHER
  ═══════════════════════════════════════════════════════════════ */

  async function _loadTeacherSubmissions(assignmentId, section) {
    try {
      const { data: subs, error } = await BMAuth.supabase
        .from('homework_submissions')
        .select('*')
        .eq('assignment_id', assignmentId)
        .order('submitted_at', { ascending: true });
      if (error) throw error;

      if (!subs || subs.length === 0) {
        section.innerHTML = `
          <div class="av-submit-section__inner">
            <div class="av-submit-section__title">${icon('users', { size: 16 })} Răspunsuri elevi</div>
            <p class="av-sub-none">Niciun elev nu a predat tema încă.</p>
          </div>`;
        return;
      }

      section.innerHTML = `
        <div class="av-submit-section__inner">
          <div class="av-submit-section__title">
            ${icon('users', { size: 16 })} Răspunsuri elevi
            <span class="av-sub-count">${subs.length}</span>
          </div>
          ${subs.map(s => _renderTeacherSubRow(s)).join('')}
        </div>`;

      section.querySelectorAll('.av-sub-confirm-btn').forEach(btn => {
        const row = btn.closest('.av-sub-row');
        const sub = subs.find(s => s.id === row.dataset.subId);
        if (!sub) return;
        btn.addEventListener('click', async () => {
          const grade = parseFloat(row.querySelector('.av-sub-grade-input').value);
          const comment = row.querySelector('.av-sub-comment').value.trim();
          if (!grade || grade < 1 || grade > 10) {
            BM.toast('Introduceți o notă între 1 și 10.', 'error'); return;
          }
          btn.disabled = true;
          btn.textContent = 'Se salvează…';
          try {
            const { error } = await BMAuth.supabase
              .from('homework_submissions')
              .update({
                grade,
                teacher_comment: comment || null,
                grade_confirmed: true,
                graded_at:       new Date().toISOString()
              })
              .eq('id', sub.id);
            if (error) throw error;
            BM.toast('Nota a fost confirmată!', 'success');
            _loadTeacherSubmissions(assignmentId, section);
          } catch (e) {
            BM.toast('Eroare: ' + e.message, 'error');
            btn.disabled = false;
            btn.innerHTML = `${icon('check', { size: 16 })} Confirmă nota`;
          }
        });
      });
    } catch {
      section.innerHTML = '<p class="av-sub-err">Eroare la încărcarea răspunsurilor.</p>';
    }
  }

  function _renderTeacherSubRow(sub) {
    const confirmed = sub.grade_confirmed;
    const date = new Date(sub.submitted_at).toLocaleDateString('ro-RO', {
      day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
    });
    const filesHtml = (sub.files || []).map(f => {
      const { data: urlData } = BMAuth.supabase.storage
        .from('assignment-files').getPublicUrl(f.storage_path);
      return `
        <div class="av-sub-file">
          <span class="av-sub-file__icon">${icon('paperclip', { size: 16 })}</span>
          <a class="av-sub-file__link" href="${BM.esc(urlData.publicUrl)}" target="_blank" rel="noopener">${BM.esc(f.filename)}</a>
          <span class="av-sub-file__size">${_wzFmtSize(f.size)}</span>
        </div>`;
    }).join('') || '<span class="av-sub-none">Niciun fișier</span>';

    if (confirmed) {
      return `
        <div class="av-sub-row av-sub-row--confirmed" data-sub-id="${sub.id}">
          <div class="av-sub-row__header">
            <span class="av-sub-row__name">${icon('user', { size: 16 })} ${BM.esc(sub.student_name || 'Elev')}</span>
            <span class="av-sub-row__date">${date}</span>
            <span class="av-sub-row__badge--ok">${icon('circle-check', { size: 16 })} Notat</span>
          </div>
          <div class="av-sub-files">${filesHtml}</div>
          <div class="av-sub-row__locked">
            <span class="av-sub-row__locked-grade">${icon('star', { size: 16 })} Nota: <strong>${sub.grade}</strong> / 10</span>
            ${sub.teacher_comment ? `<p class="av-sub-row__locked-comment">${icon('message-circle', { size: 16 })} ${BM.esc(sub.teacher_comment)}</p>` : ''}
          </div>
        </div>`;
    }

    return `
      <div class="av-sub-row" data-sub-id="${sub.id}">
        <div class="av-sub-row__header">
          <span class="av-sub-row__name">${icon('user', { size: 16 })} ${BM.esc(sub.student_name || 'Elev')}</span>
          <span class="av-sub-row__date">${date}</span>
        </div>
        <div class="av-sub-files">${filesHtml}</div>
        <div class="av-sub-row__form">
          <textarea class="av-sub-comment cls-form-input" placeholder="Comentariu pentru elev (opțional)…" rows="2">${BM.esc(sub.teacher_comment || '')}</textarea>
          <div class="av-sub-row__grade-row">
            <input type="number" class="av-sub-grade-input cls-form-input" min="1" max="10" step="0.5" placeholder="Notă 1–10" value="${sub.grade || ''}">
            <button class="btn btn--primary av-sub-confirm-btn">${icon('check', { size: 16 })} Confirmă nota</button>
          </div>
        </div>
      </div>`;
  }

  function renderBlockView(block) {
    const typeLabel = WZ_TYPES.find(t => t.id === block.type)?.label || block.type;
    const typeIcon  = {
      text:      icon('file-text', { size: 16 }),
      pdf:       icon('file', { size: 16 }),
      document:  icon('file', { size: 16 }),
      image:     icon('image', { size: 16 }),
      video:     icon('video', { size: 16 }),
      link:      icon('link', { size: 16 }),
      exercise:  icon('library', { size: 16 }),
      ai_import: icon('bot', { size: 16 }),
      file:      icon('folder', { size: 16 })
    }[block.type] || icon('pin', { size: 16 });
    let inner = '';

    if (block.type === 'text') {
      inner = `<div class="av-text">${BM.esc(block.data.content || '').replace(/\n/g, '<br>')}</div>`;

    } else if (block.type === 'link') {
      inner = `
        <a class="av-link" href="${BM.esc(block.data.url)}" target="_blank" rel="noopener noreferrer">
          ${block.data.title ? `<span class="av-link__title">${BM.esc(block.data.title)}</span>` : ''}
          <span class="av-link__url">${BM.esc(block.data.url)}</span>
          <span class="av-link__arrow">${icon('external-link', { size: 16 })}</span>
        </a>
        ${block.data.description ? `<p class="av-link__desc">${BM.esc(block.data.description)}</p>` : ''}`;

    } else if (block.type === 'video') {
      const { url = '', source, title } = block.data;
      let embed = '';
      if (source === 'youtube') {
        const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
        if (m) embed = `<div class="av-video-wrap"><iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen frameborder="0" loading="lazy"></iframe></div>`;
      } else if (source === 'vimeo') {
        const m = url.match(/vimeo\.com\/(\d+)/);
        if (m) embed = `<div class="av-video-wrap"><iframe src="https://player.vimeo.com/video/${m[1]}" allowfullscreen frameborder="0" loading="lazy"></iframe></div>`;
      }
      if (!embed) embed = `<a class="av-link" href="${BM.esc(url)}" target="_blank" rel="noopener"><span class="av-link__url">${BM.esc(url)}</span><span class="av-link__arrow">${icon('external-link', { size: 16 })}</span></a>`;
      inner = `${title ? `<p class="av-video-title">${BM.esc(title)}</p>` : ''}${embed}`;

    } else if (block.type === 'exercise') {
      const items = block.data.items || [];
      inner = !items.length
        ? `<p class="av-file-none">Niciun exercițiu adăugat.</p>`
        : items.map((it, i) => `
            <div class="av-exercise-item">
              <span class="av-exercise-item__num">${i + 1}</span>
              <div class="av-exercise-item__body">
                <div class="av-exercise-item__title">${BM.esc(it.title)}</div>
                <div class="av-exercise-item__statement math-content">${BM.trustedNl2br(it.statement)}</div>
              </div>
            </div>`).join('');

    } else if (['pdf', 'image', 'file', 'document'].includes(block.type)) {
      const items = block.data.items || [];
      if (!items.length) {
        inner = `<p class="av-file-none">Niciun fișier atașat.</p>`;
      } else {
        inner = items.map(item => {
          if (item.storage_path) {
            const { data: urlData } = BMAuth.supabase.storage
              .from('assignment-files').getPublicUrl(item.storage_path);
            return `
              <div class="av-file-item">
                <span class="av-file-item__icon">${typeIcon}</span>
                <div class="av-file-item__info">
                  <span class="av-file-item__name">${BM.esc(item.filename)}</span>
                  <span class="av-file-item__size">${_wzFmtSize(item.size)}</span>
                </div>
                <div class="av-file-item__actions">
                  <a class="btn btn--outline av-file-item__view"
                     href="${BM.esc(urlData.publicUrl)}" target="_blank" rel="noopener">${icon('eye', { size: 16 })} Vizualizează</a>
                  <button class="btn btn--primary av-file-item__dl"
                          data-url="${BM.esc(urlData.publicUrl)}"
                          data-filename="${BM.esc(item.filename)}">${icon('download', { size: 16 })} Descarcă</button>
                </div>
              </div>`;
          } else {
            return `
              <div class="av-file-item av-file-item--error">
                <span class="av-file-item__icon">${typeIcon}</span>
                <div class="av-file-item__info">
                  <span class="av-file-item__name">${BM.esc(item.filename)}</span>
                  <span class="av-file-item__size">${_wzFmtSize(item.size)}</span>
                </div>
                <span class="av-file-item__note">Editează tema și reîncarcă fișierul</span>
              </div>`;
          }
        }).join('');
      }
    }

    return `
      <div class="av-block">
        <div class="av-block__type">${typeIcon} ${typeLabel}</div>
        <div class="av-block__inner">${inner}</div>
      </div>`;
  }

  /* ═══════════════════════════════════════════════════════════════
     ASSIGNMENT WIZARD
  ═══════════════════════════════════════════════════════════════ */

  async function openAssignmentWizard(existing = null) {
    document.getElementById('assignmentWizard')?.remove();

    let existingBlock = null;
    if (existing) {
      const { data } = await BMAuth.supabase
        .from('assignment_blocks').select('*')
        .eq('assignment_id', existing.id).order('position').limit(1).maybeSingle();
      existingBlock = data;
    }

    wz = {
      existingId:   existing?.id   || null,
      step:         1,
      type:         existingBlock?.type || null,
      blockData:    existingBlock?.data || {},
      title:        existing?.title        || '',
      instructions: existing?.instructions || existing?.description || '',
      dueDate:      existing?.due_date     || '',
      points:       existing?.points       ?? 10,
      visibility:   existing?.visibility   || 'published',
      _pendingFiles: [],
      _removedPaths: [],
    };

    _wzShowModal();
  }

  function _wzShowModal() {
    const modal = document.createElement('div');
    modal.id = 'assignmentWizard';
    modal.className = 'wz-overlay';
    modal.innerHTML = `
      <div class="wz-backdrop" id="wzBackdrop"></div>
      <div class="wz-dialog" role="dialog">
        <div class="wz-head">
          <span class="wz-head__title">${wz.existingId ? 'Editează Tema' : 'Temă Nouă'}</span>
          <div class="wz-steps" id="wzSteps"></div>
          <button class="icon-btn cd-x" id="wzCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="wz-body" id="wzBody"></div>
        <div class="wz-foot">
          <button class="btn btn--surface" id="wzBackBtn">${icon('arrow-left', { size: 16 })} Înapoi</button>
          <button class="btn btn--primary"  id="wzNextBtn">Continuă ${icon('arrow-right', { size: 16 })}</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    modal.querySelector('#wzBackdrop').onclick = _wzClose;
    modal.querySelector('#wzCloseBtn').onclick  = _wzClose;
    modal.querySelector('#wzBackBtn').onclick   = _wzBack;
    modal.querySelector('#wzNextBtn').onclick   = _wzNext;

    _wzRender();
  }

  function _wzClose() {
    document.getElementById('assignmentWizard')?.remove();
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    wz = null;
  }

  function _wzRender() {
    const body    = document.getElementById('wzBody');
    const steps   = document.getElementById('wzSteps');
    const backBtn = document.getElementById('wzBackBtn');
    const nextBtn = document.getElementById('wzNextBtn');
    if (!body || !steps || !backBtn || !nextBtn) return;

    const labels = ['Tip', 'Conținut', 'Setări'];
    steps.innerHTML = labels.map((l, i) => `
      <div class="wz-step-item">
        <div class="wz-step-dot${i + 1 < wz.step ? ' wz-step-dot--done' : ''}${i + 1 === wz.step ? ' wz-step-dot--active' : ''}">
          ${i + 1 < wz.step ? icon('check', { size: 16 }) : i + 1}
        </div>
        <span class="wz-step-label">${l}</span>
      </div>
      ${i < 2 ? '<div class="wz-step-line"></div>' : ''}
    `).join('');

    backBtn.style.visibility = wz.step === 1 ? 'hidden' : '';
    nextBtn.innerHTML = wz.step === 3
      ? (wz.existingId ? 'Salvează' : 'Publică Tema')
      : `Continuă ${icon('arrow-right', { size: 16 })}`;

    if (wz.step === 1) body.innerHTML = _wzStep1();
    if (wz.step === 2) body.innerHTML = _wzStep2();
    if (wz.step === 3) { body.innerHTML = _wzStep3(); _initWzDatePicker(); }

    if (wz.step === 1) {
      /* Schimbarea tipului de conținut abandonează fișierele adunate pentru
         tipul anterior — cele deja urcate (au storage_path) sunt trecute în
         coada de ștergere (wz._removedPaths) ca să nu rămână orfane în
         Storage, nu doar aruncate din wz.blockData. */
      const setType = newType => {
        if (newType !== wz.type) {
          (wz.blockData.items || []).forEach(item => {
            if (item.storage_path) wz._removedPaths.push(item.storage_path);
          });
          wz.blockData = {};
          wz._pendingFiles = [];
        }
        wz.type = newType;
      };
      body.querySelectorAll('.wz-type-card:not([disabled])').forEach(card => {
        card.addEventListener('click', () => {
          body.querySelectorAll('.wz-type-card').forEach(c => c.classList.remove('wz-type-card--selected'));
          card.classList.add('wz-type-card--selected');
          setType(card.dataset.type);
        });
        card.addEventListener('dblclick', () => {
          body.querySelectorAll('.wz-type-card').forEach(c => c.classList.remove('wz-type-card--selected'));
          card.classList.add('wz-type-card--selected');
          setType(card.dataset.type);
          _wzNext();
        });
      });
    }

    if (wz.step === 2 && ['pdf', 'image', 'file'].includes(wz.type)) {
      const fi = body.querySelector('#wzFileInput');
      const fl = body.querySelector('#wzFileList');
      if (fi && fl) {
        const renderList = () => {
          const existing = wz.blockData.items || [];
          fl.innerHTML =
            existing.map((f, i) => `
              <div class="wz-file-item">
                <span class="wz-file-item__name">${BM.esc(f.filename)}</span>
                <span class="wz-file-item__size">${_wzFmtSize(f.size)}</span>
                <button type="button" class="wz-file-item__remove" data-kind="existing" data-idx="${i}" title="Șterge">${icon('x', { size: 16 })}</button>
              </div>`).join('') +
            wz._pendingFiles.map((f, i) => `
              <div class="wz-file-item">
                <span class="wz-file-item__name">${BM.esc(f.name)}</span>
                <span class="wz-file-item__size">${_wzFmtSize(f.size)}</span>
                <button type="button" class="wz-file-item__remove" data-kind="pending" data-idx="${i}" title="Șterge">${icon('x', { size: 16 })}</button>
              </div>`).join('');
        };
        renderList();

        /* Selecția nativă a input-ului de fișiere e înlocuită la fiecare
           alegere nouă, nu adăugată — acumulăm manual în wz._pendingFiles,
           cu deduplicare pe nume+dimensiune, ca să poți alege fișiere în
           mai multe reprize (input sau drop) fără să le pierzi pe cele
           anterioare. */
        const addPendingFiles = fileList => {
          const seen = new Set(wz._pendingFiles.map(f => f.name + '|' + f.size));
          Array.from(fileList).forEach(f => {
            const key = f.name + '|' + f.size;
            if (!seen.has(key)) { wz._pendingFiles.push(f); seen.add(key); }
          });
          renderList();
        };

        fi.addEventListener('change', () => {
          addPendingFiles(fi.files);
          fi.value = '';
        });

        /* Drop-ul ocolește <input accept>/<input multiple> — browserul le
           impune doar în dialogul nativ — așa că le reaplicăm manual aici,
           altfel un bloc "PDF" (accept=".pdf,...", multiple=false) ar putea
           primi prin drop orice tip de fișier, în orice număr. */
        const filterByAccept = fileList => {
          const acceptAttr = (fi.accept || '').trim();
          let files = Array.from(fileList);
          if (acceptAttr && acceptAttr !== '*') {
            const patterns = acceptAttr.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
            files = files.filter(f => {
              const name = f.name.toLowerCase();
              const type = (f.type || '').toLowerCase();
              return patterns.some(p =>
                p.endsWith('/*') ? type.startsWith(p.slice(0, -1)) :
                p.startsWith('.') ? name.endsWith(p) : type === p);
            });
          }
          if (!fi.multiple) files = files.slice(0, 1);
          return files;
        };

        /* Zona "Trage fișierul aici" era doar text — <label> nu primește
           drop-uri automat, așa că fără aceste listenere browserul deschidea
           fișierul tras într-un tab nou în loc să-l încarce. */
        const dropZone = body.querySelector('.wz-upload-drop');
        if (dropZone) {
          dropZone.addEventListener('dragover', e => {
            e.preventDefault();
            dropZone.classList.add('wz-upload-drop--over');
          });
          dropZone.addEventListener('dragleave', () => dropZone.classList.remove('wz-upload-drop--over'));
          dropZone.addEventListener('drop', e => {
            e.preventDefault();
            dropZone.classList.remove('wz-upload-drop--over');
            const files = filterByAccept(e.dataTransfer.files);
            if (!files.length) { BM.toast('Tip de fișier neacceptat pentru acest bloc.', 'error'); return; }
            addPendingFiles(files);
          });
        }

        /* Fișierele deja urcate (au storage_path) sunt doar marcate spre
           ștergere aici — ștergerea fizică din Storage se face abia la
           _wzSave(), ca un „Anulează" pe wizard să nu lase nimic șters
           din greșeală. Fișierele încă neurcate se scot direct din listă. */
        fl.addEventListener('click', e => {
          const btn = e.target.closest('.wz-file-item__remove');
          if (!btn) return;
          const idx = parseInt(btn.dataset.idx, 10);
          if (btn.dataset.kind === 'existing') {
            const [removed] = (wz.blockData.items || []).splice(idx, 1);
            if (removed?.storage_path) wz._removedPaths.push(removed.storage_path);
          } else {
            wz._pendingFiles.splice(idx, 1);
          }
          renderList();
        });
      }
    }

    if (wz.step === 2 && wz.type === 'exercise') {
      body.querySelector('#wzAddExerciseBtn').onclick = () => openTemaExercisePicker();
      const exList = body.querySelector('#wzExerciseList');
      exList.addEventListener('click', e => {
        const removeBtn = e.target.closest('[data-remove-wz-ex]');
        if (removeBtn) {
          (wz.blockData.items || []).splice(Number(removeBtn.dataset.removeWzEx), 1);
          _wzRender();
          return;
        }
        const toggleBtn = e.target.closest('[data-toggle-wz-ex]');
        if (toggleBtn) {
          const preview = exList.querySelector(`[data-preview-wz-ex="${toggleBtn.dataset.toggleWzEx}"]`);
          const willShow = preview.hidden;
          preview.hidden = !willShow;
          toggleBtn.classList.toggle('wz-exercise-item__toggle--open', willShow);
          // Lazy, once-only render — the source text never changes from here,
          // so re-running KaTeX on every toggle would just be wasted work.
          if (willShow && !preview.dataset.rendered) {
            BM.renderMath(preview);
            preview.dataset.rendered = '1';
          }
        }
      });
      // Typed directly into wz.blockData.items — no re-render on every
      // keystroke, since rebuilding the list would blow away input focus
      // and cursor position mid-edit.
      exList.addEventListener('input', e => {
        const input = e.target.closest('[data-ex-title]');
        if (!input) return;
        const item = (wz.blockData.items || [])[Number(input.dataset.exTitle)];
        if (item) item.title = input.value;
      });
    }
  }

  function _wzStep1() {
    return `
      <p class="wz-subtitle">Alege tipul principal de conținut al temei:</p>
      <div class="wz-type-grid">
        ${WZ_TYPES.map(t => `
          <button class="wz-type-card${wz.type === t.id ? ' wz-type-card--selected' : ''}${t.soon ? ' wz-type-card--soon' : ''}"
                  data-type="${t.id}" ${t.soon ? 'disabled' : ''}>
            <span class="wz-type-card__icon">${t.icon}</span>
            <span class="wz-type-card__label">${t.label}</span>
            <span class="wz-type-card__desc">${t.desc}</span>
            ${t.soon ? '<span class="wz-type-card__badge">În curând</span>' : ''}
          </button>`).join('')}
      </div>`;
  }

  function _wzStep2() {
    const label = WZ_TYPES.find(t => t.id === wz.type)?.label || wz.type;

    const textCfg = () => `
      <div class="cls-form-field">
        <label class="cls-form-label">Conținut *</label>
        <textarea id="wzTextContent" class="cls-form-input cls-form-textarea" rows="10"
                  placeholder="Scrieți exercițiile, instrucțiunile sau conținutul temei…"
                  >${BM.esc(wz.blockData.content || '')}</textarea>
      </div>`;

    const linkCfg = () => `
      <div class="cls-form-field">
        <label class="cls-form-label">URL *</label>
        <input type="url" id="wzLinkUrl" class="cls-form-input"
               placeholder="https://…" value="${BM.esc(wz.blockData.url || '')}">
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Titlu link (opțional)</label>
        <input type="text" id="wzLinkTitle" class="cls-form-input"
               placeholder="ex: Articol despre fotosinteza"
               value="${BM.esc(wz.blockData.title || '')}">
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Descriere (opțional)</label>
        <input type="text" id="wzLinkDesc" class="cls-form-input"
               placeholder="Context sau instrucțiuni"
               value="${BM.esc(wz.blockData.description || '')}">
      </div>`;

    const videoCfg = () => `
      <div class="cls-form-field">
        <label class="cls-form-label">URL Video *</label>
        <input type="url" id="wzVideoUrl" class="cls-form-input"
               placeholder="https://youtube.com/… sau https://vimeo.com/…"
               value="${BM.esc(wz.blockData.url || '')}">
        <span class="cls-form-hint">YouTube, Vimeo sau orice link video</span>
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Titlu video (opțional)</label>
        <input type="text" id="wzVideoTitle" class="cls-form-input"
               placeholder="ex: Lecție cap. 5 · Ecuații"
               value="${BM.esc(wz.blockData.title || '')}">
      </div>`;

    const fileCfg = (accept, multiple, hint) => `
        <div class="wz-upload-zone">
          <input type="file" id="wzFileInput" class="wz-file-input"
                 accept="${accept}" ${multiple ? 'multiple' : ''}>
          <label for="wzFileInput" class="wz-upload-drop">
            <span class="wz-upload-drop__icon">${icon('upload', { size: 48 })}</span>
            <span class="wz-upload-drop__main">Trage fișierul aici sau <u>alege din calculator</u></span>
            <span class="wz-upload-drop__hint">${hint}</span>
          </label>
          <div class="wz-file-list" id="wzFileList"></div>
        </div>`;

    // Exercises come from the same culegere-scanning picker as Simulări
    // (openTemaExercisePicker → openSimExercisePicker('tema')) — no answer/
    // grading fields, since a student just reads the statement and submits
    // a photo of their solved notebook page the same way as any other temă
    // (see _loadStudentSubmission/_wireStudentSubmit, unrelated to blocks).
    const exerciseCfg = () => {
      const items = wz.blockData.items || [];
      return `
        <div class="wz-exercise-list" id="wzExerciseList">
          ${items.length ? items.map((it, i) => `
            <div class="wz-exercise-item">
              <div class="wz-exercise-item__row">
                <span class="wz-exercise-item__num">${i + 1}</span>
                <input type="text" class="wz-exercise-item__title-input" data-ex-title="${i}"
                       value="${BM.esc(it.title)}" placeholder="Titlul exercițiului">
                <button type="button" class="wz-exercise-item__toggle" data-toggle-wz-ex="${i}" title="Previzualizează enunțul">${icon('chevron-down', { size: 14 })}</button>
                <button type="button" class="wz-exercise-item__remove" data-remove-wz-ex="${i}" title="Elimină">${icon('x', { size: 14 })}</button>
              </div>
              <div class="wz-exercise-item__preview math-content" data-preview-wz-ex="${i}" hidden>${BM.trustedNl2br(it.statement)}</div>
            </div>`).join('') : `<p class="cls-form-hint">Niciun exercițiu adăugat încă.</p>`}
        </div>
        <button type="button" class="btn btn--surface" id="wzAddExerciseBtn">${crIco('plus', 22)} Adaugă exerciții din culegere</button>`;
    };

    const cfg = {
      text:      textCfg,
      link:      linkCfg,
      video:     videoCfg,
      pdf:       () => fileCfg('.pdf,.doc,.docx', false, 'PDF, DOC, DOCX · Max 20MB'),
      image:     () => fileCfg('image/*',         true,  'JPG, PNG, GIF, WebP · Max 10MB per fișier'),
      file:      () => fileCfg('*',               true,  'Orice tip de fișier · Max 50MB'),
      exercise:  exerciseCfg,
    };

    const content = cfg[wz.type]
      ? cfg[wz.type]()
      : `<div class="wz-soon-msg">
           <span>${icon('construction', { size: 48 })}</span>
           <p>Acest tip de conținut este în curs de dezvoltare.</p>
         </div>`;

    return `
      <p class="wz-subtitle">Configurează conținutul: <strong>${label}</strong></p>
      ${content}`;
  }

  function _initWzDatePicker() {
    const el = document.getElementById('wzDueDate');
    if (!el || !window.flatpickr) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    flatpickr(el, {
      locale: window.flatpickr.l10ns?.ro || 'default',
      dateFormat: 'Y-m-d',
      minDate: wz.existingId ? null : 'today',
      defaultDate: wz.dueDate || null,
      disableMobile: true,
      allowInput: false,
      theme: isDark ? 'dark' : 'light',
      onChange(selectedDates, dateStr) { wz.dueDate = dateStr; }
    });
  }

  function _wzStep3() {
    const today = new Date().toISOString().split('T')[0];
    return `
      <div class="cls-form-field">
        <label class="cls-form-label">Titlu *</label>
        <input type="text" id="wzTitle" class="cls-form-input"
               placeholder="ex: Fișă recapitulativă cap. 5" maxlength="150"
               value="${BM.esc(wz.title)}">
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Instrucțiuni pentru elevi</label>
        <textarea id="wzInstructions" class="cls-form-input cls-form-textarea" rows="3"
                  placeholder="Rezolvați toate exercițiile și predați până la data limită…"
                  >${BM.esc(wz.instructions)}</textarea>
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Termen limită *</label>
        <input type="date" id="wzDueDate" class="cls-form-input"
               ${!wz.existingId ? `min="${today}"` : ''}
               value="${BM.esc(wz.dueDate)}">
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Vizibilitate</label>
        <div class="wz-vis-row">
          <label class="wz-radio">
            <input type="radio" name="wzVis" value="published" ${wz.visibility !== 'draft' ? 'checked' : ''}>
            <span class="wz-radio__dot"></span>
            <span>Publică, elevii o văd imediat</span>
          </label>
          <label class="wz-radio">
            <input type="radio" name="wzVis" value="draft" ${wz.visibility === 'draft' ? 'checked' : ''}>
            <span class="wz-radio__dot"></span>
            <span>Draft, salvată, invizibilă elevilor</span>
          </label>
        </div>
      </div>`;
  }

  function _wzNext() {
    if (wz.step === 1) {
      if (!wz.type) { BM.toast('Alege un tip de conținut.', 'error'); return; }
      wz.step = 2; _wzRender(); return;
    }
    if (wz.step === 2) {
      if (!_wzCollect()) return;
      wz.step = 3; _wzRender(); return;
    }
    if (wz.step === 3) _wzSave();
  }

  function _wzBack() {
    if (wz.step > 1) { wz.step--; _wzRender(); }
  }

  function _wzCollect() {
    if (wz.type === 'text') {
      const c = document.getElementById('wzTextContent')?.value.trim();
      if (!c) { BM.toast('Introduceți conținutul textului.', 'error'); return false; }
      wz.blockData = { content: c, format: 'markdown' };
      return true;
    }
    if (wz.type === 'link') {
      const url = document.getElementById('wzLinkUrl')?.value.trim();
      if (!url) { BM.toast('Introduceți URL-ul.', 'error'); return false; }
      wz.blockData = {
        url,
        title:       document.getElementById('wzLinkTitle')?.value.trim() || '',
        description: document.getElementById('wzLinkDesc')?.value.trim()  || ''
      };
      return true;
    }
    if (wz.type === 'video') {
      const url = document.getElementById('wzVideoUrl')?.value.trim();
      if (!url) { BM.toast('Introduceți URL-ul video.', 'error'); return false; }
      let src = 'other';
      if (url.includes('youtube.com') || url.includes('youtu.be')) src = 'youtube';
      else if (url.includes('vimeo.com')) src = 'vimeo';
      wz.blockData = { url, source: src, title: document.getElementById('wzVideoTitle')?.value.trim() || '' };
      return true;
    }
    if (['pdf', 'image', 'file'].includes(wz.type)) {
      /* Nu suprascrie wz.blockData.items aici — conține fișierele deja
         urcate care au supraviețuit eventualelor ștergeri din listă.
         Fișierele noi (wz._pendingFiles) se urcă și se adaugă la această
         listă abia în _wzSave(), o singură dată. */
      if (!wz.blockData.items) wz.blockData = { items: [] };
      return true;
    }
    if (wz.type === 'exercise') {
      // wz.blockData.items is already populated directly by the picker
      // (openTemaExercisePicker → _simCulegereCommitQueue) — nothing to
      // read from step-2 form fields here, just confirm it's non-empty.
      if (!wz.blockData.items || !wz.blockData.items.length) {
        BM.toast('Adaugă cel puțin un exercițiu.', 'error');
        return false;
      }
      return true;
    }
    wz.blockData = {};
    return true;
  }

  async function _wzSave() {
    const title        = document.getElementById('wzTitle')?.value.trim();
    const instructions = document.getElementById('wzInstructions')?.value.trim() || '';
    const dueDate      = document.getElementById('wzDueDate')?.value;
    const points       = 10;
    const visibility   = document.querySelector('input[name="wzVis"]:checked')?.value || 'published';

    if (!title)   { BM.toast('Introduceți titlul temei.', 'error');    document.getElementById('wzTitle')?.focus();   return; }
    if (!dueDate) { BM.toast('Selectați termenul limită.', 'error');   document.getElementById('wzDueDate')?.focus(); return; }

    const btn = document.getElementById('wzNextBtn');
    btn.disabled = true; btn.textContent = 'Se salvează…';

    try {
      let aid = wz.existingId;

      /* Șterge definitiv din Storage fișierele scoase din listă în wizard
         (marcate în wz._removedPaths la click pe ✕) — ÎNAINTE de a atinge
         rândul assignment_blocks, ca dacă ștergerea din Storage eșuează
         (ex. permisiune lipsă) să nu fi pierdut deja conținutul din DB. */
      if (wz._removedPaths?.length) {
        const { error: rmErr } = await BMAuth.supabase.storage
          .from('assignment-files').remove(wz._removedPaths);
        if (rmErr) throw rmErr;
      }

      if (wz.existingId) {
        const { error } = await BMAuth.supabase.from('assignments')
          .update({ title, instructions, due_date: dueDate, points, visibility,
                    updated_at: new Date().toISOString() })
          .eq('id', wz.existingId);
        if (error) throw error;
        await BMAuth.supabase.from('assignment_blocks').delete().eq('assignment_id', wz.existingId);
      } else {
        const { data, error } = await BMAuth.supabase.from('assignments')
          .insert({ class_id: classData.id, created_by: BMAuth.user.id,
                    title, instructions, due_date: dueDate, points, visibility })
          .select('id').single();
        if (error) throw error;
        aid = data.id;
      }

      /* Upload fișiere în Supabase Storage (dacă există) */
      if (['pdf', 'image', 'file', 'document'].includes(wz.type) && wz._pendingFiles?.length > 0) {
        btn.textContent = 'Se urcă fișierele…';
        const uploadedItems = [];
        for (const file of wz._pendingFiles) {
          const ext  = file.name.split('.').pop();
          const slug = Math.random().toString(36).slice(2, 8);
          const path = `${aid}/${slug}.${ext}`;
          const { error: upErr } = await BMAuth.supabase.storage
            .from('assignment-files').upload(path, file, { upsert: false });
          if (upErr) throw new Error('Upload fișier: ' + upErr.message);
          uploadedItems.push({ filename: file.name, size: file.size,
                               mime_type: file.type, storage_path: path });
        }
        wz.blockData.items = [...(wz.blockData.items || []), ...uploadedItems];
        btn.textContent = 'Se salvează…';
      }

      if (wz.type && Object.keys(wz.blockData).length > 0) {
        const { error } = await BMAuth.supabase.from('assignment_blocks')
          .insert({ assignment_id: aid, type: wz.type, position: 0, data: wz.blockData });
        if (error) throw error;
      }

      BM.toast(wz.existingId ? 'Tema a fost actualizată!' : 'Tema a fost publicată!', 'success');
      if (!wz.existingId) BMPush?.sendClassPush(classData.id, 'assignment');
      _wzClose();
      await loadTemeTab();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
      btn.disabled = false;
      btn.textContent = wz.existingId ? 'Salvează' : 'Publică Tema';
    }
  }

  function _wzFmtSize(b) {
    if (!b) return '';
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1048576).toFixed(1) + ' MB';
  }

  async function deleteAssignment(assignmentId, assignmentTitle) {
    const ok = await showConfirmDialog({
      icon:        icon('trash-2', { size: 48, className: 'icon--error' }),
      title:       'Ștergi tema?',
      message:     '„' + assignmentTitle + '" va fi ștearsă definitiv.',
      confirmText: 'Șterge'
    });
    if (!ok) return;

    try {
      const { error } = await BMAuth.supabase
        .from('assignments')
        .delete()
        .eq('id', assignmentId);
      if (error) throw error;
      BM.toast('Tema a fost ștearsă.', 'info');
      await loadTemeTab();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    }
  }

  // One-click "make it visible to students" for a draft assignment — the
  // wizard's own 3-step flow is the only other way to flip this bit, which
  // is needlessly heavy for what's just a single column update.
  async function publishAssignment(assignmentId, assignmentTitle) {
    try {
      const { error } = await BMAuth.supabase
        .from('assignments')
        .update({ visibility: 'published' })
        .eq('id', assignmentId);
      if (error) throw error;
      BM.toast(`„${assignmentTitle}" a fost publicată.`, 'success');
      await loadTemeTab();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    }
  }

  async function archiveAssignment(assignmentId, assignmentTitle) {
    try {
      const [{ data: blocks, error: blocksFetchErr }, { data: subs, error: subsFetchErr }] = await Promise.all([
        BMAuth.supabase.from('assignment_blocks').select('data').eq('assignment_id', assignmentId),
        BMAuth.supabase.from('homework_submissions').select('files, grade_confirmed').eq('assignment_id', assignmentId)
      ]);
      if (blocksFetchErr) throw blocksFetchErr;
      if (subsFetchErr) throw subsFetchErr;

      const unconfirmed = (subs || []).filter(s => !s.grade_confirmed).length;
      const warnMsg = unconfirmed > 0
        ? `Atenție: ${unconfirmed} elev(i) nu au notă confirmată, fișierele lor vor fi șterse oricum. `
        : '';

      const ok = await showConfirmDialog({
        icon:        icon('archive', { size: 48, className: 'icon--warning' }),
        title:       'Arhivezi tema?',
        message:     warnMsg + `Instrucțiunile, pozele tale și pozele elevilor pentru „${assignmentTitle}" vor fi șterse permanent. Notele elevilor rămân salvate în catalog.`,
        confirmText: 'Arhivează'
      });
      if (!ok) return;

      const paths = [
        ...(blocks || []).flatMap(b => (b.data?.items || []).map(i => i.storage_path).filter(Boolean)),
        ...(subs   || []).flatMap(s => (s.files      || []).map(f => f.storage_path).filter(Boolean))
      ];

      if (paths.length) {
        const { error: rmErr } = await BMAuth.supabase.storage.from('assignment-files').remove(paths);
        if (rmErr) throw rmErr;
      }

      const { error: blocksErr } = await BMAuth.supabase
        .from('assignment_blocks').delete().eq('assignment_id', assignmentId);
      if (blocksErr) throw blocksErr;

      const { error: aErr } = await BMAuth.supabase
        .from('assignments')
        .update({ instructions: '', archived_at: new Date().toISOString() })
        .eq('id', assignmentId);
      if (aErr) throw aErr;

      const { error: subsErr } = await BMAuth.supabase
        .from('homework_submissions').update({ files: [] }).eq('assignment_id', assignmentId);
      if (subsErr) throw subsErr;

      BM.toast('Tema a fost arhivată, fișierele au fost șterse, notele au rămas.', 'success');
      await loadTemeTab();
    } catch (e) {
      BM.toast('Eroare la arhivare: ' + e.message, 'error');
    }
  }

  /* ─── Confirm dialog (reused pattern) ──────────────────────────── */
  function showConfirmDialog({ title, message, confirmText = 'Confirmă', icon: iconHtml = icon('triangle-alert', { size: 48, className: 'icon--warning' }) }) {
    return new Promise(resolve => {
      const overlay = document.createElement('div');
      overlay.className = 'confirm-overlay';
      overlay.innerHTML = `
        <div class="confirm-dialog">
          <div class="confirm-dialog__body">
            <div class="confirm-dialog__icon">${iconHtml}</div>
            <div class="confirm-dialog__title">${title}</div>
            ${message ? `<p class="confirm-dialog__msg">${message}</p>` : ''}
          </div>
          <div class="confirm-dialog__foot">
            <button class="btn btn--surface" id="cdConfirmNo">Anulează</button>
            <button class="btn btn--danger"  id="cdConfirmYes">${confirmText}</button>
          </div>
        </div>
      `;
      const close = result => { overlay.remove(); document.documentElement.style.overflow = ''; document.body.style.overflow = ''; resolve(result); };
      overlay.addEventListener('click', e => { if (e.target === overlay) close(false); });
      overlay.querySelector('#cdConfirmNo').addEventListener('click',  () => close(false));
      overlay.querySelector('#cdConfirmYes').addEventListener('click', () => close(true));
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.appendChild(overlay);
      overlay.querySelector('#cdConfirmNo').focus();
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     SIMULĂRI TAB
  ═══════════════════════════════════════════════════════════════ */

  const SIM_STATUS_LABEL = { programata: 'Programată', activa: 'Activă', incheiata: 'Încheiată' };

  // classData.school_grade is a free string like "a 5-a" / "a 9-a" / "a 12-a"
  // (see classes-page.js's grade <select>); custom_exercises.grade uses short
  // codes '5'..'12'/'bac'. 12th grade maps to 'bac' since that's the existing
  // convention for the whole BAC-chapter exercise pool (BM.CATEGORIES has no
  // separate "grade 12" track — it IS the BAC track).
  function _gradeCodeFromSchoolGrade(schoolGrade) {
    const m = /(\d+)/.exec(schoolGrade || '');
    if (!m) return null;
    return m[1] === '12' ? 'bac' : m[1];
  }

  function simStatusBadge(status) {
    return `<span class="sim-badge sim-badge--${status}">${SIM_STATUS_LABEL[status] || status}</span>`;
  }

  function formatSimDateTime(iso) {
    if (!iso) return 'Fără dată programată';
    const d = new Date(iso);
    return d.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }) +
           ' · ' + d.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
  }

  // Short "d mon" label for a catalog column header — prefers the date the
  // simulation actually ran (started_at), falling back to when it was
  // scheduled for, then to when it was created.
  function _simColDate(s) {
    const iso = s.started_at || s.scheduled_at || s.created_at;
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
  }

  function _fmtDuration(ms) {
    const totalSec = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(totalSec / 60), s = totalSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  async function loadSimulariTab() {
    const content = document.getElementById('cdContent');
    if (!content) return;
    const isTeacher = BMAuth.role === 'profesor';

    // Defensive fallback — the pg_cron sweep already closes expired
    // simulations every minute regardless of any page being open.
    try { await BMAuth.supabase.rpc('run_simulation_expiry_sweep'); } catch (e) {}

    try {
      const { data: sims, error } = await BMAuth.supabase
        .from('simulations').select('*').eq('class_id', classData.id)
        .order('created_at', { ascending: false });
      if (error) throw error;

      const simList = sims || [];
      const simIds  = simList.map(s => s.id);

      let attemptsBySim = {};
      let myAttempts    = {};
      let memberCount   = 0;

      if (simIds.length > 0) {
        if (isTeacher) {
          const [{ data: attempts }, { data: members }] = await Promise.all([
            BMAuth.supabase.from('simulation_attempts')
              .select('simulation_id, student_id, student_name, status, grade_10, started_at')
              .in('simulation_id', simIds).order('started_at', { ascending: true }),
            BMAuth.supabase.from('class_members').select('student_id, student_name').eq('class_id', classData.id)
          ]);
          memberCount = (members || []).length;
          // A retake after reopen means a student can have several rows for
          // the same simulation — keep only the latest per (simulation,
          // student) so "x/y finalizat" counts students, not attempts, and
          // the card shows current status/grade, not a stale one.
          const latestBySimStudent = {};
          (attempts || []).forEach(a => {
            (latestBySimStudent[a.simulation_id] = latestBySimStudent[a.simulation_id] || {})[a.student_id] = a;
          });
          Object.keys(latestBySimStudent).forEach(simId => {
            attemptsBySim[simId] = Object.values(latestBySimStudent[simId]);
          });
        } else {
          const { data: mine } = await BMAuth.supabase.from('simulation_attempts')
            .select('*').eq('student_id', BMAuth.user.id).in('simulation_id', simIds)
            .order('started_at', { ascending: true });
          (mine || []).forEach(a => { myAttempts[a.simulation_id] = a; });
        }
      }

      // #cdContent is shared by every tab that doesn't have its own
      // sub-container — bail if the user already switched away while this
      // was in flight, so a slow fetch here can't clobber a newer tab.
      if (activeTab !== 'simulari') return;

      simCache = simList;
      const visible = isTeacher ? simList : simList.filter(s => s.status !== 'programata');

      const _simActive = visible.filter(s => s.status === 'activa').length;
      const _simSub = visible.length === 0 ? 'Nicio simulare încă'
        : `${visible.length} ${visible.length === 1 ? 'simulare' : 'simulări'}${_simActive ? ` · ${_simActive} ${_simActive === 1 ? 'activă' : 'active'}` : ''}`;
      content.innerHTML = `
        <div class="cr-bar">
          ${crIco('simulari', 44)}
          <div class="cr-bar__txt">
            <h2 class="cr-bar__title">Simulări</h2>
            <p class="cr-bar__sub">${_simSub}</p>
          </div>
          ${isTeacher ? `
          <div class="teme-toolbar sim-toolbar">
            <button class="btn btn--surface sim-tpl-btn" id="simFromTemplateBtn">${crIco('sablon', 26)} Șabloane</button>
            <button class="btn btn--primary" id="newSimBtn">${crIco('plus', 24)} Simulare Nouă</button>
          </div>` : ''}
        </div>
        <div class="sim-list${visible.length === 0 ? ' sim-list--empty' : ''}">
          ${visible.length === 0
            ? simEmpty(isTeacher)
            : visible.map(s => isTeacher
                ? simCardTeacher(s, attemptsBySim[s.id] || [], memberCount)
                : simCardStudent(s, myAttempts[s.id] || null)
              ).join('')}
        </div>`;

      document.getElementById('newSimBtn')?.addEventListener('click', () => openSimulationWizard());
      document.getElementById('simFromTemplateBtn')?.addEventListener('click', () => openSimTemplatePicker());

      if (isTeacher) {
        content.querySelectorAll('[data-sim-start]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); startSimulation(btn.dataset.simStart); }));
        content.querySelectorAll('[data-sim-end]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); endSimulation(btn.dataset.simEnd); }));
        content.querySelectorAll('[data-sim-reopen]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); reopenSimulation(btn.dataset.simReopen); }));
        content.querySelectorAll('[data-sim-edit]').forEach(btn => btn.addEventListener('click', e => {
          e.stopPropagation();
          const s = simCache.find(x => x.id === btn.dataset.simEdit);
          if (s) openSimulationWizard(s);
        }));
        content.querySelectorAll('[data-sim-delete]').forEach(btn => btn.addEventListener('click', e => {
          e.stopPropagation();
          deleteSimulation(btn.dataset.simDelete, btn.dataset.simTitle);
        }));
        content.querySelectorAll('[data-sim-save-template]').forEach(btn => btn.addEventListener('click', e => {
          e.stopPropagation();
          const s = simCache.find(x => x.id === btn.dataset.simSaveTemplate);
          if (s) openSaveTemplateModal(s);
        }));
        content.querySelectorAll('.csim-card--clickable').forEach(card => card.addEventListener('click', () => {
          const s = simCache.find(x => x.id === card.dataset.id);
          if (s) openSimulationLiveView(s);
        }));
      } else {
        content.querySelectorAll('[data-sim-begin]').forEach(btn => btn.addEventListener('click', () => _openSimForStudent(btn.dataset.simBegin)));
        content.querySelectorAll('[data-sim-results]').forEach(btn => btn.addEventListener('click', () => _openSimForStudent(btn.dataset.simResults)));
      }
    } catch (e) {
      if (activeTab !== 'simulari') return;
      content.innerHTML = `
        <div class="cd-placeholder">
          <div class="cd-placeholder__icon">${icon('triangle-alert', { size: 48, className: 'icon--warning' })}</div>
          <h3 class="cd-placeholder__title">Eroare la încărcare</h3>
          <p class="cd-placeholder__desc">${BM.esc(e.message)}</p>
        </div>`;
    }
  }

  function simEmpty(isTeacher) {
    return _owlEmpty('sim',
      isTeacher ? 'Nicio simulare creată' : 'Nicio simulare disponibilă',
      isTeacher ? 'Creează prima simulare pentru clasă.' : 'Profesorul nu a pornit nicio simulare încă.',
      'glasses');
  }

  function simCardTeacher(s, attempts, memberCount) {
    const finishedCount = attempts.filter(a => a.status === 'finalizata').length;
    return `
      <div class="csim-card csim-card--clickable" data-id="${s.id}">
        <div class="csim-card__row">
          ${crIco('simulari', 34)}
          <h3 class="csim-card__title">${BM.esc(s.title)}</h3>
          ${simStatusBadge(s.status)}
          <span class="csim-card__meta-item">${icon('calendar', { size: 16 })} ${formatSimDateTime(s.scheduled_at)}</span>
          <span class="csim-card__meta-item">${icon('timer', { size: 16 })} ${s.time_limit_minutes} min</span>
          <span class="csim-card__meta-item">${icon('users', { size: 16 })} ${finishedCount}/${memberCount} finalizat</span>
          <div class="csim-card__actions">
            ${s.status === 'programata' ? `<button class="btn btn--primary btn--sm" data-sim-start="${s.id}">${icon('play', { size: 16 })} Pornește acum</button>` : ''}
            ${s.status === 'activa'     ? `<button class="btn btn--surface btn--sm" data-sim-end="${s.id}">${icon('square', { size: 16 })} Încheie</button>` : ''}
            ${s.status === 'incheiata'  ? `<button class="btn btn--surface btn--sm" data-sim-reopen="${s.id}">${icon('refresh-cw', { size: 16 })} Redeschide</button>` : ''}
            ${s.status === 'programata' ? `<button class="teme-assignment__edit" data-sim-edit="${s.id}" title="Editează">${icon('pencil', { size: 16 })}</button>` : ''}
            <button class="teme-assignment__edit" data-sim-save-template="${s.id}" title="Salvează ca șablon" aria-label="Salvează ca șablon">${crIco('sablon', 26)}</button>
            <button class="teme-assignment__delete" data-sim-delete="${s.id}" data-sim-title="${BM.esc(s.title)}" title="Șterge">${icon('x', { size: 16 })}</button>
          </div>
        </div>
      </div>`;
  }

  function simCardStudent(s, attempt) {
    let action;
    if (attempt?.status === 'finalizata') {
      action = `<button class="btn btn--surface btn--sm" data-sim-results="${s.id}">${icon('chart-column', { size: 16 })} Vezi rezultatul</button>`;
    } else if (attempt?.status === 'in_progres') {
      action = `<button class="btn btn--primary btn--sm" data-sim-begin="${s.id}">${icon('play', { size: 16 })} Continuă</button>`;
    } else if (s.status === 'activa') {
      action = `<button class="btn btn--primary btn--sm" data-sim-begin="${s.id}">${icon('play', { size: 16 })} Începe simularea</button>`;
    } else {
      action = `<span class="sim-badge sim-badge--locked">Nu ai participat</span>`;
    }
    return `
      <div class="csim-card" data-id="${s.id}">
        <div class="csim-card__row">
          ${crIco('simulari', 34)}
          <h3 class="csim-card__title">${BM.esc(s.title)}</h3>
          ${simStatusBadge(s.status)}
          <span class="csim-card__meta-item">${icon('timer', { size: 16 })} ${s.time_limit_minutes} min</span>
          ${attempt?.status === 'finalizata' ? `<span class="csim-card__meta-item csim-card__meta-item--grade">${icon('star', { size: 16 })} Nota: ${attempt.grade_10 ?? '-'}</span>` : ''}
          <div class="csim-card__actions">${action}</div>
        </div>
      </div>`;
  }

  let _simExamActive = false;

  async function _openSimForStudent(simId) {
    const sim = simCache.find(s => s.id === simId);
    if (!sim) return;
    _simExamActive = true;
    window.onSimulareExamClosed = () => { _simExamActive = false; loadSimulariTab(); };
    await window.SimulareExam.start(sim);
  }

  /* ─── Teacher actions ────────────────────────────────────────────── */
  async function startSimulation(id) {
    try {
      const { error } = await BMAuth.supabase.from('simulations')
        .update({ status: 'activa', started_at: new Date().toISOString() }).eq('id', id);
      if (error) throw error;
      const sim = simCache.find(s => s.id === id);
      window.BMPush?.sendClassPush(classData.id, 'simulare_started', { sim_title: sim?.title || '' });
      BM.toast('Simularea a fost pornită!', 'success');
      await loadSimulariTab();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  async function endSimulation(id) {
    const ok = await showConfirmDialog({
      icon: icon('square', { size: 48 }), title: 'Încheie simularea?',
      message: 'Elevii care nu au început nu vor mai putea participa (poți redeschide oricând).',
      confirmText: 'Încheie'
    });
    if (!ok) return;
    try {
      const { error } = await BMAuth.supabase.from('simulations').update({ status: 'incheiata' }).eq('id', id);
      if (error) throw error;
      BM.toast('Simularea a fost încheiată.', 'info');
      await loadSimulariTab();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  async function reopenSimulation(id) {
    try {
      // Resetting started_at (not just status) matters for two reasons:
      // 1. The pg_cron expiry sweep closes any 'activa' simulation once
      //    started_at + time_limit_minutes has passed — without this, an
      //    old simulation reopened days after its original deadline would
      //    get auto-closed again within the next minute.
      // 2. simulare-exam.js's start() uses "did my last finalized attempt
      //    finish before this reopen?" (finished_at vs started_at) to
      //    decide whether a student gets a fresh retake or just sees their
      //    existing results — that comparison only works if started_at
      //    actually reflects the reopen time.
      const { error } = await BMAuth.supabase.from('simulations')
        .update({ status: 'activa', started_at: new Date().toISOString() }).eq('id', id);
      if (error) throw error;
      BM.toast('Simularea a fost redeschisă, elevii care au finalizat-o deja o pot relua.', 'success');
      await loadSimulariTab();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  async function deleteSimulation(id, title) {
    const ok = await showConfirmDialog({
      icon: icon('trash-2', { size: 48, className: 'icon--error' }), title: 'Ștergi simularea?',
      message: '„' + title + '" va fi ștearsă definitiv, împreună cu toate rezultatele elevilor.',
      confirmText: 'Șterge'
    });
    if (!ok) return;
    try {
      const { error } = await BMAuth.supabase.from('simulations').delete().eq('id', id);
      if (error) throw error;
      BM.toast('Simularea a fost ștearsă.', 'info');
      await loadSimulariTab();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  /* ─── Teacher live view ──────────────────────────────────────────── */
  let _openLiveSimId = null;
  let _reloadSimLiveTimer = null;

  function _debouncedSimLive() {
    if (!_openLiveSimId) return;
    clearTimeout(_reloadSimLiveTimer);
    _reloadSimLiveTimer = setTimeout(() => _refreshSimLiveBody(_openLiveSimId), 350);
  }

  function _closeSimLiveModal() {
    document.getElementById('simLiveModal')?.remove();
    _openLiveSimId = null;
  }

  async function openSimulationLiveView(s) {
    _closeSimLiveModal();
    _openLiveSimId = s.id;

    const modal = document.createElement('div');
    modal.id = 'simLiveModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog sim-live-dialog">
        <div class="classes-modal__head">
          <h3>${crIco('simulari', 26)} ${BM.esc(s.title)}</h3>
          <div style="display:flex;gap:6px;align-items:center">
            <button class="icon-btn" id="simLiveItemsBtn" title="Vezi exercițiile">${icon('clipboard-list', { size: 20 })}</button>
            <button class="icon-btn cd-x" id="simLiveCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
          </div>
        </div>
        <div class="classes-modal__body" id="simLiveBody">
          <div class="classes-loading"><div class="classes-spinner"></div></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('.classes-modal__backdrop').onclick = _closeSimLiveModal;
    modal.querySelector('#simLiveCloseBtn').onclick = _closeSimLiveModal;
    modal.querySelector('#simLiveItemsBtn').onclick = () => openSimItemsView(s);

    await _refreshSimLiveBody(s.id);
  }

  /* ─── Read-only view of a simulation's exercises (statement + correct
     answer), independent of any student attempt — used from the roster
     modal so a teacher can check what was actually asked without needing
     to open a specific student's graded attempt. */
  async function openSimItemsView(sim) {
    document.getElementById('simItemsModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'simItemsModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog sim-live-dialog">
        <div class="classes-modal__head">
          <h3>${icon('clipboard-list', { size: 20 })} Exerciții: ${BM.esc(sim.title)}</h3>
          <button class="icon-btn cd-x" id="simItemsCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body" id="simItemsBody">
          <div class="classes-loading"><div class="classes-spinner"></div></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const closeModal = () => modal.remove();
    modal.querySelector('.classes-modal__backdrop').onclick = closeModal;
    modal.querySelector('#simItemsCloseBtn').onclick = closeModal;

    const { data: items } = await BMAuth.supabase
      .from('simulation_items').select('*').eq('simulation_id', sim.id).order('position');
    const itemIds = (items || []).map(i => i.id);
    const { data: keys } = await BMAuth.supabase
      .from('simulation_answer_keys').select('*').in('simulation_item_id', itemIds);
    const options = await _simFetchOptionsFor(items || []);

    const keyMap = {}; (keys || []).forEach(k => { keyMap[k.simulation_item_id] = k.correct_answer; });
    const optLabel = (itemId, optionId) => (options[itemId] || []).find(o => o.id === optionId)?.label || '-';

    const totalPoints = (items || []).reduce((s, i) => s + (Number(i.points) || 0), 0);
    const rows = (items || []).map((it, idx) => {
      const isGrila = it.answer_type === 'grila';
      const correctAnswer = isGrila ? optLabel(it.id, keyMap[it.id]) : (keyMap[it.id] || '-');
      return `
        <div class="sim-result-card">
          <div class="sim-result-card__head">
            <span class="sim-result-card__idx">${idx + 1}</span>
            <span class="sim-result-card__pts">${it.points}p</span>
          </div>
          <div class="sim-result-card__statement math-content" id="simItemsStatement${idx}"></div>
          <div class="sim-result-card__answers">
            <div class="sim-result-answer sim-result-answer--correct">
              <span class="sim-result-answer__lbl">Răspuns corect</span>
              <span class="sim-result-answer__val">${BM.esc(BM.latexToPlain(correctAnswer))}</span>
            </div>
          </div>
        </div>`;
    }).join('');

    const body = document.getElementById('simItemsBody');
    body.innerHTML = `
      <p class="wz-subtitle" style="margin-bottom:14px">${(items || []).length} exerciții · ${totalPoints} puncte</p>
      <div class="sim-result-list">${rows || '<p>Niciun exercițiu.</p>'}</div>`;

    (items || []).forEach((it, idx) => {
      const el = document.getElementById('simItemsStatement' + idx);
      if (!el) return;
      el.innerHTML = BM.trustedNl2br(it.statement || '');
      BM.renderMath(el);
    });
  }

  async function _refreshSimLiveBody(simId) {
    const body = document.getElementById('simLiveBody');
    if (!body) return;

    // Defensive fallback — the pg_cron sweep already closes expired
    // simulations every minute regardless of any page being open.
    try { await BMAuth.supabase.rpc('run_simulation_expiry_sweep'); } catch (e) {}

    const sim = simCache.find(s => s.id === simId);
    const [{ data: members }, { data: attempts }] = await Promise.all([
      BMAuth.supabase.from('class_members').select('student_id, student_name').eq('class_id', classData.id),
      // Ascending order + overwrite-on-forEach below means attemptMap ends
      // up holding only each student's LATEST attempt — relevant once a
      // reopen + retake can leave a student with more than one row here.
      BMAuth.supabase.from('simulation_attempts').select('*').eq('simulation_id', simId).order('started_at', { ascending: true })
    ]);
    const attemptMap = {};
    (attempts || []).forEach(a => { attemptMap[a.student_id] = a; });

    let flagMap = {};
    if (sim?.supervised && attempts?.length) {
      const { data: flags } = await BMAuth.supabase
        .from('simulation_attempt_flags').select('*').in('attempt_id', attempts.map(a => a.id));
      (flags || []).forEach(f => { flagMap[f.attempt_id] = f.tab_switch_count; });
    }

    const rows = (members || []).map((m, idx) => {
      const a = attemptMap[m.student_id];
      const name = m.student_name || a?.student_name || ('Elev ' + (idx + 1));

      let statusBadge, statsHtml = '', violationHtml = '';
      if (!a) {
        statusBadge = `<span class="sim-badge sim-badge--locked">Nepornit</span>`;
      } else if (a.status === 'in_progres') {
        statusBadge = `<span class="sim-badge sim-badge--activa">În lucru</span>`;
      } else {
        const dur = _fmtDuration(new Date(a.finished_at) - new Date(a.started_at));
        statusBadge = `<span class="sim-badge sim-badge--incheiata">Finalizat</span>`;
        statsHtml = `
          <span class="sim-live-row__stat" title="Timp de rezolvare">${icon('timer', { size: 16 })} ${dur}</span>
          <span class="sim-live-row__stat" title="Puncte obținute">${icon('target', { size: 16 })} ${a.earned_points}/${a.total_points}p</span>
          <span class="sim-live-row__stat sim-live-row__stat--grade" title="Notă">${icon('star', { size: 16 })} ${a.grade_10 ?? '-'}</span>`;
      }
      const violations = flagMap[a?.id];
      if (violations > 0) {
        violationHtml = `<span class="sim-violation-badge" title="Mod supravegheat">${icon('triangle-alert', { size: 16 })} A părăsit fereastra de ${violations} ori</span>`;
      }

      return `
        <div class="sim-live-row${a?.status === 'finalizata' ? ' sim-live-row--clickable' : ''}" ${a?.status === 'finalizata' ? `data-attempt-id="${a.id}"` : ''}>
          <span class="sim-live-row__name">${BM.esc(name)}</span>
          <div class="sim-live-row__right">
            ${violationHtml}
            ${statsHtml}
            ${statusBadge}
          </div>
        </div>`;
    }).join('');

    body.innerHTML = `<div class="sim-live-list">${rows || '<p>Niciun elev în clasă.</p>'}</div>`;
    body.querySelectorAll('[data-attempt-id]').forEach(row => {
      row.addEventListener('click', () => openSimStudentDetail(row.dataset.attemptId));
    });
  }

  // options[itemId] = [{id, label, position}, ...] — mirrors the same helper
  // in simulare-exam.js (small enough not to worth sharing across modules).
  async function _simFetchOptionsFor(items) {
    const itemIds = items.filter(it => it.answer_type === 'grila').map(it => it.id);
    if (!itemIds.length) return {};
    const { data } = await BMAuth.supabase
      .from('simulation_item_options').select('*').in('simulation_item_id', itemIds).order('position');
    const byItem = {};
    (data || []).forEach(o => { (byItem[o.simulation_item_id] = byItem[o.simulation_item_id] || []).push(o); });
    return byItem;
  }

  /* ─── Catalog quick view: compact per-exercise summary, no full enunț ───
     Opened from a Catalog grade cell — a fast lookup, not a review tool.
     Deliberately skips fetching simulation_items.statement (no KaTeX render
     needed) and skips the feedback-editing UI from openSimStudentDetail —
     "Vezi detaliat" below hands off to that full view for anything beyond
     a quick glance. */
  async function openSimQuickView(attemptId) {
    document.getElementById('simQvModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'simQvModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog sim-qv-dialog">
        <div class="classes-modal__head">
          <h3 id="simQvTitle">Se încarcă…</h3>
          <button class="icon-btn cd-x" id="simQvCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body" id="simQvBody">
          <div class="classes-loading"><div class="classes-spinner"></div></div>
        </div>
        <div class="classes-modal__foot">
          <button class="btn btn--surface btn--sm" id="simQvDetailBtn">Vezi detaliat ${icon('arrow-right', { size: 16 })}</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const closeModal = () => {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
    modal.querySelector('.classes-modal__backdrop').onclick = closeModal;
    modal.querySelector('#simQvCloseBtn').onclick = closeModal;
    modal.querySelector('#simQvDetailBtn').onclick = () => { closeModal(); openSimStudentDetail(attemptId); };

    const { data: attempt } = await BMAuth.supabase.from('simulation_attempts').select('*').eq('id', attemptId).single();
    if (!attempt) { closeModal(); return; }
    const { data: sim } = await BMAuth.supabase.from('simulations').select('title, supervised').eq('id', attempt.simulation_id).single();

    // No `statement` in the select — this view never renders the enunț.
    const { data: items } = await BMAuth.supabase
      .from('simulation_items').select('id, position, title, points, answer_type')
      .eq('simulation_id', attempt.simulation_id).order('position');
    const itemIds = (items || []).map(i => i.id);

    const [{ data: keys }, { data: answers }, flagRow] = await Promise.all([
      BMAuth.supabase.from('simulation_answer_keys').select('*').in('simulation_item_id', itemIds),
      BMAuth.supabase.from('simulation_answers').select('*').eq('attempt_id', attemptId),
      sim?.supervised
        ? BMAuth.supabase.from('simulation_attempt_flags').select('*').eq('attempt_id', attemptId).maybeSingle()
        : Promise.resolve({ data: null })
    ]);
    const options = await _simFetchOptionsFor(items || []);

    const keyMap = {}; (keys || []).forEach(k => { keyMap[k.simulation_item_id] = k.correct_answer; });
    const answerMap = {}; (answers || []).forEach(a => { answerMap[a.simulation_item_id] = a; });
    const optLabel = (itemId, optionId) => (options[itemId] || []).find(o => o.id === optionId)?.label || '-';

    document.getElementById('simQvTitle').textContent = `${attempt.student_name || 'Elev'} · ${sim?.title || ''}`;

    const violations = flagRow?.data?.tab_switch_count || 0;
    const dur = attempt.finished_at ? _fmtDuration(new Date(attempt.finished_at) - new Date(attempt.started_at)) : '-';
    const grade = attempt.grade_10 != null ? parseFloat(attempt.grade_10) : null;
    const gradeCls = grade == null ? '' : grade >= 9 ? 'hi' : grade >= 7 ? 'ok' : grade >= 5 ? 'mid' : 'lo';

    const rows = (items || []).map((it, idx) => {
      const a = answerMap[it.id];
      const correct = !!a?.is_correct;
      const isGrila = it.answer_type === 'grila';
      const yourAnswer = isGrila ? (a?.answer_text ? optLabel(it.id, a.answer_text) : '(fără răspuns)') : (a?.answer_text || '(fără răspuns)');
      const correctAnswer = isGrila ? optLabel(it.id, keyMap[it.id]) : (keyMap[it.id] || '-');
      const compareLbl = isGrila ? 'Alese' : 'Al tău';
      return `
        <div class="sim-qv-row sim-qv-row--${correct ? 'ok' : 'no'}">
          <div class="sim-qv-row__top">
            <span class="sim-qv-row__idx">${idx + 1}. ${BM.esc(it.title || '')}</span>
            <span class="sim-qv-row__mark">${correct ? icon('circle-check', { size: 16 }) : icon('circle-x', { size: 16 })}</span>
            <span class="sim-qv-row__pts">${a?.points_earned ?? 0}/${it.points}p</span>
          </div>
          <div class="sim-qv-row__ans">${compareLbl}: ${BM.esc(yourAnswer)} · Corect: ${BM.esc(BM.latexToPlain(correctAnswer))}</div>
          ${a?.feedback_text ? `<div class="sim-qv-row__fb">${icon('message-circle', { size: 16 })} ${BM.esc(a.feedback_text)}</div>` : ''}
        </div>`;
    }).join('');

    const body = document.getElementById('simQvBody');
    body.innerHTML = `
      <div class="sim-qv-summary">
        <div class="sim-qv-grade sim-qv-grade--${gradeCls}">${attempt.grade_10 ?? '-'}</div>
        <div class="sim-qv-meta">
          <span class="sim-qv-meta__item">${icon('target', { size: 16 })} ${attempt.earned_points}/${attempt.total_points}p</span>
          <span class="sim-qv-meta__item">${icon('timer', { size: 16 })} ${dur}</span>
          ${violations > 0 ? `<span class="sim-violation-badge">${icon('triangle-alert', { size: 16 })} A părăsit fereastra de ${violations} ori</span>` : ''}
        </div>
      </div>
      <div class="sim-qv-list">${rows || '<p class="cs-empty">Niciun exercițiu.</p>'}</div>`;
  }

  /* ─── Per-student detail: per-exercise breakdown + teacher feedback ─── */
  async function openSimStudentDetail(attemptId) {
    document.getElementById('simDetailModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'simDetailModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog sim-live-dialog">
        <div class="classes-modal__head">
          <h3 id="simDetailTitle">Se încarcă…</h3>
          <button class="icon-btn cd-x" id="simDetailCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body" id="simDetailBody">
          <div class="classes-loading"><div class="classes-spinner"></div></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const closeModal = () => {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
    modal.querySelector('.classes-modal__backdrop').onclick = closeModal;
    modal.querySelector('#simDetailCloseBtn').onclick = closeModal;

    const { data: attempt } = await BMAuth.supabase.from('simulation_attempts').select('*').eq('id', attemptId).single();
    if (!attempt) { closeModal(); return; }
    const sim = simCache.find(s => s.id === attempt.simulation_id);

    const { data: items } = await BMAuth.supabase
      .from('simulation_items').select('*').eq('simulation_id', attempt.simulation_id).order('position');
    const itemIds = (items || []).map(i => i.id);

    const [{ data: keys }, { data: answers }, flagRow] = await Promise.all([
      BMAuth.supabase.from('simulation_answer_keys').select('*').in('simulation_item_id', itemIds),
      BMAuth.supabase.from('simulation_answers').select('*').eq('attempt_id', attemptId),
      sim?.supervised
        ? BMAuth.supabase.from('simulation_attempt_flags').select('*').eq('attempt_id', attemptId).maybeSingle()
        : Promise.resolve({ data: null })
    ]);
    const options = await _simFetchOptionsFor(items || []);

    const keyMap = {}; (keys || []).forEach(k => { keyMap[k.simulation_item_id] = k.correct_answer; });
    const answerMap = {}; (answers || []).forEach(a => { answerMap[a.simulation_item_id] = a; });
    const optLabel = (itemId, optionId) => (options[itemId] || []).find(o => o.id === optionId)?.label || '-';

    document.getElementById('simDetailTitle').textContent = `${attempt.student_name || 'Elev'} · ${sim?.title || ''}`;

    const violations = flagRow?.data?.tab_switch_count || 0;
    const rows = (items || []).map((it, idx) => {
      const a = answerMap[it.id];
      const correct = !!a?.is_correct;
      const isGrila = it.answer_type === 'grila';
      const yourAnswer = isGrila ? (a?.answer_text ? optLabel(it.id, a.answer_text) : '(fără răspuns)') : (a?.answer_text || '(fără răspuns)');
      const correctAnswer = isGrila ? optLabel(it.id, keyMap[it.id]) : (keyMap[it.id] || '-');
      const fb = a?.feedback_text || '';
      return `
        <div class="sim-result-card sim-result-card--${correct ? 'ok' : 'no'}">
          <div class="sim-result-card__head">
            <span class="sim-result-card__idx">${idx + 1}</span>
            <span class="sim-result-card__pts">${a?.points_earned ?? 0}/${it.points}p</span>
            <span class="sim-result-card__mark">${correct ? icon('circle-check', { size: 16 }) : icon('circle-x', { size: 16 })}</span>
          </div>
          <div class="sim-result-card__statement math-content" id="simDetailStatement${idx}"></div>
          <div class="sim-result-card__answers">
            <div class="sim-result-answer">
              <span class="sim-result-answer__lbl">Răspunsul elevului</span>
              <span class="sim-result-answer__val">${BM.esc(yourAnswer)}</span>
            </div>
            <div class="sim-result-answer sim-result-answer--correct">
              <span class="sim-result-answer__lbl">Răspuns corect</span>
              <span class="sim-result-answer__val">${BM.esc(BM.latexToPlain(correctAnswer))}</span>
            </div>
          </div>
          ${a ? `
          <div class="sim-detail-feedback" data-answer-id="${a.id}">
            <div class="sim-detail-feedback__view" style="${fb ? '' : 'display:none'}">
              ${icon('message-circle', { size: 16 })} <span class="sim-detail-feedback__text">${BM.esc(fb)}</span>
              <button type="button" class="sim-detail-feedback__editbtn" data-fb-edit="${a.id}">${icon('pencil', { size: 16 })} Editează</button>
            </div>
            <button type="button" class="btn btn--surface btn--sm" data-fb-add="${a.id}" style="${fb ? 'display:none' : ''}">+ Adaugă feedback</button>
            <div class="sim-detail-feedback__form" data-fb-form="${a.id}" style="display:none">
              <textarea class="cls-form-input cls-form-textarea" rows="2" data-fb-input="${a.id}" placeholder="ex: Ai uitat să verifici domeniul de definiție">${BM.esc(fb)}</textarea>
              <button type="button" class="btn btn--primary btn--sm" data-fb-save="${a.id}">Salvează</button>
            </div>
          </div>` : ''}
        </div>`;
    }).join('');

    const body = document.getElementById('simDetailBody');
    body.innerHTML = `
      ${violations > 0 ? `<div class="sim-violation-badge" style="margin-bottom:14px;display:inline-block">${icon('triangle-alert', { size: 16 })} A părăsit fereastra de ${violations} ori</div>` : ''}
      <div class="sim-result-summary" style="margin-bottom:16px">
        <div class="sim-result-summary__stat">
          <div class="sim-result-summary__val">${attempt.grade_10 ?? '-'}</div>
          <div class="sim-result-summary__lbl">Notă</div>
        </div>
        <div class="sim-result-summary__divider"></div>
        <div class="sim-result-summary__stat">
          <div class="sim-result-summary__val">${attempt.earned_points}<span class="sim-result-summary__val-sep">/</span>${attempt.total_points}</div>
          <div class="sim-result-summary__lbl">Punctaj</div>
        </div>
      </div>
      <div class="sim-result-list">${rows}</div>`;

    (items || []).forEach((it, idx) => {
      const el = document.getElementById('simDetailStatement' + idx);
      if (!el) return;
      el.innerHTML = BM.trustedNl2br(it.statement || '');
      BM.renderMath(el);
    });

    _wireSimDetailFeedback(body);
  }

  function _wireSimDetailFeedback(body) {
    body.querySelectorAll('[data-fb-add], [data-fb-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.fbAdd || btn.dataset.fbEdit;
        const wrap = body.querySelector(`.sim-detail-feedback[data-answer-id="${id}"]`);
        wrap.querySelector('.sim-detail-feedback__view')?.style.setProperty('display', 'none');
        wrap.querySelector('[data-fb-add]')?.style.setProperty('display', 'none');
        wrap.querySelector(`[data-fb-form="${id}"]`).style.display = '';
      });
    });
    body.querySelectorAll('[data-fb-save]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.fbSave;
        const textarea = body.querySelector(`[data-fb-input="${id}"]`);
        const text = textarea.value.trim();
        btn.disabled = true;
        const { error } = await BMAuth.supabase.from('simulation_answers').update({ feedback_text: text || null }).eq('id', id);
        btn.disabled = false;
        if (error) { BM.toast('Eroare: ' + error.message, 'error'); return; }
        const wrap = body.querySelector(`.sim-detail-feedback[data-answer-id="${id}"]`);
        const viewEl = wrap.querySelector('.sim-detail-feedback__view');
        wrap.querySelector('.sim-detail-feedback__text').textContent = text;
        wrap.querySelector(`[data-fb-form="${id}"]`).style.display = 'none';
        if (text) {
          viewEl.style.display = '';
          wrap.querySelector('[data-fb-add]').style.display = 'none';
        } else {
          viewEl.style.display = 'none';
          wrap.querySelector('[data-fb-add]').style.display = '';
        }
        BM.toast('Feedback salvat.', 'success');
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     SIMULATION TEMPLATES — reusable across any of the teacher's classes
     (scoped by created_by, not class_id). Fully teacher-only data, never
     read by a student, so correct answers can be stored inline.
  ═══════════════════════════════════════════════════════════════ */

  async function openSaveTemplateModal(sim) {
    document.getElementById('simSaveTplModal')?.remove();

    const { data: existingTpl } = await BMAuth.supabase.from('simulation_templates')
      .select('title').eq('created_by', BMAuth.user.id).eq('source_simulation_id', sim.id).maybeSingle();

    const modal = document.createElement('div');
    modal.id = 'simSaveTplModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog">
        <div class="classes-modal__head">
          <h3>${crIco('sablon', 28)} Salvează ca șablon</h3>
          <button class="icon-btn cd-x" id="simSaveTplCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body">
          ${existingTpl ? `
            <p class="sim-tpl-already-note">${icon('circle-check', { size: 16, className: 'icon--success' })} Această simulare a fost deja salvată ca șablon: „${BM.esc(existingTpl.title)}".</p>
          ` : ''}
          <div class="cls-form-field">
            <label class="cls-form-label">Denumire șablon *</label>
            <input type="text" id="simSaveTplTitle" class="cls-form-input" value="${BM.esc(sim.title)}">
            <span class="cls-form-hint">Salvează exercițiile, timpul limită și modul supravegheat, reutilizabil la orice altă clasă.</span>
          </div>
          <button class="btn btn--primary" id="simSaveTplConfirmBtn">Salvează</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const closeModal = () => {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
    modal.querySelector('.classes-modal__backdrop').onclick = closeModal;
    modal.querySelector('#simSaveTplCloseBtn').onclick = closeModal;
    modal.querySelector('#simSaveTplConfirmBtn').onclick = () => _saveAsTemplate(sim, modal);
  }

  async function _saveAsTemplate(sim, modal) {
    const title = document.getElementById('simSaveTplTitle').value.trim();
    if (!title) { BM.toast('Introdu o denumire.', 'error'); return; }
    const btn = document.getElementById('simSaveTplConfirmBtn');
    btn.disabled = true; btn.textContent = 'Se salvează…';
    try {
      const { data: dupe } = await BMAuth.supabase.from('simulation_templates')
        .select('id').eq('created_by', BMAuth.user.id).ilike('title', title).maybeSingle();
      if (dupe) {
        BM.toast('Ai deja un șablon cu această denumire, alege alta.', 'error');
        btn.disabled = false; btn.textContent = 'Salvează';
        return;
      }

      const { data: items } = await BMAuth.supabase.from('simulation_items').select('*').eq('simulation_id', sim.id).order('position');
      const itemIds = (items || []).map(i => i.id);
      const [{ data: keys }, { data: opts }] = await Promise.all([
        BMAuth.supabase.from('simulation_answer_keys').select('*').in('simulation_item_id', itemIds),
        BMAuth.supabase.from('simulation_item_options').select('*').in('simulation_item_id', itemIds).order('position')
      ]);
      const keyMap = {}; (keys || []).forEach(k => { keyMap[k.simulation_item_id] = k.correct_answer; });
      const optsByItem = {}; (opts || []).forEach(o => { (optsByItem[o.simulation_item_id] = optsByItem[o.simulation_item_id] || []).push(o); });

      const { data: tpl, error: tplErr } = await BMAuth.supabase.from('simulation_templates').insert({
        created_by: BMAuth.user.id, title, time_limit_minutes: sim.time_limit_minutes, supervised: !!sim.supervised,
        school_grade: classData.school_grade, source_simulation_id: sim.id
      }).select('id').single();
      if (tplErr) throw tplErr;

      for (let idx = 0; idx < (items || []).length; idx++) {
        const it = items[idx];
        const isGrila = it.answer_type === 'grila';
        const itemOpts = optsByItem[it.id] || [];
        const correctOptId = keyMap[it.id];
        // For grilă items, correct_answer is only an informational label here
        // (never graded directly off a template) — the real correctness flag
        // lives on simulation_template_options.is_correct, restored via
        // _useTemplate when this template later seeds a real simulation.
        const correctAnswerCol = isGrila
          ? (itemOpts.find(o => o.id === correctOptId)?.label || '')
          : (correctOptId || '');

        const { data: tplItem, error: tiErr } = await BMAuth.supabase.from('simulation_template_items').insert({
          template_id: tpl.id, position: idx,
          exercise_source: it.exercise_source, source_exercise_id: it.source_exercise_id,
          title: it.title, statement: it.statement, difficulty: it.difficulty, points: it.points,
          answer_type: it.answer_type, correct_answer: correctAnswerCol
        }).select('id').single();
        if (tiErr) throw tiErr;

        if (isGrila && itemOpts.length) {
          const rows = itemOpts.map(o => ({
            template_item_id: tplItem.id, label: o.label, position: o.position, is_correct: o.id === correctOptId
          }));
          const { error: toErr } = await BMAuth.supabase.from('simulation_template_options').insert(rows);
          if (toErr) throw toErr;
        }
      }
      BM.toast('Șablon salvat!', 'success');
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    } catch (e) {
      // 23505 = unique_violation — the pre-check above already covers the
      // common case, this is the final guard against a race between two
      // near-simultaneous saves (e.g. two tabs) slipping past it.
      const msg = e.code === '23505' || /duplicate key/i.test(e.message || '')
        ? 'Ai deja un șablon cu această denumire, alege alta.'
        : 'Eroare: ' + e.message;
      BM.toast(msg, 'error');
      btn.disabled = false; btn.textContent = 'Salvează';
    }
  }

  async function openSimTemplatePicker() {
    document.getElementById('simTemplateModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'simTemplateModal';
    modal.className = 'classes-modal';
    modal.innerHTML = `
      <div class="classes-modal__backdrop"></div>
      <div class="classes-modal__dialog sim-tpl-dialog">
        <div class="classes-modal__head">
          <h3>${crIco('sablon', 28)} Șabloane salvate</h3>
          <button class="icon-btn cd-x" id="simTplCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="classes-modal__body sim-tpl-body" id="simTplBody">
          <div class="classes-loading"><div class="classes-spinner"></div></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const closeModal = () => {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
    modal.querySelector('.classes-modal__backdrop').onclick = closeModal;
    modal.querySelector('#simTplCloseBtn').onclick = closeModal;

    await _renderTemplateList();
  }

  async function _renderTemplateList() {
    const body = document.getElementById('simTplBody');
    if (!body) return; // modal closed before this was called
    body.innerHTML = `<div class="classes-loading"><div class="classes-spinner"></div></div>`;

    const { data: templates } = await BMAuth.supabase
      .from('simulation_templates').select('*').eq('created_by', BMAuth.user.id).order('created_at', { ascending: false });

    if (!document.getElementById('simTplBody')) return; // modal closed while the query was in flight
    if (!templates || !templates.length) {
      body.innerHTML = `<p class="wz-subtitle">Nu ai niciun șablon salvat încă. Folosește butonul ${crIco('sablon', 22)} de pe o simulare existentă pentru a o salva ca șablon reutilizabil.</p>`;
      return;
    }
    // school_grade is a snapshot of the class the template was saved from
    // (see _saveAsTemplate) — shown so a teacher juggling several grades
    // can tell at a glance which template targets which one, without
    // having to open each and check. Templates saved before this existed
    // have no grade recorded, so the badge is just skipped for those.
    body.innerHTML = `<div class="sim-tpl-list">${templates.map(t => `
      <div class="sim-tpl-row" data-tpl-id="${t.id}">
        <span class="sim-tpl-row__icon">${crIco('sablon', 44)}</span>
        <div class="sim-tpl-row__main">
          <div class="sim-tpl-row__top">
            <span class="sim-tpl-row__title">${BM.esc(t.title)}</span>
            ${t.school_grade ? `<span class="sim-tpl-row__grade">Clasa ${BM.esc(t.school_grade)}</span>` : ''}
          </div>
          <span class="sim-tpl-row__meta">${t.time_limit_minutes} min${t.supervised ? ' · ' + icon('eye', { size: 16 }) + ' supravegheat' : ''}</span>
        </div>
        <button class="sim-tpl-row__delete" data-tpl-delete="${t.id}" title="Șterge șablonul">${icon('trash-2', { size: 16 })}</button>
      </div>`).join('')}</div>`;
    body.querySelectorAll('[data-tpl-id]').forEach(row => row.addEventListener('click', () => _useTemplate(row.dataset.tplId)));
    body.querySelectorAll('[data-tpl-delete]').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      _deleteTemplate(btn.dataset.tplDelete);
    }));
  }

  async function _deleteTemplate(templateId) {
    const ok = await showConfirmDialog({
      icon: icon('trash-2', { size: 48, className: 'icon--error' }), title: 'Ștergi șablonul?',
      message: 'Șablonul va fi șters definitiv. Simulările deja create din el nu sunt afectate.',
      confirmText: 'Șterge'
    });
    if (!ok) return;
    try {
      const { error } = await BMAuth.supabase.from('simulation_templates').delete().eq('id', templateId);
      if (error) throw error;
      BM.toast('Șablonul a fost șters.', 'info');
      await _renderTemplateList();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  async function _useTemplate(templateId) {
    const [{ data: tpl }, { data: tplItems }] = await Promise.all([
      BMAuth.supabase.from('simulation_templates').select('*').eq('id', templateId).single(),
      BMAuth.supabase.from('simulation_template_items').select('*').eq('template_id', templateId).order('position')
    ]);
    if (!tpl) return;
    const itemIds = (tplItems || []).map(i => i.id);
    let optsByItem = {};
    if (itemIds.length) {
      const { data: opts } = await BMAuth.supabase
        .from('simulation_template_options').select('*').in('template_item_id', itemIds).order('position');
      (opts || []).forEach(o => { (optsByItem[o.template_item_id] = optsByItem[o.template_item_id] || []).push(o); });
    }

    const items = (tplItems || []).map(i => {
      const base = {
        exercise_source: i.exercise_source, source_exercise_id: i.source_exercise_id,
        title: i.title, statement: i.statement, difficulty: i.difficulty, points: i.points,
        answer_type: i.answer_type
      };
      if (i.answer_type === 'grila') {
        base.options = (optsByItem[i.id] || []).map(o => ({ label: o.label, isCorrect: o.is_correct }));
      } else {
        base.correct_answer = i.correct_answer;
      }
      return base;
    });

    document.getElementById('simTemplateModal')?.remove();
    simWiz = {
      existingId: null, step: 1, title: tpl.title, scheduledAt: '',
      timeLimitMinutes: tpl.time_limit_minutes, supervised: tpl.supervised,
      startMode: 'schedule', items
    };
    BM.toast('Șablon încărcat, revizuiește detaliile și exercițiile înainte de a salva.', 'success');
    _simWzShowModal();
  }

  /* ═══════════════════════════════════════════════════════════════
     SIMULATION-BUILDER WIZARD
  ═══════════════════════════════════════════════════════════════ */

  async function openSimulationWizard(existing = null) {
    document.getElementById('simWizard')?.remove();

    let items = [];
    if (existing) {
      const { data: simItems } = await BMAuth.supabase
        .from('simulation_items').select('*').eq('simulation_id', existing.id).order('position');
      if (simItems?.length) {
        const ids = simItems.map(i => i.id);
        const [{ data: keys }, { data: opts }] = await Promise.all([
          BMAuth.supabase.from('simulation_answer_keys').select('*').in('simulation_item_id', ids),
          BMAuth.supabase.from('simulation_item_options').select('*').in('simulation_item_id', ids).order('position')
        ]);
        const keyMap = {};
        (keys || []).forEach(k => { keyMap[k.simulation_item_id] = k.correct_answer; });
        const optsByItem = {};
        (opts || []).forEach(o => { (optsByItem[o.simulation_item_id] = optsByItem[o.simulation_item_id] || []).push(o); });

        items = simItems.map(i => {
          const base = {
            exercise_source: i.exercise_source, source_exercise_id: i.source_exercise_id,
            title: i.title, statement: i.statement, difficulty: i.difficulty, points: i.points,
            answer_type: i.answer_type || 'liber'
          };
          if (i.answer_type === 'grila') {
            const correctId = keyMap[i.id];
            base.options = (optsByItem[i.id] || []).map(o => ({ label: o.label, isCorrect: o.id === correctId }));
          } else {
            base.correct_answer = keyMap[i.id] || '';
          }
          return base;
        });
      }
    }

    simWiz = {
      existingId: existing?.id || null,
      step: 1,
      title: existing?.title || '',
      scheduledAt: existing?.scheduled_at || '',
      timeLimitMinutes: existing?.time_limit_minutes || 30,
      supervised: existing?.supervised || false,
      startMode: existing?.status === 'activa' ? 'now' : 'schedule',
      items
    };
    _simWzShowModal();
  }

  function _simWzShowModal() {
    const modal = document.createElement('div');
    modal.id = 'simWizard';
    modal.className = 'wz-overlay';
    modal.innerHTML = `
      <div class="wz-backdrop" id="simWzBackdrop"></div>
      <div class="wz-dialog" role="dialog">
        <div class="wz-head">
          <span class="wz-head__title">${simWiz.existingId ? 'Editează Simularea' : 'Simulare Nouă'}</span>
          <div class="wz-steps" id="simWzSteps"></div>
          <button class="icon-btn cd-x" id="simWzCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="wz-body" id="simWzBody"></div>
        <div class="wz-foot">
          <button class="btn btn--surface" id="simWzBackBtn">${icon('arrow-left', { size: 16 })} Înapoi</button>
          <button class="btn btn--primary" id="simWzNextBtn">Continuă ${icon('arrow-right', { size: 16 })}</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    modal.querySelector('#simWzBackdrop').onclick = _simWzClose;
    modal.querySelector('#simWzCloseBtn').onclick  = _simWzClose;
    modal.querySelector('#simWzBackBtn').onclick   = _simWzBack;
    modal.querySelector('#simWzNextBtn').onclick   = _simWzNext;

    _simWzRender();
  }

  function _simWzClose() {
    document.getElementById('simWizard')?.remove();
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    simWiz = null;
  }

  function _simWzRender() {
    const body    = document.getElementById('simWzBody');
    const steps   = document.getElementById('simWzSteps');
    const backBtn = document.getElementById('simWzBackBtn');
    const nextBtn = document.getElementById('simWzNextBtn');
    if (!body || !steps || !backBtn || !nextBtn) return;

    const labels = ['Detalii', 'Exerciții', 'Revizuire'];
    steps.innerHTML = labels.map((l, i) => `
      <div class="wz-step-item">
        <div class="wz-step-dot${i + 1 < simWiz.step ? ' wz-step-dot--done' : ''}${i + 1 === simWiz.step ? ' wz-step-dot--active' : ''}">
          ${i + 1 < simWiz.step ? icon('check', { size: 16 }) : i + 1}
        </div>
        <span class="wz-step-label">${l}</span>
      </div>
      ${i < 2 ? '<div class="wz-step-line"></div>' : ''}
    `).join('');

    backBtn.style.visibility = simWiz.step === 1 ? 'hidden' : '';
    nextBtn.innerHTML = simWiz.step === 3 ? (simWiz.existingId ? 'Salvează' : 'Salvează Simularea') : `Continuă ${icon('arrow-right', { size: 16 })}`;

    if (simWiz.step === 1) { body.innerHTML = _simWzStep1(); _simWzBindStep1(body); }
    if (simWiz.step === 2) { body.innerHTML = _simWzStep2(); _simWzBindStep2(body); }
    if (simWiz.step === 3) { body.innerHTML = _simWzStep3(); }
  }

  function _simWzStep1() {
    return `
      <div class="cls-form-field">
        <label class="cls-form-label">Clasă</label>
        <div class="sim-wz-class-badge">${icon('school', { size: 16 })} Clasa ${BM.esc(classData.school_grade)}</div>
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Titlu simulare *</label>
        <input type="text" id="simWzTitle" class="cls-form-input" maxlength="150"
               placeholder="ex: Simulare Logaritmi - Noiembrie" value="${BM.esc(simWiz.title)}">
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Timp limită (minute) *</label>
        <input type="number" id="simWzTimeLimit" class="cls-form-input" min="1" style="max-width:140px" value="${BM.esc(simWiz.timeLimitMinutes)}">
      </div>
      <div class="cls-form-field">
        <label class="cls-form-label">Pornire</label>
        <div class="wz-vis-row">
          <label class="wz-radio">
            <input type="radio" name="simWzStart" value="schedule" ${simWiz.startMode !== 'now' ? 'checked' : ''}>
            <span class="wz-radio__dot"></span>
            <span>Programează pentru mai târziu</span>
          </label>
          <label class="wz-radio">
            <input type="radio" name="simWzStart" value="now" ${simWiz.startMode === 'now' ? 'checked' : ''}>
            <span class="wz-radio__dot"></span>
            <span>Pornește imediat ce salvez</span>
          </label>
        </div>
      </div>
      <div class="cls-form-field" id="simWzScheduleField" style="${simWiz.startMode === 'now' ? 'display:none' : ''}">
        <label class="cls-form-label">Data și ora programată</label>
        <input type="text" id="simWzScheduledAt" class="cls-form-input" placeholder="Alege data și ora">
      </div>
      <div class="cls-form-field">
        <label class="wz-toggle">
          <input type="checkbox" id="simWzSupervised" ${simWiz.supervised ? 'checked' : ''}>
          <span class="wz-toggle__track"><span class="wz-toggle__thumb"></span></span>
          <span>Mod supravegheat</span>
        </label>
        <span class="cls-form-hint">Înregistrează silențios de câte ori elevul părăsește fereastra/ecranul complet în timpul simulării, vizibil doar pentru tine, la rezultate. Elevul nu este blocat sau anunțat.</span>
      </div>`;
  }

  function _simWzBindStep1(body) {
    body.querySelector('#simWzTitle').oninput      = e => { simWiz.title = e.target.value; };
    body.querySelector('#simWzTimeLimit').oninput  = e => { simWiz.timeLimitMinutes = e.target.value; };
    body.querySelector('#simWzSupervised').onchange = e => { simWiz.supervised = e.target.checked; };
    body.querySelectorAll('input[name="simWzStart"]').forEach(r => {
      r.onchange = e => {
        simWiz.startMode = e.target.value;
        const field = document.getElementById('simWzScheduleField');
        if (field) field.style.display = simWiz.startMode === 'now' ? 'none' : '';
      };
    });

    const dateEl = body.querySelector('#simWzScheduledAt');
    if (dateEl && window.flatpickr) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      flatpickr(dateEl, {
        locale: window.flatpickr.l10ns?.ro || 'default',
        enableTime: true,
        dateFormat: 'Y-m-d H:i',
        defaultDate: simWiz.scheduledAt || null,
        disableMobile: true,
        allowInput: false,
        theme: isDark ? 'dark' : 'light',
        onChange(selectedDates) { simWiz.scheduledAt = selectedDates[0] ? selectedDates[0].toISOString() : ''; }
      });
    }
  }

  function _simWzStep2() {
    const totalPoints = simWiz.items.reduce((s, i) => s + (Number(i.points) || 0), 0);
    return `
      <p class="wz-subtitle">Exerciții adăugate (${simWiz.items.length}), total ${totalPoints} puncte</p>
      <div class="sim-wz-item-list">
        ${simWiz.items.length === 0
          ? `<div class="wz-soon-msg"><span>${icon('library', { size: 48 })}</span><p>Niciun exercițiu adăugat încă.</p></div>`
          : simWiz.items.map((it, idx) => `
            <div class="sim-wz-item" data-idx="${idx}">
              <span class="sim-wz-item__idx">${idx + 1}</span>
              <div class="sim-wz-item__body">
                <div class="sim-wz-item__title">${BM.esc(it.title)}</div>
                <div class="sim-wz-item__meta">${it.points}p ${it.difficulty ? '· ' + _simRarityBadge(it.difficulty) : ''} ${it.answer_type === 'grila' ? '· ' + icon('circle-dot', { size: 16 }) + ' Grilă' : ''}</div>
                <div class="sim-wz-item__answer">Răspuns corect: <strong>${BM.esc(it.answer_type === 'grila' ? ((it.options || []).find(o => o.isCorrect)?.label || '-') : BM.latexToPlain(it.correct_answer || '-'))}</strong></div>
                <button type="button" class="sim-wz-item__toggle" data-toggle-statement="${idx}">${icon('eye', { size: 16 })} Arată enunțul</button>
                <div class="sim-wz-item__statement math-content" id="simWzItemStatement${idx}" style="display:none"></div>
              </div>
              <div class="sim-wz-item__actions">
                <button type="button" class="dc-tool-btn" data-move-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Mută sus">▲</button>
                <button type="button" class="dc-tool-btn" data-move-down="${idx}" ${idx === simWiz.items.length - 1 ? 'disabled' : ''} title="Mută jos">▼</button>
                <button type="button" class="dc-tool-btn" data-remove-item="${idx}" title="Elimină">${icon('x', { size: 16 })}</button>
              </div>
            </div>`).join('')}
      </div>
      <button class="btn btn--surface" id="simWzAddExerciseBtn" style="margin-top:14px">${crIco('plus', 22)} Adaugă exercițiu</button>`;
  }

  function _simWzBindStep2(body) {
    body.querySelectorAll('[data-move-up]').forEach(btn => btn.onclick = () => {
      const i = Number(btn.dataset.moveUp);
      if (i > 0) { [simWiz.items[i - 1], simWiz.items[i]] = [simWiz.items[i], simWiz.items[i - 1]]; _simWzRender(); }
    });
    body.querySelectorAll('[data-move-down]').forEach(btn => btn.onclick = () => {
      const i = Number(btn.dataset.moveDown);
      if (i < simWiz.items.length - 1) { [simWiz.items[i + 1], simWiz.items[i]] = [simWiz.items[i], simWiz.items[i + 1]]; _simWzRender(); }
    });
    body.querySelectorAll('[data-remove-item]').forEach(btn => btn.onclick = () => {
      simWiz.items.splice(Number(btn.dataset.removeItem), 1);
      _simWzRender();
    });
    body.querySelector('#simWzAddExerciseBtn').onclick = () => openSimExercisePicker();

    body.querySelectorAll('[data-toggle-statement]').forEach(btn => {
      btn.onclick = () => {
        const idx = btn.dataset.toggleStatement;
        const el = document.getElementById('simWzItemStatement' + idx);
        if (!el) return;
        const showing = el.style.display !== 'none';
        if (showing) {
          el.style.display = 'none';
          btn.innerHTML = `${icon('eye', { size: 16 })} Arată enunțul`;
        } else {
          if (!el.dataset.rendered) {
            el.innerHTML = BM.trustedNl2br(simWiz.items[idx]?.statement || '');
            BM.renderMath(el);
            el.dataset.rendered = '1';
          }
          el.style.display = '';
          btn.innerHTML = `${icon('eye-off', { size: 16 })} Ascunde enunțul`;
        }
      };
    });
  }

  function _simWzStep3() {
    const totalPoints = simWiz.items.reduce((s, i) => s + (Number(i.points) || 0), 0);
    return `
      <h3 style="font-size:1.1rem;font-weight:700;color:var(--text);margin-bottom:14px">${BM.esc(simWiz.title || '(fără titlu)')}</h3>
      <p class="wz-subtitle">${simWiz.items.length} exerciții · ${totalPoints} puncte · ${simWiz.timeLimitMinutes} minute</p>
      <p class="wz-subtitle">${simWiz.startMode === 'now' ? 'Va porni imediat ce salvezi.' : ('Programată pentru: ' + (simWiz.scheduledAt ? formatSimDateTime(simWiz.scheduledAt) : 'nespecificat'))}</p>`;
  }

  function _simWzBack() { if (simWiz.step > 1) { simWiz.step--; _simWzRender(); } }

  function _simWzNext() {
    if (simWiz.step === 1) {
      if (!simWiz.title.trim()) { BM.toast('Introdu titlul simulării.', 'error'); return; }
      if (!Number(simWiz.timeLimitMinutes) || Number(simWiz.timeLimitMinutes) <= 0) { BM.toast('Introdu un timp limită valid.', 'error'); return; }
      if (simWiz.startMode === 'schedule' && !simWiz.scheduledAt) { BM.toast('Alege data și ora programată, sau alege pornire imediată.', 'error'); return; }
      simWiz.step = 2; _simWzRender(); return;
    }
    if (simWiz.step === 2) {
      if (simWiz.items.length === 0) { BM.toast('Adaugă cel puțin un exercițiu.', 'error'); return; }
      simWiz.step = 3; _simWzRender(); return;
    }
    if (simWiz.step === 3) _simWzSave();
  }

  async function _simWzSave() {
    const btn = document.getElementById('simWzNextBtn');
    btn.disabled = true; btn.textContent = 'Se salvează…';
    try {
      const wantsActive = simWiz.startMode === 'now';
      // simulation_items/simulation_answer_keys can only be inserted/edited/
      // deleted while the parent simulation is still 'programata' (see
      // sim_items_teacher_insert/update/delete RLS, added to stop a teacher
      // from wiping items out from under students mid-exam) — so ALWAYS
      // create/update the simulation row as 'programata' first, do every
      // item/key write, and only THEN flip it to 'activa' as its own final
      // step once the items actually exist. Doing it in the original order
      // (status='activa' up front) made the very first item insert violate
      // that same policy, silently producing an empty, unsolvable simulation
      // whenever "Pornește imediat ce salvez" was chosen.
      const payload = {
        class_id: classData.id,
        title: simWiz.title.trim(),
        time_limit_minutes: Number(simWiz.timeLimitMinutes),
        status: 'programata',
        supervised: !!simWiz.supervised,
        scheduled_at: wantsActive ? null : (simWiz.scheduledAt || null),
        started_at: null
      };

      let simId = simWiz.existingId;
      if (simId) {
        const { error } = await BMAuth.supabase.from('simulations').update(payload).eq('id', simId);
        if (error) throw error;
        await BMAuth.supabase.from('simulation_items').delete().eq('simulation_id', simId);
      } else {
        const { data, error } = await BMAuth.supabase.from('simulations')
          .insert(Object.assign({ created_by: BMAuth.user.id }, payload))
          .select('id').single();
        if (error) throw error;
        simId = data.id;
      }

      // Inserted sequentially (not a single bulk insert) so each item's
      // returned id can be paired with its own answer key without relying
      // on the order of a multi-row INSERT ... RETURNING matching input order.
      for (let idx = 0; idx < simWiz.items.length; idx++) {
        const it = simWiz.items[idx];
        const { data: itemRow, error: itemErr } = await BMAuth.supabase.from('simulation_items').insert({
          simulation_id: simId, position: idx,
          exercise_source: it.exercise_source, source_exercise_id: it.source_exercise_id || null,
          title: it.title, statement: it.statement, difficulty: it.difficulty || null,
          points: Number(it.points) || 1,
          answer_type: it.answer_type === 'grila' ? 'grila' : 'liber'
        }).select('id').single();
        if (itemErr) throw itemErr;

        let correctAnswer = it.correct_answer;
        if (it.answer_type === 'grila') {
          // The options themselves carry no correctness info (students can
          // read this table) — the correct option's own id becomes the
          // answer key, same column already used for free-text answers.
          const optionRows = it.options.map((o, i) => ({
            simulation_item_id: itemRow.id, label: o.label, position: i
          }));
          const { data: insertedOpts, error: optErr } = await BMAuth.supabase
            .from('simulation_item_options').insert(optionRows).select('id, position');
          if (optErr) throw optErr;
          const correctIdx = it.options.findIndex(o => o.isCorrect);
          const correctRow = insertedOpts.find(o => o.position === correctIdx);
          correctAnswer = correctRow.id;
        }

        const { error: keyErr } = await BMAuth.supabase.from('simulation_answer_keys').insert({
          simulation_item_id: itemRow.id, correct_answer: String(correctAnswer || '').trim()
        });
        if (keyErr) throw keyErr;
      }

      // All items/keys exist now — safe to flip the simulation live.
      if (wantsActive) {
        const { error: activateErr } = await BMAuth.supabase.from('simulations')
          .update({ status: 'activa', started_at: new Date().toISOString() }).eq('id', simId);
        if (activateErr) throw activateErr;
      }

      if (!simWiz.existingId) {
        window.BMPush?.sendClassPush(classData.id, wantsActive ? 'simulare_started' : 'simulare_scheduled', {
          sim_title: payload.title,
          when: wantsActive ? '' : formatSimDateTime(payload.scheduled_at)
        });
      }

      BM.toast(simWiz.existingId ? 'Simularea a fost actualizată!' : 'Simularea a fost creată!', 'success');
      _simWzClose();
      await loadSimulariTab();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
      btn.disabled = false;
      btn.textContent = simWiz.existingId ? 'Salvează' : 'Salvează Simularea';
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     NESTED EXERCISE PICKER — "Din bancă" / "Adaugă exercițiu nou din poză"
  ═══════════════════════════════════════════════════════════════ */

  function openSimExercisePicker() {
    document.getElementById('simPickerModal')?.remove();
    const gradeCode = _gradeCodeFromSchoolGrade(classData.school_grade);
    const useBacTaxonomy = gradeCode === 'bac' || gradeCode === '9' || Boolean((BM.GRADE_CHAPTERS || {})[gradeCode]);

    simPicker = { mode: 'simulare', tab: 'bank', gradeCode, useBacTaxonomy, categoryId: '', subcategoryId: '', query: '', difficulty: '', results: [], photo: {} };
    // Fresh picker session — clear any culegere state/queue left over from a
    // previous open (module-level, so it otherwise survives across opens).
    _simCulegereQueue = [];
    _culegereState.pdf = null;
    _culegereState.currentRow = null;
    _culegereState.pageNum = 1;

    const modal = document.createElement('div');
    modal.id = 'simPickerModal';
    modal.className = 'wz-overlay';
    modal.innerHTML = `
      <div class="wz-backdrop" id="simPickerBackdrop"></div>
      <div class="wz-dialog sim-picker-dialog" role="dialog">
        <div class="wz-head">
          <span class="wz-head__title">Adaugă exercițiu</span>
          <button class="icon-btn cd-x" id="simPickerCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="wz-body">
          <div class="sim-picker-tabs">
            <button type="button" class="sim-picker-tab sim-picker-tab--active" data-picker-tab="bank">Din bancă</button>
            <button type="button" class="sim-picker-tab" data-picker-tab="photo">Adaugă exercițiu nou din poză</button>
            <button type="button" class="sim-picker-tab" data-picker-tab="culegere">Din culegere</button>
          </div>
          <div id="simPickerBody"></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#simPickerBackdrop').onclick = _simPickerClose;
    modal.querySelector('#simPickerCloseBtn').onclick  = _simPickerClose;
    modal.querySelectorAll('.sim-picker-tab').forEach(btn => btn.onclick = () => {
      simPicker.tab = btn.dataset.pickerTab;
      modal.querySelectorAll('.sim-picker-tab').forEach(b => b.classList.toggle('sim-picker-tab--active', b === btn));
      // #simPickerBody is about to be torn down and rebuilt — the queue
      // popover lives outside it (appended to the modal itself, see
      // _openCulegereQueuePopover) so it'd otherwise survive as an orphaned,
      // stale panel with dead event listeners once its toggle button is gone.
      _closeCulegereQueuePopover();
      _simPickerRenderBody();
    });

    _simPickerRenderBody();
  }

  // "Adaugă exerciții din culegere" for a temă's "Exerciții" block (see
  // _wzStep2's exerciseCfg) — the exact same culegere/PDF/drag-select/AI
  // pipeline as the Simulare picker's "Din culegere" tab, just without the
  // other two tabs (a homework exercise has no answer key to browse from
  // the bank, and no separate photo-upload need beyond what culegere covers)
  // and without any answer/grading fields in the review step (see the
  // simPicker.mode === 'tema' branches in _simPickerRenderPhotoReview and
  // _simPickerConfirmAdhoc below).
  function openTemaExercisePicker() {
    document.getElementById('simPickerModal')?.remove();
    const gradeCode = _gradeCodeFromSchoolGrade(classData.school_grade);

    simPicker = { mode: 'tema', tab: 'culegere', gradeCode, useBacTaxonomy: false, categoryId: '', subcategoryId: '', query: '', difficulty: '', results: [], photo: {} };
    _temaExerciseQueue = [];
    _culegereState.pdf = null;
    _culegereState.currentRow = null;
    _culegereState.pageNum = 1;

    const modal = document.createElement('div');
    modal.id = 'simPickerModal';
    modal.className = 'wz-overlay';
    modal.innerHTML = `
      <div class="wz-backdrop" id="simPickerBackdrop"></div>
      <div class="wz-dialog sim-picker-dialog" role="dialog">
        <div class="wz-head">
          <span class="wz-head__title">Adaugă exerciții din culegere</span>
          <button class="icon-btn cd-x" id="simPickerCloseBtn" title="Închide">${icon('x', { size: 16 })}</button>
        </div>
        <div class="wz-body">
          <div id="simPickerBody">${_simPickerCulegereHtml()}</div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#simPickerBackdrop').onclick = _simPickerClose;
    modal.querySelector('#simPickerCloseBtn').onclick  = _simPickerClose;
    _simPickerBindCulegere(document.getElementById('simPickerBody'));
  }

  function _simPickerClose() {
    const queue = _activeCulegereQueue();
    if (queue.length > 0) {
      const n = queue.length;
      const dest = simPicker?.mode === 'tema' ? 'la temă' : 'la simulare';
      if (!confirm(`Ai ${n} exerciți${n === 1 ? 'u' : 'i'} nesalvat${n === 1 ? '' : 'e'} din culegere. Sigur închizi fără să le adaugi ${dest}?`)) return;
      queue.length = 0;
    }
    // The popover's own DOM node goes away with the modal below it either
    // way (it's appended inside #simPickerModal) — this is just to detach
    // its window/document-level listeners (resize, outside-click) instead
    // of leaving them dangling.
    _closeCulegereQueuePopover();
    document.getElementById('simPickerModal')?.remove();
    simPicker = null;
  }

  function _simPickerRenderBody() {
    const body = document.getElementById('simPickerBody');
    if (!body) return;
    if (simPicker.tab === 'bank') { body.innerHTML = _simPickerBankHtml(); _simPickerBindBank(body); }
    else if (simPicker.tab === 'culegere') { body.innerHTML = _simPickerCulegereHtml(); _simPickerBindCulegere(body); }
    else                          { body.innerHTML = _simPickerPhotoHtml(); _simPickerBindPhoto(body); }
  }

  // Labels match the "raritate" terms used everywhere exercises are browsed
  // now (Capitole tab) — Ușor/Mediu/Greu was the pre-rarity-redesign naming
  // and isn't shown anywhere else in the app anymore. ids stay the raw
  // difficulty values (unchanged data — usor/mediu/dificil/legendar), only
  // the displayed text/color is "raritate"-flavored.
  const SIM_DIFF_CHIPS = [
    { id: 'usor',     label: 'Comun' },
    { id: 'mediu',    label: 'Rar' },
    { id: 'dificil',  label: 'Epic' },
    { id: 'legendar', label: 'Legendar' }
  ];

  const SIM_RARITY_LABEL = { usor: 'Comun', mediu: 'Rar', dificil: 'Epic', legendar: 'Legendar' };
  const SIM_RARITY_CLASS = { usor: 'comun', mediu: 'rar', dificil: 'epic', legendar: 'legendar' };
  // Same .diff-badge shape as BM.diffBadge, but "raritate"-labeled — used
  // instead of it everywhere in this picker/wizard so an exercise's badge
  // never reverts to Ușor/Mediu/Greu just because it went through here.
  function _simRarityBadge(difficulty) {
    return `<span class="diff-badge ${SIM_RARITY_CLASS[difficulty] || ''}">${SIM_RARITY_LABEL[difficulty] || difficulty}</span>`;
  }

  function _simDiffChipsHtml() {
    return `
      <div class="cls-form-field" id="simDiffField" hidden>
        <label class="cls-form-label">Raritate</label>
        <div class="sim-diff-chips">
          ${SIM_DIFF_CHIPS.map(d => `
            <button type="button" class="diff-chip diff-chip--${d.id} ${simPicker.difficulty === d.id ? 'diff-chip--active' : ''}" data-diff-chip="${d.id}">${d.label}</button>`).join('')}
        </div>
      </div>`;
  }

  /* ─── Shared "Tip răspuns" (liber / grilă) builder ───────────────────
     Used by both confirm panels (bank-pick and photo-scan) — only one is
     ever open at a time, so a single module-level state is safe. */
  let _simOptBuilder = null;

  // suggestedAnswer pre-fills the first (initially-correct) option with the
  // same auto-extracted answer the "Răspuns liber" field gets — the teacher
  // only has to move it to a different slot if the correct answer isn't
  // meant to be first, not retype it from scratch either way.
  function _simOptBuilderInit(suggestedAnswer) {
    _simOptBuilder = { answerType: 'liber', options: [{ label: suggestedAnswer || '', isCorrect: true }, { label: '', isCorrect: false }] };
  }

  // Swaps which of the two answer-type fields is visible, fading the one
  // that appears in instead of an abrupt display:none jump-cut.
  function _simSwapAnswerType(type, answerWrap, optionsWrap) {
    const showEl = type === 'grila' ? optionsWrap : answerWrap;
    const hideEl = type === 'grila' ? answerWrap  : optionsWrap;
    hideEl.style.display = 'none';
    showEl.style.display = '';
    showEl.classList.remove('sim-answer-fade-in');
    void showEl.offsetWidth; // restart the animation if it's already run once
    showEl.classList.add('sim-answer-fade-in');
  }

  function _simAnswerTypeRadioHtml(prefix) {
    return `
      <div class="cls-form-field">
        <label class="cls-form-label">Tip răspuns</label>
        <div class="wz-vis-row">
          <label class="wz-radio">
            <input type="radio" name="${prefix}AnswerType" value="liber" ${_simOptBuilder.answerType === 'liber' ? 'checked' : ''}>
            <span class="wz-radio__dot"></span><span>Răspuns liber</span>
          </label>
          <label class="wz-radio">
            <input type="radio" name="${prefix}AnswerType" value="grila" ${_simOptBuilder.answerType === 'grila' ? 'checked' : ''}>
            <span class="wz-radio__dot"></span><span>Grilă (variante multiple)</span>
          </label>
        </div>
      </div>`;
  }

  function _simOptBuilderRowsHtml() {
    const letters = 'ABCDEFGH';
    return `
      <div class="cls-form-field">
        <label class="cls-form-label">Variante de răspuns *</label>
        <div class="sim-opt-list">
          ${_simOptBuilder.options.map((o, i) => `
            <div class="sim-opt-row" data-opt-idx="${i}">
              <span class="sim-opt-row__letter">${letters[i] || i + 1}</span>
              <input type="radio" name="simOptCorrect" class="sim-opt-row__radio" data-opt-correct="${i}" ${o.isCorrect ? 'checked' : ''} title="Marchează ca răspuns corect">
              <input type="text" class="cls-form-input sim-opt-row__input" data-opt-label="${i}" value="${BM.esc(o.label)}" placeholder="Text variantă ${letters[i] || i + 1}">
              <button type="button" class="dc-tool-btn" data-opt-remove="${i}" ${_simOptBuilder.options.length <= 2 ? 'disabled' : ''} title="Elimină">${icon('x', { size: 16 })}</button>
            </div>`).join('')}
        </div>
        <button type="button" class="btn btn--surface btn--sm" id="simOptAddBtn" ${_simOptBuilder.options.length >= 6 ? 'disabled' : ''} style="margin-top:8px">+ Adaugă variantă</button>
        <span class="cls-form-hint">Marchează cu butonul din stânga variantei care este corectă.</span>
      </div>`;
  }

  function _simOptBuilderBind(container) {
    container.querySelectorAll('[data-opt-label]').forEach(inp => {
      inp.oninput = () => { _simOptBuilder.options[Number(inp.dataset.optLabel)].label = inp.value; };
    });
    container.querySelectorAll('[data-opt-correct]').forEach(radio => {
      radio.onchange = () => {
        _simOptBuilder.options.forEach((o, i) => { o.isCorrect = i === Number(radio.dataset.optCorrect); });
      };
    });
    container.querySelectorAll('[data-opt-remove]').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.optRemove);
        const wasCorrect = _simOptBuilder.options[i].isCorrect;
        _simOptBuilder.options.splice(i, 1);
        if (wasCorrect && _simOptBuilder.options[0]) _simOptBuilder.options[0].isCorrect = true;
        _simOptBuilderRerender(container);
      };
    });
    container.querySelector('#simOptAddBtn').onclick = () => {
      _simOptBuilder.options.push({ label: '', isCorrect: false });
      _simOptBuilderRerender(container);
    };
  }

  function _simOptBuilderRerender(container) {
    container.innerHTML = _simOptBuilderRowsHtml();
    _simOptBuilderBind(container);
  }

  function _simValidateOptions() {
    const opts = _simOptBuilder.options.map(o => ({ label: o.label.trim(), isCorrect: o.isCorrect }));
    if (opts.some(o => !o.label)) { BM.toast('Completează textul tuturor variantelor.', 'error'); return null; }
    if (!opts.some(o => o.isCorrect)) { BM.toast('Marchează varianta corectă.', 'error'); return null; }
    return opts;
  }

  function _simPickerBankHtml() {
    const confirmPlaceholder = `<div id="simPickConfirm"><p class="sim-picker-confirm-placeholder">Selectează un exercițiu din listă pentru a-l previzualiza aici.</p></div>`;
    if (simPicker.useBacTaxonomy) {
      const cat  = BM.getCategoryById(simPicker.categoryId);
      const subs = cat ? cat.subcategories : [];
      /* Clasa a 9-a nu are capitole: examenul are 12 iteme (BM.CATEGORIES_9), fiecare cu o subcategorie ascunsă. */
      const is9  = simPicker.gradeCode === '9';
      return `
        <div class="sim-picker-bank-grid">
          <div class="sim-picker-bank-col">
            <div class="cls-form-field">
              <label class="cls-form-label">${is9 ? 'Item' : 'Capitol'}</label>
              <select id="simPickCategory" class="cls-form-input cls-form-select">
                <option value="">${is9 ? 'Alege itemul' : 'Toate capitolele'}</option>
                ${BM.categoriesForGrade(simPicker.gradeCode).map(c => `<option value="${c.id}" ${simPicker.categoryId === c.id ? 'selected' : ''}>${BM.esc(c.flat ? `${c.name} · ${c.topic}` : c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="cls-form-field"${is9 ? ' hidden' : ''}>
              <label class="cls-form-label">Subcapitol</label>
              <select id="simPickSubcategory" class="cls-form-input cls-form-select" ${!cat ? 'disabled' : ''}>
                <option value="">Toate subcapitolele</option>
                ${subs.map(s => `<option value="${s.id}" ${simPicker.subcategoryId === s.id ? 'selected' : ''}>${BM.esc(s.name)}</option>`).join('')}
              </select>
            </div>
            ${_simDiffChipsHtml()}
            <div id="simPickResults" class="sim-picker-results"></div>
          </div>
          <div class="sim-picker-bank-col sim-picker-bank-col--confirm">${confirmPlaceholder}</div>
        </div>`;
    }
    return `
      <div class="sim-picker-bank-grid">
        <div class="sim-picker-bank-col">
          ${_simDiffChipsHtml()}
          <div id="simPickResults" class="sim-picker-results"></div>
        </div>
        <div class="sim-picker-bank-col sim-picker-bank-col--confirm">${confirmPlaceholder}</div>
      </div>`;
  }

  async function _simPickerBindBank(body) {
    const catSel  = body.querySelector('#simPickCategory');
    const subSel  = body.querySelector('#simPickSubcategory');

    if (catSel) {
      catSel.onchange = e => {
        simPicker.categoryId = e.target.value;
        simPicker.subcategoryId = '';
        const picked = BM.getCategoryById(simPicker.categoryId);
        if (picked && picked.flat) simPicker.subcategoryId = picked.subcategories[0].id;   // un item are o singură subcategorie, ascunsă
        _simPickerRenderBody();
      };
    }
    if (subSel) subSel.onchange = e => { simPicker.subcategoryId = e.target.value; _simPickerRunBankSearch(); };
    body.querySelectorAll('[data-diff-chip]').forEach(chip => {
      chip.onclick = () => {
        const id = chip.dataset.diffChip;
        simPicker.difficulty = simPicker.difficulty === id ? '' : id;
        body.querySelectorAll('[data-diff-chip]').forEach(c => {
          c.classList.toggle('diff-chip--active', c.dataset.diffChip === simPicker.difficulty);
        });
        _simPickerRunBankSearch();
      };
    });

    BM.initCustomSelects(body);
    await _simPickerRunBankSearch();
  }

  async function _simPickerRunBankSearch() {
    const resultsEl = document.getElementById('simPickResults');
    if (!resultsEl) return;

    // Bac-taxonomy view spans hundreds of exercises across every chapter —
    // dumping an arbitrary slice of them (always the same first chapter)
    // before the user has picked anything is more confusing than helpful.
    // Wait for at least a Capitol before querying.
    if (simPicker.useBacTaxonomy && !simPicker.categoryId) {
      simPicker.results = [];
      const f0 = document.getElementById('simDiffField'); if (f0) f0.hidden = true;
      resultsEl.innerHTML = `<p class="sim-picker-confirm-placeholder">${simPicker.gradeCode === '9' ? 'Alege un item' : 'Alege un capitol'} pentru a vedea exercițiile disponibile.</p>`;
      return;
    }

    resultsEl.innerHTML = `<div class="classes-loading"><div class="classes-spinner"></div></div>`;

    let results = [];
    if (simPicker.useBacTaxonomy) {
      const staticMatches = (BM.EXERCISES || []).filter(ex => {
        if (ex.categoryId !== simPicker.categoryId) return false;
        if (simPicker.subcategoryId && ex.subcategoryId !== simPicker.subcategoryId) return false;
        if (simPicker.difficulty && ex.difficulty !== simPicker.difficulty) return false;
        // BM.EXERCISES mixes the site's built-in bank (no grade of its own —
        // shown to both a 9-a and a 12-a) with admin/teacher-added exercises
        // merged in by custom-exercises.js (always _custom:true with a real
        // grade). Only the latter needs filtering, or a 12-a exercise leaks
        // into a 9-a class's picker just because they share one taxonomy.
        if (ex._custom && ex.grade !== simPicker.gradeCode) return false;
        return true;
      });
      // No cap here — the whole point of picking a Capitol/Subcapitol first
      // is to already narrow this down to a browsable list; a hard slice(0,40)
      // used to silently hide the rest of a subcategory (calcul-algebric alone
      // has 200+ exercises) with no indication anything was cut off.

      let customQuery = BMAuth.supabase.from('custom_exercises').select('*').eq('grade', simPicker.gradeCode)
        .eq('category_id', simPicker.categoryId);
      if (simPicker.subcategoryId) customQuery = customQuery.eq('subcategory_id', simPicker.subcategoryId);
      if (simPicker.difficulty)    customQuery = customQuery.eq('difficulty', simPicker.difficulty);
      const { data: customMatches } = await customQuery.limit(500);

      results = [
        ...staticMatches.map(ex => Object.assign({}, ex, { _source: 'bank' })),
        ...(customMatches || []).map(row => ({
          id: row.id, categoryId: row.category_id, subcategoryId: row.subcategory_id,
          difficulty: row.difficulty, title: row.title, statement: row.statement, solution: row.solution,
          puncteTotal: row.punctaj_total, _source: 'custom'
        }))
      ];
    } else {
      let q = BMAuth.supabase.from('custom_exercises').select('*').eq('grade', simPicker.gradeCode);
      if (simPicker.query)      q = q.ilike('title', `%${simPicker.query}%`);
      if (simPicker.difficulty) q = q.eq('difficulty', simPicker.difficulty);
      const { data } = await q.limit(40);
      results = (data || []).map(row => ({
        id: row.id, categoryId: row.category_id, subcategoryId: row.subcategory_id,
        difficulty: row.difficulty, title: row.title, statement: row.statement, solution: row.solution,
        puncteTotal: row.punctaj_total, _source: 'custom'
      }));
    }

    simPicker.results = results;
    // nothing at all (before any rarity is chosen): the rarity keys would filter nothing, so they are hidden and the owl says it
    const noneAtAll = results.length === 0 && !simPicker.difficulty;
    const diffField = document.getElementById('simDiffField');
    if (diffField) diffField.hidden = noneAtAll;
    document.querySelector('.sim-picker-bank-grid')?.classList.toggle('sim-picker-bank-grid--empty', noneAtAll);
    const owl = noneAtAll
      ? (simPicker.useBacTaxonomy
          ? _owlEmpty('bank', simPicker.gradeCode === '9' ? 'Niciun exercițiu la itemul ăsta' : 'Niciun exercițiu aici încă',
              'Alege altceva sau adaugă exerciții din poză sau din culegere.', 'glasses', true)
          : _owlEmpty('bank', 'Banca e goală pentru clasa asta', 'Adaugă exerciții din poză sau din culegere, apoi apar aici.', 'glasses', true))
      : _owlEmpty('bank', 'Niciun exercițiu cu această raritate', 'Alege altă raritate sau apasă din nou pe cea aleasă.', 'glasses', true);
    resultsEl.classList.toggle('sim-picker-results--empty', results.length === 0);
    resultsEl.innerHTML = results.length === 0
      ? owl
      : results.map((ex, idx) => `
          <div class="sim-picker-result" data-idx="${idx}">
            <span class="sim-picker-result__title">${BM.esc(ex.title)}</span>
            ${ex.difficulty ? _simRarityBadge(ex.difficulty) : ''}
          </div>`).join('');

    resultsEl.querySelectorAll('.sim-picker-result').forEach(row => {
      row.onclick = () => _simPickerSelectExercise(simPicker.results[Number(row.dataset.idx)]);
    });
  }

  function _simPickerSelectExercise(ex) {
    // extractBoxedAnswer pulls the raw LaTeX out of the solution (e.g.
    // "\frac{3}{2}") — converted here into the plain/Unicode form a student
    // would actually type with the answer toolbar (e.g. "3/2"), since exact
    // grading compares literal text, not LaTeX meaning.
    const suggested = BM.latexToPlain(BM.extractBoxedAnswer(ex.solution) || '');
    const confirmEl = document.getElementById('simPickConfirm');
    if (!confirmEl) return;
    const defaultPoints = ex.puncteTotal || (ex.barem || []).reduce((s, p) => s + (p.puncte_maxime || 0), 0) || 5;
    _simOptBuilderInit(suggested);

    confirmEl.innerHTML = `
      <div class="sim-picker-confirm">
        <div class="sim-picker-confirm__statement math-content" id="simPickStatementPreview"></div>
        <div class="cls-form-field">
          <label class="cls-form-label">Punctaj *</label>
          <input type="number" id="simPickPoints" class="cls-form-input" min="1" style="max-width:120px" value="${defaultPoints}">
        </div>
        ${_simAnswerTypeRadioHtml('simPick')}
        <div id="simPickAnswerWrap" class="cls-form-field">
          <label class="cls-form-label">Răspuns corect *</label>
          <input type="text" id="simPickAnswer" class="cls-form-input" value="${BM.esc(suggested)}" placeholder="ex: -1, x=3, {1,2}">
          <span class="cls-form-hint">${suggested ? 'Extras automat din soluție, verifică înainte de a confirma.' : 'Nu am putut extrage automat un răspuns, introdu-l manual.'} Scrie-l cum l-ar tasta elevul (cu simbolurile ∈ √ etc.), nu cod LaTeX, altfel nu se va potrivi la corectare. Dacă răspunsul are mai multe valori (ex: două rădăcini), scrie-le mereu în aceeași ordine, corectarea compară text exact, nu recunoaște "2, 3" ca fiind identic cu "3, 2".</span>
        </div>
        <div id="simPickOptionsWrap" style="display:none">${_simOptBuilderRowsHtml()}</div>
        <button class="btn btn--primary" id="simPickConfirmBtn">${crIco('plus', 24)} Adaugă la simulare</button>
      </div>`;

    const stEl = document.getElementById('simPickStatementPreview');
    stEl.innerHTML = BM.trustedNl2br(ex.statement || '');
    BM.renderMath(stEl);

    const answerWrap  = document.getElementById('simPickAnswerWrap');
    const optionsWrap = document.getElementById('simPickOptionsWrap');
    _simOptBuilderBind(optionsWrap);
    confirmEl.querySelectorAll('input[name="simPickAnswerType"]').forEach(r => r.onchange = e => {
      _simOptBuilder.answerType = e.target.value;
      _simSwapAnswerType(e.target.value, answerWrap, optionsWrap);
    });

    document.getElementById('simPickConfirmBtn').onclick = () => {
      const points = Number(document.getElementById('simPickPoints').value) || 1;
      const base = {
        exercise_source: ex._source === 'custom' ? 'custom' : 'bank',
        source_exercise_id: String(ex.id),
        title: ex.title, statement: ex.statement, difficulty: ex.difficulty || null, points
      };
      if (_simOptBuilder.answerType === 'grila') {
        const opts = _simValidateOptions();
        if (!opts) return;
        simWiz.items.push(Object.assign({}, base, { answer_type: 'grila', options: opts }));
      } else {
        const answer = document.getElementById('simPickAnswer').value.trim();
        if (!answer) { BM.toast('Introdu răspunsul corect.', 'error'); return; }
        simWiz.items.push(Object.assign({}, base, { answer_type: 'liber', correct_answer: answer }));
      }
      BM.toast('Exercițiu adăugat.', 'success');
      _simPickerClose();
      _simWzRender();
    };
  }

  function _simPickerPhotoHtml() {
    const photo = simPicker.photo || {};
    return `
      <p class="wz-subtitle">Încarcă o fotografie a exercițiului din culegere.</p>
      <div class="wz-upload-zone">
        <input type="file" id="simPickFileInput" class="wz-file-input" accept="image/jpeg,image/png,image/heic,image/heif">
        ${photo.previewUrl
          ? `<img src="${photo.previewUrl}" alt="Previzualizare" style="max-width:100%;max-height:280px;border-radius:10px;border:1px solid var(--border);display:block;margin:0 auto">`
          : `<label for="simPickFileInput" class="wz-upload-drop">
               <span class="wz-upload-drop__icon">${icon('upload', { size: 48 })}</span>
               <span class="wz-upload-drop__main">Trage fotografia aici sau <u>alege din calculator</u></span>
               <span class="wz-upload-drop__hint">JPG, PNG, HEIC</span>
             </label>`}
      </div>
      ${photo.previewUrl ? `
        <div class="sim-picker-photo-actions">
          <button class="btn btn--surface btn--sm" id="simPickReplacePhoto">Schimbă fotografia</button>
          ${!photo.aiResult ? `<button class="btn btn--primary" id="simPickAnalyzeBtn">Analizează cu AI ${icon('arrow-right', { size: 16 })}</button>` : ''}
        </div>` : ''}
      <div id="simPickPhotoResult"></div>`;
  }

  function _simPickerBindPhoto(body) {
    const fi = body.querySelector('#simPickFileInput');
    fi.onchange = () => { if (fi.files[0]) _simPickerLoadPhoto(fi.files[0]); };
    body.querySelector('#simPickReplacePhoto')?.addEventListener('click', () => {
      simPicker.photo = {};
      _simPickerRenderBody();
    });
    body.querySelector('#simPickAnalyzeBtn')?.addEventListener('click', () => _simPickerAnalyzePhoto());
    // Restores the review fields after any full re-render (tab switch, or
    // right after a fresh analysis) without re-spending an AI call.
    if (simPicker.photo?.aiResult) _simPickerRenderPhotoReview(simPicker.photo.aiResult);
  }

  // Downscaled + re-encoded before upload (see BM.compressImageFile) — a raw
  // phone photo is 4-12MB of base64 in the request body, slow to upload and
  // large enough to be refused by a serverless request-size limit.
  function _simPickerLoadPhoto(file) {
    BM.compressImageFile(file).then(img => {
      simPicker.photo = {
        file, mimeType: img.mimeType,
        previewUrl: img.dataUrl,
        imageBase64: img.base64,
        aiResult: null
      };
      _simPickerRenderBody();
    }).catch(e => {
      BM.toast(e.message || 'Nu am putut procesa imaginea.', 'error');
    });
  }

  async function _simPickerAnalyzePhoto() {
    const resultEl = document.getElementById('simPickPhotoResult');
    resultEl.innerHTML = `<div class="classes-loading"><div class="classes-spinner"></div><p>AI-ul analizează exercițiul…</p></div>`;
    try {
      const { data: { session } } = await BMAuth.supabase.auth.getSession();
      const cat = BM.getCategoryById(simPicker.categoryId);
      // BM.postJson, not a bare fetch + res.json(): when the AI call outlives
      // the hosting gateway what comes back is an HTML error page, and
      // parsing that as JSON surfaced as «Unexpected token 'A', "An error
      // o"... is not valid JSON» instead of anything the teacher could act on.
      const data = await BM.postJson('/api/class/generate-simulation-exercise', {
        accessToken: session?.access_token,
        imageBase64: simPicker.photo.imageBase64,
        mimeType: simPicker.photo.mimeType,
        context: { grade: simPicker.gradeCode, categoryName: cat?.name }
      });
      simPicker.photo.aiResult = data;
      // Full re-render (not just the result box) so the "Analizează cu AI"
      // button disappears now that this photo has already been analyzed.
      _simPickerRenderBody();
    } catch (e) {
      resultEl.innerHTML = `<p style="color:#ef4444">Eroare: ${BM.esc(e.message)}</p>`;
    }
  }

  function _simPickerRenderPhotoReview(r) {
    const resultEl = document.getElementById('simPickPhotoResult');

    // A temă exercise has no grading — students just read the statement and
    // submit a photo of their solved notebook page (the existing whole-
    // assignment submission flow, unrelated to blocks). Skip punctaj/tip
    // răspuns/răspuns final/grilă entirely instead of collecting fields
    // nothing downstream will ever read.
    if (simPicker.mode === 'tema') {
      resultEl.innerHTML = `
        <div class="sim-picker-photo-review">
          <div class="cls-form-field">
            <label class="cls-form-label">Titlu</label>
            <input type="text" id="simPickAiTitle" class="cls-form-input" value="${BM.esc(r.titlu || '')}">
          </div>
          <div class="cls-form-field">
            <label class="cls-form-label">Enunț</label>
            <textarea id="simPickAiStatement" class="cls-form-input cls-form-textarea" rows="3">${BM.esc(r.enunt_katex || '')}</textarea>
            <span class="cls-form-hint">Poți edita textul (ex: șterge numărul exercițiului sau litera subpunctului preluate din poză). Mai jos vezi exact cum va apărea elevului.</span>
            <div class="ae-preview-box" id="simPickAiStatementPreview" style="margin-top:8px"></div>
          </div>
          <button class="btn btn--primary" id="simPickAiConfirmBtn">${crIco('plus', 24)} Adaugă exercițiul la listă</button>
        </div>`;
      const preview = document.getElementById('simPickAiStatementPreview');
      const statementInput = document.getElementById('simPickAiStatement');
      const updatePreview = () => { preview.innerHTML = BM.trustedNl2br(statementInput.value || ''); BM.renderMath(preview); };
      updatePreview();
      statementInput.addEventListener('input', BM.debounce(updatePreview, 200));
      document.getElementById('simPickAiConfirmBtn').onclick = () => _simPickerConfirmAdhoc();
      return;
    }

    const suggestedAiAnswer = BM.latexToPlain(r.raspuns_final || '');
    _simOptBuilderInit(suggestedAiAnswer);
    resultEl.innerHTML = `
      <div class="sim-picker-photo-review">
        ${r.verificat === false ? `
        <div style="padding:12px 14px;border:1px solid #ef4444;border-radius:10px;background:rgba(239,68,68,0.08);color:#ef4444;margin-bottom:16px;font-size:0.88rem">
          ${icon('triangle-alert', { size: 16 })} AI-ul nu și-a putut confirma singur rezultatul la verificare, recalculează manual înainte de a confirma.
        </div>` : ''}
        <div class="cls-form-field">
          <label class="cls-form-label">Titlu</label>
          <input type="text" id="simPickAiTitle" class="cls-form-input" value="${BM.esc(r.titlu || '')}">
        </div>
        <div class="cls-form-field">
          <label class="cls-form-label">Enunț</label>
          <textarea id="simPickAiStatement" class="cls-form-input cls-form-textarea" rows="3">${BM.esc(r.enunt_katex || '')}</textarea>
          <span class="cls-form-hint">Poți edita textul (ex: șterge numărul exercițiului sau litera subpunctului preluate din poză). Mai jos vezi exact cum va apărea elevului.</span>
          <div class="ae-preview-box" id="simPickAiStatementPreview" style="margin-top:8px"></div>
        </div>
        <div class="cls-form-field">
          <label class="cls-form-label">Punctaj *</label>
          <input type="number" id="simPickAiPoints" class="cls-form-input" min="1" style="max-width:120px" value="5">
        </div>
        ${_simAnswerTypeRadioHtml('simPickAi')}
        <div id="simPickAiAnswerWrap" class="cls-form-field">
          <label class="cls-form-label">Răspuns final</label>
          <input type="text" id="simPickAiAnswer" class="cls-form-input" value="${BM.esc(suggestedAiAnswer)}">
          <span class="cls-form-hint">Gemini întoarce LaTeX brut, l-am convertit în text simplu (√, ∈, etc.), dar verifică-l înainte de a confirma. Dacă răspunsul are mai multe valori (ex: două rădăcini), scrie-le mereu în aceeași ordine, corectarea compară text exact.</span>
        </div>
        <div id="simPickAiOptionsWrap" style="display:none">${_simOptBuilderRowsHtml()}</div>
        <button class="btn btn--primary" id="simPickAiConfirmBtn">${crIco('plus', 24)} ${simPicker.tab === 'culegere' ? 'Adaugă exercițiul la listă' : 'Adaugă la simulare'}</button>
      </div>`;

    const preview = document.getElementById('simPickAiStatementPreview');
    const statementInput = document.getElementById('simPickAiStatement');
    const updatePreview = () => {
      preview.innerHTML = BM.trustedNl2br(statementInput.value || '');
      BM.renderMath(preview);
    };
    updatePreview();
    statementInput.addEventListener('input', BM.debounce(updatePreview, 200));

    const answerWrap  = document.getElementById('simPickAiAnswerWrap');
    const optionsWrap = document.getElementById('simPickAiOptionsWrap');
    _simOptBuilderBind(optionsWrap);
    resultEl.querySelectorAll('input[name="simPickAiAnswerType"]').forEach(rad => rad.onchange = e => {
      _simOptBuilder.answerType = e.target.value;
      _simSwapAnswerType(e.target.value, answerWrap, optionsWrap);
    });

    document.getElementById('simPickAiConfirmBtn').onclick = () => _simPickerConfirmAdhoc();
  }

  async function _simPickerConfirmAdhoc() {
    if (simPicker.mode === 'tema') {
      const title     = document.getElementById('simPickAiTitle').value.trim();
      const statement = document.getElementById('simPickAiStatement').value.trim();
      if (!title || !statement) { BM.toast('Completează toate câmpurile.', 'error'); return; }
      _temaExerciseQueue.push({ title, statement });
      BM.toast('Exercițiu adăugat la listă.', 'success');
      _renderCulegereQueueBar();
      document.getElementById('simPickPhotoResult').innerHTML = _simCulegereResultPlaceholder();
      return;
    }

    const title     = document.getElementById('simPickAiTitle').value.trim();
    const statement = document.getElementById('simPickAiStatement').value.trim();
    const points    = Number(document.getElementById('simPickAiPoints').value) || 1;
    const isGrila   = _simOptBuilder.answerType === 'grila';

    let answer = '', opts = null;
    if (isGrila) {
      opts = _simValidateOptions();
      if (!opts) return;
    } else {
      answer = document.getElementById('simPickAiAnswer').value.trim();
      if (!answer) { BM.toast('Introdu răspunsul corect.', 'error'); return; }
    }
    if (!title || !statement) { BM.toast('Completează toate câmpurile.', 'error'); return; }

    const btn = document.getElementById('simPickAiConfirmBtn');
    btn.disabled = true; btn.textContent = 'Se salvează…';

    // Persist to custom_exercises for reuse in future simulations — best-effort,
    // adding to THIS simulation must still succeed even if this insert fails.
    // Grilă items aren't persisted here (custom_exercises has no options
    // concept) — only free-text ones round-trip through the shared bank.
    let savedId = null;
    if (!isGrila) {
      try {
        const { data, error } = await BMAuth.supabase.from('custom_exercises').insert({
          grade: simPicker.gradeCode,
          category_id: simPicker.categoryId || null,
          subcategory_id: simPicker.subcategoryId || null,
          difficulty: 'mediu',
          source: `Profesor · ${classData.name}`,
          title, statement,
          solution: `$$\\boxed{${answer}}$$`,
          barem: null, barem_estimat: false,
          punctaj_total: points
        }).select('id').single();
        if (!error) savedId = data.id;
      } catch { /* best-effort */ }
    }

    const base = { exercise_source: 'adhoc', source_exercise_id: savedId, title, statement, difficulty: null, points };
    const item = isGrila
      ? Object.assign({}, base, { answer_type: 'grila', options: opts })
      : Object.assign({}, base, { answer_type: 'liber', correct_answer: answer });

    // "Din culegere" queues instead of committing+closing — the whole point
    // is snipping several exercises off the same PDF without leaving and
    // re-entering the picker (re-choosing the culegere, re-finding the page)
    // for every single one. simWiz.items only gets these once the teacher
    // clicks the queue bar's "Adaugă N exerciții" (_simCulegereCommitQueue).
    if (simPicker.tab === 'culegere') {
      _simCulegereQueue.push(item);
      BM.toast('Exercițiu adăugat la listă.', 'success');
      _renderCulegereQueueBar();
      document.getElementById('simPickPhotoResult').innerHTML = _simCulegereResultPlaceholder();
      return;
    }

    simWiz.items.push(item);
    BM.toast('Exercițiu adăugat.', 'success');
    _simPickerClose();
    _simWzRender();
  }

  /* ═══════════════════════════════════════════════════════════════
     "Din culegere" tab — browse an admin-uploaded scanned PDF (see
     admin-culegeri.html / supabase/migrations/20260908090000_culegeri_
     library.sql), snip a rectangle over one exercise, and send just that
     crop through the exact same AI pipeline as the photo tab
     (_simPickerRenderPhotoReview/_simPickerConfirmAdhoc, reused verbatim —
     both write into #simPickPhotoResult, and only one tab is ever mounted
     at a time so the shared ids never collide).
  ═══════════════════════════════════════════════════════════════ */
  let _simCulegereRows = [];
  let _simCulegereQueue = [];
  // Same culegere/PDF machinery, reused verbatim for "Exerciții" temă blocks
  // (openTemaExercisePicker) — a homework exercise queue is kept separate
  // from the simulare one so switching contexts never mixes the two, but
  // everything else (viewer, drag-select, AI review) is shared via
  // simPicker.mode ('simulare' | 'tema').
  let _temaExerciseQueue = [];
  function _activeCulegereQueue() {
    return simPicker?.mode === 'tema' ? _temaExerciseQueue : _simCulegereQueue;
  }
  const _culegereState = { pdf: null, currentRow: null, pageNum: 1, numPages: 1, selRectCss: null };

  let _pdfJsLoadPromise = null;
  const PDFJS_VERSION = '3.11.174';
  function _ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve();
    if (_pdfJsLoadPromise) return _pdfJsLoadPromise;
    _pdfJsLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build/pdf.min.js`;
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build/pdf.worker.min.js`;
        resolve();
      };
      script.onerror = () => { _pdfJsLoadPromise = null; reject(new Error('Nu am putut încărca vizualizatorul PDF.')); };
      document.head.appendChild(script);
    });
    return _pdfJsLoadPromise;
  }

  function _simCulegereResultPlaceholder() {
    return `<p class="cls-form-hint">Trage un dreptunghi peste exercițiul dorit, în stânga, ca să-l trimiți la analiză AI.</p>`;
  }

  function _simPickerCulegereHtml() {
    return `
      <div class="sim-culegere-tab">
        <div class="cls-form-field" id="simCulegerePickerRow" style="margin-bottom:10px">
          <label class="cls-form-label">Culegere</label>
          <select id="simCulegereSelect" class="cls-form-input cls-form-select" disabled>
            <option value="">Se încarcă…</option>
          </select>
        </div>
        <div id="simCulegereViewer" class="sim-culegere-viewer" style="display:none">
          <div class="sim-culegere-toolbar">
            <div class="sim-culegere-summary" id="simCulegereSummaryRow" hidden>
              ${crIco('admin/culegeri', 30)}
              <span class="sim-culegere-summary__title" id="simCulegereSummaryTitle"></span>
              <button type="button" class="btn btn--surface btn--sm" id="simCulegereChangeBtn">Schimbă culegerea</button>
            </div>
            <button type="button" class="dc-tool-btn" id="simCulegerePrev" title="Pagina anterioară">${icon('arrow-left', { size: 16 })}</button>
            <span class="sim-culegere-page-nav">
              Pagina
              <input type="number" id="simCulegerePageInput" class="sim-culegere-page-input" min="1" value="1">
              / <span id="simCulegereTotalPages">1</span>
            </span>
            <button type="button" class="dc-tool-btn" id="simCulegereNext" title="Pagina următoare">${icon('arrow-right', { size: 16 })}</button>
          </div>

          <div class="sim-culegere-split">
            <div class="sim-culegere-canvas-wrap" id="simCulegereCanvasWrap">
              <canvas id="simCulegereCanvas"></canvas>
              <div class="sim-culegere-selection" id="simCulegereSelection" hidden></div>
            </div>
            <div class="sim-culegere-result-col">
              <div id="simPickPhotoResult">${_simCulegereResultPlaceholder()}</div>
            </div>
          </div>
        </div>

        <div class="sim-culegere-queue-bar" id="simCulegereQueueBar" hidden></div>
      </div>`;
  }

  async function _simPickerBindCulegere(body) {
    const sel = body.querySelector('#simCulegereSelect');
    const { data, error } = await BMAuth.supabase.from('culegeri')
      .select('*').eq('grade', simPicker.gradeCode).order('title');
    sel.disabled = false;
    if (error) {
      sel.innerHTML = `<option value="">Eroare la încărcare</option>`;
      BM.initCustomSelects(body);
      return;
    }
    _simCulegereRows = data || [];
    sel.innerHTML = _simCulegereRows.length
      ? `<option value="">Alege o culegere…</option>` + _simCulegereRows.map(r => `<option value="${r.id}">${BM.esc(r.title)}</option>`).join('')
      : `<option value="">Nicio culegere pentru clasa asta încă</option>`;
    // Options were just built from an async fetch, so the styled dropdown
    // (.cls-form-select is display:none until replaced — see BM.makeCustomSelect)
    // can only be built now, reading the final option list, not at initial render.
    BM.initCustomSelects(body);

    sel.onchange = () => _simCulegereSelectRow(_simCulegereRows.find(r => r.id === sel.value));
    body.querySelector('#simCulegereChangeBtn').onclick = _simCulegereReset;

    body.querySelector('#simCulegerePrev').onclick = () => _simCulegereGoToPage(_culegereState.pageNum - 1);
    body.querySelector('#simCulegereNext').onclick = () => _simCulegereGoToPage(_culegereState.pageNum + 1);
    const pageInput = body.querySelector('#simCulegerePageInput');
    pageInput.addEventListener('change', () => {
      const n = parseInt(pageInput.value, 10);
      if (Number.isNaN(n)) { pageInput.value = _culegereState.pageNum; return; }
      _simCulegereGoToPage(n);
    });
    pageInput.addEventListener('keydown', e => { if (e.key === 'Enter') pageInput.blur(); });

    _bindCulegereSelection();
    _renderCulegereQueueBar();

    // Resume exactly where the teacher left off if "Din culegere" was left
    // (switched to another tab) and re-opened within the same picker
    // session — the DOM gets torn down and rebuilt on every tab switch, but
    // _culegereState/_simCulegereQueue are module-level and survive that.
    if (_culegereState.currentRow) {
      sel.value = _culegereState.currentRow.id;
      _showCulegereSelected(_culegereState.currentRow);
      if (_culegereState.pdf) _renderCulegerePage();
    }
  }

  function _showCulegereSelected(row) {
    document.getElementById('simCulegerePickerRow').hidden = true;
    const summary = document.getElementById('simCulegereSummaryRow');
    summary.hidden = false;
    document.getElementById('simCulegereSummaryTitle').textContent = row.title;
    document.getElementById('simCulegereViewer').style.display = '';
  }

  async function _simCulegereSelectRow(row) {
    document.getElementById('simPickPhotoResult').innerHTML = _simCulegereResultPlaceholder();
    if (!row) { document.getElementById('simCulegereViewer').style.display = 'none'; return; }
    _showCulegereSelected(row);
    try {
      await _simPickerLoadCulegere(row);
    } catch (e) {
      BM.toast('Eroare la încărcarea PDF-ului: ' + e.message, 'error');
    }
  }

  // "Schimbă culegerea" — collapses the summary back to the picker (see
  // _showCulegereSelected, the point of collapsing it in the first place is
  // reclaiming vertical space once a culegere IS chosen) and resets the
  // styled dropdown's own display text by hand, the same way
  // admin-culegeri.js's _resetGradeSelect does — BM.makeCustomSelect only
  // updates that text through its own click handler, not through a plain
  // programmatic sel.value assignment.
  function _simCulegereReset() {
    _culegereState.pdf = null;
    _culegereState.currentRow = null;
    document.getElementById('simCulegerePickerRow').hidden = false;
    document.getElementById('simCulegereSummaryRow').hidden = true;
    document.getElementById('simCulegereViewer').style.display = 'none';
    const sel = document.getElementById('simCulegereSelect');
    sel.value = '';
    const wrapper = sel.previousElementSibling;
    if (wrapper && wrapper.classList.contains('cls-csel')) {
      const display = wrapper.querySelector('.cls-csel__display');
      if (display) {
        display.textContent = _simCulegereRows.length ? 'Alege o culegere…' : (sel.options[0]?.text || '');
        display.removeAttribute('data-has-value');
      }
      wrapper.querySelectorAll('.cls-csel__option--sel').forEach(el => el.classList.remove('cls-csel__option--sel'));
    }
  }

  async function _simPickerLoadCulegere(row) {
    await _ensurePdfJs();
    const { data, error } = await BMAuth.supabase.storage.from('culegeri').createSignedUrl(row.file_path, 3600);
    if (error) throw new Error(error.message);
    const pdf = await window.pdfjsLib.getDocument(data.signedUrl).promise;
    _culegereState.pdf = pdf;
    _culegereState.currentRow = row;
    _culegereState.numPages = pdf.numPages;
    _culegereState.pageNum = 1;
    await _renderCulegerePage();
  }

  function _simCulegereGoToPage(n) {
    if (!_culegereState.pdf) return;
    // Clamp rather than reject outright — typing e.g. 500 on a 341-page
    // culegere jumps to the last page instead of silently doing nothing,
    // and either way the page-number input gets resynced to whatever page
    // is actually showing (it would otherwise keep displaying the
    // rejected/out-of-range number the teacher typed).
    const clamped = Math.min(Math.max(n, 1), _culegereState.numPages);
    const pageInput = document.getElementById('simCulegerePageInput');
    if (clamped === _culegereState.pageNum) {
      if (pageInput) pageInput.value = _culegereState.pageNum;
      return;
    }
    _culegereState.pageNum = clamped;
    document.getElementById('simPickPhotoResult').innerHTML = _simCulegereResultPlaceholder();
    _renderCulegerePage();
  }

  async function _renderCulegerePage() {
    const pdf = _culegereState.pdf;
    if (!pdf) return;
    const page = await pdf.getPage(_culegereState.pageNum);
    const canvas = document.getElementById('simCulegereCanvas');
    const wrap = document.getElementById('simCulegereCanvasWrap');
    const containerWidth  = wrap.clientWidth || 700;
    const unscaledViewport = page.getViewport({ scale: 1 });
    // Fit-to-width, NOT fit-to-height — these are scanned pages, often
    // already compressed/low-DPI, and fitting the whole page inside the box
    // vertically too was shrinking already-soft scans down further, past
    // the point either a human or Gemini could read the text. Rendering
    // wider (up to 2.5x) keeps it at closer to the source's native
    // resolution; .sim-culegere-canvas-wrap scrolls vertically for
    // whatever doesn't fit instead of downscaling it away.
    const scale = Math.min(2.5, containerWidth / unscaledViewport.width);
    const viewport = page.getViewport({ scale });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;

    const pageInput = document.getElementById('simCulegerePageInput');
    pageInput.value = _culegereState.pageNum;
    pageInput.max = _culegereState.numPages;
    document.getElementById('simCulegereTotalPages').textContent = _culegereState.numPages;
    document.getElementById('simCulegerePrev').disabled = _culegereState.pageNum <= 1;
    document.getElementById('simCulegereNext').disabled = _culegereState.pageNum >= _culegereState.numPages;
    _clearCulegereSelection();
  }

  // Pointer Events unify mouse + touch drag-to-select in one set of
  // handlers — the selection box is a plain absolutely-positioned sibling
  // <div> over the canvas (CSS pixels), converted to the canvas's actual
  // pixel resolution only at crop time (_finishCulegereSelection), since
  // the canvas is displayed scaled-to-fit (max-width:100%) but its
  // width/height attributes stay at the full render resolution.
  function _bindCulegereSelection() {
    const canvas = document.getElementById('simCulegereCanvas');
    const selBox = document.getElementById('simCulegereSelection');
    let startX = 0, startY = 0, dragging = false;

    function pos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(e.clientX - rect.left, rect.width)),
        y: Math.max(0, Math.min(e.clientY - rect.top, rect.height))
      };
    }
    function paint(x1, y1, x2, y2) {
      const left = Math.min(x1, x2), top = Math.min(y1, y2);
      const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
      // left/top here are canvas-relative (from pos(), measured off the
      // canvas's own edges) — but selBox is positioned absolute against
      // .sim-culegere-canvas-wrap (its offsetParent), not the canvas
      // itself. Since the canvas can sit centered/offset inside that wrap
      // (narrower canvas, wider box), placing selBox at the bare
      // canvas-relative coordinates put it off by exactly that gap — the
      // box tracked the drag at a fixed offset from the actual cursor.
      // canvas.offsetLeft/Top (layout-relative, unaffected by the wrap's
      // own scroll position) converts into the wrap's coordinate space.
      selBox.style.left = (canvas.offsetLeft + left) + 'px';
      selBox.style.top = (canvas.offsetTop + top) + 'px';
      selBox.style.width = w + 'px';
      selBox.style.height = h + 'px';
      _culegereState.selRectCss = { left, top, w, h }; // kept canvas-relative — _finishCulegereSelection re-measures off canvas.getBoundingClientRect()
    }

    canvas.onpointerdown = e => {
      if (!_culegereState.pdf) return;
      canvas.setPointerCapture(e.pointerId);
      const p = pos(e);
      startX = p.x; startY = p.y;
      dragging = true;
      selBox.hidden = false;
      paint(startX, startY, startX, startY);
    };
    canvas.onpointermove = e => {
      if (!dragging) return;
      const p = pos(e);
      paint(startX, startY, p.x, p.y);
    };
    canvas.onpointerup = () => {
      if (!dragging) return;
      dragging = false;
      _finishCulegereSelection();
    };
  }

  function _clearCulegereSelection() {
    const selBox = document.getElementById('simCulegereSelection');
    if (selBox) selBox.hidden = true;
    _culegereState.selRectCss = null;
  }

  async function _finishCulegereSelection() {
    const r = _culegereState.selRectCss;
    // Ignores an accidental click/tiny drag instead of sending a
    // near-empty crop to Gemini.
    if (!r || r.w < 20 || r.h < 20) { _clearCulegereSelection(); return; }

    const canvas = document.getElementById('simCulegereCanvas');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;

    const cropCanvas = document.createElement('canvas');
    cropCanvas.width  = Math.round(r.w * scaleX);
    cropCanvas.height = Math.round(r.h * scaleY);
    cropCanvas.getContext('2d').drawImage(
      canvas,
      r.left * scaleX, r.top * scaleY, r.w * scaleX, r.h * scaleY,
      0, 0, cropCanvas.width, cropCanvas.height
    );
    const base64 = cropCanvas.toDataURL('image/jpeg', 0.92).split(',')[1];
    _clearCulegereSelection();
    await _analyzeCulegereSnippet(base64, 'image/jpeg');
  }

  async function _analyzeCulegereSnippet(imageBase64, mimeType) {
    const resultEl = document.getElementById('simPickPhotoResult');
    resultEl.innerHTML = `<div class="classes-loading"><div class="classes-spinner"></div><p>AI-ul analizează exercițiul…</p></div>`;
    try {
      const { data: { session } } = await BMAuth.supabase.auth.getSession();
      const cat = BM.getCategoryById(simPicker.categoryId);
      const data = await BM.postJson('/api/class/generate-simulation-exercise', {
        accessToken: session?.access_token,
        imageBase64, mimeType,
        context: { grade: simPicker.gradeCode, categoryName: cat?.name }
      });
      _simPickerRenderPhotoReview(data);
    } catch (e) {
      resultEl.innerHTML = `<p style="color:#ef4444">Eroare: ${BM.esc(e.message)}</p>`;
    }
  }

  // Persistent bar under the viewer, updated on every add/remove — the
  // teacher can keep snipping exercises (any page, any culegere) without
  // this ever closing the picker; only its own commit button does. Fixed
  // height regardless of queue size: the actual list only ever appears in
  // the on-demand popover (_openCulegereQueuePopover) — piling exercises up
  // inline here used to shrink the canvas view as the queue grew, which is
  // exactly the "not practical" problem this replaces.
  let _simCulegereQueuePopoverOpen = false;

  function _renderCulegereQueueBar() {
    const bar = document.getElementById('simCulegereQueueBar');
    if (!bar) return;
    const n = _activeCulegereQueue().length;
    if (!n) {
      bar.hidden = true;
      bar.innerHTML = '';
      _closeCulegereQueuePopover();
      return;
    }
    bar.hidden = false;
    bar.innerHTML = `
      <button type="button" class="sim-culegere-queue-toggle${_simCulegereQueuePopoverOpen ? ' sim-culegere-queue-toggle--open' : ''}" id="simCulegereQueueToggle">
        ${crIco('teme', 30)}
        <span>${n} exerciți${n === 1 ? 'u pregătit' : 'i pregătite'}</span>
        <span class="sim-culegere-queue-toggle__chevron">${icon('chevron-up', { size: 14 })}</span>
      </button>
      <button type="button" class="btn btn--primary" id="simCulegereCommitBtn">${crIco('plus', 24)} Adaugă ${n} exerciți${n === 1 ? 'u' : 'i'}</button>`;

    document.getElementById('simCulegereQueueToggle').onclick = () => {
      if (_simCulegereQueuePopoverOpen) _closeCulegereQueuePopover();
      else _openCulegereQueuePopover();
    };
    document.getElementById('simCulegereCommitBtn').onclick = _simCulegereCommitQueue;

    // Keep an already-open popover in sync (e.g. adding one more exercise
    // while reviewing the list) instead of leaving it showing a stale count.
    if (_simCulegereQueuePopoverOpen) _renderCulegereQueuePopoverList();
  }

  function _openCulegereQueuePopover() {
    let pop = document.getElementById('simCulegereQueuePopover');
    if (!pop) {
      pop = document.createElement('div');
      pop.id = 'simCulegereQueuePopover';
      pop.className = 'sim-culegere-queue-popover';
      // Appended to the modal (not document.body) so it's removed for free
      // whenever the whole picker closes — no separate cleanup needed for
      // that path (only the tab-switch path calls _closeCulegereQueuePopover
      // explicitly, since #simPickerBody gets torn down and rebuilt then).
      document.getElementById('simPickerModal')?.appendChild(pop);
    }
    _simCulegereQueuePopoverOpen = true;
    document.getElementById('simCulegereQueueToggle')?.classList.add('sim-culegere-queue-toggle--open');
    _renderCulegereQueuePopoverList();
    window.addEventListener('resize', _positionCulegereQueuePopover);
    document.addEventListener('mousedown', _onCulegereQueuePopoverOutsideClick, true);
  }

  function _closeCulegereQueuePopover() {
    _simCulegereQueuePopoverOpen = false;
    document.getElementById('simCulegereQueuePopover')?.remove();
    document.getElementById('simCulegereQueueToggle')?.classList.remove('sim-culegere-queue-toggle--open');
    window.removeEventListener('resize', _positionCulegereQueuePopover);
    document.removeEventListener('mousedown', _onCulegereQueuePopoverOutsideClick, true);
  }

  function _onCulegereQueuePopoverOutsideClick(e) {
    const pop    = document.getElementById('simCulegereQueuePopover');
    const toggle = document.getElementById('simCulegereQueueToggle');
    if (!pop || pop.contains(e.target) || (toggle && toggle.contains(e.target))) return;
    _closeCulegereQueuePopover();
  }

  function _renderCulegereQueuePopoverList() {
    const pop = document.getElementById('simCulegereQueuePopover');
    if (!pop) return;
    const queue = _activeCulegereQueue();
    if (!queue.length) { _closeCulegereQueuePopover(); return; }
    // Tema items carry no points (no grading, see _simPickerConfirmAdhoc's
    // mode==='tema' branch) — only render the badge when there's a real value.
    pop.innerHTML = queue.map((it, i) => `
      <div class="sim-culegere-queue-item">
        <span class="sim-culegere-queue-item__check"><img class="cr-ico" src="assets/images/gamification/bifa.svg" alt="" width="26" height="26"></span>
        <span class="sim-culegere-queue-item__title">${BM.esc(it.title)}</span>
        ${it.points != null ? `<span class="sim-culegere-queue-item__pts">${it.points}p</span>` : ''}
        <button type="button" class="sim-culegere-queue-item__remove" data-remove-queue="${i}" title="Elimină din listă" aria-label="Elimină din listă">${icon('x', { size: 14 })}</button>
      </div>`).join('');
    pop.querySelectorAll('[data-remove-queue]').forEach(btn => {
      btn.onclick = () => {
        queue.splice(Number(btn.dataset.removeQueue), 1);
        _renderCulegereQueueBar();
      };
    });
    _positionCulegereQueuePopover();
  }

  // Fixed-position, computed off the toggle button — same reasoning as
  // BM._positionCselDropdown (utils.js): an absolutely/relatively positioned
  // popover risks being clipped by the dialog's own overflow, fixed doesn't.
  function _positionCulegereQueuePopover() {
    const pop    = document.getElementById('simCulegereQueuePopover');
    const toggle = document.getElementById('simCulegereQueueToggle');
    if (!pop || !toggle) return;
    const rect = toggle.getBoundingClientRect();
    pop.style.left   = rect.left + 'px';
    pop.style.right  = 'auto';
    pop.style.bottom = (window.innerHeight - rect.top + 8) + 'px';
    pop.style.top    = 'auto';
  }

  function _simCulegereCommitQueue() {
    const isTema = simPicker.mode === 'tema';
    const queue  = _activeCulegereQueue();
    const n = queue.length;
    if (!n) return;
    if (isTema) {
      if (!wz.blockData.items) wz.blockData.items = [];
      wz.blockData.items.push(...queue);
    } else {
      simWiz.items.push(...queue);
    }
    queue.length = 0;
    _closeCulegereQueuePopover();
    BM.toast(`${n} exerciți${n === 1 ? 'u adăugat' : 'i adăugate'} ${isTema ? 'la temă' : 'la simulare'}.`, 'success');
    _simPickerClose();
    if (isTema) _wzRender(); else _simWzRender();
  }

  /* ─── Helpers ───────────────────────────────────────────────────── */
  function showLoading(msg) {
    document.getElementById('classRoot').innerHTML = `
      <div class="classes-loading" role="status">
        <div class="bm-leave__img"></div><div class="bm-leave__bar"><i></i></div>
        <p>${msg || 'Se încarcă...'}</p>
      </div>
    `;
  }

  /* ═══════════════════════════════════════════════════════════════
     TABLĂ TAB — live collaborative whiteboard.
     Phase 0 only: session lifecycle (start/join/end) + a live
     participant roster with stable per-session colors. The canvas
     itself (drawing, sync, tools) lands in a later phase — for now
     the modal just proves out who's in the session, in real time.
  ═══════════════════════════════════════════════════════════════ */

  function tablaEmpty(isTeacher) {
    return `
      <div class="teme-empty">
        <div class="teme-empty__icon">${tablaIco(56)}</div>
        <h3>${isTeacher ? 'Nicio tablă pornită încă' : 'Nicio tablă live momentan'}</h3>
        <p>${isTeacher
          ? 'Pornește o tablă live ca elevii din clasă să se poată alătura.'
          : 'Profesorul nu a pornit nicio tablă live încă.'}</p>
      </div>`;
  }

  function formatTablaDateTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }) +
           ' · ' + d.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
  }

  async function loadTablaTab() {
    const content = document.getElementById('cdContent');
    if (!content) return;
    const isTeacher = BMAuth.role === 'profesor';

    try {
      const { data: sessions, error } = await BMAuth.supabase
        .from('whiteboard_sessions').select('*').eq('class_id', classData.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      tablaCache = sessions || [];

      const live = tablaCache.find(s => s.status === 'live') || null;
      const past = tablaCache.filter(s => s.status !== 'live');

      // Teacher-only: are they already running a live board in ANOTHER
      // class? The DB enforces one-live-per-teacher globally (a plain
      // insert here would just fail with 23505), but checking ahead of
      // time lets the button explain why instead of surfacing a raw error.
      let elsewhereLive = null;
      if (isTeacher && !live) {
        const { data: mine } = await BMAuth.supabase
          .from('whiteboard_sessions').select('id, class_id')
          .eq('created_by', BMAuth.user.id).eq('status', 'live').maybeSingle();
        if (mine && mine.class_id !== classData.id) {
          const { data: otherClass } = await BMAuth.supabase
            .from('classes').select('name').eq('id', mine.class_id).maybeSingle();
          elsewhereLive = { ...mine, className: otherClass?.name || 'altă clasă' };
        }
      }

      let heroAction = '';
      if (isTeacher) {
        heroAction = live
          // Ending the session lives here (next to opening it) rather than
          // inside the fullscreen board itself — that view is cramped
          // enough on a phone already, and "end the lesson" is a
          // deliberate, considered action anyway, not something needed
          // mid-drawing.
          ? `<button class="btn btn--primary" id="tablaOpenBtn">${tablaIco(24, true)} Deschide tabla</button>` +
            `<button class="btn btn--surface" id="tablaEndBtn">${icon('square', { size: 16 })} Încheie</button>`
          : elsewhereLive
            ? `<button class="btn btn--surface" id="tablaSwitchBtn" title="Ai o tablă activă în altă clasă, apasă ca să o închei și să pornești una aici.">${icon('refresh-cw', { size: 16 })} Tablă activă în altă clasă, comută aici</button>`
            : `<button class="btn btn--primary" id="tablaStartBtn">${tablaIco(24, true)} Pornește tablă live</button>`;
      } else if (live) {
        heroAction = `<button class="btn btn--primary" id="tablaJoinBtn">${tablaIco(24, true)} Intră în tablă</button>`;
      }

      // #cdContent is shared by every tab that doesn't have its own
      // sub-container — bail if the user already switched away while this
      // was in flight, so a slow fetch here can't clobber a newer tab.
      if (activeTab !== 'tabla') return;

      content.innerHTML = `
        <div class="wb-hero">
          <div class="wb-hero__icon">${tablaIco(64)}</div>
          <div class="wb-hero__body">
            <h3 class="wb-hero__title">Tablă live${live ? ' <span class="sim-badge sim-badge--activa">Activă</span>' : ''}</h3>
            <p class="wb-hero__desc">${isTeacher
              ? 'Pornește o sesiune live și invită elevii clasei să scrie împreună pe aceeași tablă, în timp real.'
              : 'Când profesorul pornește o tablă live, o poți deschide aici și te alături instant.'}</p>
          </div>
          ${heroAction}
        </div>
        ${tablaCache.length === 0
          ? tablaEmpty(isTeacher)
          : (past.length ? `
            <div class="wb-history">
              <div class="wb-history__title">Istoric sesiuni</div>
              <div class="sim-list">
                ${past.map(s => `
                  <div class="csim-card">
                    <div class="csim-card__row">
                      <h3 class="csim-card__title">${BM.esc(s.title)}</h3>
                      <span class="csim-card__meta-item">${icon('calendar', { size: 16 })} ${formatTablaDateTime(s.started_at)}</span>
                      <div class="csim-card__actions">
                        <button class="btn btn--surface btn--sm wb-view-btn" data-tabla-view="${s.id}">${icon('eye', { size: 16 })} Vezi tabla</button>
                        ${isTeacher ? `<button class="teme-assignment__delete" data-tabla-delete="${s.id}" data-tabla-title="${BM.esc(s.title)}" title="Șterge">${icon('x', { size: 16 })}</button>` : ''}
                      </div>
                    </div>
                  </div>`).join('')}
              </div>
            </div>` : '')}
      `;

      document.getElementById('tablaStartBtn')?.addEventListener('click', startWhiteboard);
      document.getElementById('tablaOpenBtn')?.addEventListener('click', () => openWhiteboardLiveView(live));
      document.getElementById('tablaEndBtn')?.addEventListener('click', () => endWhiteboard(live.id));
      document.getElementById('tablaJoinBtn')?.addEventListener('click', () => openWhiteboardLiveView(live));
      document.getElementById('tablaSwitchBtn')?.addEventListener('click', () => switchWhiteboard(elsewhereLive));
      content.querySelectorAll('[data-tabla-view]').forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation();
        const s = tablaCache.find(x => x.id === btn.dataset.tablaView);
        if (s) openWhiteboardLiveView(s, { readOnly: true });
      }));
      if (isTeacher) {
        content.querySelectorAll('[data-tabla-delete]').forEach(btn => btn.addEventListener('click', e => {
          e.stopPropagation();
          deleteWhiteboardSession(btn.dataset.tablaDelete, btn.dataset.tablaTitle);
        }));
      }
    } catch (e) {
      if (activeTab !== 'tabla') return;
      content.innerHTML = `
        <div class="cd-placeholder">
          <div class="cd-placeholder__icon">${icon('triangle-alert', { size: 48, className: 'icon--warning' })}</div>
          <h3 class="cd-placeholder__title">Eroare la încărcare</h3>
          <p class="cd-placeholder__desc">${BM.esc(e.message)}</p>
        </div>`;
    }
  }

  /* ─── Teacher actions ────────────────────────────────────────────── */
  async function startWhiteboard() {
    const btn = document.getElementById('tablaStartBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Se pornește…'; }
    try {
      const { data, error } = await BMAuth.supabase.from('whiteboard_sessions')
        .insert({ class_id: classData.id, created_by: BMAuth.user.id })
        .select().single();
      if (error) throw error;
      BM.toast('Tabla live a fost pornită!', 'success');
      await loadTablaTab();
      openWhiteboardLiveView(data);
    } catch (e) {
      // 23505 = unique_violation — the one-live-session-per-teacher index
      // (whiteboard_sessions_one_live_per_teacher_idx) rejected a second
      // concurrent session, most likely started from another tab/device.
      BM.toast(
        e.code === '23505'
          ? 'Ai deja o tablă activă, încheie-o înainte de a porni una nouă.'
          : 'Eroare: ' + e.message,
        'error'
      );
      await loadTablaTab();
    }
  }

  // Teacher already has a live board running in a DIFFERENT class (the DB
  // only allows one live session per teacher at a time) — end that one and
  // start a fresh one here in a single confirm, instead of making them go
  // find and close it from whatever other class it's in.
  async function switchWhiteboard(elsewhereLive) {
    const ok = await showConfirmDialog({
      icon: icon('refresh-cw', { size: 48 }),
      title: 'Comuți tabla live aici?',
      message: `Ai o tablă activă în „${elsewhereLive.className}". Se va încheia acolo și va porni una nouă în această clasă.`,
      confirmText: 'Comută aici'
    });
    if (!ok) return;

    const btn = document.getElementById('tablaSwitchBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Se comută…'; }
    try {
      const { data: other, error: otherErr } = await BMAuth.supabase.from('whiteboard_sessions')
        .select('id, class_id, title').eq('id', elsewhereLive.id).single();
      if (otherErr) throw otherErr;
      if (!(await _finishBoard(other, elsewhereLive.className))) { await loadTablaTab(); return; }

      const { data, error } = await BMAuth.supabase.from('whiteboard_sessions')
        .insert({ class_id: classData.id, created_by: BMAuth.user.id })
        .select().single();
      if (error) throw error;

      BM.toast('Tabla a fost comutată aici.', 'success');
      await loadTablaTab();
      openWhiteboardLiveView(data);
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
      await loadTablaTab();
    }
  }

  /* A closed board must have a name nobody else in the class has: the history would be a list of identical "Tablă live".
     (The database refuses it too, see supabase/migrations/20261116100000_tabla_titlu_unic.sql.) */
  const _normBoardTitle = t => String(t || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('ro');
  async function _boardTitleTaken(classId, title, exceptId) {
    const { data, error } = await BMAuth.supabase.from('whiteboard_sessions')
      .select('id, title').eq('class_id', classId).eq('status', 'ended');
    if (error) throw error;
    const n = _normBoardTitle(title);
    return (data || []).some(r => r.id !== exceptId && _normBoardTitle(r.title) === n);
  }

  // A small dialog that asks for a new name; it stays open until the name is free. Resolves with the name or null.
  function askBoardTitle({ title, classId, exceptId, className }) {
    return new Promise(resolve => {
      const overlay = document.createElement('div');
      overlay.className = 'confirm-overlay';
      overlay.innerHTML = `
        <div class="confirm-dialog confirm-dialog--ask" role="dialog" aria-modal="true" aria-labelledby="wbAskT">
          <div class="confirm-dialog__body">
            <div class="confirm-dialog__icon">${tablaIco(56)}</div>
            <div class="confirm-dialog__title" id="wbAskT">Există deja o tablă cu această denumire</div>
            <p class="confirm-dialog__msg">${className ? 'În „' + BM.esc(className) + '" ' : 'În această clasă '}există deja o tablă încheiată numită „${BM.esc(title)}". Alege o denumire nouă ca să poți încheia tabla.</p>
            <input class="wb-ask__input" id="wbAskInput" type="text" maxlength="80" autocomplete="off" placeholder="Denumirea tablei" value="${BM.esc(title)}" aria-label="Denumirea tablei">
            <p class="wb-ask__err" id="wbAskErr" role="alert" hidden></p>
          </div>
          <div class="confirm-dialog__foot">
            <button class="btn btn--surface" id="wbAskNo">Anulează</button>
            <button class="btn btn--primary" id="wbAskYes">Salvează și încheie</button>
          </div>
        </div>`;
      const input = overlay.querySelector('#wbAskInput'), err = overlay.querySelector('#wbAskErr'), yes = overlay.querySelector('#wbAskYes');
      const close = v => { overlay.remove(); document.documentElement.style.overflow = ''; document.body.style.overflow = ''; resolve(v); };
      const fail = msg => { err.textContent = msg; err.hidden = false; input.classList.add('is-bad'); input.focus(); };
      async function submit() {
        const v = input.value.trim().replace(/\s+/g, ' ');
        err.hidden = true; input.classList.remove('is-bad');
        if (v.length < 2) return fail('Scrie o denumire de cel puțin 2 litere.');
        yes.disabled = true;
        try {
          if (await _boardTitleTaken(classId, v, exceptId)) { yes.disabled = false; return fail('Există deja o tablă cu această denumire. Alege alta.'); }
        } catch (e) { yes.disabled = false; return fail('Nu am putut verifica denumirea: ' + e.message); }
        close(v);
      }
      overlay.addEventListener('click', e => { if (e.target === overlay) close(null); });
      overlay.querySelector('#wbAskNo').addEventListener('click', () => close(null));
      yes.addEventListener('click', submit);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } else if (e.key === 'Escape') close(null); });
      input.addEventListener('input', () => { err.hidden = true; input.classList.remove('is-bad'); });
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.appendChild(overlay);
      input.focus(); input.select();
    });
  }

  // Ends a board: if its name is already used by a closed board of the class, the teacher must pick another one first.
  // Returns true when the board was ended.
  async function _finishBoard(session, className) {
    let title = session.title;
    const taken = await _boardTitleTaken(session.class_id, title, session.id);
    if (taken) {
      const nt = await askBoardTitle({ title, classId: session.class_id, exceptId: session.id, className });
      if (!nt) return false;
      title = nt;
    }
    const { error } = await BMAuth.supabase.from('whiteboard_sessions')
      .update({ title, status: 'ended', ended_at: new Date().toISOString() }).eq('id', session.id);
    if (error) {
      if (/whiteboard_title_taken/.test(error.message || '')) throw new Error('Există deja o tablă cu această denumire. Alege alta.');
      throw error;
    }
    session.title = title;
    return true;
  }

  async function endWhiteboard(id) {
    const session = tablaCache.find(s => s.id === id) || { id, class_id: classData.id, title: '' };
    try {
      // a name already used: the rename dialog replaces the plain confirmation
      const taken = await _boardTitleTaken(session.class_id, session.title, session.id);
      if (!taken) {
        const ok = await showConfirmDialog({
          icon: icon('square', { size: 48 }), title: 'Încheie tabla live?',
          message: 'Sesiunea se va încheia pentru toți participanții.',
          confirmText: 'Încheie'
        });
        if (!ok) return;
      }
      if (!(await _finishBoard(session, ''))) return;
      BM.toast('Tabla a fost încheiată.', 'info');
      _closeTablaLiveModal();
      await loadTablaTab();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  // Only ever offered for PAST (ended) sessions — a live one has its own
  // "Încheie" action instead, see heroAction above. Deleting the session
  // row is enough on its own to leave zero trace: whiteboard_objects and
  // whiteboard_participants both reference it with "on delete cascade"
  // (20260904160000/20260904120000), which Postgres enforces at the FK
  // level regardless of either table's own RLS, and there's no separate
  // storage/snapshot file anywhere else to clean up (snapshot is a plain
  // jsonb column on the row itself, not a Storage object).
  async function deleteWhiteboardSession(id, title) {
    const ok = await showConfirmDialog({
      icon: icon('trash-2', { size: 48, className: 'icon--error' }), title: 'Ștergi tabla?',
      message: '„' + title + '" va fi ștearsă definitiv, împreună cu tot ce a fost desenat pe ea.',
      confirmText: 'Șterge'
    });
    if (!ok) return;
    try {
      const { error } = await BMAuth.supabase.from('whiteboard_sessions').delete().eq('id', id);
      if (error) throw error;
      BM.toast('Tabla a fost ștearsă.', 'info');
      await loadTablaTab();
    } catch (e) { BM.toast('Eroare: ' + e.message, 'error'); }
  }

  /* ─── Live roster modal ──────────────────────────────────────────── */
  let _openTablaSessionId  = null;
  let _tablaViewOnly       = false;   // the open board is the replay of a finished lesson
  let _reloadTablaLiveTimer = null;
  let _openWhiteboardInstance = null;
  let _wbBoardsCtl = null;            // the strip of boards (js/wb-boards.js): shared board + one private board per student
  // Last-fetched roster — _refreshTablaRoster is the only writer; the
  // dropdown (see _toggleRosterDropdown) reads from this instead of
  // fetching its own copy, so opening it never races the same roster
  // query already in flight from a realtime-triggered refresh.
  let _tablaRosterCache = [];

  // Handles (a) the roster changing while the modal is open, (b) the
  // teacher ending the session from elsewhere — in that case every open
  // participant's modal must close itself, not just stop updating — and
  // (c) the teacher renaming the session, which every other open viewer
  // (including the teacher's own other tab/device) should pick up live.
  function _debouncedTablaLive(e) {
    if (_tablaViewOnly) {              // a replay: only a rename is followed, nothing else
      const label = document.getElementById('wbTitleLabel');
      if (label && e?.new && e.new.id === _openTablaSessionId && e.new.title) label.textContent = e.new.title;
      return;
    }
    if (e?.new && _openTablaSessionId && e.new.id === _openTablaSessionId) {
      if (e.new.status === 'ended') {
        BM.toast('Tabla a fost încheiată de profesor.', 'info');
        _closeTablaLiveModal();
        return;
      }
      const label = document.getElementById('wbTitleLabel');
      if (label && e.new.title) label.textContent = e.new.title;
      // Guarded by activeElement, not just "is the teacher" — this same
      // event fires for the teacher's own edit too (postgres_changes
      // echoes a client's own writes back to it, unlike Broadcast's
      // self:false), so without the guard a second keystroke landing
      // while the round-trip from the first is still in flight would get
      // its value stomped by the update the first one just triggered.
      const input = document.getElementById('wbTitleInput');
      if (input && e.new.title && document.activeElement !== input) input.value = e.new.title;
      // Grid visibility is a teacher-controlled, session-wide setting (not
      // a per-viewer toggle) — see setGridEnabled in js/whiteboard.js. No
      // activeElement-style guard needed here the way the title above
      // needs one: setGridEnabled is a no-op when the value already
      // matches, so the teacher's own change echoing back is harmless.
      if (_openWhiteboardInstance && typeof e.new.grid_enabled === 'boolean') {
        _openWhiteboardInstance.setGridEnabled(e.new.grid_enabled);
      }
    }
    if (!_openTablaSessionId) return;
    clearTimeout(_reloadTablaLiveTimer);
    _reloadTablaLiveTimer = setTimeout(() => _refreshTablaRoster(_openTablaSessionId), 350);
  }

  // whiteboard_participants changes: (a) my OWN lock state, applied to the
  // live Whiteboard instance immediately — this is what actually makes a
  // teacher's lock/unlock take effect for a student who's already in the
  // session, not just on their next join — and (b) same debounced roster
  // refresh _debouncedTablaLive already does for session changes, so any
  // other participant joining/leaving/getting (un)locked still updates the
  // avatar strip for everyone watching.
  function _onParticipantChange(e) {
    if (_tablaViewOnly) return;
    if (e?.new && _openTablaSessionId && e.new.session_id === _openTablaSessionId &&
        BMAuth.user && e.new.user_id === BMAuth.user.id && _openWhiteboardInstance) {
      _openWhiteboardInstance.setLocked(!!e.new.locked);
    }
    _debouncedTablaLive();
  }

  // Teacher-only rename, saved on blur/Enter — RLS (wb_sessions_teacher_all)
  // already allows the class's teacher to UPDATE whiteboard_sessions, so
  // this is a plain client write, no RPC needed. Students get a read-only
  // <span> instead (see openWhiteboardLiveView) since they have no write
  // policy on this table at all.
  function _bindTablaTitleInput(modal, session) {
    const input = modal.querySelector('#wbTitleInput');
    if (!input) return;
    let saved = session.title;
    async function save() {
      const val = input.value.trim();
      if (!val) { input.value = saved; return; }
      if (val === saved) return;
      const prev = saved;
      saved = val;
      session.title = val;
      input.value = val;
      const { error } = await BMAuth.supabase.from('whiteboard_sessions').update({ title: val }).eq('id', session.id);
      if (error) {
        saved = prev;
        session.title = prev;
        input.value = prev;
        BM.toast('Nu s-a putut salva titlul: ' + error.message, 'error');
      }
    }
    input.addEventListener('blur', save);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') input.blur();
      else if (e.key === 'Escape') { input.value = saved; input.blur(); }
    });
  }

  function _closeTablaLiveModal() {
    document.querySelectorAll('.wbf').forEach(n => n.remove());   // the files dialog of the board
    _wbBoardsCtl?.destroy();
    _wbBoardsCtl = null;
    _openWhiteboardInstance?.destroy();
    _openWhiteboardInstance = null;
    document.getElementById('tablaLiveModal')?.remove();
    document.body.classList.remove('wb-fullscreen-active');
    _openTablaSessionId = null;
    _tablaViewOnly = false;
    document.removeEventListener('fullscreenchange', _onWbFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', _onWbFullscreenChange);
    // Undoes the student-only auto-request in openWhiteboardLiveView, or a
    // manual one from the wbFullscreenBtn (either role — see
    // _toggleWbFullscreen) — only actually in fullscreen if one of those
    // succeeded (or the user entered it some other way), so this is a
    // no-op otherwise rather than throwing.
    if (document.fullscreenElement) {
      (document.exitFullscreen ? document.exitFullscreen() : Promise.resolve()).catch(function () {});
    }
  }

  // Real browser Fullscreen, toggled on demand — the teacher never gets
  // the student-only auto-request below (a presenter tends to want their
  // own chrome/taskbar visible by default), and even a student's
  // auto-request can silently fail to actually engage (blocked by the
  // browser, or just never fired because the click that opened the modal
  // wasn't itself the gesture requesting it) — this button is the manual
  // fallback for both cases, not just a teacher-only control.
  /* On a phone the corner key also hides the whole top strip (logo, title, head count, close; only undo and redo stay, floating over the
     board), so the board gets the room (2026-11-18). It works without the browser's Fullscreen API too (iOS has none for elements):
     the state is the class wb-fullscreen--immersive on the modal. Tablets and laptops keep the plain Fullscreen API behaviour. */
  const _wbPhone = () => !!(window.matchMedia && matchMedia('(max-width: 640px), (orientation: landscape) and (max-height: 500px)').matches);
  function _wbImmersive() { return !!document.getElementById('tablaLiveModal')?.classList.contains('wb-fullscreen--immersive'); }
  function _toggleWbFullscreen(modal) {
    const phone = _wbPhone();
    if (phone) {
      const on = !modal.classList.contains('wb-fullscreen--immersive');
      modal.classList.toggle('wb-fullscreen--immersive', on);
      if (!on && document.fullscreenElement) (document.exitFullscreen ? document.exitFullscreen() : Promise.resolve()).catch(function () {});
      if (on && !document.fullscreenElement) {
        var rq = modal.requestFullscreen || modal.webkitRequestFullscreen;
        if (rq) { try { var pr = rq.call(modal); if (pr && typeof pr.catch === 'function') pr.catch(function () {}); } catch (e) {} }
      }
      _onWbFullscreenChange();
      return;
    }
    if (document.fullscreenElement) {
      (document.exitFullscreen ? document.exitFullscreen() : Promise.resolve()).catch(function () {});
      return;
    }
    var requestFs = modal.requestFullscreen || modal.webkitRequestFullscreen;
    if (!requestFs) return;
    try {
      var fsPromise = requestFs.call(modal);
      if (fsPromise && typeof fsPromise.catch === 'function') fsPromise.catch(function () {});
    } catch (e) {}
  }
  function _onWbFullscreenChange() {
    var btn = document.getElementById('wbFullscreenBtn');
    if (!btn) return;
    var modal = document.getElementById('tablaLiveModal');
    // leaving the browser's fullscreen by the system gesture also leaves the immersive state of a phone
    if (modal && !document.fullscreenElement && modal.classList.contains('wb-fullscreen--immersive') && modal._wbWasFs) modal.classList.remove('wb-fullscreen--immersive');
    if (modal) modal._wbWasFs = !!document.fullscreenElement;
    var isFs = _wbPhone() ? _wbImmersive() : !!document.fullscreenElement;
    btn.innerHTML = icon(isFs ? 'minimize' : 'maximize', { size: 18 });
    btn.title = isFs ? 'Ieși din ecran complet' : 'Ecran complet';
  }

  // Explicit "step out" action — the close button. Removes the closer from
  // the session's roster regardless of role, so every other already-open
  // view (the roster count/dropdown) reflects it immediately instead of
  // showing someone as still connected after they've actually left. This
  // used to spare the teacher's own row — the reasoning being that closing
  // their view isn't the same as ending the session, they're still hosting
  // it either way — but that made the roster lie: a student watching the
  // participant count would keep seeing the teacher as present for as long
  // as the session stayed live, even minutes after the teacher had actually
  // closed the board and walked away. Ending the session is still a wholly
  // separate action (endWhiteboard, the "Încheie" button back on the class
  // page) that doesn't touch whiteboard_participants at all — a teacher who
  // closes and later reopens the still-live session just rejoins the same
  // way a student would (join_whiteboard_session re-inserts their row,
  // same reserved color as before), so nothing but the live "who's here"
  // count actually changes here.
  function _leaveTablaLiveModal() {
    const sessionId = _openTablaSessionId;
    if (sessionId && !_tablaViewOnly) {
      BMAuth.supabase.from('whiteboard_participants')
        .delete().eq('session_id', sessionId).eq('user_id', BMAuth.user.id)
        .then(() => {}, () => {});
    }
    _closeTablaLiveModal();
  }

  // A full-screen takeover (not a modal) — opening/closing it never
  // navigates anywhere, it just shows/hides this overlay on top of the
  // class page, which is already sitting on the Tablă tab underneath. That
  // means "leaving the lesson" naturally lands back exactly there with no
  // routing of its own needed.
  async function openWhiteboardLiveView(session, opts) {
    if (!session) return;
    const viewOnly = !!(opts && opts.readOnly);      // the replay of a finished lesson: look only, for the teacher and for the students
    _closeTablaLiveModal();
    _openTablaSessionId = session.id;
    _tablaViewOnly = viewOnly;
    document.body.classList.add('wb-fullscreen-active');

    const isTeacher = BMAuth.role === 'profesor' && !viewOnly;
    const modal = document.createElement('div');
    modal.id = 'tablaLiveModal';
    modal.className = 'wb-fullscreen' + (viewOnly ? ' wb-fullscreen--view' : '');
    modal.innerHTML = `
      <div class="wb-fs-header">
        <div class="wb-fs-header__left">
          <div class="wb-fs-brand">
            <img class="wb-fs-brand__logo wb-fs-brand__logo--word" src="assets/images/teorema-wordmark.svg" alt="Teorema">
            <img class="wb-fs-brand__logo wb-fs-brand__logo--owl" src="assets/images/teorema-owl.svg" alt="Teorema">
          </div>
          <div class="wb-fs-undo" id="wbUndoMount"></div>
          ${isTeacher
            ? `<input class="wb-fs-title-input" id="wbTitleInput" type="text" maxlength="60" value="${BM.esc(session.title)}" placeholder="Titlul tablei" title="Redenumește tabla">`
            : `<span class="wb-fs-title" id="wbTitleLabel">${BM.esc(session.title)}</span>`}
        </div>
        <div class="wb-fs-header__right">
          ${viewOnly ? `<span class="wb-fs-viewtag" title="Doar vizualizare"><img src="assets/images/class/vezi-profil.svg" alt="" width="24" height="24"><span class="wb-fs-viewtag__t">Doar vizualizare${session.started_at ? '<span class="wb-fs-viewtag__d"> · ' + BM.esc(formatTablaDateTime(session.started_at)) + '</span>' : ''}</span></span>` : ''}
          <div class="wb-roster-strip" id="wbRosterStrip"${viewOnly ? ' hidden' : ''}>
            <button type="button" class="wb-roster-btn" id="wbRosterBtn" title="Participanți" aria-haspopup="true"><img class="wb-roster-ico" src="assets/images/admin/elevi.svg" alt=""><span class="wb-roster-btn__n" id="wbRosterCount">…</span></button>
          </div>
          <button class="icon-btn" id="tablaLiveCloseBtn" title="${viewOnly ? 'Închide' : isTeacher ? 'Închide (tabla rămâne live pentru elevi)' : 'Ieși din tablă'}">${icon('x', { size: 16 })}</button>
        </div>
      </div>
      <div id="wbCanvasMount" class="wb-canvas-mount">
        <div class="classes-loading"><div class="classes-spinner"></div></div>
      </div>
      <div class="wb-fs-corner">
        <span class="wb-fs-zoom-label" id="wbFsZoomLabel">100%</span>
        <button type="button" class="icon-btn wb-fs-fullscreen-btn" id="wbFullscreenBtn" title="Ecran complet">${icon('maximize', { size: 18 })}</button>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#tablaLiveCloseBtn').onclick = _leaveTablaLiveModal;
    modal.querySelector('#wbFullscreenBtn').addEventListener('click', () => _toggleWbFullscreen(modal));
    document.addEventListener('fullscreenchange', _onWbFullscreenChange);
    document.addEventListener('webkitfullscreenchange', _onWbFullscreenChange);
    _bindTablaTitleInput(modal, session);

    // Students only, real browser Fullscreen — the .wb-fullscreen CSS
    // overlay already covers the viewport, but on a phone that still
    // leaves the OS status bar (battery/clock/notifications) eating real
    // vertical space; this reclaims it too. Must fire synchronously off
    // the click that led here (still true at this point — nothing above
    // this line has awaited yet), since some browsers only honor
    // requestFullscreen within the same turn as the triggering user
    // gesture. Best-effort: unsupported (iOS Safari has no Fullscreen API
    // for arbitrary elements) or denied just silently no-ops — the CSS
    // overlay is already the fallback, not a broken state.
    if (!isTeacher && !viewOnly) {
      var requestFs = modal.requestFullscreen || modal.webkitRequestFullscreen;
      if (requestFs) {
        try {
          var fsPromise = requestFs.call(modal);
          // Older webkitRequestFullscreen doesn't return a promise at all.
          if (fsPromise && typeof fsPromise.catch === 'function') fsPromise.catch(function () {});
        } catch (e) {}
      }
    }

    let myColor = BMAuth.role === 'profesor' ? '#111827' : null;
    let myLocked = false;
    if (viewOnly) {
      myColor = '#111827';                 // nobody joins a finished board: no roster row is written, no one is told
    } else {
      try {
        const { data: participant, error: joinError } = await BMAuth.supabase.rpc('join_whiteboard_session', {
          p_session_id: session.id, p_display_name: BMAuth.displayName(), p_avatar_url: BMAuth.avatarUrl()
        });
        if (joinError) throw joinError;
        myColor = participant?.color || myColor;
        myLocked = !!participant?.locked;
      } catch (e) {
        BM.toast('Nu s-a putut intra în tablă: ' + e.message, 'error');
      }

      await _refreshTablaRoster(session.id);
    }

    // Mount the canvas only after a successful join — _openTablaSessionId
    // can have changed (modal closed/reopened) while the RPC above was
    // in flight, so this guards against mounting into a stale/removed DOM.
    const mount = document.getElementById('wbCanvasMount');
    if (mount && _openTablaSessionId === session.id && myColor) {
      mount.innerHTML = '';
      // the teacher's list of boards: every student of the class (a replay also needs the names)
      const teacherView = BMAuth.role === 'profesor';
      const membersP = teacherView
        ? BMAuth.supabase.from('class_members').select('student_id, student_name').eq('class_id', classData.id)
            .then(r => (r.data || []).filter(m => m.student_id !== BMAuth.user.id).map(m => ({ id: m.student_id, name: m.student_name })), () => [])
        : Promise.resolve([]);
      let boardsCtl = null;
      _openWhiteboardInstance = new Whiteboard(mount, {
        supabase: BMAuth.supabase,
        sessionId: session.id,
        classId: classData.id,
        userId: BMAuth.user.id,
        userColor: myColor,
        locked: myLocked,
        readOnly: viewOnly,
        undoMount: document.getElementById('wbUndoMount'),
        isTeacher: isTeacher,
        gridOn: !!session.grid_enabled,
        // boards: the shared one and a private one per student (js/wb-boards.js draws the strip that switches between them)
        onBoardChange: key => { boardsCtl?.onChange(key); },
        onBoardsReady: supported => { boardsCtl?.ready(supported); },
        onBoardActivity: ownerId => { boardsCtl?.activity(ownerId); },
        // the teacher's files (pictures, PDFs): a library of their own, put on whichever board is on screen
        onOpenFiles: isTeacher ? () => {
          const wbi = _openWhiteboardInstance;
          if (!wbi || !window.WBFiles) return;
          window.WBFiles.open({
            supabase: BMAuth.supabase, userId: BMAuth.user.id, mode: 'insert',
            getView: () => wbi.getViewInfo(),
            insert: async specs => { for (const sp of specs) { if (!await wbi.insertImage(sp)) return false; } BM.toast(specs.length > 1 ? 'Paginile sunt pe tablă.' : 'Imaginea e pe tablă.', 'success'); return true; }
          });
        } : null,
        // The toolbar itself no longer shows this (see whiteboard.js) —
        // it now sits next to the fullscreen button instead, which lives
        // in THIS modal's own header markup, outside the component.
        onZoomChange: pct => {
          const el = document.getElementById('wbFsZoomLabel');
          if (!el) return;
          const text = pct + '%';
          if (el.textContent === text) return;
          el.textContent = text;
          // the display refreshes in stepped frames, never a tween
          // restarted with the Web Animations API: the old remove / offsetWidth / add trick forced a layout of the page at every zoom step
          if (el.animate && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            if (el._tick) el._tick.cancel();
            el._tick = el.animate([{ opacity: 1 }, { opacity: 0.3, offset: 0.34 }, { opacity: 0.7, offset: 0.67 }, { opacity: 1 }], { duration: 160, easing: 'steps(1, end)' });
          }
        }
      });
      const wbNow = _openWhiteboardInstance, members = await membersP;
      if (wbNow && _openWhiteboardInstance === wbNow && window.WBBoards) {
        boardsCtl = _wbBoardsCtl = window.WBBoards.mount({
          modal, wb: wbNow, isTeacher, isTeacherReplay: teacherView && viewOnly, readOnly: viewOnly, myId: BMAuth.user.id, members,
          getRoster: () => _tablaRosterCache, defaultAvatar: BM.DEFAULT_AVATAR
        });
      }
    }
  }

  async function _refreshTablaRoster(sessionId) {
    const strip = document.getElementById('wbRosterStrip');
    if (!strip) return;
    try {
      const { data: rows, error } = await BMAuth.supabase
        .from('whiteboard_participants').select('*').eq('session_id', sessionId)
        .order('joined_at', { ascending: true });
      if (error) throw error;
      _tablaRosterCache = rows || [];
      _wbBoardsCtl?.refresh();
      const countEl = document.getElementById('wbRosterCount');
      if (countEl) countEl.textContent = _tablaRosterCache.length;
      const btn = document.getElementById('wbRosterBtn');
      if (btn) btn.title = `${_tablaRosterCache.length} ${_tablaRosterCache.length === 1 ? 'conectat' : 'conectați'}`;
      // Locking a participant mid-draw only takes effect for THEM live via
      // whiteboard_participants realtime (see _debouncedTablaLive) — this
      // just keeps an already-open dropdown showing the right lock state
      // after a roster refresh, e.g. right after the teacher toggles it.
      const dropdown = document.getElementById('wbRosterDropdown');
      if (dropdown) dropdown.innerHTML = _rosterDropdownContent();
    } catch (e) {
      const countEl = document.getElementById('wbRosterCount');
      if (countEl) countEl.textContent = '–';
    }
  }

  // Teacher's row first and visually set apart, then every student in
  // join order — see css/style.css's own .wb-roster-row--teacher comment
  // for why (this reads as "who's presenting" before "who's here"). The
  // lock toggle only renders its markup at all for a teacher viewer, not
  // just hidden by CSS — a student has no policy that would let the RPC
  // succeed anyway, so there's nothing real for them to click.
  function _rosterDropdownContent() {
    const isTeacher = BMAuth.role === 'profesor';
    const teacher = _tablaRosterCache.find(p => p.role === 'profesor');
    const students = _tablaRosterCache.filter(p => p.role !== 'profesor');
    if (!_tablaRosterCache.length) return `<div class="wb-roster-dropdown__empty">Niciun participant încă</div>`;

    function isMe(p) { return p.user_id === BMAuth.user.id; }
    function nameOnly(p, me) {
      const name = p.display_name || (p.role === 'profesor' ? 'Profesor' : 'Elev');
      return `<span class="wb-roster-row__name"><span>${BM.esc(name)}</span>${me ? '<span class="wb-roster-row__me">tu</span>' : ''}</span>`;
    }
    // Border is always the participant's own MARKER color (their pen/
    // stroke color on the board itself) so it doubles as "here's which
    // color is theirs", not just a decorative ring — the fill is their
    // real uploaded profile photo when they have one, initials otherwise.
    function avatar(p) {
      const name = p.display_name || '??';
      const initials = BM.esc(name.trim().slice(0, 2).toUpperCase());
      const style = `border-color:${BM.esc(p.color)}`;
      return `<span class="wb-roster-row__avatar" style="${style}"><img src="${BM.esc(p.avatar_url || BM.DEFAULT_AVATAR)}" alt=""></span>`;
    }
    function lockBtn(p) {
      if (!isTeacher) return '';
      return `<button type="button" class="wb-roster-row__lock${p.locked ? ' wb-roster-row__lock--active' : ''}"
        data-user-id="${BM.esc(p.user_id)}" data-locked="${p.locked ? '1' : ''}"
        title="${p.locked ? 'Deblochează scrisul' : 'Blochează scrisul'}">
        ${p.locked ? icon('lock', { size: 14 }) : icon('unlock', { size: 14 })}</button>`;
    }

    const n = _tablaRosterCache.length;
    return `
      <div class="wb-roster-dropdown__head"><b>Conectați</b><span>${n}</span></div>
      ${teacher ? `
        <div class="wb-roster-row wb-roster-row--teacher${isMe(teacher) ? ' wb-roster-row--me' : ''}">
          ${avatar(teacher)}
          ${nameOnly(teacher, isMe(teacher))}
          <span class="wb-roster-row__badge">Profesor</span>
        </div>
      ` : ''}
      ${students.length ? `
        <div class="wb-roster-dropdown__divider"></div>
        ${students.map(p => `
          <div class="wb-roster-row${isMe(p) ? ' wb-roster-row--me' : ''}">
            ${avatar(p)}
            ${nameOnly(p, isMe(p))}
            ${lockBtn(p)}
          </div>
        `).join('')}
      ` : ''}
    `;
  }

  function _closeRosterDropdown() {
    document.getElementById('wbRosterDropdown')?.remove();
    document.getElementById('wbRosterBtn')?.classList.remove('wb-roster-btn--open');
  }

  function _toggleRosterDropdown() {
    const existing = document.getElementById('wbRosterDropdown');
    if (existing) { _closeRosterDropdown(); return; }
    const strip = document.getElementById('wbRosterStrip');
    const btn = document.getElementById('wbRosterBtn');
    if (!strip || !btn) return;
    btn.classList.add('wb-roster-btn--open');
    const dropdown = document.createElement('div');
    dropdown.id = 'wbRosterDropdown';
    dropdown.className = 'wb-roster-dropdown';
    dropdown.innerHTML = _rosterDropdownContent();
    strip.appendChild(dropdown);

    dropdown.addEventListener('click', async e => {
      const lockBtn = e.target.closest('.wb-roster-row__lock');
      if (!lockBtn) return;
      const locked = lockBtn.dataset.locked === '1';
      try {
        await BMAuth.supabase.rpc('set_whiteboard_participant_locked', {
          p_session_id: _openTablaSessionId, p_user_id: lockBtn.dataset.userId, p_locked: !locked
        });
        await _refreshTablaRoster(_openTablaSessionId);
      } catch (err) {
        BM.toast('Eroare: ' + err.message, 'error');
      }
    });

    setTimeout(() => {
      document.addEventListener('click', function close(e) {
        if (!dropdown.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
          _closeRosterDropdown();
          document.removeEventListener('click', close);
        }
      });
    }, 0);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('#wbRosterBtn')) _toggleRosterDropdown();
  });

  window.cdCopyCode = function (code) {
    navigator.clipboard.writeText(code)
      .then(() => BM.toast('Codul ' + code + ' a fost copiat!', 'success'))
      .catch(() => BM.toast('Codul este: ' + code, 'info'));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

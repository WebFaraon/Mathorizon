/* ============================================================
   Teorema — Classes Page
   Teachers: create classes, share invite codes, manage members.
   Students: join via invite code, view/leave classes.

   The page is a class register (see .impeccable/surfaces/classes-html.md
   and DESIGN.md): a display with the totals, then one ruled row per
   class. Markup classes: cl-* (the page), cm-* (the create-class modal).
   The look lives in css/calculator.css, section "classes.html".
   ============================================================ */

(function () {
  'use strict';

  const DAY_ORDER = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă', 'Duminică'];
  const DAY_SHORT = { Luni: 'Lun', 'Marți': 'Mar', Miercuri: 'Mie', Joi: 'Joi', Vineri: 'Vin', 'Sâmbătă': 'Sâm', 'Duminică': 'Dum' };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Persists across renderTeacherView() re-renders AND across page visits
  // (stored in localStorage via BM.Storage) — a teacher navigating to
  // another tab and back expects the filter to still be applied.
  let _dayFilterSelected = BM.Storage.getClassDayFilter();

  // The first paint plays the entrance (display test, rows printed one by
  // one); every later re-render of the same page (fresh data after the
  // cached paint, a class created or deleted) must not replay it.
  let _painted = false;
  // Invite code of the class that was just created: its row lands
  // highlighted at the top of the register.
  // The teacher's groups from his register (js/classes-registry.js), or null when the account has no register linked.
  let _reg = null;

  // Class names are always machine-generated as "Materie · Zi[/Zi2] · Oră"
  // (see buildGeneratedName/_getSelectedDays below — there's no free-text
  // override), so the day(s) a class meets on can be recovered straight
  // from the name for the day filter without a schema change.
  function _parseClassDays(name) {
    const dayPart = String(name || '').split(' · ')[1] || '';
    return dayPart.split('/').map(d => d.trim()).filter(d => DAY_ORDER.includes(d));
  }

  // Everything a row needs to show about a class. Structured columns
  // (schedule_days, schedule_time, lesson_type) win over the name when a
  // class has them; older classes fall back to the name.
  function _classInfo(cls) {
    const parts = String(cls.name || '').split(' · ');
    let days = _parseClassDays(cls.name);
    if (Array.isArray(cls.schedule_days) && cls.schedule_days.length) {
      days = cls.schedule_days.map(n => DAY_ORDER[n - 1]).filter(Boolean);
    }
    return {
      subject: parts[0] || cls.name || 'Clasă',
      days,
      time: String(cls.schedule_time || parts[2] || '').slice(0, 5),
      type: cls.lesson_type === 'online' ? 'Online' : cls.lesson_type === 'offline' ? 'Offline' : '',
      grade: cls.school_grade ? 'Clasa ' + cls.school_grade : '',
      level: cls.math_level ? 'Nivel ' + cls.math_level : ''
    };
  }

  const _shortDays = days => days.map(d => DAY_SHORT[d] || d).join(' · ');

  // Doto draws its colon as a cross-shaped cluster at this size, so the
  // colon of a time is set in the UI face and only the digits are dot-matrix.
  const _timeHTML = t => BM.esc(t).replace(':', '<span class="cl-colon">:</span>');

  /* ─── Init ─────────────────────────────────────────────────────── */
  function init() {
    BM.initScrollTop();
    if (window._bmAuthReady) {
      handleAuthReady();
    } else {
      document.addEventListener('bmauth:ready', handleAuthReady, { once: true });
    }
  }

  function handleAuthReady() {
    if (!BMAuth.user) {
      renderLoginPrompt();
      return;
    }
    if (BMAuth.role) {
      renderForRole();
    } else {
      /* Role loads async via bmauth:synced — show the loading display until then */
      document.addEventListener('bmauth:synced', renderForRole, { once: true });
    }
  }

  function renderForRole() {
    if (BMAuth.role === 'profesor') {
      renderTeacherView();
    } else {
      renderStudentView();
    }
  }

  /* ─── Custom confirm dialog ────────────────────────────────────── */
  function showConfirm({ title, message, confirmText = 'Confirmă', danger = false, icon: iconHtml = icon('triangle-alert', { size: 32 }) }) {
    return new Promise(resolve => {
      const overlay = document.createElement('div');
      overlay.className = 'cl-confirm';
      overlay.innerHTML = `
        <div class="cl-confirm__dialog" role="alertdialog" aria-modal="true" aria-labelledby="clConfirmTitle">
          <div class="cl-confirm__icon${danger ? ' cl-confirm__icon--danger' : ''}">${iconHtml}</div>
          <h2 class="cl-confirm__title" id="clConfirmTitle">${title}</h2>
          ${message ? `<p class="cl-confirm__msg">${message}</p>` : ''}
          <div class="cl-confirm__foot">
            <button type="button" class="cl-key" id="confirmNo">Anulează</button>
            <button type="button" class="cl-key ${danger ? 'cl-key--danger' : 'cl-key--primary'}" id="confirmYes">${confirmText}</button>
          </div>
        </div>
      `;

      const opener = document.activeElement;
      const close = (result) => {
        document.removeEventListener('keydown', onKey, true);
        overlay.remove();
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        // The row that opened this may be gone (deleted, left): fall back to the page's main key.
        const back = opener && document.contains(opener) ? opener : document.querySelector('#inviteCodeInput');
        if (back) back.focus({ preventScroll: true });
        resolve(result);
      };
      const onKey = e => {
        if (e.key === 'Escape') { e.stopPropagation(); close(false); }
        else trapTab(e, overlay);
      };
      overlay.addEventListener('click', e => { if (e.target === overlay) close(false); });
      overlay.querySelector('#confirmNo').addEventListener('click',  () => close(false));
      overlay.querySelector('#confirmYes').addEventListener('click', () => close(true));
      document.addEventListener('keydown', onKey, true);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.appendChild(overlay);
      overlay.querySelector('#confirmNo').focus();
    });
  }

  /* Keeps Tab inside an open dialog. */
  function trapTab(e, container) {
    if (e.key !== 'Tab' || !container) return;
    const items = [...container.querySelectorAll('button:not([disabled]), a[href], input')]
      .filter(el => el.getClientRects().length);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (!container.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ─── Root helpers ─────────────────────────────────────────────── */
  function getRoot() { return document.getElementById('classesRoot'); }

  function setRootContent(html) {
    const root = getRoot();
    if (!root) return;
    root.innerHTML = html;
  }

  function loadingHTML() {
    return `
      <div class="cl-page">
        <div class="cl-loading" role="status">
          <div class="bm-leave__img"></div><div class="bm-leave__bar"><i></i></div><span class="cl-loading__sr">Se încarcă</span>
        </div>
      </div>`;
  }

  /* the code from an invitation link (classes.html?cod=ABC123); only six letters or digits count */
  function _inviteCode() {
    try {
      const c = new URLSearchParams(location.search).get('cod');
      return c && /^[A-Za-z0-9]{6}$/.test(c) ? c.toUpperCase() : '';
    } catch (e) { return ''; }
  }

  function renderLoginPrompt() {
    setRootContent(`
      <div class="cl-page">
        <div class="cl-empty cl-empty--solo">
          <div class="cl-empty__icon">${icon('lock', { size: 24 })}</div>
          <h2>Autentificare necesară</h2>
          <p>${_inviteCode() ? 'Ai primit o invitație într-o clasă. Conectează-te sau creează un cont de elev, iar codul clasei te așteaptă.' : 'Trebuie să fii autentificat pentru a accesa clasele.'}</p>
          <a class="cl-key cl-key--primary" href="auth.html?from=${encodeURIComponent('classes.html' + location.search)}">Conectează-te</a>
        </div>
      </div>
    `);
  }

  /* ─── Relative date ─────────────────────────────────────────────── */
  /* "Matematica · Luni · 12:00": each piece stays whole with its dot, so a long line breaks after a dot, never before one */
  const _seg = s => { const a = String(s).split(' · '); return a.map((p, i) => `<i class="cl-part">${BM.esc(p)}${i < a.length - 1 ? ' ·' : ''}</i>`).join(' '); };
  function relDate(isoStr) {
    if (!isoStr) return '';
    const diff = Math.floor((Date.now() - new Date(isoStr)) / 1000);
    if (diff < 60)      return 'acum';
    if (diff < 3600)    return `acum ${Math.floor(diff / 60)} min`;
    const unit = (n, one, many) => n === 1 ? `1 ${one}` : `${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} ${many}`;
    if (diff < 86400)   return `acum ${unit(Math.floor(diff / 3600), 'oră', 'ore')}`;
    if (diff < 2592000) return `acum ${unit(Math.floor(diff / 86400), 'zi', 'zile')}`;
    return new Date(isoStr).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  /* ─── The totals display ───────────────────────────────────────────
     A green-gray LCD with left-aligned dot-matrix figures. On the first
     paint it runs its segment test, then the figures tick up to their
     value in steps (like a display refreshing). Later renders show the
     figures at once. */
  function statusHTML(label, cells) {
    return `
      <div class="cl-status${_painted ? '' : ' cl-boot'}" role="group" aria-label="${label}" style="--cols:${cells.length}">
        ${cells.map(c => `
          <div class="cl-status__cell">
            <span class="cl-status__lbl">${c.lbl}</span>
            <span class="cl-status__row">
              <span class="cl-status__val"${c.tick != null ? ` data-tick="${c.tick}" data-dec="${c.dec || 0}" data-suffix="${c.suffix || ''}"` : ''}>${c.tick != null ? (_painted ? Number(c.tick).toFixed(c.dec || 0) + (c.suffix || '') : (0).toFixed(c.dec || 0)) : c.val}</span>
              ${c.unit ? `<span class="cl-status__unit">${c.unit}</span>` : ''}
            </span>
          </div>`).join('')}
      </div>`;
  }

  /* Today's lessons and the totals on one row (the totals go under on a narrow screen). */
  function dashHTML(today, status) {
    if (!today && !status) return '';
    return `<div class="cl-dash${today && status ? '' : ' cl-dash--solo'}">${today}${status}</div>`;
  }

  function runStatus() {
    const status = document.querySelector('.cl-status');
    if (!status) return;
    const vals = [...status.querySelectorAll('[data-tick]')];
    const fmt = (v, x) => Number(x).toFixed(Number(v.dataset.dec) || 0) + v.dataset.suffix;
    const finish = () => vals.forEach(v => { v.textContent = fmt(v, v.dataset.tick); });
    if (_painted || reduced) { status.classList.remove('cl-boot'); finish(); return; }
    setTimeout(() => {
      status.classList.remove('cl-boot');
      const steps = 9;
      let k = 0;
      const t = setInterval(() => {
        k++;
        vals.forEach(v => {
          const target = Number(v.dataset.tick);
          const dec = Number(v.dataset.dec) || 0;
          v.textContent = fmt(v, dec ? target * Math.min(k / steps, 1) : Math.round(target * Math.min(k / steps, 1)));
        });
        if (k >= steps) { clearInterval(t); finish(); }
      }, 46);
    }, 620);
  }

  /* A row of LCD segments: `lit` of `total` switched on. */
  function segsHTML(lit, total) {
    return `<span class="cl-seg" aria-hidden="true">${Array.from({ length: total }, (_, i) =>
      `<i${i < lit ? ' class="on"' : ''} style="--s:${i}"></i>`).join('')}</span>`;
  }

  function pageClass() { return 'cl-page' + (_painted ? ' cl-static' : ''); }

  /* ─── Greeting and today ───────────────────────────────────────────
     "Bună ziua, <name>" (dimineața / ziua / seara by the hour), the date
     as "Joi, 1 octombrie", and a strip with the lessons that are today. */
  function _greeting() {
    const h = new Date().getHours();
    return h >= 5 && h < 11 ? 'Bună dimineața' : h >= 11 && h < 18 ? 'Bună ziua' : 'Bună seara';
  }

  function _todayLabel() {
    const s = new Date().toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function headInfoHTML(lede) {
    const name = BM.esc((window.BMAuth && BMAuth.displayName && BMAuth.displayName()) || '');
    return `
      <div class="cl-head__info">
        <span class="cl-eyebrow"><i></i>${_todayLabel()}</span>
        <h1 class="cl-title">${_greeting()}${name ? `, <span class="cl-title__name">${name}</span>` : ''}</h1>
        <p class="cl-lede">${lede}</p>
      </div>`;
  }

  function _todayLessons(classes) {
    const todayName = DAY_ORDER[(new Date().getDay() + 6) % 7];
    return classes
      .map(cls => ({ cls, info: _classInfo(cls) }))
      .filter(x => x.info.days.includes(todayName) && /^\d{1,2}:\d{2}/.test(x.info.time))
      .sort((a, b) => a.info.time.localeCompare(b.info.time));
  }

  // Where a lesson is relative to now, in words. The classes carry no
  // duration, so a lesson that has started is "a început", and after three
  // hours "încheiată".
  function _lessonState(time, end) {
    const [h, m] = time.split(':').map(Number);
    const at = new Date();
    at.setHours(h, m, 0, 0);
    const diff = Math.round((at - new Date()) / 60000);
    if (end && diff <= 0) {                                  // a register group knows when its lesson ends
      const [eh, em] = end.split(':').map(Number), to = new Date();
      to.setHours(eh, em, 0, 0);
      return to > new Date() ? { cls: 'now', text: 'în desfășurare' } : { cls: 'done', text: 'încheiată' };
    }
    if (diff > 0) {
      const text = diff >= 60 ? `peste ${Math.floor(diff / 60)} h${diff % 60 ? ' ' + (diff % 60) + ' min' : ''}` : `peste ${diff} min`;
      return { cls: 'soon', text };
    }
    if (diff > -180) return { cls: 'now', text: 'a început' };
    return { cls: 'done', text: 'încheiată' };
  }

  function todayHTML(classes, role, memberCounts) {
    const lessons = _todayLessons(classes);
    const title = role === 'profesor' ? 'Lecțiile tale de azi' : 'Lecțiile de azi';
    const next = _nextLesson(classes);
    const nextText = next
      ? `Următoarea: ${next.at.toLocaleDateString('ro-RO', { weekday: 'long' })}, ${BM.esc(next.time)}, ${BM.esc(_classInfo(next.cls).subject)}${next.cls.school_grade ? ' (clasa ' + BM.esc(next.cls.school_grade) + ')' : ''}.`
      : '';
    return `
      <section class="cl-today" aria-labelledby="clTodayT">
        <header class="cl-today__head">
          <h2 id="clTodayT"><i class="cl-today__led${lessons.length ? ' is-on' : ''}"></i>${title}</h2>
          <span class="cl-today__count">${lessons.length ? `${lessons.length} ${lessons.length === 1 ? 'lecție' : 'lecții'}` : 'nicio lecție'}</span>
        </header>
        ${lessons.length ? `
          <ol class="cl-today__list">
            ${lessons.map(({ cls, info }, i) => {
              const st = _lessonState(info.time);
              const n = memberCounts ? memberCounts[cls.id] : null;
              const sub = [info.grade, info.type, role === 'profesor'
                ? (n != null ? `${n}${cls.max_students ? '/' + cls.max_students : ''} ${n === 1 ? 'elev' : 'elevi'}` : '')
                : (cls.teacher_name || '')].filter(Boolean);
              return `
              <li class="cl-lesson cl-lesson--${st.cls}" style="--i:${i}" data-time="${BM.esc(info.time)}">
                <a class="cl-lesson__link" href="class.html?id=${cls.id}">
                  <span class="cl-lesson__time">${_timeHTML(info.time)}</span>
                  <span class="cl-lesson__body">
                    <b>${BM.esc(info.subject)}</b>
                    <span>${_seg(sub.join(' · '))}</span>
                  </span>
                  <span class="cl-lesson__state">${st.text}</span>
                  ${icon('chevron-right', { size: 18 })}
                </a>
              </li>`;
            }).join('')}
          </ol>` : `
          <div class="cl-today__empty owl-empty">
            <span class="owl owl--sm" data-owl="idle" aria-hidden="true"></span>
            <div><b>Nu sunt lecții programate pentru azi.</b>
            ${nextText ? `<span>${nextText}</span>` : ''}</div>
          </div>`}
      </section>`;
  }

  // The words in the strip ("peste 2 h" -> "a început") follow the clock.
  let _todayTimer = null;
  function startTodayTicker() {
    clearInterval(_todayTimer);
    _todayTimer = setInterval(() => {
      const items = document.querySelectorAll('.cl-lesson[data-time]');
      if (!items.length) { clearInterval(_todayTimer); return; }
      items.forEach(li => {
        const st = _lessonState(li.dataset.time, li.dataset.end);
        li.className = li.className.replace(/cl-lesson--(soon|now|done)/, 'cl-lesson--' + st.cls);
        const el = li.querySelector('.cl-lesson__state');
        if (el && el.textContent !== st.text) el.textContent = st.text;
      });
    }, 30000);
  }

  /* ═══════════════════════════════════════════════════════════════
     THE GROUPS OF THE REGISTER (teacher view)
     The register is the source: the groups, their students, schedule, cabinet and status are what the sync last read from it.
  ═══════════════════════════════════════════════════════════════ */
  const _hh = h => String(h).padStart(2, '0') + ':00';
  const _ro = (n, one, many) => `${n} ${n === 1 ? one : (n % 100 >= 1 && n % 100 <= 19 ? many : 'de ' + many)}`;
  const _gradeLabel = g => (g ? 'clasa a ' + g + '-a' : '');
  const ROM = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12 };
  const _grade = g => (ROM[g] ? 'Clasa a ' + ROM[g] + '-a' : g ? 'Clasa ' + g : '');
  const _regDays = g => g.days.map(d => DAY_ORDER[d - 1]).filter(Boolean);

  function _regTodayLessons() {
    const today = ((new Date().getDay() + 6) % 7) + 1;
    return _reg.groups.filter(g => g.status.id !== 'inactiv' && g.days.includes(today) && g.start != null).sort((a, b) => a.start - b.start);
  }
  function _regNextLesson() {
    const today = ((new Date().getDay() + 6) % 7) + 1, live = _reg.groups.filter(g => g.status.id !== 'inactiv' && g.start != null && g.days.length);
    for (let k = 1; k <= 7; k++) {
      const day = ((today - 1 + k) % 7) + 1, hit = live.filter(g => g.days.includes(day)).sort((a, b) => a.start - b.start)[0];
      if (hit) return { day, g: hit };
    }
    return null;
  }

  function regTodayHTML() {
    const lessons = _regTodayLessons(), next = _regNextLesson();
    const nextText = next ? `Următoarea: ${DAY_ORDER[next.day - 1].toLowerCase()}, ${_hh(next.g.start)}, ${BM.esc(next.g.subject)}${next.g.grade ? ' (' + _gradeLabel(next.g.grade) + ')' : ''}.` : '';
    return `
      <section class="cl-today" aria-labelledby="clTodayT">
        <header class="cl-today__head">
          <h2 id="clTodayT"><i class="cl-today__led${lessons.length ? ' is-on' : ''}"></i>Lecțiile tale de azi</h2>
          <span class="cl-today__count">${lessons.length ? _ro(lessons.length, 'lecție', 'lecții') : 'nicio lecție'}</span>
        </header>
        ${lessons.length ? `
          <ol class="cl-today__list">
            ${lessons.map((g, i) => {
              const t0 = _hh(g.start), t1 = _hh(g.start + g.duration), st = _lessonState(t0, t1);
              const where = g.mode ? (g.mode === 'online' ? 'Online' : 'Offline') + (g.cab ? ' · Cab. ' + g.cab : '') : 'Format nespecificat';
              const whereIco = g.mode === 'online' ? _SI.video : _SI.pin;
              /* same card as the group list below (2026-11-18): time tile, name with class and level, facts, a state pill that follows the clock */
              return `
              <li class="cl-lesson gc cl-lesson--${st.cls}" style="--i:${i}" data-time="${t0}" data-end="${t1}">
                <a class="cl-lesson__link gc__main" href="${g.classId ? 'class.html?id=' + g.classId : '#rg-' + g.id}">
                  <span class="gc__time" title="${t0} - ${t1}"><b>${_timeHTML(t0)}</b></span>
                  <span class="gc__body">
                    <span class="gc__top">
                      <b class="gc__name">${BM.esc(g.subject)}</b>
                      ${g.grade ? `<span class="gc__tag gc__tag--cls">${BM.esc(_gradeShort(g.grade))}${g.profile ? ' · ' + BM.esc(g.profile) : ''}</span>` : ''}
                      ${g.level ? `<span class="gc__tag">Nivel ${BM.esc(g.level)}</span>` : ''}
                    </span>
                    <span class="gc__facts">
                      <span class="gc__f gc__f--where">${whereIco}<span>${BM.esc(where)}</span></span>
                      <span class="gc__f gc__f--users">${_SI.user}<span><b>${g.enrolled}</b> ${g.enrolled === 1 ? 'elev' : 'elevi'}</span></span>
                    </span>
                  </span>
                  <span class="cl-lesson__state gc__status">${st.text}</span>
                  <span class="gc__go" aria-hidden="true">${_SI.arrow}</span>
                </a>
              </li>`;
            }).join('')}
          </ol>` : `
          <div class="cl-today__empty"><b>Nu sunt lecții programate pentru azi.</b>${nextText ? `<span>${nextText}</span>` : ''}</div>`}
      </section>`;
  }

  /* One group of the register, one ruled row: when (start time on a small display), which group (name, class, level), which days, where (format, cabinet),
     how many students, where it stands (Se completează, Startează, Activ). The whole row opens the platform class (Sumar, Mesaje, Teme, Simulări, Catalog);
     the invite code and the register are two quiet keys at the end. The end time, the profile and the hint about what is missing for a start sit in tooltips. */
  const _WK = ['Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sâ', 'Du'];
  const _wkText = days => days.length ? days.map(d => _WK[d - 1]).join(', ') : '-';
  const _gradeShort = g => (ROM[g] ? 'a ' + ROM[g] + '-a' : g || '');
  const _dayNames = days => days.map(d => DAY_ORDER[d - 1]).filter(Boolean).join(', ');

  function regRowHTML(g) {
    const t0 = g.start != null ? _hh(g.start) : '', t1 = g.start != null ? _hh(g.start + g.duration) : '';
    const fmt = [g.mode ? (g.mode === 'online' ? 'Online' : 'Offline') : '', g.cab ? 'Cab. ' + g.cab : '', g.summer ? 'Vară' : ''].filter(Boolean).join(' · ');
    let hint = '';
    if (g.status.id === 'completare' && g.need) hint = g.enrolled >= g.need ? 'Are destui elevi: pornește în curând.' : `Mai trebuie ${_ro(g.need - g.enrolled, 'elev', 'elevi')} ca să pornească (minim ${g.need}).`;
    else if (g.status.id === 'starteaza') hint = 'Are destui elevi: urmează ora de probă.';
    const href = g.classId ? `class.html?id=${g.classId}` : (g.url || '#');
    const ext = !g.classId && g.url ? ' target="_blank" rel="noopener"' : '';
    const seats = g.size ? `${g.enrolled} din ${g.size} elevi` : _ro(g.enrolled, 'elev', 'elevi');
    const label = `${g.subject}${g.grade ? ', ' + _grade(g.grade) : ''}${g.days.length ? ', ' + _dayNames(g.days) : ''}${t0 ? ', ora ' + t0 : ''}, ${g.status.label}, ${seats}`;
    const dayIds = g.days.map(d => DAY_ORDER[d - 1]).filter(Boolean);
    /* the group as a card (2026-11-18): the time on a tile, the name with its class and level, three facts with a small icon (where, which days, how many
       students with a meter), the state as a pill; the whole card opens the class, the code and the register are two keys at the right */
    const pct = g.size ? Math.min(100, Math.round(g.enrolled / g.size * 100)) : 0;
    const where = fmt || 'Format nespecificat';
    const whereIco = g.mode === 'online' ? _SI.video : _SI.pin;
    const dayLong = g.days.length ? g.days.map(d => DAY_ORDER[d - 1]).filter(Boolean).join(', ') : 'Zile nespecificate';
    return `
      <li class="gc gc--${g.status.id}" id="rg-${g.id}" data-filter-row data-days="${dayIds.join(',')}">
        <a class="gc__main" href="${BM.esc(href)}"${ext} aria-label="Deschide grupa: ${BM.esc(label)}"${hint ? ` title="${BM.esc(hint)}"` : ''}>
          <span class="gc__time" title="${t0 && t1 ? t0 + ' - ' + t1 : ''}"><b>${t0 ? _timeHTML(t0) : '-'}</b></span>
          <span class="gc__body">
            <span class="gc__top">
              <b class="gc__name">${BM.esc(g.subject)}</b>
              ${g.grade ? `<span class="gc__tag gc__tag--cls">${BM.esc(_gradeShort(g.grade))}${g.profile ? ' · ' + BM.esc(g.profile) : ''}</span>` : ''}
              ${g.level ? `<span class="gc__tag">Nivel ${BM.esc(g.level)}</span>` : ''}
            </span>
            <span class="gc__facts">
              <span class="gc__f gc__f--where">${whereIco}<span>${BM.esc(where)}</span></span>
              <span class="gc__f gc__f--days">${_SI.cal}<span>${BM.esc(dayLong)}</span></span>
              <span class="gc__f gc__seats" title="${seats}">${_SI.user}<span><b>${g.enrolled}</b>${g.size ? ` din ${g.size}` : ''} ${g.enrolled === 1 ? 'elev' : 'elevi'}</span>${g.size ? `<span class="gc__meter" aria-hidden="true"><i style="width:${pct}%"></i></span>` : ''}</span>
            </span>
          </span>
          <span class="gc__status gc__status--${g.status.id}"><i aria-hidden="true"></i>${g.status.label}</span>
          <span class="gc__go" aria-hidden="true">${_SI.arrow}</span>
        </a>
        <span class="gc__acts">
          ${g.code ? `<button type="button" class="gc__code" data-copy="${BM.esc(g.code)}" aria-label="Copiază codul de invitație ${BM.esc(g.code)}" title="Copiază codul de invitație">
            <img src="assets/images/class/cod.svg" alt="" width="26" height="26"><b>${BM.esc(g.code)}</b><span class="cl-mini__a">${icon('copy', { size: 16 })}</span><span class="cl-mini__b">${icon('check', { size: 16 })}</span></button>` : ''}
          ${g.url ? `<a class="gc__reg" href="${BM.esc(g.url)}" target="_blank" rel="noopener" title="Deschide registrul grupei" aria-label="Deschide registrul grupei"><img src="assets/images/class/registru.svg" alt="" width="34" height="34"></a>` : ''}
        </span>
      </li>`;
  }

  function regSectionHTML() {
    const live = _reg.groups.filter(g => g.status.id !== 'inactiv').length, off = _reg.groups.length - live;
    return `
      <section class="cl-sect" aria-labelledby="clRegT">
        <header class="cl-sect__h">
          <h2 id="clRegT">Grupele tale</h2>
          <span class="cl-sect__n">${_ro(live, 'grupă', 'grupe')}${off ? ` și ${off} inactive` : ''}${_reg.syncedAt ? ' · actualizat ' + relDate(_reg.syncedAt) : ''}</span>
        </header>
        <div class="rg-tools">
          ${_dayFilterHTML()}
          <div class="cl-bar" id="clBar" hidden></div>
        </div>
        <div class="gc-wrap">
          <ol class="gc-list" id="regGrid" aria-label="Grupele tale">${_reg.groups.map(regRowHTML).join('')}</ol>
        </div>
        ${dayEmptyHTML('Nicio grupă în ziua selectată', 'Alege altă zi sau apasă „Toate”.')}
      </section>`;
  }

  /* "no group on the selected day", told by the owl (no card): a speech bubble, a small calendar that floats, sparkles and a soft hop (css/owl-empty.css).
     It keeps the id and the hidden attribute: _applyDayFilter shows it when nothing is left. */
  function dayEmptyHTML(title, text) {
    return `
      <div class="cr-owlempty cr-owlempty--day" id="classesFilterEmpty" role="status" hidden>
        <div class="cr-owlempty__say"><b>${BM.esc(title)}</b><span>${BM.esc(text)}</span></div>
        <div class="cr-owlempty__stage">
          <span class="cr-owlempty__float"><img class="cr-ico" src="assets/images/class/orar.svg" alt="" width="46" height="46"></span>
          <span class="cr-owlempty__spark cr-owlempty__spark--a" aria-hidden="true"></span>
          <span class="cr-owlempty__spark cr-owlempty__spark--b" aria-hidden="true"></span>
          <span class="cr-owlempty__owl"><span class="owl" data-owl="idle" aria-hidden="true"></span></span>
          <span class="cr-owlempty__ground" aria-hidden="true"></span>
        </div>
      </div>`;
  }

  /* ═══════════════════════════════════════════════════════════════
     TEACHER VIEW
  ═══════════════════════════════════════════════════════════════ */
  function _teacherCacheKey() { return 'bm_cls_t_' + BMAuth.user.id; }

  function _applyTeacherUI(allClasses, memberCounts, aggStats) {
    document.body.removeAttribute('data-rail-on');
    const hasReg = !!(_reg && _reg.groups.length);
    /* the classes the database made for the register's groups are the cards above; here stay only the ones the teacher made by hand */
    const classes = hasReg ? allClasses.filter(c => !c.reg_group_id) : allClasses;
    const has = classes.length > 0 || hasReg;
    setRootContent(`
      <div class="${pageClass()}">
        ${teacherHeroHTML(hasReg ? _ro(_reg.stats.groups, 'grupă', 'grupe') + ' · ' + _ro(_reg.stats.students, 'elev activ', 'elevi activi') : has ? _ro(classes.length, 'clasă', 'clase') : 'Aici apar grupele tale după ce registrul e legat de cont.')}
        <div id="clReqRoot"></div>
        ${hasReg ? regTodayHTML() : has ? todayHTML(classes, 'profesor', memberCounts) : ''}
        ${has && !hasReg ? _dayFilterHTML() : ''}
        ${has && !hasReg ? `<div class="cl-bar" id="clBar" hidden></div>` : ''}
        ${hasReg ? regSectionHTML() : ''}
        ${hasReg ? `
          ${classes.length ? `
          <section class="cl-sect cl-sect--platform" aria-labelledby="clOrphT">
            <header class="cl-sect__h"><h2 id="clOrphT">Clase fără grupă în registru</h2><span class="cl-sect__n">${_ro(classes.length, 'clasă', 'clase')}</span></header>
            <p class="cl-sect__sub">Grupa acestor clase nu mai există în registrul tău (fila a fost ștearsă sau înlocuită). Elevii lor le văd în continuare. Dacă grupa e încă activă, cere administratorului să o refacă în registru.</p>
            <ol class="cl-blocks" id="classesGrid" aria-label="Clase fără grupă în registru">
              ${classes.map((c, i) => teacherBlock(c, memberCounts[c.id] || 0, i, aggStats && aggStats.perClass && aggStats.perClass[c.id])).join('')}
            </ol>
          </section>` : ''}
          ` : has ? `
          <ol class="cl-blocks" id="classesGrid" aria-label="Clasele tale">
            ${classes.map((c, i) => teacherBlock(c, memberCounts[c.id] || 0, i, aggStats && aggStats.perClass && aggStats.perClass[c.id])).join('')}
          </ol>
          ${dayEmptyHTML('Nicio clasă în ziua selectată', 'Încearcă altă zi sau șterge filtrul.')}` : teacherEmpty()}
      </div>
    `);
    _wireCopyKeys();
    if (has) { _wireDayFilter(); _applyDayFilter(); startTodayTicker(); }
    runStatus();
    _painted = true;
  }

  /* ── Day-of-week filter: the seven days as keys in a row, always in view (no panel to open). A key pressed shows only the groups that meet that day;
     several keys add up. Today's key carries a small dot. */
  let _clearDayFilter = () => {};
  function _dayFilterHTML() {
    const today = DAY_ORDER[((new Date().getDay() + 6) % 7)];
    return `
      <div class="cl-days" id="clsDayFilter" role="group" aria-label="Arată grupele după zi">
        <span class="cl-days__k">Zilele</span>
        <button type="button" class="cl-chip cl-chip--all${_dayFilterSelected.length ? '' : ' is-on'}" data-all aria-pressed="${!_dayFilterSelected.length}">Toate</button>
        <span class="cl-days__keys">
          ${DAY_ORDER.map(d => `<button type="button" class="cl-chip${_dayFilterSelected.includes(d) ? ' is-on' : ''}${d === today ? ' cl-chip--today' : ''}" data-day="${d}" aria-pressed="${_dayFilterSelected.includes(d)}" aria-label="${d}${d === today ? ' (azi)' : ''}" title="${d}${d === today ? ', azi' : ''}"><span class="cl-d-f">${d}</span><span class="cl-d-l">${DAY_SHORT[d]}</span><span class="cl-d-s" aria-hidden="true">${DAY_SHORT[d].slice(0, 2)}</span></button>`).join('')}
        </span>
      </div>`;
  }

  function _wireDayFilter() {
    const wrap = document.getElementById('clsDayFilter');
    if (!wrap) return;
    const all = wrap.querySelector('[data-all]');
    const sync = () => {
      if (all) { all.classList.toggle('is-on', !_dayFilterSelected.length); all.setAttribute('aria-pressed', String(!_dayFilterSelected.length)); }
      wrap.querySelectorAll('[data-day]').forEach(chip => {
        const on = _dayFilterSelected.includes(chip.dataset.day);
        chip.classList.toggle('is-on', on);
        chip.setAttribute('aria-pressed', String(on));
      });
      BM.Storage.setClassDayFilter(_dayFilterSelected);
      _applyDayFilter();
    };
    wrap.querySelectorAll('[data-day]').forEach(chip => {
      chip.addEventListener('click', () => {
        const day = chip.dataset.day;
        _dayFilterSelected = _dayFilterSelected.includes(day) ? _dayFilterSelected.filter(d => d !== day) : [..._dayFilterSelected, day];
        sync();
      });
    });
    if (all) all.addEventListener('click', () => { _dayFilterSelected = []; sync(); });
    _clearDayFilter = () => { _dayFilterSelected = []; sync(); };
  }

  // Matches if ANY of the class's own days is among the selected filter
  // days — a Marți/Joi class stays visible when only "Joi" is picked.
  function _applyDayFilter() {
    const rows = [...document.querySelectorAll('[data-filter-row]')];
    if (!rows.length) return;
    let visibleCount = 0;
    rows.forEach(row => {
      const days = (row.dataset.days || '').split(',').filter(Boolean);
      const match = _dayFilterSelected.length === 0 || days.some(d => _dayFilterSelected.includes(d));
      row.hidden = !match;
      if (match) visibleCount++;
    });
    // a list with nothing to show goes away, the others stay; and one message when nothing is left at all
    ['regGrid', 'classesGrid'].forEach(id => {
      const g = document.getElementById(id);
      if (g) { const any = [...g.children].some(c => !c.hidden); g.hidden = !any; const sect = id === 'regGrid' ? g.closest('.gc-wrap') : g.closest('.cl-sect'); if (sect) sect.hidden = !any && _dayFilterSelected.length > 0; }
    });
    const emptyMsg = document.getElementById('classesFilterEmpty');
    if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;

    const bar = document.getElementById('clBar');
    if (bar) {
      if (_dayFilterSelected.length) {
        const names = DAY_ORDER.filter(d => _dayFilterSelected.includes(d)).map(d => DAY_SHORT[d]).join(', ');
        bar.hidden = false;
        bar.innerHTML = `<span><b>${visibleCount}</b> din <b>${rows.length}</b> grupe <em>(${names})</em></span>`;
      } else {
        bar.hidden = true;
        bar.innerHTML = '';
      }
    }
  }

  // One pass across ALL the teacher's classes — 3 queries total regardless
  // of how many classes exist (not one query per class): member statuses,
  // session count, then attendance records for those sessions. "Prezență
  // medie" here is a single pooled percentage (total present marks ÷ total
  // recorded marks across every class), not an average of each class's own
  // rate — deliberately avoids merging attMatrix objects keyed by
  // student_id across classes, which would corrupt a per-student calc for
  // any student enrolled in more than one of this teacher's classes.
  async function _fetchAggregateStats(classIds) {
    if (!classIds.length) return { totalGroups: 0, activeStudents: 0, totalLessons: 0, avgAttendance: null, avgPerLesson: null, perClass: {} };
    const [{ data: members }, { data: sessions }] = await Promise.all([
      BMAuth.supabase.from('class_members').select('class_id, student_id, status').in('class_id', classIds),
      BMAuth.supabase.from('class_sessions').select('id, class_id').in('class_id', classIds)
    ]);
    const activeStudents = (members || []).filter(m => m.status !== 'inactiv').length;
    const sessionIds = (sessions || []).map(s => s.id);

    let avgAttendance = null;
    let records = [];
    if (sessionIds.length) {
      const { data } = await BMAuth.supabase
        .from('attendance_records').select('session_id, student_id, present').in('session_id', sessionIds);
      records = data || [];
      if (records.length) {
        avgAttendance = Math.round((records.filter(r => r.present).length / records.length) * 100);
      }
    }

    // Per class, with the same meaning as the Sumar tab of that class:
    // lessons held; students present per lesson on average (a headcount,
    // over the class's current members); attendance (the mean of each
    // member's own rate over the lessons recorded for them).
    const sessionClass = {};
    (sessions || []).forEach(s => { sessionClass[s.id] = s.class_id; });
    const perClass = {};
    classIds.forEach(id => {
      perClass[id] = { lessons: 0, avgPresent: null, rate: null, _members: new Set(), _per: {} };
    });
    (members || []).forEach(m => { perClass[m.class_id]?._members.add(m.student_id); });
    (sessions || []).forEach(s => { perClass[s.class_id].lessons++; });
    let presentTotals = {};
    records.forEach(r => {
      const cid = sessionClass[r.session_id];
      const pc = perClass[cid];
      if (!pc || !pc._members.has(r.student_id)) return;
      const st = pc._per[r.student_id] || (pc._per[r.student_id] = { present: 0, recorded: 0 });
      st.recorded++;
      if (r.present) { st.present++; presentTotals[cid] = (presentTotals[cid] || 0) + 1; }
    });
    classIds.forEach(id => {
      const pc = perClass[id];
      if (pc.lessons) pc.avgPresent = (presentTotals[id] || 0) / pc.lessons;
      const rates = Object.values(pc._per).map(v => v.present / v.recorded);
      if (rates.length) pc.rate = Math.round((rates.reduce((t, v) => t + v, 0) / rates.length) * 100);
      delete pc._members; delete pc._per;
    });

    // Students present at a lesson, on average, over every lesson of every class.
    const presentAll = Object.values(presentTotals).reduce((t, v) => t + v, 0);
    const avgPerLesson = sessionIds.length ? presentAll / sessionIds.length : null;

    return { totalGroups: classIds.length, activeStudents, totalLessons: sessionIds.length, avgAttendance, avgPerLesson, perClass };
  }

  async function renderTeacherView() {
    /* Show cached content immediately if available (not right after the wizard sent a request: that draw must come from fresh data) */
    let hasCached = false;
    try { if (sessionStorage.getItem('bm_join_sent')) sessionStorage.removeItem(_studentCacheKey()); } catch {}
    try {
      const cached = JSON.parse(sessionStorage.getItem(_teacherCacheKey()) || 'null');
      if (cached) { hasCached = true; _reg = cached.reg || null; _applyTeacherUI(cached.classes, cached.memberCounts, cached.aggStats); }
    } catch {}
    if (!hasCached) setRootContent(loadingHTML());

    const regP = window.ClassesRegistry ? window.ClassesRegistry.load(BMAuth.supabase, BMAuth.user.id) : Promise.resolve(null);
    let classes = [];
    try {
      const { data, error } = await BMAuth.supabase
        .from('classes')
        .select('*')
        .eq('teacher_id', BMAuth.user.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      classes = data || [];
    } catch (e) {
      BM.toast('Eroare la încărcarea claselor: ' + e.message, 'error');
    }

    /* Fetch member counts in parallel */
    const memberCounts = {};
    if (classes.length > 0) {
      await Promise.all(classes.map(async cls => {
        try {
          const { count } = await BMAuth.supabase
            .from('class_members')
            .select('*', { count: 'exact', head: true })
            .eq('class_id', cls.id);
          memberCounts[cls.id] = count || 0;
        } catch {}
      }));
    }

    let aggStats = null;
    try { aggStats = await _fetchAggregateStats(classes.map(c => c.id)); } catch {}

    _reg = await regP;
    try { sessionStorage.setItem(_teacherCacheKey(), JSON.stringify({ classes, memberCounts, aggStats, reg: _reg })); } catch {}
    _applyTeacherUI(classes, memberCounts, aggStats);
    _lastTeacherClasses = classes;
    loadJoinRequests(classes);
    _watchRegister();
  }

  /* The teacher types in Sheets; the sync writes it to the database within seconds. This page looks at the last write every 45 s while it is on screen and
     redraws only when it moved. A join request redraws just the requests, at once (js/join-badge.js tells us). */
  let _lastTeacherClasses = [], _regPoll = null;
  function _watchRegister() {
    if (_regPoll) { clearInterval(_regPoll); _regPoll = null; }
    if (!window.ClassesRegistry || !_reg) return;
    _regPoll = setInterval(async () => {
      if (document.hidden || !_reg) return;
      const now = await window.ClassesRegistry.stamp(BMAuth.supabase);
      if (now && now !== _reg.stamp) { try { sessionStorage.removeItem(_teacherCacheKey()); } catch {} renderTeacherView(); }
    }, 45000);
  }
  window.addEventListener('bm:join-requests-changed', () => {
    if (!window.BMAuth || !BMAuth.user) return;
    if (BMAuth.role === 'profesor') loadJoinRequests(_lastTeacherClasses);
    else if (typeof renderStudentView === 'function') { try { sessionStorage.removeItem(_studentCacheKey()); } catch {} renderStudentView(); }
  });

  /* ═══════════════════════════════════════════════════════════════
     JOIN REQUESTS (teacher): a student with the code asks to join; nothing of the class is open to the student until the teacher accepts.
     When the class is a register group, accepting can also tie the student to his name in the register (his presences and status then come from it).
  ═══════════════════════════════════════════════════════════════ */
  let _reqs = [];
  const _plainName = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const _initials = s => String(s || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || '?';

  async function loadJoinRequests(classes) {
    const root = document.getElementById('clReqRoot');
    if (!root || !classes.length) return;
    const ids = classes.map(c => c.id);
    let reqs = [], linked = [];
    try {
      const [r, l] = await Promise.all([
        BMAuth.supabase.from('class_join_requests').select('id, class_id, student_id, student_name, class_name, created_at').eq('status', 'pending').in('class_id', ids).order('created_at', { ascending: true }),
        BMAuth.supabase.from('class_member_links').select('class_id, reg_student_name').in('class_id', ids)
      ]);
      reqs = r.error ? [] : (r.data || []);
      linked = l.error ? [] : (l.data || []);
    } catch {}
    const taken = new Set(linked.map(x => x.class_id + '|' + _plainName(x.reg_student_name)));
    _reqs = reqs.map(r => {
      const g = _reg && _reg.groups ? _reg.groups.find(x => x.classId === r.class_id) : null;
      const cands = g ? g.students.filter(s => s.status.enrolled && !taken.has(r.class_id + '|' + _plainName(s.name))) : null;
      let best = null;
      if (cands && cands.length) {
        const want = new Set(_plainName(r.student_name).split(' ').filter(w => w.length > 1));
        const scored = cands.map(s => ({ s, n: _plainName(s.name).split(' ').filter(w => want.has(w)).length })).sort((a, b) => b.n - a.n);
        if (scored[0].n > 0 && (!scored[1] || scored[1].n < scored[0].n)) best = scored[0].s.name;
      }
      return { ...r, cands, best };
    });
    root.innerHTML = _reqs.length ? joinRequestsHTML() : '';
    root.querySelectorAll('[data-decide]').forEach(btn => btn.addEventListener('click', () => decideRequest(btn.closest('[data-req]').dataset.req, btn.dataset.decide === 'accept', btn)));
    if (window.BMJoinBadge) window.BMJoinBadge.set(_reqs.length);
  }

  function joinRequestsHTML() {
    return `
      <section class="cl-sect cl-reqs" aria-labelledby="clReqT">
        <header class="cl-sect__h"><h2 id="clReqT">Cereri de alăturare</h2><span class="cl-sect__n">${_ro(_reqs.length, 'cerere', 'cereri')}</span></header>
        <ul class="cl-reqlist">
          ${_reqs.map(r => `
            <li class="cl-req cl-req--pending" data-req="${r.id}">
              <span class="cl-req__av" aria-hidden="true">${BM.esc(_initials(r.student_name))}</span>
              <span class="cl-req__body">
                <b>${BM.esc(r.student_name || 'Elev')}</b>
                <span>vrea să intre în ${_seg(r.class_name || 'clasă')}</span>
                <span class="cl-req__when">${relDate(r.created_at)}</span>
              </span>
              ${r.cands ? `
              <label class="cl-req__pick">
                <span>Elevul din registru</span>
                <select class="cl-req__sel" data-pick aria-label="Elevul din registru pentru ${BM.esc(r.student_name || 'elev')}">
                  <option value="">Nu e în registru, sau nu știu</option>
                  ${r.cands.map(s => `<option value="${BM.esc(s.name)}"${s.name === r.best ? ' selected' : ''}>${BM.esc(s.name)}</option>`).join('')}
                </select>
              </label>` : ''}
              <span class="cl-req__acts">
                <button type="button" class="cl-req__link" data-decide="reject">Respinge</button>
                <button type="button" class="cl-key cl-key--primary" data-decide="accept">${icon('check', { size: 16 })} Acceptă</button>
              </span>
            </li>`).join('')}
        </ul>
      </section>`;
  }

  async function decideRequest(id, accept, btn) {
    const row = document.querySelector(`[data-req="${id}"]`);
    const reg = accept ? (row && row.querySelector('[data-pick]') ? row.querySelector('[data-pick]').value : '') : '';
    row && row.querySelectorAll('button, select').forEach(el => { el.disabled = true; });
    try {
      const { data, error } = await BMAuth.supabase.rpc('decide_join_request', { p_request: id, p_accept: accept, p_reg_name: reg || null });
      if (error) throw error;
      const st = data && data.status;
      if (st === 'accepted') BM.toast(reg ? 'Elevul a fost acceptat și legat de registru.' : 'Elevul a fost acceptat în clasă.', 'success');
      else if (st === 'rejected') BM.toast('Cererea a fost respinsă.', 'info');
      else BM.toast('Cererea fusese deja rezolvată.', 'info');
      try { sessionStorage.removeItem(_teacherCacheKey()); } catch {}
      renderTeacherView();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
      row && row.querySelectorAll('button, select').forEach(el => { el.disabled = false; });
    }
  }

  function teacherEmpty() {
    return `
      <section class="cl-sheet cl-sheet--empty" aria-label="Grupele tale">
        <div class="cl-ghosts" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="cl-empty">
          <div class="cl-empty__icon">${icon('school', { size: 24 })}</div>
          <h2>Nicio grupă încă</h2>
          <p>Grupele apar aici singure, imediat ce managerul le creează în registrul tău. Dacă ai grupe în registru și nu le vezi, cere administratorului să îți lege contul de registru.</p>
        </div>
      </section>
    `;
  }

  function teacherBlock(cls, memberCount, idx, st) {
    const info = _classInfo(cls);
    const sub = [info.grade, info.level, info.type].filter(Boolean);
    const code = BM.esc(cls.invite_code);
    const max = cls.max_students || 0;
    const full = max > 0 && memberCount >= max;
    const segs = Math.min(max, 12);
    const seatsLit = max ? Math.min(segs, Math.round((memberCount / max) * segs)) : 0;
    const lessons = st ? st.lessons : 0;
    const perHour = st && st.avgPresent != null ? st.avgPresent.toFixed(1) : null;
    const rate = st && st.rate != null ? st.rate : null;
    return `
      <li class="cl-block" style="--i:${idx}"
          data-id="${cls.id}" data-days="${info.days.join(',')}" data-filter-row>
        <div class="cl-block__top">
          <div class="cl-block__title">
            <a class="cl-block__link" href="class.html?id=${cls.id}">${BM.esc(info.subject)}${icon('chevron-right', { size: 18 })}</a>
            ${sub.length ? `<span class="cl-block__sub">${sub.map(t => `<span>${BM.esc(t)}</span>`).join('')}</span>` : ''}
            ${cls.description ? `<span class="cl-block__desc">${BM.esc(cls.description)}</span>` : ''}
          </div>
        </div>

        <ul class="ce-facts">
          <li>${_SI.cal}<span>${[info.days.length ? _shortDays(info.days) : '', info.time].filter(Boolean).join(' · ') || '-'}</span></li>
          <li>${_SI.user}<span>${memberCount}${max ? ' din ' + max : ''} ${memberCount === 1 ? 'elev' : 'elevi'}${full ? ', complet' : ''}</span></li>
          ${rate != null ? `<li><span>Prezență ${rate}%</span></li>` : ''}
        </ul>

        <div class="cl-block__meta">
          <div class="cl-field">
            <span class="cl-field__k">Cod de invitație</span>
            <span class="cl-field__v cl-block__code">
              <span class="cl-chipcode" title="Creată ${relDate(cls.created_at)}">${code}</span>
              <button type="button" class="cl-mini" data-copy="${code}" aria-label="Copiază codul ${code}" title="Copiază codul">
                <span class="cl-mini__a">${icon('copy', { size: 16 })}</span><span class="cl-mini__b">${icon('check', { size: 16 })}</span>
              </button>
            </span>
          </div>
        </div>
      </li>
    `;
  }

  function _wireCopyKeys() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        window._copyCode(btn.dataset.copy).then(ok => {
          if (!ok) return;
          btn.classList.add('is-done');
          setTimeout(() => btn.classList.remove('is-done'), 1400);
        });
      });
    });
  }

  // Resolves true only when the code really reached the clipboard.
  window._copyCode = function (code) {
    const done = navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject();
    return done
      .then(() => { BM.toast('Codul ' + code + ' a fost copiat!', 'success'); return true; })
      .catch(() => { BM.toast('Codul este: ' + code, 'info'); return false; });
  };

  /* ═══════════════════════════════════════════════════════════════
     STUDENT VIEW
  ═══════════════════════════════════════════════════════════════ */
  function _studentCacheKey() { return 'bm_cls_s_' + BMAuth.user.id; }

  // The next lesson across all the student's groups: the soonest
  // upcoming (day, hour) of any of them.
  function _nextLesson(classes) {
    const now = new Date();
    const todayIso = ((now.getDay() + 6) % 7) + 1;
    let best = null;
    classes.forEach(c => {
      const info = _classInfo(c);
      const t = info.time.match(/^(\d{1,2}):(\d{2})/);
      if (!t || !info.days.length) return;
      info.days.forEach(dayName => {
        const d = DAY_ORDER.indexOf(dayName) + 1;
        const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ((d - todayIso + 7) % 7), +t[1], +t[2]);
        if (at <= now) at.setDate(at.getDate() + 7);
        if (!best || at < best.at) best = { at, dayName, time: info.time, cls: c };
      });
    });
    if (!best) return null;
    const days = Math.round((new Date(best.at.getFullYear(), best.at.getMonth(), best.at.getDate()) -
      new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    return { time: best.time, at: best.at, cls: best.cls, when: days === 0 ? 'azi' : days === 1 ? 'mâine' : DAY_SHORT[best.dayName] };
  }

  /* ─── "Lecția ta": the next lesson of the student, with the key that opens the Meet room ───────────────────────────────────
     student_next_lessons (migration 20261105110000) gives, per class, the nearest lesson that is not cancelled (moved and extra lessons included); an
     online one comes with the room: open (link, until when), closed (when it opens) or no link yet. The card is one panel: the start time on the LCD, what
     lesson it is, the key. The key is lit only while the room is open (10 minutes before the lesson until 10 minutes before its end). The card asks again
     when the room opens or closes and when the tab comes back to the screen. The lesson is meant to be followed from a laptop (founder's rule): a phone gets a line saying so. */
  const _NL_TZ = 'Europe/Chisinau';
  let _nlTimer = null, _nlTick = null;
  const _nlDay = d => d.toLocaleDateString('sv-SE', { timeZone: _NL_TZ });
  const _nlHM = d => d.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', timeZone: _NL_TZ });
  const _NL_ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12 };
  const _nlGrade = g => { const n = _NL_ROMAN[String(g || '').trim().toUpperCase()]; return n ? 'clasa a ' + n + '\u2011a' : (g ? 'clasa ' + g : ''); };
  function _nlWhen(d) {
    const t = _nlDay(new Date()), x = _nlDay(d);
    if (x === t) return 'azi';
    if (x === _nlDay(new Date(Date.now() + 86400000))) return 'mâine';
    const w = d.toLocaleDateString('ro-RO', { weekday: 'long', timeZone: _NL_TZ });
    return w.charAt(0).toUpperCase() + w.slice(1);
  }
  function _nlLeft(ms) {
    const m = Math.max(1, Math.ceil(ms / 60000));
    if (m < 60) return m + (m === 1 ? ' minut' : ' minute');
    const h = Math.floor(m / 60), r = m % 60;
    return h + (h === 1 ? ' oră' : ' ore') + (r ? ' și ' + r + ' min' : '');
  }
  const _nlPhone = () => !!(window.matchMedia && (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(max-width: 820px)').matches));

  function _nlState(r) {
    if (r.mode !== 'online') return 'offline';
    const st = r.meet && r.meet.status;
    if (st === 'open') return 'live';
    if (st === 'no_link') return 'nolink';
    return 'wait';
  }

  function nextLessonHTML(rows) {
    const r = rows[0], st = _nlState(r), start = new Date(r.start_at), end = new Date(r.end_at), m = r.meet || {};
    const hrs = Math.max(1, Math.round((end - start) / 3600000));
    const when = _nlWhen(start);
    const eyebrow = { live: 'Lecția ta e deschisă acum', wait: 'Următoarea ta lecție, online', nolink: 'Următoarea ta lecție, online', offline: 'Următoarea ta lecție, offline' }[st];
    const title = BM.esc(r.subject || 'Lecție') + (r.grade ? ', ' + BM.esc(_nlGrade(r.grade)) : '');
    const meta = [r.teacher_name ? 'cu ' + BM.esc(r.teacher_name) : '', hrs === 1 ? '1 oră' : hrs + ' ore', _nlHM(start) + ' - ' + _nlHM(end)].filter(Boolean).join(' · ');
    let hint = '', act = '';
    const opens = m.opens_at ? new Date(m.opens_at) : null;
    if (st === 'live') {
      hint = m.closes_at ? 'Sala e deschisă până la ' + _nlHM(new Date(m.closes_at)) + '.' : 'Sala e deschisă.';
      act = `<a class="cl-key cl-key--primary nl__go" href="${BM.esc(m.url)}" target="_blank" rel="noopener noreferrer">${icon('video', { size: 18 })} Intră la lecție</a>`;
    } else if (st === 'wait') {
      const left = opens ? opens - Date.now() : 0;
      hint = opens ? 'Butonul se aprinde la ' + _nlHM(opens) + (left > 0 && left < 3 * 3600000 ? ', peste ' + _nlLeft(left) : '') + '.' : 'Butonul se aprinde cu 10 minute înainte de lecție.';
      act = `<button type="button" class="cl-key nl__go" disabled>${icon('video', { size: 18 })} Intră la lecție</button>`;
    } else if (st === 'nolink') {
      hint = 'Profesorul nu a adăugat încă linkul lecției. Întreabă managerul tău.';
      act = `<button type="button" class="cl-key nl__go" disabled>${icon('video', { size: 18 })} Intră la lecție</button>`;
    } else {
      hint = 'Lecția se ține în cabinet, nu e nimic de deschis aici.';
    }
    const laptop = (st === 'live' || st === 'wait') && _nlPhone() ? '<p class="nl__laptop">Pentru lecție folosește laptopul: profesorul împarte ecranul și lucrează pe tablă.</p>' : '';
    const after = rows[1] && new Date(rows[1].start_at) - Date.now() < 86400000
      ? `<p class="nl__after">După aceea: <b>${BM.esc(rows[1].subject || 'Lecție')}</b>, ${_nlWhen(new Date(rows[1].start_at))} la ${_nlHM(new Date(rows[1].start_at))}.</p>` : '';
    const guideNew = window.BMLessonGuide && window.BMLessonGuide.isNew();
    const how = st === 'offline' ? '' : `<button type="button" class="nl__how${guideNew ? ' is-new' : ''}" id="nlHow">${guideNew ? 'Prima dată? Vezi cum intri la lecție' : 'Cum intru la lecție?'}</button>`;
    return `
      <section class="nl nl--${st}" aria-labelledby="nlT">
        <div class="nl__lcd" aria-hidden="true"><small>${BM.esc(when)}</small><b>${_nlHM(start)}</b></div>
        <div class="nl__body">
          <p class="nl__eyebrow"><i class="nl__led" aria-hidden="true"></i>${eyebrow}</p>
          <h2 class="nl__title" id="nlT">${title}</h2>
          <p class="nl__meta">${meta}</p>
          <p class="nl__hint">${hint}</p>
          ${laptop}${after}
        </div>
        <div class="nl__act">${act}${how}</div>
      </section>`;
  }

  async function loadNextLesson() {
    const slot = document.getElementById('nlSlot');
    if (!slot) return;
    if (_nlTimer) { clearTimeout(_nlTimer); _nlTimer = null; }
    if (_nlTick) { clearInterval(_nlTick); _nlTick = null; }
    let rows = [];
    try {
      const { data, error } = await BMAuth.supabase.rpc('student_next_lessons', { p_limit: 3 });
      if (!error && Array.isArray(data)) rows = data;
    } catch (e) { /* the migration is not run yet: no card */ }
    const now = document.getElementById('nlSlot');
    if (!now) return;
    now.removeAttribute('data-loading');
    if (!rows.length) { now.innerHTML = ''; now.hidden = true; return; }
    now.hidden = false;
    const paint = () => {
      now.innerHTML = nextLessonHTML(rows);
      const how = document.getElementById('nlHow');
      if (how && window.BMLessonGuide) how.addEventListener('click', () => window.BMLessonGuide.open());
    };
    paint();
    const r = rows[0], m = r.meet || {};
    const at = _nlState(r) === 'live' ? m.closes_at : m.opens_at;
    if (at) {
      const ms = new Date(at).getTime() - Date.now() + 1500;
      if (ms > 0) _nlTimer = setTimeout(loadNextLesson, Math.min(ms, 6 * 3600 * 1000));
    }
    // while the wait is short the countdown is redrawn every 30 seconds, without asking the database
    if (_nlState(r) === 'wait' && m.opens_at && new Date(m.opens_at) - Date.now() < 3 * 3600000) {
      _nlTick = setInterval(() => {
        if (!document.getElementById('nlSlot')) { clearInterval(_nlTick); _nlTick = null; return; }
        if (!document.hidden) paint();
      }, 30000);
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && document.getElementById('nlSlot')) loadNextLesson(); });
  document.addEventListener('lessonguide:seen', () => { const h = document.getElementById('nlHow'); if (h) { h.classList.remove('is-new'); h.textContent = 'Cum intru la lecție?'; } });

  /* ─── The student's page (2026-11-17) ────────────────────────────────────────────────────────────────────────────
     A student has one class, two at most: the page is short. The owl and the greeting, THE next lesson (one card, the only place that says when it is),
     the requests waiting for a teacher, the classes as cards (when, with whom, one key to open them), and, at the end, the box for a new code. A student
     with no class sees the same box as the main thing, with the three steps to follow. No totals, no list of today's lessons: they said the same thing. */
  const _SI = {
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="12.5" height="11" rx="3"/><path d="m15.5 11 5-3v8l-5-3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'
  };

  function studentHeroHTML(classes, reqs) {
    const name = BM.esc((window.BMAuth && BMAuth.displayName && BMAuth.displayName()) || '');
    const lede = classes.length ? 'Aici găsești lecția ta următoare și clasele tale.'
      : reqs.some(r => r.status === 'pending') ? 'Cererea ta a plecat. Ajungi în clasă după ce profesorul o acceptă.' : 'Hai să te alăturăm unei clase.';
    return `
      <header class="ce-hero">
        ${classes.length ? '<span class="owl ce-hero__owl" data-owl="idle" aria-hidden="true"></span>' : ''}
        <div class="ce-hero__txt">
          <span class="ce-date">${_todayLabel()}</span>
          <h1 class="ce-title">${_greeting()}${name ? `, <span>${name}</span>` : ''}</h1>
          <p class="ce-lede">${lede}</p>
        </div>
      </header>`;
  }

  /* The box for a code: a quiet row under the classes, or, for a student with no class, the main thing on the page. */
  function studentJoinHTML(hasClasses) {
    const field = `
      <div class="ce-join__row">
        <input type="text" id="inviteCodeInput" class="ce-code" placeholder="ABC123" maxlength="6" autocomplete="off" autocapitalize="characters"
               spellcheck="false" aria-label="Cod de invitație" oninput="this.value = this.value.toUpperCase()">
        <button type="button" class="ce-key${hasClasses ? '' : ' ce-key--go'}" id="joinClassBtn">Trimite cererea</button>
      </div>`;
    if (hasClasses) return `
      <section class="cl-join ce-join" aria-labelledby="clJoinTitle">
        <div class="cl-join__txt ce-join__txt">
          <h2 id="clJoinTitle">Ai un cod nou?</h2>
          <p>Scrie codul primit de la profesor. Intri în clasă după ce îți acceptă cererea.</p>
        </div>
        ${field}
      </section>`;
    return `
      <section class="cl-join ce-join ce-join--first" aria-labelledby="clJoinTitle">
        <span class="owl ce-join__owl" data-owl="idle" aria-hidden="true"></span>
        <h2 id="clJoinTitle">Nu ești încă într-o clasă</h2>
        <ol class="ce-steps">
          <li><b>1</b><span>Cere profesorului codul clasei</span></li>
          <li><b>2</b><span>Scrie-l mai jos</span></li>
          <li><b>3</b><span>Profesorul te acceptă și gata</span></li>
        </ol>
        <div class="cl-join__txt ce-join__txt"><p>Codul are 6 caractere, litere și cifre.</p></div>
        ${field}
      </section>`;
  }

  function studentCardHTML(cls) {
    const info = _classInfo(cls);
    const when = [info.days.join(', '), info.time].filter(Boolean).join(' · ');
    const mode = info.type === 'Online' ? _SI.video : _SI.pin;
    return `
      <li class="ce-card" data-id="${cls.id}">
        <a class="ce-card__ico" href="class.html?id=${cls.id}" tabindex="-1" aria-hidden="true"><img src="assets/images/tabs/clase.svg" alt="" width="64" height="64"></a>
        <div class="ce-card__main">
          <a class="ce-card__name" href="class.html?id=${cls.id}"${cls.description ? ` title="${BM.esc(cls.description)}"` : ''}>
            <b>${BM.esc(info.subject)}</b>${cls.school_grade ? `<em>${BM.esc(_gradeShort(cls.school_grade))}</em>` : ''}
          </a>
          <ul class="ce-facts">
            ${when ? `<li>${_SI.cal}<span>${BM.esc(when)}</span></li>` : ''}
            ${info.type ? `<li>${mode}<span>${BM.esc(info.type)}</span></li>` : ''}
            ${cls.teacher_name ? `<li>${_SI.user}<span>${BM.esc(cls.teacher_name)}</span></li>` : ''}
          </ul>
        </div>
        <div class="ce-card__act">
          <a class="ce-key" href="class.html?id=${cls.id}">Deschide clasa ${_SI.arrow}</a>
          <button type="button" class="cl-block__leave ce-leave" data-id="${cls.id}" data-name="${BM.esc(cls.name)}">Ieși din clasă</button>
        </div>
      </li>`;
  }

  /* the teacher's greeting: the owl, the date, the name and one plain line with the counts (no display with totals) */
  function teacherHeroHTML(lede) {
    const name = BM.esc((window.BMAuth && BMAuth.displayName && BMAuth.displayName()) || '');
    return `
      <header class="ce-hero">
        <span class="owl ce-hero__owl" data-owl="idle" aria-hidden="true"></span>
        <div class="ce-hero__txt">
          <span class="ce-date">${_todayLabel()}</span>
          <h1 class="ce-title">${_greeting()}${name ? `, <span>${name}</span>` : ''}</h1>
          <p class="ce-lede">${lede}</p>
        </div>
      </header>`;
  }

  /* the student just sent a request from the first-sign-in wizard (js/onboarding.js): say it plainly, once */
  function sentBannerHTML(req) {
    const nm = req.class_name ? ' „' + BM.esc(req.class_name) + '”' : '';
    return `
      <section class="ce-sent" role="status" aria-live="polite">
        <span class="ce-sent__ico"><img src="assets/images/gamification/bifa.svg" alt="" width="46" height="46"></span>
        <div class="ce-sent__txt">
          <h2>Cererea a fost trimisă!</h2>
          <p>Profesorul clasei${nm} a primit-o chiar acum. Când o acceptă, clasa apare aici singură, fără să reîncarci pagina.</p>
        </div>
        <span class="ce-sent__wait"><i aria-hidden="true"></i>Așteaptă răspunsul profesorului</span>
      </section>`;
  }

  function _applyStudentUI(classes, reqs) {
    reqs = reqs || [];
    document.body.setAttribute('data-rail-on', '');   // the right rail (missions, top) is for students
    const has = classes.length > 0;
    const hasPending = reqs.some(r => r.status === 'pending');
    let sent = null;
    try {
      if (sessionStorage.getItem('bm_join_sent')) { sessionStorage.removeItem('bm_join_sent'); sent = reqs.find(r => r.status === 'pending') || null; }
    } catch {}
    setRootContent(`
      <div class="${pageClass()} ce-page">
        ${studentHeroHTML(classes, reqs)}

        ${has ? '<div class="nl-slot" id="nlSlot" data-loading></div>' : ''}

        ${sent ? sentBannerHTML(sent) : ''}

        ${reqs.length ? studentRequestsHTML(reqs) : ''}

        ${has ? `
          <section class="ce-sect" aria-labelledby="clMyClsT">
            <h2 class="ce-h" id="clMyClsT">${classes.length === 1 ? 'Clasa ta' : 'Clasele tale'}</h2>
            <ol class="ce-list" id="classesGrid" aria-label="Clasele în care ești înscris">
              ${classes.map(studentCardHTML).join('')}
            </ol>
          </section>` : ''}

        ${studentJoinHTML(has || hasPending)}
      </div>
    `);
    const joinBtn   = document.getElementById('joinClassBtn');
    const codeInput = document.getElementById('inviteCodeInput');
    joinBtn?.addEventListener('click', joinClass);
    if (has) loadNextLesson();
    const invited = _inviteCode();
    if (invited && codeInput) {
      codeInput.value = invited;
      const hint = document.querySelector('.ce-join__txt p');
      if (hint) hint.textContent = 'Codul din invitația ta e completat. Apasă „Trimite cererea”; intri în clasă după ce profesorul o acceptă.';
      joinBtn?.focus({ preventScroll: true });
    }
    codeInput?.addEventListener('keydown', e => { if (e.key === 'Enter') joinClass(); });
    document.querySelectorAll('[data-cancel-req]').forEach(btn => btn.addEventListener('click', () => cancelJoinRequest(btn.dataset.cancelReq)));
    document.querySelectorAll('.cl-block__leave').forEach(btn => {
      btn.addEventListener('click', () => leaveClass(btn.dataset.id, btn.dataset.name));
    });
    _painted = true;
  }

  async function renderStudentView() {
    /* Show cached content immediately if available (not right after the wizard sent a request: that draw must come from fresh data) */
    let hasCached = false;
    try { if (sessionStorage.getItem('bm_join_sent')) sessionStorage.removeItem(_studentCacheKey()); } catch {}
    try {
      const cached = JSON.parse(sessionStorage.getItem(_studentCacheKey()) || 'null');
      if (cached) { hasCached = true; _applyStudentUI(cached.classes, cached.reqs); }
    } catch {}
    if (!hasCached) setRootContent(loadingHTML());

    let classes = [];
    try {
      const { data, error } = await BMAuth.supabase
        .from('class_members')
        .select(`joined_at, classes ( id, name, description, teacher_name, created_at, school_grade, schedule_days, schedule_time, lesson_type )`)
        .eq('student_id', BMAuth.user.id)
        .order('joined_at', { ascending: false });
      if (error) throw error;
      classes = (data || []).filter(row => row.classes).map(row => ({ ...row.classes, joined_at: row.joined_at }));
    } catch (e) {
      BM.toast('Eroare la încărcarea claselor: ' + e.message, 'error');
    }

    let reqs = [];
    try {
      const { data, error } = await BMAuth.supabase.from('class_join_requests')
        .select('id, class_name, status, created_at, decided_at').eq('student_id', BMAuth.user.id).in('status', ['pending', 'rejected']).order('created_at', { ascending: false });
      if (!error) reqs = data || [];
    } catch {}

    try { sessionStorage.setItem(_studentCacheKey(), JSON.stringify({ classes, reqs })); } catch {}
    _applyStudentUI(classes, reqs);
  }

  /* the requests the student sent: waiting for the teacher, or turned down (can be sent again after a day) */
  function studentRequestsHTML(reqs) {
    const seg = _seg;
    const retry = r => {
      const left = new Date(r.decided_at).getTime() + 86400000 - Date.now();
      return left > 0 ? `Poți trimite din nou peste ${left > 3600000 ? Math.ceil(left / 3600000) + ' ore' : Math.max(1, Math.ceil(left / 60000)) + ' minute'}.` : 'Poți trimite din nou cererea cu codul clasei.';
    };
    return `
      <section class="cl-sect cl-reqs" aria-labelledby="clMyReqT">
        <header class="cl-sect__h"><h2 id="clMyReqT">Cererile tale</h2><span class="cl-sect__n">${_ro(reqs.length, 'cerere', 'cereri')}</span></header>
        <ul class="cl-reqlist">
          ${reqs.map(r => `
            <li class="cl-req cl-req--mine cl-req--${r.status}">
              <span class="cl-req__state"><i class="cl-req__dot" aria-hidden="true"></i>${r.status === 'pending' ? 'În așteptare' : 'Respinsă'}</span>
              <span class="cl-req__body">
                <b>${seg(r.class_name || 'Clasă')}</b>
                <span>${r.status === 'pending' ? `Trimisă ${relDate(r.created_at)}. Intri în clasă după ce profesorul acceptă cererea.` : 'Profesorul a respins cererea. ' + retry(r)}</span>
              </span>
              ${r.status === 'pending' ? `<button type="button" class="cl-req__link" data-cancel-req="${r.id}">Retrage cererea</button>` : ''}
            </li>`).join('')}
        </ul>
      </section>`;
  }

  async function cancelJoinRequest(id) {
    try {
      const { error } = await BMAuth.supabase.from('class_join_requests').delete().eq('id', id).eq('student_id', BMAuth.user.id).eq('status', 'pending');
      if (error) throw error;
      BM.toast('Cererea a fost retrasă.', 'info');
      try { sessionStorage.removeItem(_studentCacheKey()); } catch {}
      renderStudentView();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    }
  }

  async function joinClass() {
    const input = document.getElementById('inviteCodeInput');
    const code  = input?.value.trim().toUpperCase();

    if (!code || code.length !== 6) {
      BM.toast('Introdu un cod valid de 6 caractere.', 'error');
      input?.focus();
      const join = document.querySelector('.cl-join');
      if (join && !reduced) { join.classList.remove('cl-shake'); void join.offsetWidth; join.classList.add('cl-shake'); }
      return;
    }

    const btn = document.getElementById('joinClassBtn');
    btn.disabled    = true;
    btn.textContent = 'Se trimite…';
    const reset = () => { btn.disabled = false; btn.textContent = 'Trimite cererea'; };

    try {
      const { data, error } = await BMAuth.supabase.rpc('request_join_class', { p_code: code, p_name: BMAuth.displayName() });
      if (error) throw error;
      const st = (data && data.status) || '';
      const nm = data && data.class_name ? ' „' + data.class_name + '"' : '';
      if (st === 'pending') {
        BM.toast('Cererea a fost trimisă. Intri în clasă' + nm + ' după ce profesorul o acceptă.', 'success');
        if (input) input.value = '';
        try { sessionStorage.removeItem(_studentCacheKey()); } catch {}
        renderStudentView();
        return;
      }
      const msg = {
        not_found: 'Cod de invitație invalid. Verifică și încearcă din nou.',
        own_class: 'Nu te poți înscrie în propria clasă.',
        already_member: 'Ești deja înscris în această clasă.',
        already_pending: 'Ai trimis deja o cerere pentru această clasă. Așteaptă răspunsul profesorului.',
        rejected_wait: 'Cererea ta a fost respinsă. Poți trimite din nou peste cel mult o zi.',
        too_many: 'Prea multe coduri greșite la rând. Încearcă din nou peste 15 minute.',
        auth: 'Conectează-te ca să trimiți o cerere.'
      }[st] || 'Cererea nu a putut fi trimisă.';
      BM.toast(msg, st === 'already_pending' ? 'info' : 'error');
      reset();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
      reset();
    }
  }

  async function leaveClass(classId, className) {
    const ok = await showConfirm({
      title:       `Ieși din clasa „${BM.esc(className)}"?`,
      message:     'Nu vei mai avea acces la mesaje și teme. Te poți alătura din nou cu codul de invitație.',
      confirmText: 'Ieși din clasă',
      danger:      true,
      icon:        icon('log-out', { size: 32 })
    });
    if (!ok) return;
    try {
      const { error } = await BMAuth.supabase
        .from('class_members')
        .delete()
        .eq('class_id', classId)
        .eq('student_id', BMAuth.user.id);
      if (error) throw error;
      BM.toast('Ai ieșit din clasă.', 'info');
      try { sessionStorage.removeItem(_studentCacheKey()); } catch {}
      const row = document.querySelector(`.ce-card[data-id="${classId}"]`);
      if (row && !reduced) {
        row.classList.add('ce-card--leaving');
        await new Promise(r => setTimeout(r, 300));
      }
      renderStudentView();
    } catch (e) {
      BM.toast('Eroare: ' + e.message, 'error');
    }
  }

  /* ─── Bootstrap ─────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

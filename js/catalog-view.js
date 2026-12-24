/* ============================================================
   Teorema: Catalogul clasei (tab-ul "Catalog" al profesorului, "Cabinet personal" al elevului), randat din registru
   ============================================================
   Registrul (Google Sheets) este sursa adevarului pentru prezente, absente, temele lectiilor si lectiile ramase; platforma adauga notele
   (teme si simulari). Aici nu se scrie nimic: totul se citeste.
     Profesor: lista elevilor (prezenta, media, temele, lectiile ramase, ultimele lectii), matricea prezentelor, matricea notelor (cea veche),
               fisa unui elev si raportul pentru parinte sau manager (text de copiat, PDF).
     Elev:     propriile note, prezente, absente, lectii ramase si lectiile lui, din functia student_my_register.
   window.CatalogView.mount(container, ctx): ctx vine din js/class-page.js (loadMembriTab), vezi lista de chei mai jos.
   ctx = { isTeacher, classData, userId, members, nameMap, assignments, subMatrix, sims, simMatrix, stats,
           reg (profesor: ClassRegistryView.load sau null), myReg (elev: raspunsul functiei sau null),
           h: { icon, crIco, owlEmpty }, legacy: { matrixHTML(), wireMatrix(box), studentNotesHTML(), wireStudentNotes(box), studentFigs },
           reload() }
   ============================================================ */
(function () {
  'use strict';

  const esc = s => BM.esc(s);
  const PRES = { P: 1, G: 1 }, ABS = { A: 1, M: 1, B: 1 };
  const MARK = {
    P: { cls: 'ok', label: 'Prezent' },
    G: { cls: 'free', label: 'Prezent, lecție gratuită' },
    A: { cls: 'no', label: 'Absent' },
    M: { cls: 'mot', label: 'Absent motivat' },
    B: { cls: 'no', label: 'Absent, lecție de probă' }
  };
  const MARK_SHORT = { P: 'Prezent', G: 'Gratuită', A: 'Absent', M: 'Motivat', B: 'Absent' };
  const MON = ['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const MON_LONG = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
  const DOW = ['Du', 'Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sâ'];
  const AV_TONES = ['v', 'l', 'g', 'o'];

  const ST = { tab: 'elevi', sort: { key: 'name', dir: 1 }, showLeft: false, onlyAbs: false, showAll: false, root: null };
  let watchTimer = null;

  /* ---------- small helpers ---------- */
  const dateOf = iso => { const [y, m, d] = String(iso).split('-').map(Number); return new Date(y, m - 1, d); };
  const dayNum = iso => dateOf(iso).getDate();
  const monShort = iso => MON[dateOf(iso).getMonth()];
  const dowShort = iso => DOW[dateOf(iso).getDay()];
  const dateLong = iso => { const d = dateOf(iso); return d.getDate() + ' ' + MON_LONG[d.getMonth()] + ' ' + d.getFullYear(); };
  const dateShort = iso => { const d = dateOf(iso); return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0'); };
  const num1 = n => (n == null ? '-' : (Math.round(n * 10) / 10).toFixed(1));
  const initials = name => { const p = String(name || '').split(/\s+/).filter(Boolean); return p.length >= 2 ? (p[0][0] + p[p.length - 1][0]).toUpperCase() : String(name || '?').slice(0, 2).toUpperCase(); };
  const firstName = name => { const p = String(name || '').split(/\s+/).filter(Boolean); return p.length >= 2 ? p[1] : (p[0] || ''); };   // the official name is "Nume Prenume"
  const plural = (n, one, many, of) => n + ' ' + (n === 1 ? one : (of && n >= 20 ? 'de ' : '') + many);
  const deacc = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ago = ts => {
    if (!ts) return null;
    const m = Math.max(0, Math.round((Date.now() - new Date(ts).getTime()) / 60000));
    if (m < 1) return 'chiar acum';
    if (m < 60) return 'acum ' + (m === 1 ? '1 minut' : m + ' minute');
    const h = Math.round(m / 60);
    if (h < 24) return 'acum ' + (h === 1 ? '1 oră' : h + ' ore');
    const d = Math.round(h / 24);
    return 'acum ' + (d === 1 ? '1 zi' : d + ' zile');
  };
  const chev = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const tick = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const ico = (ctx, name, px) => ctx.h.crIco(name, px);

  /* the figures of the student's attendance, from a list of marks ('P','A',... or null) */
  function attFrom(marks) {
    let present = 0, absent = 0, motivated = 0, free = 0;
    marks.forEach(m => {
      if (PRES[m]) { present++; if (m === 'G') free++; }
      else if (ABS[m]) { absent++; if (m === 'M') motivated++; }
    });
    const marked = present + absent;
    return { present, absent, motivated, free, marked, rate: marked ? Math.round(present / marked * 100) : null };
  }
  const lastTwoAbsent = marks => { const l = marks.filter(m => m !== undefined).slice(-2); return l.length === 2 && l.every(m => ABS[m]); };

  const tierAtt = r => (BM.CatalogStats ? BM.CatalogStats.attendanceTier(r) : null);
  const tierGrade = g => (BM.CatalogStats ? BM.CatalogStats.gradeTier(g) : null);
  const markChip = (m, cls) => {
    const k = MARK[m];
    return k ? `<span class="cv-chip cv-chip--${k.cls}${cls ? ' ' + cls : ''}" title="${esc(k.label)}">${esc(MARK_SHORT[m])}</span>` : `<span class="cv-chip cv-chip--none${cls ? ' ' + cls : ''}" title="Nenotat în registru">-</span>`;
  };
  const dot = (m, iso) => `<i class="cv-dot cv-dot--${MARK[m] ? MARK[m].cls : 'none'}" title="${iso ? esc(dateShort(iso) + ': ' + (MARK[m] ? MARK[m].label : 'nenotat')) : ''}"></i>`;

  function fig(ctx, o) {
    /* o: icon, label, value (html), sub (html), tone, ring (0..100) */
    return `<div class="cv-fig${o.tone ? ' cv-fig--' + o.tone : ''}${o.muted ? ' is-muted' : ''}">
      <div class="cv-fig__ico">${o.ring != null ? `<span class="cv-ring" style="--p:${o.ring}"><span>${ico(ctx, o.icon, 30)}</span></span>` : ico(ctx, o.icon, 52)}</div>
      <div class="cv-fig__body"><div class="cv-fig__val">${o.value}</div><div class="cv-fig__lbl">${esc(o.label)}</div>${o.sub ? `<div class="cv-fig__sub">${o.sub}</div>` : ''}</div>
    </div>`;
  }

  /* ============================================================
     STUDENT
     ============================================================ */
  function studentModel(ctx) {
    const r = ctx.myReg && ctx.myReg.status === 'ok' ? ctx.myReg : null;
    const lessons = r ? (r.lessons || []) : [];
    const marks = lessons.map(l => l.mark || null);
    return { r, lessons, att: attFrom(marks), marks };
  }

  const REG_NOTES = {
    not_linked: 'Prezențele și lecțiile rămase apar aici imediat ce profesorul te leagă de numele tău din registru. Spune-i profesorului cum te numești în registru.',
    not_found: 'Numele tău nu mai apare în registrul grupei, probabil a fost schimbat. Spune-i profesorului să te lege din nou.',
    no_register: 'Pentru clasa aceasta prezența se ține în registrul profesorului și nu e legată de platformă. Notele tale apar mai jos.',
    unavailable: 'Datele din registru nu se pot citi acum. Încearcă din nou puțin mai târziu.'
  };

  function studentHTML(ctx) {
    const M = studentModel(ctx), f = ctx.legacy.studentFigs;
    const name = (ctx.nameMap && ctx.nameMap[ctx.userId]) || (window.BMAuth && BMAuth.displayName ? BMAuth.displayName() : '') || '';
    const hi = firstName(name);
    const status = ctx.myReg ? ctx.myReg.status : 'unavailable';
    const r = M.r;

    /* hero sentence */
    let line;
    if (!r) line = 'Aici ți se adună notele, prezențele și lecțiile rămase.';
    else if (!M.lessons.length) line = 'Prima lecție încă nu a fost notată în registru. Prezențele tale vor apărea aici.';
    else if (lastTwoAbsent(M.marks)) line = 'Ai lipsit la ultimele două lecții. Întreabă profesorul ce ai de recuperat.';
    else if (M.att.rate != null && M.att.rate >= 90) line = `Ai fost la ${M.att.present} din ${M.att.marked} lecții. Așa se învață, continuă!`;
    else if (M.att.rate != null && M.att.rate >= 75) line = `Ai fost la ${M.att.present} din ${M.att.marked} lecții. Mai încearcă să nu lipsești.`;
    else if (M.att.rate != null) line = `Ai fost la ${M.att.present} din ${M.att.marked} lecții. Lecțiile pierdute se simt, hai să le recuperăm.`;
    else line = 'Aici ți se adună notele, prezențele și lecțiile rămase.';

    const heroChips = [];
    if (r && r.student_status) heroChips.push(`<span class="cv-pill cv-pill--${r.trial ? 'free' : 'ok'}">${esc(r.student_status)}</span>`);
    if (r && r.mode) heroChips.push(`<span class="cv-pill cv-pill--tint">${r.mode === 'online' ? 'Online' : 'Offline'}</span>`);
    if (r && r.synced_at) heroChips.push(`<span class="cv-sync" title="Datele vin din registrul profesorului">${tick} Registru citit ${esc(ago(r.synced_at) || '')}</span>`);

    /* figures */
    const att = M.att;
    const figAtt = r ? fig(ctx, { icon: 'prezenta', label: 'Prezență', ring: att.rate == null ? 0 : att.rate, tone: tierAtt(att.rate) || 'none',
      value: att.rate == null ? '-' : att.rate + '%', sub: att.marked ? `${att.present} din ${att.marked} lecții` + (att.absent ? `<br>${plural(att.absent, 'absență', 'absențe')}${att.motivated ? ` (${att.motivated} motivate)` : ''}` : '') : 'Nicio lecție notată încă' })
      : fig(ctx, { icon: 'prezenta', label: 'Prezență', value: '-', sub: 'Apare din registru', muted: true });

    let figLeft;
    if (!r) figLeft = fig(ctx, { icon: 'lectii-ramase', label: 'Lecții rămase', value: '-', sub: 'Apare din registru', muted: true });
    else if (r.trial) figLeft = fig(ctx, { icon: 'lectii-ramase', label: 'Lecții rămase', tone: 'free', value: 'Probă', sub: 'Prima lecție e gratuită' });
    else if (!r.has_price) figLeft = fig(ctx, { icon: 'lectii-ramase', label: 'Lecții rămase', value: '-', sub: 'Prețul grupei nu e completat', muted: true });
    else {
      const left = r.lessons_left || 0, owed = r.lessons_owed || 0;
      const tone = owed > 0 || left === 0 ? 'lo' : left <= 2 ? 'mid' : 'hi';
      const sub = owed > 0 ? `${plural(owed, 'lecție', 'lecții', true)} de achitat<br>Vorbește cu managerul` : left === 0 ? 'Pachetul s-a terminat<br>Vorbește cu managerul' : left <= 2 ? 'Se apropie de final<br>Vorbește cu managerul' : 'plătite și încă neținute';
      figLeft = fig(ctx, { icon: 'lectii-ramase', label: 'Lecții rămase', tone, value: String(left), sub });
    }

    const figAvg = fig(ctx, { icon: 'medie', label: 'Medie generală', tone: tierGrade(f.avg != null ? parseFloat(f.avg) : null) || 'none', value: f.avg != null ? String(f.avg) : '-', sub: f.graded ? plural(f.graded, 'notă primită', 'note primite', true) : 'Nicio notă încă' });
    const figHw = fig(ctx, { icon: 'teme', label: 'Teme predate', value: `${f.submitted}<span class="cv-fig__of">/${f.total}</span>`, sub: f.total ? (f.submitted >= f.total ? 'Ai predat tot' : plural(f.total - f.submitted, 'temă', 'teme', true) + ' de predat') : 'Nicio temă încă' });

    /* the lessons */
    const rev = M.lessons.slice().reverse();
    const view = ST.onlyAbs ? rev.filter(l => ABS[l.mark]) : rev;
    const shown = ST.showAll ? view : view.slice(0, 7);
    const strip = M.lessons.slice(-14);
    const rows = shown.map((l, i) => `<div class="cv-les" style="--i:${i}">
        <div class="cv-date"><b>${dayNum(l.iso)}</b><span>${monShort(l.iso)}</span></div>
        <div class="cv-les__t"><div class="cv-les__topic${l.topic ? '' : ' is-empty'}">${l.topic ? esc(l.topic) : 'Tema lecției nu e notată încă'}</div><div class="cv-les__d">${esc(dowShort(l.iso))}, ${esc(dateLong(l.iso))}</div></div>
        ${markChip(l.mark)}
      </div>`).join('');
    const lessonsSec = !r ? '' : `
      <section class="cv-sec">
        <div class="cv-sec__head"><h4 class="cv-h">${ico(ctx, 'lectie', 30)}<span>Lecțiile mele</span></h4>
          ${M.lessons.length ? `<div class="cv-seg" role="group" aria-label="Filtru lecții"><button type="button" class="cv-segk${ST.onlyAbs ? '' : ' is-on'}" data-cv-abs="0">Toate</button><button type="button" class="cv-segk${ST.onlyAbs ? ' is-on' : ''}" data-cv-abs="1">Absențe</button></div>` : ''}</div>
        ${M.lessons.length ? `<div class="cv-strip" aria-label="Ultimele lecții">${strip.map(l => dot(l.mark, l.iso)).join('')}<span class="cv-strip__lbl">ultimele ${strip.length} lecții</span></div>
          <div class="cv-leslist">${rows || '<p class="cv-none">Nicio absență. Bravo!</p>'}</div>
          ${view.length > 7 ? `<button type="button" class="cv-more" data-cv-more>${ST.showAll ? 'Arată mai puține' : 'Arată toate (' + view.length + ')'}</button>` : ''}`
        : `<div class="cv-emptyline"><span data-owl="idle" class="cv-emptyline__owl"></span><p>Nicio lecție notată încă. Prezența apare după prima lecție.</p></div>`}
      </section>`;

    const note = r ? '' : `<div class="cv-note"><span class="cv-note__ico">${ico(ctx, 'catalog', 34)}</span><p>${esc(REG_NOTES[status] || REG_NOTES.unavailable)}</p></div>`;

    return `<div class="cv cv--student" id="cvRoot">
      <section class="cv-hero">
        <div class="cv-hero__owl" data-owl="idle" aria-hidden="true"></div>
        <div class="cv-hero__txt">
          <div class="cv-kick">Cabinetul tău personal</div>
          <h3 class="cv-hero__h">${hi ? 'Salut, ' + esc(hi) + '!' : 'Salut!'}</h3>
          <p class="cv-hero__p">${esc(line)}</p>
          ${heroChips.length ? `<div class="cv-hero__chips">${heroChips.join('')}</div>` : ''}
        </div>
      </section>
      ${note}
      <div class="cv-figs">${figAvg}${figAtt}${figLeft}${figHw}</div>
      ${lessonsSec}
      <section class="cv-sec cv-sec--notes">
        <div class="cv-sec__head"><h4 class="cv-h">${ico(ctx, 'medie', 30)}<span>Notele mele</span></h4></div>
        <div class="cv-legacy" id="cvNotes">${ctx.legacy.studentNotesHTML()}</div>
      </section>
    </div>`;
  }

  function wireStudent(box, ctx) {
    box.querySelectorAll('[data-cv-abs]').forEach(b => b.addEventListener('click', () => { ST.onlyAbs = b.dataset.cvAbs === '1'; ST.showAll = false; rerender(ctx); }));
    const more = box.querySelector('[data-cv-more]');
    if (more) more.addEventListener('click', () => { ST.showAll = !ST.showAll; rerender(ctx); });
    ctx.legacy.wireStudentNotes(box);
  }

  /* ============================================================
     TEACHER
     ============================================================ */
  function teacherRows(ctx) {
    const { reg, members, nameMap, assignments, subMatrix, sims, simMatrix } = ctx;
    const CS = BM.CatalogStats;
    const grades = id => {
      if (!id) return { avg: null, hw: 0, sm: 0 };
      return {
        avg: CS.studentAverage(id, assignments, sims, subMatrix, simMatrix),
        hw: assignments.filter(a => (subMatrix[id] || {})[a.id]).length,
        sm: sims.filter(s => (simMatrix[id] || {})[s.id]).length
      };
    };
    const rows = [];
    if (reg) {
      reg.students.forEach(s => {
        const id = s.member ? s.member.student_id : null;
        rows.push(Object.assign({
          key: 'r' + s.col, name: s.name, enrolled: s.status.enrolled, status: s.status, studentId: id,
          att: { present: s.present, absent: s.absent, marked: s.marked, rate: s.rate, motivated: s.marks.filter(m => m === 'M').length },
          marks: s.marks, left: s.left, owed: s.owed, trial: s.trial, sold: s.sold, manager: s.manager, absentLastTwo: s.absentLastTwo, hasReg: true
        }, grades(id)));
      });
      reg.loose.forEach(l => rows.push(Object.assign({
        key: 'a' + l.student_id, name: l.name, enrolled: true, status: null, studentId: l.student_id, loose: true,
        att: null, marks: [], left: null, owed: 0, trial: false, sold: null, manager: '', absentLastTwo: false, hasReg: false
      }, grades(l.student_id))));
    } else {
      members.forEach(m => rows.push(Object.assign({
        key: 'a' + m.student_id, name: nameMap[m.student_id] || m.student_name || 'Elev', enrolled: true, status: null, studentId: m.student_id,
        att: null, marks: [], left: null, owed: 0, trial: false, sold: null, manager: '', absentLastTwo: false, hasReg: false
      }, grades(m.student_id))));
    }
    return rows;
  }

  function flagsOf(row, ctx) {
    const f = [];
    if (row.hasReg && row.enrolled) {
      if (row.absentLastTwo) f.push({ c: 'lo', t: '2 absențe la rând' });
      else if (row.att && row.att.rate != null && row.att.rate < 75) f.push({ c: 'lo', t: 'Prezență scăzută' });
      if (!row.trial && row.owed > 0) f.push({ c: 'lo', t: plural(row.owed, 'lecție', 'lecții', true) + ' de achitat' });
      else if (!row.trial && row.left === 0) f.push({ c: 'lo', t: 'Fără lecții plătite' });
      else if (!row.trial && row.left != null && row.left <= 1) f.push({ c: 'mid', t: 'Pachetul se termină' });
    }
    if (row.avg != null && row.avg < 5) f.push({ c: 'lo', t: 'Medie sub 5' });
    if (row.loose) f.push({ c: 'tint', t: 'Cont nelegat de registru' });
    else if (ctx.reg && row.hasReg && !row.studentId && row.enrolled) f.push({ c: 'none', t: 'Fără cont' });
    return f;
  }

  function sortRows(rows) {
    const { key, dir } = ST.sort;
    const val = r => key === 'att' ? (r.att && r.att.rate != null ? r.att.rate : null)
      : key === 'avg' ? (r.avg != null ? r.avg : null)
      : key === 'left' ? (r.hasReg && !r.trial && r.left != null ? r.left - r.owed : null)
      : null;
    return rows.slice().sort((a, b) => {
      if (key === 'name') return dir * a.name.localeCompare(b.name, 'ro');
      const x = val(a), y = val(b);
      if (x == null && y == null) return a.name.localeCompare(b.name, 'ro');
      if (x == null) return 1;
      if (y == null) return -1;
      return dir * (x - y) || a.name.localeCompare(b.name, 'ro');
    });
  }

  function teacherHTML(ctx) {
    const { reg, stats } = ctx;
    const rows = teacherRows(ctx);
    const enrolled = rows.filter(r => r.enrolled);
    const people = enrolled.filter(r => !r.loose);
    const withAcc = people.filter(r => r.studentId).length;
    const reads = reg && reg.group ? ago(reg.group.syncedAt) : null;

    const figs = [
      fig(ctx, { icon: 'marime', label: 'Elevi înscriși', value: String(people.length), sub: withAcc === people.length ? 'toți au cont' : `${withAcc} cu cont pe platformă` }),
      reg ? fig(ctx, { icon: 'prezenta', label: 'Prezență medie', ring: reg.rate == null ? 0 : reg.rate, tone: tierAtt(reg.rate) || 'none', value: reg.rate == null ? '-' : reg.rate + '%', sub: reg.presentPerLesson != null ? `${num1(reg.presentPerLesson)} elevi pe lecție` : 'Nicio lecție notată' })
        : fig(ctx, { icon: 'prezenta', label: 'Prezență medie', value: '-', sub: 'Fără registru legat', muted: true }),
      fig(ctx, { icon: 'medie', label: 'Medie clasă', tone: tierGrade(stats.classAvg ? parseFloat(stats.classAvg) : null) || 'none', value: stats.classAvg || '-', sub: `${plural(ctx.assignments.length, 'temă', 'teme', true)}, ${plural(ctx.sims.length, 'simulare', 'simulări', true)}` }),
      reg ? fig(ctx, { icon: 'lectie', label: 'Lecții ținute', value: String(reg.lessons.count), sub: reg.lessons.lastDate ? 'ultima: ' + esc(dateLong(reg.lessons.lastDate)) : 'Nicio lecție notată' })
        : fig(ctx, { icon: 'lectie', label: 'Lecții ținute', value: '-', sub: 'Se țin în registru', muted: true })
    ];

    const tabs = [['elevi', 'admin/elevi', 'Elevi']];
    if (reg) tabs.push(['prezenta', 'prezenta', 'Prezență']);
    tabs.push(['note', 'medie', 'Note']);
    if (!tabs.some(t => t[0] === ST.tab)) ST.tab = 'elevi';

    return `<div class="cv cv--teacher" id="cvRoot">
      <section class="cv-bar">
        <div class="cv-bar__t"><span class="cv-bar__ico">${ico(ctx, 'catalog', 44)}</span><div><h3 class="cv-bar__h">Catalogul clasei</h3>
          <p class="cv-bar__p">${reg ? 'Prezențele și lecțiile vin din registrul tău' + (reads ? `, citit ${esc(reads)}` : '') + '. Notele vin din teme și simulări.' : 'Notele elevilor din teme și simulări. Prezența se ține în registrul Sheets al grupei.'}</p></div></div>
        <div class="cv-bar__keys">
          ${enrolled.length ? `<button type="button" class="cv-key cv-key--go" data-cv-report>${ico(ctx, 'raport', 24)}<span>Raport pentru un elev</span></button>` : ''}
          ${reg && reg.url ? `<a class="cv-key" href="${esc(reg.url)}" target="_blank" rel="noopener">${ico(ctx, 'catalog', 24)}<span>Deschide registrul</span></a>` : ''}
        </div>
      </section>
      <div class="cv-figs">${figs.join('')}</div>
      <div class="cv-tabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" class="cv-tab${ST.tab === t[0] ? ' is-on' : ''}" data-cv-tab="${t[0]}" aria-selected="${ST.tab === t[0]}">${t[1].indexOf('/') > -1 ? ctx.h.crIco(t[1], 24) : ico(ctx, t[1], 24)}<span>${t[2]}</span></button>`).join('')}</div>
      <div class="cv-pane" id="cvPane">${paneHTML(ctx, rows)}</div>
    </div>`;
  }

  function paneHTML(ctx, rows) {
    if (ST.tab === 'prezenta') return presenceHTML(ctx, rows);
    if (ST.tab === 'note') return `<div class="cv-legacy cv-legacy--wide" id="cvMatrix">${ctx.legacy.matrixHTML()}</div>`;
    return studentsHTML(ctx, rows);
  }

  function studentsHTML(ctx, rows) {
    const enrolled = rows.filter(r => r.enrolled), left = rows.filter(r => !r.enrolled);
    const list = sortRows(ST.showLeft ? rows : enrolled);
    const hasReg = !!ctx.reg;
    const sk = (k, label) => `<button type="button" class="cv-sk${ST.sort.key === k ? ' is-on' : ''}" data-cv-sort="${k}" title="Sortează după ${esc(label.toLowerCase())}">${label}<i>${ST.sort.key === k ? (ST.sort.dir === 1 ? '↑' : '↓') : ''}</i></button>`;
    const body = list.map((r, i) => {
      const flags = flagsOf(r, ctx).slice(0, 2);
      const rate = r.att && r.att.rate != null ? r.att.rate : null;
      const dots = r.marks.slice(-8);
      const leftTone = !r.hasReg || r.trial ? 'none' : r.left == null ? 'none' : (r.owed > 0 || r.left === 0) ? 'lo' : r.left <= 2 ? 'mid' : 'hi';
      const leftTxt = !r.hasReg ? '-' : r.trial ? 'Probă' : r.left == null ? '-' : r.owed > 0 ? '-' + r.owed : String(r.left);
      return `<div class="cv-row${r.enrolled ? '' : ' is-left'}" data-cv-open="${esc(r.key)}" tabindex="0" role="button" style="--i:${Math.min(i, 14)}">
        <div class="cv-who"><span class="cv-av cv-av--${AV_TONES[i % 4]}">${esc(initials(r.name))}</span>
          <div class="cv-who__t"><b>${esc(r.name)}</b>
            <div class="cv-who__m">${r.status ? `<span class="cv-pill cv-pill--${r.status.id === 'plecat' ? 'none' : r.trial ? 'free' : 'ok'}">${esc(r.status.label)}</span>` : ''}${flags.map(f => `<span class="cv-flag cv-flag--${f.c}">${esc(f.t)}</span>`).join('')}</div></div></div>
        <div class="cv-cell cv-cell--att" data-l="Prezență">${hasReg && r.hasReg ? `<div class="cv-meter cv-meter--${tierAtt(rate) || 'none'}"><i style="width:${rate == null ? 0 : rate}%"></i></div><span class="cv-cell__v">${rate == null ? '-' : rate + '%'}</span><small>${r.att.marked ? r.att.present + ' din ' + r.att.marked : 'fără lecții'}</small>` : '<span class="cv-cell__v is-none">-</span>'}</div>
        <div class="cv-cell" data-l="Medie"><span class="cv-grade cv-grade--${tierGrade(r.avg) || 'none'}">${r.avg != null ? num1(r.avg) : '-'}</span></div>
        <div class="cv-cell" data-l="Teme"><span class="cv-cell__v">${r.studentId ? r.hw + '<small class="cv-of">/' + ctx.assignments.length + '</small>' : '<span class="is-none">-</span>'}</span></div>
        <div class="cv-cell" data-l="Lecții rămase"><span class="cv-left cv-left--${leftTone}">${esc(leftTxt)}</span></div>
        <div class="cv-cell cv-cell--dots" data-l="Ultimele lecții">${dots.length ? `<span class="cv-dots">${dots.map(m => dot(m)).join('')}</span>` : '<span class="cv-cell__v is-none">-</span>'}</div>
        <span class="cv-go" aria-hidden="true">${chev}</span>
      </div>`;
    }).join('');
    if (!list.length) return `<div class="cv-emptyline cv-emptyline--big"><span data-owl="idle" class="cv-emptyline__owl"></span><p>Niciun elev în listă încă.</p></div>`;
    return `<div class="cv-roster">
      <div class="cv-head" role="group" aria-label="Sortare">
        <span class="cv-head__w">${sk('name', 'Elev')}</span>
        <span>${hasReg ? sk('att', 'Prezență') : ''}</span><span>${sk('avg', 'Medie')}</span><span><span class="cv-sk cv-sk--plain">Teme</span></span>
        <span>${hasReg ? sk('left', 'Lecții rămase') : ''}</span><span><span class="cv-sk cv-sk--plain">${hasReg ? 'Ultimele lecții' : ''}</span></span><span></span>
      </div>
      <div class="cv-rows">${body}</div>
      ${left.length ? `<button type="button" class="cv-more" data-cv-left>${ST.showLeft ? 'Ascunde elevii plecați' : 'Arată și elevii plecați (' + left.length + ')'}</button>` : ''}
    </div>`;
  }

  function presenceHTML(ctx, rows) {
    const reg = ctx.reg;
    const list = rows.filter(r => r.hasReg && r.enrolled).sort((a, b) => a.name.localeCompare(b.name, 'ro'));
    const lessons = reg ? reg.lessonList : [];
    if (!list.length || !lessons.length) return `<div class="cv-emptyline cv-emptyline--big"><span data-owl="idle" data-owl-look="pencil" class="cv-emptyline__owl"></span><p>Nicio lecție notată în registru încă. Prezențele apar aici imediat ce le completezi în Sheets.</p></div>`;
    const cols = `--n:${list.length}`;
    const head = list.map((r, i) => `<span class="cv-pm__s" title="${esc(r.name)}"><span class="cv-av cv-av--${AV_TONES[i % 4]} cv-av--sm">${esc(initials(r.name))}</span><em>${esc(firstName(r.name))}</em></span>`).join('');
    /* the marks are indexed by lesson order: the registry view keeps `marks` aligned with `lessonList` */
    const rev = lessons.map((l, idx) => ({ l, idx })).reverse();
    const body = rev.map(({ l, idx }) => {
      let p = 0;
      const cells = list.map(r => { const m = r.marks[idx]; if (PRES[m]) p++; return `<span class="cv-pm__c">${markChip(m, 'cv-chip--sm')}</span>`; }).join('');
      return `<div class="cv-pm__r"><span class="cv-pm__d"><b>${esc(dateShort(l.iso))}</b><small title="${l.topic ? esc(l.topic) : 'Tema nu e notată'}">${l.topic ? esc(l.topic) : 'fără temă'}</small></span>${cells}<span class="cv-pm__n"><b>${p}</b>/${list.length}</span></div>`;
    }).join('');
    const foot = list.map(r => { const rate = r.att && r.att.rate != null ? r.att.rate : null; return `<span class="cv-pm__c"><span class="cv-grade cv-grade--${tierAtt(rate) || 'none'}">${rate == null ? '-' : rate + '%'}</span></span>`; }).join('');
    return `<div class="cv-pm" style="${cols}">
      <div class="cv-pm__scroll"><div class="cv-pm__table">
        <div class="cv-pm__h"><span class="cv-pm__d">Lecția</span>${head}<span class="cv-pm__n">Prezenți</span></div>
        ${body}
        <div class="cv-pm__r cv-pm__r--foot"><span class="cv-pm__d"><b>Prezență</b></span>${foot}<span class="cv-pm__n"></span></div>
      </div></div>
      <div class="cv-legend"><span>${markChip('P')} Prezent</span><span>${markChip('A')} Absent</span><span>${markChip('M')} Absent motivat</span><span>${markChip('G')} Lecție gratuită</span></div>
    </div>`;
  }

  function wireTeacher(box, ctx) {
    const rows = teacherRows(ctx);
    box.querySelector('[data-cv-report]')?.addEventListener('click', () => openReport(ctx, rows, null));
    box.querySelectorAll('[data-cv-tab]').forEach(b => b.addEventListener('click', () => { ST.tab = b.dataset.cvTab; rerender(ctx); }));
    wirePane(box, ctx, rows);
  }

  function wirePane(box, ctx, rows) {
    const pane = box.querySelector('#cvPane');
    if (!pane) return;
    pane.querySelectorAll('[data-cv-sort]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.cvSort;
      ST.sort = ST.sort.key === k ? { key: k, dir: -ST.sort.dir } : { key: k, dir: 1 };
      repaintPane(box, ctx);
    }));
    const left = pane.querySelector('[data-cv-left]');
    if (left) left.addEventListener('click', () => { ST.showLeft = !ST.showLeft; repaintPane(box, ctx); });
    pane.querySelectorAll('[data-cv-open]').forEach(el => {
      const open = () => { const r = rows.find(x => x.key === el.dataset.cvOpen); if (r) openSheet(ctx, rows, r); };
      el.addEventListener('click', open);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    if (ST.tab === 'note') ctx.legacy.wireMatrix(pane);
  }

  function repaintPane(box, ctx) {
    const rows = teacherRows(ctx), pane = box.querySelector('#cvPane');
    pane.innerHTML = paneHTML(ctx, rows);
    pane.classList.remove('is-in'); void pane.offsetWidth; pane.classList.add('is-in');
    box.querySelectorAll('[data-cv-tab]').forEach(b => { const on = b.dataset.cvTab === ST.tab; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
    wirePane(box, ctx, rows);
  }

  /* ============================================================
     The sheet of one student, and the report
     ============================================================ */
  function dlgHost() { return document.fullscreenElement || document.body; }
  function closeDlg() { document.querySelectorAll('.cv-ov').forEach(o => { o.classList.add('is-out'); setTimeout(() => o.remove(), 160); }); document.removeEventListener('keydown', escKey, true); }
  function escKey(e) { if (e.key === 'Escape' && !document.querySelector('.cv-ov .cv-dd.is-open')) { e.stopPropagation(); closeDlg(); } }
  function showDlg(html, onMount) {
    closeDlg();
    const ov = document.createElement('div');
    ov.className = 'cv-ov';
    ov.innerHTML = html;
    dlgHost().appendChild(ov);
    ov.addEventListener('mousedown', e => { if (e.target === ov) closeDlg(); });
    ov.querySelectorAll('[data-cv-close]').forEach(b => b.addEventListener('click', closeDlg));
    document.addEventListener('keydown', escKey, true);
    requestAnimationFrame(() => ov.classList.add('is-on'));
    if (onMount) onMount(ov);
    return ov;
  }

  function studentNotes(ctx, row) {
    const id = row.studentId, out = [];
    if (!id) return out;
    ctx.assignments.forEach(a => { const s = (ctx.subMatrix[id] || {})[a.id]; out.push({ type: 'tema', title: a.title, iso: a.due_date, grade: s && s.grade_confirmed ? parseFloat(s.grade) : null, status: !s ? 'none' : s.grade_confirmed ? 'graded' : 'submitted' }); });
    ctx.sims.forEach(s => { const a = (ctx.simMatrix[id] || {})[s.id]; out.push({ type: 'simulare', title: s.title, iso: String(s.started_at || s.scheduled_at || s.created_at).slice(0, 10), grade: a && a.grade_10 != null ? parseFloat(a.grade_10) : null, status: !a ? 'none' : a.grade_10 != null ? 'graded' : 'pending' }); });
    return out.sort((a, b) => String(b.iso).localeCompare(String(a.iso)));
  }

  function openSheet(ctx, rows, row) {
    const lessons = ctx.reg ? ctx.reg.lessonList : [];
    const notes = studentNotes(ctx, row);
    const idxs = row.hasReg ? lessons.map((l, i) => i).reverse() : [];
    const tone = tierAtt(row.att && row.att.rate);
    const leftTone = !row.hasReg || row.trial || row.left == null ? 'none' : (row.owed > 0 || row.left === 0) ? 'lo' : row.left <= 2 ? 'mid' : 'hi';
    const sheet = `<div class="cv-dlg cv-dlg--sheet" role="dialog" aria-modal="true" aria-label="${esc(row.name)}">
      <div class="cv-dlg__head"><span class="cv-av cv-av--lg cv-av--${AV_TONES[rows.indexOf(row) % 4]}">${esc(initials(row.name))}</span>
        <div class="cv-dlg__t"><h3>${esc(row.name)}</h3><div class="cv-who__m">${row.status ? `<span class="cv-pill cv-pill--${row.trial ? 'free' : 'ok'}">${esc(row.status.label)}</span>` : ''}${row.manager ? `<span class="cv-pill cv-pill--tint">Manager: ${esc(row.manager)}</span>` : ''}${flagsOf(row, ctx).map(f => `<span class="cv-flag cv-flag--${f.c}">${esc(f.t)}</span>`).join('')}</div></div>
        <button type="button" class="icon-btn cd-x" data-cv-close aria-label="Închide">${ctx.h.icon('x', { size: 22 })}</button></div>
      <div class="cv-dlg__body">
        <div class="cv-minis">
          <div class="cv-mini cv-mini--${tone || 'none'}"><b>${row.att && row.att.rate != null ? row.att.rate + '%' : '-'}</b><span>Prezență</span><small>${row.att && row.att.marked ? row.att.present + ' din ' + row.att.marked + ' lecții' : ''}</small></div>
          <div class="cv-mini cv-mini--${tierGrade(row.avg) || 'none'}"><b>${row.avg != null ? num1(row.avg) : '-'}</b><span>Medie</span><small>${row.studentId ? '' : 'fără cont'}</small></div>
          <div class="cv-mini cv-mini--none"><b>${row.studentId ? row.hw + '/' + ctx.assignments.length : '-'}</b><span>Teme predate</span><small>${row.studentId ? plural(row.sm, 'simulare', 'simulări', true) : ''}</small></div>
          <div class="cv-mini cv-mini--${leftTone}"><b>${!row.hasReg ? '-' : row.trial ? 'Probă' : row.left == null ? '-' : row.owed > 0 ? '-' + row.owed : row.left}</b><span>Lecții rămase</span><small>${row.hasReg && row.sold != null && !row.trial ? esc(Math.round(row.sold) + ' lei în registru') : ''}</small></div>
        </div>
        ${row.hasReg ? `<h4 class="cv-dlg__h">${ico(ctx, 'lectie', 26)}<span>Lecții</span></h4>
          <div class="cv-dlg__list">${idxs.length ? idxs.map(i => { const l = lessons[i], m = row.marks[i]; return `<div class="cv-les cv-les--sm"><div class="cv-date"><b>${dayNum(l.iso)}</b><span>${monShort(l.iso)}</span></div><div class="cv-les__t"><div class="cv-les__topic${l.topic ? '' : ' is-empty'}">${l.topic ? esc(l.topic) : 'Tema nu e notată'}</div></div>${markChip(m)}</div>`; }).join('') : '<p class="cv-none">Nicio lecție notată încă.</p>'}</div>` : ''}
        <h4 class="cv-dlg__h">${ico(ctx, 'medie', 26)}<span>Note la teme și simulări</span></h4>
        <div class="cv-dlg__list">${notes.length ? notes.map(n => `<div class="cv-les cv-les--sm"><span class="cv-les__ico">${ico(ctx, n.type === 'simulare' ? 'simulari' : 'teme', 26)}</span><div class="cv-les__t"><div class="cv-les__topic">${esc(n.title)}</div><div class="cv-les__d">${esc(dateLong(n.iso))}</div></div>${n.status === 'graded' ? `<span class="cv-grade cv-grade--${tierGrade(n.grade) || 'none'}">${n.grade}</span>` : `<span class="cv-chip cv-chip--none">${n.status === 'none' ? (n.type === 'simulare' ? 'Neparticipat' : 'Nepredat') : (n.type === 'simulare' ? 'În lucru' : 'Predat, nenotat')}</span>`}</div>`).join('') : `<p class="cv-none">${row.studentId ? 'Nicio temă sau simulare încă.' : 'Elevul nu are cont legat, deci nu are note pe platformă.'}</p>`}</div>
      </div>
      <div class="cv-dlg__foot"><button type="button" class="cv-key" data-cv-close>Închide</button><button type="button" class="cv-key cv-key--go" data-cv-rep>${ico(ctx, 'raport', 22)}<span>Raport pentru acest elev</span></button></div>
    </div>`;
    showDlg(sheet, ov => ov.querySelector('[data-cv-rep]').addEventListener('click', () => openReport(ctx, rows, row.key)));
  }

  /* ---------- report ---------- */
  function reportInfo(ctx, row) {
    const notes = studentNotes(ctx, row);
    const graded = notes.filter(n => n.status === 'graded');
    const hwTotal = ctx.assignments.length, simTotal = ctx.sims.length;
    const lessons = ctx.reg ? ctx.reg.lessonList : [];
    const recent = row.hasReg ? lessons.map((l, i) => ({ iso: l.iso, topic: l.topic, mark: row.marks[i] })).slice(-6).reverse() : [];
    const obs = [];
    if (row.hasReg && row.enrolled) {
      if (row.absentLastTwo) obs.push('a lipsit la ultimele două lecții');
      if (row.att && row.att.rate != null && row.att.rate < 75) obs.push('prezența este sub 75%');
    }
    if (row.avg != null && row.avg < 5) obs.push('media notelor este sub 5');
    if (row.studentId && hwTotal && row.hw < hwTotal) obs.push(plural(hwTotal - row.hw, 'temă nepredată', 'teme nepredate', true));
    const good = row.att && row.att.rate != null && row.att.rate >= 90 && row.avg != null && row.avg >= 8;
    return { notes, graded, hwTotal, simTotal, recent, obs, good };
  }

  function reportText(ctx, row, audience, extra) {
    const inf = reportInfo(ctx, row);
    const today = new Date();
    const teacher = (window.BMAuth && BMAuth.displayName ? BMAuth.displayName() : '') || '';
    const L = [];
    L.push(`Raport de progres: ${row.name}`);
    L.push(`Grupa: ${ctx.classData.name || ''}${teacher ? '. Profesor: ' + teacher : ''}`);
    L.push(`Data: ${today.getDate()} ${MON_LONG[today.getMonth()]} ${today.getFullYear()}`);
    L.push('');
    if (row.hasReg && row.att) {
      if (row.att.marked) L.push(`Prezență: ${row.att.rate}% (${row.att.present} din ${row.att.marked} lecții). Absențe: ${row.att.absent}${row.att.motivated ? `, din care ${row.att.motivated} ${row.att.motivated === 1 ? 'motivată' : 'motivate'}` : ''}.`);
      else L.push('Prezență: nicio lecție notată încă.');
      if (inf.recent.length) L.push('Ultimele lecții: ' + inf.recent.map(r => `${dateShort(r.iso)} ${r.mark && MARK[r.mark] ? MARK_SHORT[r.mark].toLowerCase() : 'nenotat'}`).join('; ') + '.');
    }
    if (row.studentId) {
      L.push(`Note: ${row.avg != null ? 'media ' + num1(row.avg) + ' (' + plural(inf.graded.length, 'notă', 'note') + ')' : 'nicio notă încă'}. Teme predate: ${row.hw} din ${inf.hwTotal}. Simulări finalizate: ${row.sm} din ${inf.simTotal}.`);
    } else L.push('Note: elevul nu are cont pe platformă, deci nu sunt note din teme și simulări.');
    if (audience === 'manager' && row.hasReg) {
      if (row.trial) L.push('Statut: oră de probă.');
      else if (row.sold != null) L.push(`Sold în registru: ${Math.round(row.sold)} lei` + (row.owed > 0 ? ` (${plural(row.owed, 'lecție', 'lecții', true)} neachitate).` : row.left != null ? ` (${plural(row.left, 'lecție plătită', 'lecții plătite')} rămase).` : '.'));
    }
    if (inf.obs.length) { L.push(''); L.push('De urmărit: ' + inf.obs.join(', ') + '.'); }
    else if (inf.good) { L.push(''); L.push('Rezultate foarte bune, să continue așa.'); }
    if (extra) { L.push(''); L.push(extra); }
    return L.join('\n');
  }

  function pdfReport(ctx, row, text, audience) {
    const J = window.jspdf && window.jspdf.jsPDF;
    if (!J) { BM.toast('PDF-ul nu s-a putut încărca, verifică conexiunea și încearcă din nou.', 'error'); return; }
    const doc = new J({ unit: 'pt', format: 'a4' });
    const W = doc.internal.pageSize.getWidth(), M = 48;
    doc.setFillColor(63, 35, 110); doc.rect(0, 0, W, 86, 'F');
    doc.setFillColor(123, 180, 3); doc.rect(0, 86, W, 5, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(22); doc.text('Teorema', M, 42);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.text(audience === 'manager' ? 'Raport pentru manager' : 'Raport pentru părinte'.normalize('NFD').replace(/[̀-ͯ]/g, ''), M, 62);
    let y = 128;
    const lines = deacc(text).split('\n');
    lines.forEach((ln, i) => {
      if (i === 0) { doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.setTextColor(30, 22, 49); }
      else { doc.setFont('helvetica', 'normal'); doc.setFontSize(11.5); doc.setTextColor(60, 52, 80); }
      const wrapped = ln ? doc.splitTextToSize(ln, W - M * 2) : [''];
      wrapped.forEach(w => { if (y > 780) { doc.addPage(); y = 60; } doc.text(w, M, y); y += i === 0 ? 24 : 17; });
      if (!ln) y += 4;
    });
    const inf = reportInfo(ctx, row);
    if (inf.recent.length && doc.autoTable) {
      y += 10;
      doc.autoTable({ startY: y, margin: { left: M, right: M }, head: [['Data', 'Tema lecției', 'Prezența']],
        body: inf.recent.map(r => [dateShort(r.iso), deacc(r.topic || '-'), r.mark && MARK[r.mark] ? deacc(MARK[r.mark].label) : 'nenotat']),
        styles: { fontSize: 10, cellPadding: 6, textColor: [30, 22, 49] }, headStyles: { fillColor: [63, 35, 110], textColor: 255 }, alternateRowStyles: { fillColor: [245, 243, 250] } });
    }
    doc.save(deacc(`Raport ${row.name} ${new Date().toLocaleDateString('ro-RO')}`).replace(/[\\/:*?"<>|]/g, '') + '.pdf');
  }

  function copyText(t) {
    const done = () => BM.toast('Raportul a fost copiat.', 'success');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done));
    else fallbackCopy(t, done);
  }
  function fallbackCopy(t, done) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { BM.toast('Nu s-a putut copia, selectează textul și copiază-l de mână.', 'error'); }
    ta.remove();
  }

  /* The student picker of the report: our own list (the phone's native one looked foreign here).
     A button and a listbox; arrows, Home, End, Enter, Escape and Tab work like in a native select. */
  const pickFace = (r, i) => `<span class="cv-av cv-av--sm cv-av--${AV_TONES[i % 4]}">${esc(initials(r.name))}</span><span class="cv-dd__n">${esc(r.name)}${r.loose ? '<small>cont nelegat de registru</small>' : ''}</span>`;
  function pickHTML(id, labId, list, cur) {
    const at = list.indexOf(cur);
    return `<div class="cv-dd">
      <button type="button" class="cv-dd__btn" id="${id}" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}List" aria-labelledby="${labId} ${id}"><span class="cv-dd__v">${pickFace(cur, at)}</span><i class="cv-dd__ar" aria-hidden="true"></i></button>
      <ul class="cv-dd__list" id="${id}List" role="listbox" aria-labelledby="${labId}" hidden>${list.map((r, i) => `<li class="cv-dd__o" id="${id}O${i}" role="option" data-i="${i}" aria-selected="${r === cur}">${pickFace(r, i)}</li>`).join('')}</ul>
    </div>`;
  }
  function bindPick(dd, list, onPick) {
    const btn = dd.querySelector('.cv-dd__btn'), ul = dd.querySelector('.cv-dd__list'), opts = [...ul.children];
    let at = Math.max(0, opts.findIndex(o => o.getAttribute('aria-selected') === 'true')), hot = at;
    const isOpen = () => dd.classList.contains('is-open');
    const mark = i => {
      hot = Math.max(0, Math.min(opts.length - 1, i));
      opts.forEach((o, k) => o.classList.toggle('is-hot', k === hot));
      btn.setAttribute('aria-activedescendant', opts[hot].id);
      const o = opts[hot];
      if (o.offsetTop < ul.scrollTop) ul.scrollTop = o.offsetTop - 6;
      else if (o.offsetTop + o.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = o.offsetTop + o.offsetHeight - ul.clientHeight + 6;
    };
    const outside = e => { if (!dd.isConnected || !dd.contains(e.target)) close(); };
    const open = () => { ul.hidden = false; dd.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); mark(at); document.addEventListener('pointerdown', outside, true); };
    function close() { ul.hidden = true; dd.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant'); document.removeEventListener('pointerdown', outside, true); }
    const pick = i => {
      const changed = i !== at;
      at = i;
      opts.forEach((o, k) => o.setAttribute('aria-selected', k === at));
      dd.querySelector('.cv-dd__v').innerHTML = pickFace(list[at], at);
      close();
      if (changed) onPick(list[at]);
    };
    btn.addEventListener('click', () => (isOpen() ? close() : open()));
    ul.addEventListener('click', e => { const o = e.target.closest('.cv-dd__o'); if (o) { pick(+o.dataset.i); btn.focus(); } });
    ul.addEventListener('pointermove', e => { const o = e.target.closest('.cv-dd__o'); if (o && e.pointerType === 'mouse' && +o.dataset.i !== hot) mark(+o.dataset.i); });
    btn.addEventListener('keydown', e => {
      const k = e.key;
      if (!isOpen()) { if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); open(); } return; }
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (k === 'Tab') close();
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); pick(hot); }
      else if (k === 'ArrowDown') { e.preventDefault(); mark(hot + 1); }
      else if (k === 'ArrowUp') { e.preventDefault(); mark(hot - 1); }
      else if (k === 'Home') { e.preventDefault(); mark(0); }
      else if (k === 'End') { e.preventDefault(); mark(opts.length - 1); }
    });
  }

  function openReport(ctx, rows, key) {
    const list = rows.filter(r => r.enrolled).sort((a, b) => a.name.localeCompare(b.name, 'ro'));
    if (!list.length) return;
    let cur = list.find(r => r.key === key) || list[0], aud = 'parinte', edited = false;
    const html = `<div class="cv-dlg cv-dlg--report" role="dialog" aria-modal="true" aria-label="Raport">
      <div class="cv-dlg__head"><span class="cv-dlg__ico">${ico(ctx, 'raport', 44)}</span>
        <div class="cv-dlg__t"><h3>Raport pentru un elev</h3><p class="cv-dlg__p">Alegi elevul și cui îi scrii. Textul se poate edita înainte să-l copiezi sau să-l descarci.</p></div>
        <button type="button" class="icon-btn cd-x" data-cv-close aria-label="Închide">${ctx.h.icon('x', { size: 22 })}</button></div>
      <div class="cv-dlg__body">
        <div class="cv-lab" id="cvRepStudentLab">Elev</div>
        ${pickHTML('cvRepStudent', 'cvRepStudentLab', list, cur)}
        <div class="cv-lab">Pentru</div>
        <div class="cv-aud" role="group"><button type="button" class="cv-audk is-on" data-aud="parinte">Părinte</button><button type="button" class="cv-audk" data-aud="manager">Manager</button></div>
        <label class="cv-lab" for="cvRepText">Text</label>
        <textarea id="cvRepText" class="cv-ta" rows="13"></textarea>
        <label class="cv-lab" for="cvRepNote">Mesajul tău în plus (opțional)</label>
        <input id="cvRepNote" class="cv-in" type="text" maxlength="300" placeholder="Ex: Recomand câteva exerciții în plus la fracții.">
      </div>
      <div class="cv-dlg__foot"><button type="button" class="cv-key" data-cv-pdf>${ico(ctx, 'tip-pdf', 22)}<span>Descarcă PDF</span></button><button type="button" class="cv-key cv-key--go" data-cv-copy><span>Copiază textul</span></button></div>
    </div>`;
    showDlg(html, ov => {
      const ta = ov.querySelector('#cvRepText'), note = ov.querySelector('#cvRepNote');
      const fill = () => { ta.value = reportText(ctx, cur, aud, note.value.trim()); edited = false; };
      fill();
      ta.addEventListener('input', () => { edited = true; });
      bindPick(ov.querySelector('#cvRepStudent').closest('.cv-dd'), list, r => { cur = r; fill(); });
      note.addEventListener('input', () => { if (!edited) fill(); });
      ov.querySelectorAll('[data-aud]').forEach(b => b.addEventListener('click', () => { aud = b.dataset.aud; ov.querySelectorAll('[data-aud]').forEach(x => x.classList.toggle('is-on', x === b)); fill(); }));
      ov.querySelector('[data-cv-copy]').addEventListener('click', () => copyText(ta.value));
      ov.querySelector('[data-cv-pdf]').addEventListener('click', () => pdfReport(ctx, cur, ta.value, aud));
    });
  }

  /* ============================================================
     Mount, redraw, and keeping up with the register
     ============================================================ */
  function stopWatch() { if (watchTimer) { clearInterval(watchTimer); watchTimer = null; } }
  function startWatch(ctx) {
    stopWatch();
    const sig = async () => {
      try {
        if (ctx.isTeacher) return ctx.classData.reg_group_id && window.ClassRegistryView ? await window.ClassRegistryView.stamp(BMAuth.supabase, ctx.classData.reg_group_id) : null;
        const { data, error } = await BMAuth.supabase.rpc('student_my_register', { p_class: ctx.classData.id });
        return error ? null : JSON.stringify(data);
      } catch (e) { return null; }
    };
    let last = null;
    sig().then(s => { last = s; });
    watchTimer = setInterval(async () => {
      if (document.hidden) return;
      if (!document.getElementById('cvRoot')) { stopWatch(); return; }
      if (document.querySelector('.cv-ov')) return;                       // do not redraw under an open dialog
      const s = await sig();
      if (s && last && s !== last) { last = s; if (ctx.reload) ctx.reload(); } else if (s) last = s;
    }, 20000);
  }

  function rerender(ctx) {
    const box = ST.root;
    if (!box) return;
    const y = window.scrollY;
    box.innerHTML = ctx.isTeacher ? teacherHTML(ctx) : studentHTML(ctx);
    ctx.isTeacher ? wireTeacher(box, ctx) : wireStudent(box, ctx);
    window.scrollTo(0, y);
  }

  function mount(container, ctx) {
    ST.root = container;
    container.innerHTML = ctx.isTeacher ? teacherHTML(ctx) : studentHTML(ctx);
    ctx.isTeacher ? wireTeacher(container, ctx) : wireStudent(container, ctx);
    startWatch(ctx);
  }

  window.CatalogView = { mount, stop: stopWatch, _reportText: reportText, _attFrom: attFrom };
})();

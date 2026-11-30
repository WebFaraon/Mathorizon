/* ============================================================
   Mathorizon admin console: demo data
   ============================================================
   A deterministic, generated dataset for the admin console while the
   real data (groups, rooms, managers, balances) does not exist in
   Supabase yet. Same seed, same data on every load. Nothing here is
   written to the database: changes the admin makes in demo mode
   (moving a group to another room or hour, changing a status) are kept
   in localStorage under STORE_KEY and can be reset.

   window.AdminData = {
     DAYS, HOURS, PROJECTS, SUBJECTS, GRADES, GROUP_STATUS, STUDENT_STATUS,
     rooms, teachers, managers, groups, students,
     group(id), teacher(id), manager(id), room(id), studentsOf(groupId),
     freeSeats(g), conflicts(day), move(groupId, patch), setStatus(...),
     setAvailability(teacherId, availability), setTeach(teacherId, rows),
     transfer(studentIds, toGroupId), undoTransfer(ids), statusIn(student, groupId),
     stint(student, groupId), baseMembers(groupId), transferCandidates(studentIds),
     comments(), addComment({ k, g, by, role, t }), deleteComments(ids), statusLog(studentId),
     enrolCandidates(query), newGroupOptions(query), freeRoom(days, start, duration), enrolStudent(data), undoEnrol(result),
     resetTeacher(id), teacherEdited(id), base(groupId),
     reset(), onChange(fn)
   }

   js/admin/registru-data.js adds the teacher register ledger on top of this
   (ledger, teacherBook, ...) and makes student balances and presence come
   from it. The register page (registru.html) edits availability and the
   teaching table through setAvailability / setTeach; another tab picks the
   change up through the 'storage' event.
   ============================================================ */
(function () {
  'use strict';

  const STORE_KEY = 'bm_admin_demo_v1';

  /* ---- deterministic random (mulberry32) ---- */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const R = rng(20261002);
  const pick = arr => arr[Math.floor(R() * arr.length)];
  const int = (a, b) => a + Math.floor(R() * (b - a + 1));
  function weighted(pairs) {
    const total = pairs.reduce((t, p) => t + p[1], 0);
    let x = R() * total;
    for (const [v, w] of pairs) { if ((x -= w) < 0) return v; }
    return pairs[pairs.length - 1][0];
  }

  /* ---- vocabularies ---- */
  const DAYS = [
    { id: 1, name: 'Luni', short: 'Lun' }, { id: 2, name: 'Marți', short: 'Mar' },
    { id: 3, name: 'Miercuri', short: 'Mie' }, { id: 4, name: 'Joi', short: 'Joi' },
    { id: 5, name: 'Vineri', short: 'Vin' }, { id: 6, name: 'Sâmbătă', short: 'Sâm' },
    { id: 7, name: 'Duminică', short: 'Dum' }
  ];
  const HOURS = Array.from({ length: 13 }, (_, i) => 8 + i); // 08:00 .. 20:00 starts

  const PROJECTS = [
    { id: 'exo', name: 'Teorema Offline', short: 'Teorema Offline', mode: 'offline' },
    { id: 'exn', name: 'Teorema Online', short: 'Teorema Online', mode: 'online' }
  ];

  const SUBJECTS = ['Matematica', 'L.română', 'Fizica', 'Istoria', 'Chimie', 'Biologie', 'Engleza', 'Geografie'];
  const GRADES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const LADDER = ['4-5', '5-6', '6-7', '7-8', '8-9', '9-10'];                  // the levels of the ladder (demo groups use only these)
  const LEVELS = ['Repetat', ...LADDER];                                         // every level the registers have (their list in CONFIGURARI): "Repetat" is a group of its own, not a step of the ladder

  const GROUP_STATUS = [
    { id: 'activ', name: 'Activ' },
    { id: 'completare', name: 'Se completează' },
    { id: 'starteaza', name: 'Startează' },                  // enough students: the next lesson is the trial lesson (the platform sets it by itself)
    { id: 'inlocuire', name: 'Înlocuire' },
    { id: 'inactiv', name: 'Inactiv' }
  ];
  const STUDENT_STATUS = [
    { id: 'activ', name: 'Activ' },
    { id: 'proba', name: 'Oră de probă' },
    { id: 'proba_ok', name: 'Probă confirmată' },
    { id: 'instabil', name: 'Instabil' },
    { id: 'inlocuire', name: 'Înlocuire' },
    { id: 'transferat', name: 'Transferat' },
    { id: 'inactiv', name: 'Inactiv' }
  ];

  const FIRST_M = ['Victor', 'Nichita', 'Aurelian', 'Dragoș', 'Gabriel', 'Nicolae', 'Octavian', 'Alexandru', 'Bogdan', 'Grigore', 'Maxim', 'Ilie', 'Vlad', 'Andrei', 'Mihai', 'Cristian', 'Dumitru', 'Ion', 'Sergiu', 'Radu', 'Damian', 'Ciprian', 'Marcel', 'Petru', 'Tudor', 'Daniel', 'Artur', 'Eugen'];
  const FIRST_F = ['Diana', 'Iana', 'Irina', 'Viorica', 'Doina', 'Amelia', 'Elena', 'Victorina', 'Natalia', 'Cristina', 'Ariadna', 'Valeria', 'Victoria', 'Lenara', 'Romina', 'Ana', 'Maria', 'Alina', 'Corina', 'Tatiana', 'Mihaela', 'Daniela', 'Ecaterina', 'Olga', 'Sanda', 'Ludmila', 'Carolina', 'Adelina'];
  const LAST = ['Sîrbu', 'Suhina', 'Zinenco', 'Tihon', 'Bivol', 'Dementieva', 'Matvei', 'Rîbca', 'Pîrțac', 'Pîrpît', 'Jalenco', 'Motruc', 'Adam', 'Sula', 'Cuzeac', 'Cernatîschi', 'Grebincea', 'Harabari', 'Mirza', 'Trohin', 'Rotari', 'Melnicov', 'Luchian', 'Moșneaga', 'Pănuță', 'Moiseenco', 'Buzu', 'Marcu', 'Ursuleac', 'Ciumac', 'Cerchez', 'Pricinoc', 'Chitic', 'Lipovan', 'Albot', 'Ceban', 'Rusu', 'Popa', 'Lungu', 'Munteanu', 'Țurcanu', 'Cojocaru', 'Guțu', 'Bălan', 'Ungureanu', 'Gîrlea', 'Botnari', 'Zaharia', 'Plămădeală', 'Croitoru', 'Vrabie', 'Negru', 'Lupașcu', 'Spînu', 'Postică', 'Cebotari', 'Rață', 'Melnic', 'Nistor', 'Grosu'];

  const person = () => {
    const f = R() < 0.5;
    return { first: pick(f ? FIRST_F : FIRST_M), last: pick(LAST) };
  };
  const phone = () => '+373' + pick(['6', '7']) + String(int(0, 9)) + String(int(100000, 999999));

  /* ---- rooms (offline only) ---- */
  const rooms = [11, 12, 13, 14, 15, 16, 17, 18].map(n => ({
    id: 'c' + n, num: n, name: 'Cabinet ' + n, floor: n < 15 ? 1 : 2, seats: n === 17 ? 10 : n % 2 ? 8 : 6
  }));

  /* ---- managers ---- */
  const managers = [
    ['Cristina', 'Cerchez'], ['Ariadna', 'Pricinoc'], ['Octavian', 'Chitic'],
    ['Alexandru', 'Lipovan'], ['Olga', 'Ceban'], ['Radu', 'Botnari']
  ].map(([first, last], i) => ({ id: 'm' + (i + 1), name: `${first} ${last}`, short: first, tone: i }));

  /* ---- teachers ---- */
  const teacherSpecs = [
    ['Victor', 'Sîrbu', ['Matematica'], ['exo', 'exn']], ['Nichita', 'Suhina', ['Matematica', 'Fizica'], ['exo']],
    ['Victor', 'Zinenco', ['Fizica'], ['exo', 'exn']], ['Aurelian', 'Tihon', ['Matematica'], ['exo', 'exn']],
    ['Dragoș', 'Bivol', ['Matematica'], ['exo', 'exn']], ['Diana', 'Dementieva', ['L.română'], ['exo', 'exn']],
    ['Iana', 'Matvei', ['Matematica'], ['exo', 'exn']], ['Gabriel', 'Rîbca', ['Matematica'], ['exo']],
    ['Nicolae', 'Sîrbu', ['Matematica'], ['exo', 'exn']], ['Victor', 'Pîrțac', ['Fizica'], ['exo']],
    ['Viorica', 'Pîrpît', ['Matematica'], ['exn']], ['Irina', 'Jalenco', ['Matematica'], ['exn']],
    ['Doina', 'Motruc', ['Matematica'], ['exn']], ['Amelia', 'Adam', ['Istoria'], ['exn', 'exo']],
    ['Vlad', 'Sula', ['Matematica'], ['exo', 'exn']], ['Maxim', 'Cuzeac', ['Matematica'], ['exn']],
    ['Ilie', 'Cernatîschi', ['Matematica'], ['exn']], ['Elena', 'Grebincea', ['Matematica'], ['exn']],
    ['Victorina', 'Harabari', ['Matematica'], ['exn', 'exo']], ['Ana', 'Rusu', ['L.română'], ['exo', 'exn']],
    ['Maria', 'Popa', ['Chimie'], ['exo', 'exn']], ['Corina', 'Lungu', ['Biologie'], ['exo', 'exn']],
    ['Tatiana', 'Munteanu', ['Engleza'], ['exn', 'exo']], ['Sergiu', 'Țurcanu', ['Geografie', 'Istoria'], ['exo']],
    ['Mihaela', 'Cojocaru', ['L.română'], ['exn', 'exo']], ['Petru', 'Guțu', ['Fizica', 'Matematica'], ['exn', 'exo']],
    ['Carolina', 'Bălan', ['Engleza'], ['exo', 'exn']], ['Tudor', 'Ungureanu', ['Chimie', 'Biologie'], ['exo']]
  ];
  const teachers = teacherSpecs.map(([first, last, subjects, projects], i) => {
    // Weekly availability: per day a list of [startHour, endHour) windows.
    const availability = {};
    DAYS.forEach(d => {
      const weekend = d.id >= 6;
      if (R() < (weekend ? 0.45 : 0.18)) { availability[d.id] = []; return; }
      const a = weekend ? int(8, 10) : pick([8, 9, 13, 14, 15]);
      const b = Math.min(21, a + (weekend ? int(5, 9) : int(4, 7)));
      availability[d.id] = [[a, b]];
    });
    return { id: 't' + (i + 1), first, last, name: `${last} ${first}`, subjects, projects, phone: phone(), availability };
  });

  /* ---- groups ---- */
  const DAY_PATTERNS = [[1, 3], [2, 4], [3, 5], [1, 4], [2, 5], [6, 7], [1], [2], [3], [4], [5], [6], [7], [6], [7]];
  /* The demo's "today" is a fixed day, not the device's clock: lessons, balances and payments are generated
     up to it, so every device, in every time zone and on every day shows exactly the same data (and the
     shared edits in Supabase stay attached to the lessons they were made on). To move the demo forward,
     change this date and press "Resetează" in the console once. */
  const DEMO_DAY = [2026, 10, 5];
  const today = new Date(DEMO_DAY[0], DEMO_DAY[1] - 1, DEMO_DAY[2]);   // local midnight of that calendar day
  // Local calendar date (toISOString would shift it to UTC, a day back here).
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

  const groups = [];
  const teacherBusy = {};
  const N_GROUPS = 196;
  for (let i = 0; i < N_GROUPS; i++) {
    const project = weighted([['exo', 46], ['exn', 54]]);
    const subject = weighted([['Matematica', 52], ['L.română', 14], ['Fizica', 9], ['Istoria', 6], ['Chimie', 5], ['Biologie', 5], ['Engleza', 6], ['Geografie', 3]]);
    const pool = teachers.filter(t => t.subjects.includes(subject) && t.projects.includes(project));
    const teacher = pick(pool.length ? pool : teachers.filter(t => t.subjects.includes(subject)));
    const grade = weighted([['II', 2], ['III', 2], ['IV', 3], ['V', 6], ['VI', 8], ['VII', 9], ['VIII', 10], ['IX', 22], ['X', 7], ['XI', 8], ['XII', 23]]);
    const gi = GRADES.indexOf(grade);
    const size = weighted([[6, 34], [3, 24], [4, 12], [5, 10], [2, 12], [1, 8]]);
    const regime = R() < 0.14 ? 'vara' : 'normal';
    let status = weighted([['activ', 46], ['completare', 20], ['inlocuire', 16], ['inactiv', 18]]);
    const duration = weighted([[1, 58], [2, 42]]);
    // A slot inside the teacher's availability where the teacher is still
    // free; a few groups (every 41st) skip the check so the console has a
    // teacher clash to show.
    let days, start, tries = 0;
    do {
      days = pick(DAY_PATTERNS);
      const win = (teacher.availability[days[0]] || [])[0];
      start = win ? int(win[0], Math.max(win[0], win[1] - duration)) : int(9, 19);
      start = Math.min(start, 21 - duration);
      tries++;
    } while (tries < 12 && i % 31 !== 7 && days.some(d => { for (let h = start; h < start + duration; h++) if (teacherBusy[`${teacher.id}|${d}|${h}`]) return true; return false; }));
    if (status !== 'inactiv') days.forEach(d => { for (let h = start; h < start + duration; h++) teacherBusy[`${teacher.id}|${d}|${h}`] = true; });
    const startDate = status === 'completare' && R() < 0.35 ? iso(addDays(today, int(1, 9))) : iso(addDays(today, -int(14, 300)));
    groups.push({
      id: 'g' + String(i + 1).padStart(3, '0'),
      project, regime, subject, grade,
      profile: gi >= 9 ? (R() < 0.62 ? 'Real' : 'Uman') : null,
      level: pick(LADDER),
      size, status, teacher: teacher.id,
      days: days.slice(), start, duration,
      room: null,
      startDate,
      createdAt: iso(addDays(today, -int(20, 400)))
    });
  }

  /* The slot above was picked from the availability of the group's first day
     only. Widen each teacher's availability so every lesson sits inside it, on
     every day it is held (lessons stay where they are; the schedule follows). */
  groups.forEach(g => {
    const t = teachers.find(x => x.id === g.teacher);
    g.days.forEach(d => {
      const have = t.availability[d] || [];
      if (have.some(([a, b]) => g.start >= a && g.start + g.duration <= b)) return; // already inside
      // not covered yet: open a realistic block around the lesson, not just its own hour
      const wins = have.concat([[Math.max(8, g.start - 2), Math.min(21, g.start + g.duration + 2)]]).sort((a, b) => a[0] - b[0]);
      const merged = [];
      wins.forEach(w => {
        const last = merged[merged.length - 1];
        if (last && w[0] <= last[1] + 1) last[1] = Math.max(last[1], w[1]); // overlapping, adjacent or one hour apart
        else merged.push([w[0], w[1]]);
      });
      t.availability[d] = merged;
    });
  });

  /* Offline groups get a room: the first free one at their hours, so the
     plan starts mostly clean; a handful are then placed on purpose in a
     busy room so the console has real conflicts to show. */
  const busy = {}; // `${day}|${room}|${hour}` -> groupId
  const slotKeys = (g, room) => {
    const out = [];
    g.days.forEach(d => { for (let h = g.start; h < g.start + g.duration; h++) out.push(`${d}|${room}|${h}`); });
    return out;
  };
  groups.filter(g => g.project === 'exo').forEach((g, i) => {
    // A shuffle that draws a fixed number of random numbers. (This used to be sort(() => R() - 0.5): how many
    // times a browser calls the comparator depends on its sort algorithm, so two devices got different students.)
    const order = rooms.map(r => r.id);
    for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); const t = order[k]; order[k] = order[j]; order[j] = t; }
    let room = order.find(r => slotKeys(g, r).every(k => !busy[k]));
    if (!room || i % 14 === 5) room = order.find(r => slotKeys(g, r).some(k => busy[k])) || order[0];
    g.room = room;
    slotKeys(g, room).forEach(k => { busy[k] = busy[k] || g.id; });
  });

  /* ---- students ---- */
  const students = [];
  let sid = 0;
  function makeStudent(group, forcedStatus) {
    const p = person();
    const status = forcedStatus || weighted([['activ', 46], ['proba', 6], ['proba_ok', 3], ['instabil', 5], ['inlocuire', 8], ['transferat', 10], ['inactiv', 22]]);
    const pres = Array.from({ length: 3 }, () => weighted(status === 'activ' ? [['p', 80], ['a', 8], ['m', 12]] : [['p', 35], ['a', 35], ['m', 30]]));
    const debt = status === 'activ' ? weighted([[0, 50], [1, 50]]) : 1;
    const balance = debt ? -int(150, 3400) : int(0, 900);
    sid++;
    return {
      id: 's' + String(sid).padStart(4, '0'),
      first: p.first, last: p.last, name: `${p.last} ${p.first}`,
      phone: phone(),
      status,
      manager: pick(managers).id,
      balance,
      presence: pres,
      level: pick(LADDER),
      group: group ? group.id : null,
      joinedAt: iso(addDays(today, -int(3, 380)))
    };
  }
  groups.forEach(g => {
    let n;
    if (g.status === 'inactiv') n = int(0, Math.min(2, g.size));
    else if (g.status === 'completare') n = int(0, Math.max(0, g.size - 1));
    else if (g.status === 'inlocuire') n = int(0, g.size);
    else n = Math.max(1, g.size - weighted([[0, 50], [1, 28], [2, 14], [3, 8]]));
    for (let k = 0; k < n; k++) {
      const st = g.status === 'inactiv' ? 'inactiv' : (g.status === 'activ' ? weighted([['activ', 78], ['proba', 8], ['proba_ok', 4], ['instabil', 6], ['inlocuire', 4]]) : null);
      students.push(makeStudent(g, st));
    }
  });
  for (let k = 0; k < 140; k++) students.push(makeStudent(null, weighted([['inactiv', 60], ['transferat', 30], ['proba', 10]])));

  /* ---- indexes ---- */
  const byId = list => Object.fromEntries(list.map(x => [x.id, x]));
  const idx = { teachers: byId(teachers), managers: byId(managers), rooms: byId(rooms), groups: byId(groups) };
  const studentsByGroup = {};
  students.forEach(s => { if (s.group) (studentsByGroup[s.group] = studentsByGroup[s.group] || []).push(s); });

  /* ---- what each teacher teaches, per grade (the "Detalii profesor" table of the register) ----
     Own random stream, drawn after everything above, so the data above stays exactly as it was. */
  const R2 = rng(20261004);
  teachers.forEach(t => {
    t.teach = t.subjects.map(subject => {
      const own = groups.filter(g => g.teacher === t.id && g.subject === subject).map(g => GRADES.indexOf(g.grade));
      const set = new Set(own);
      const lo = own.length ? Math.min(...own) : 4, hi = own.length ? Math.max(...own) : 8;
      for (let i = lo; i <= hi; i++) if (R2() < 0.8) set.add(i);
      if (lo > 0 && R2() < 0.5) set.add(lo - 1);
      if (hi < 11 && R2() < 0.5) set.add(hi + 1);
      return { subject, grades: Array.from(set).sort((a, b) => a - b).map(i => GRADES[i]) };
    });
  });
  const subjectsOf = t => {
    const out = [];
    t.teach.forEach(r => { if (!out.includes(r.subject)) out.push(r.subject); });
    groups.forEach(g => { if (g.teacher === t.id && !out.includes(g.subject)) out.push(g.subject); });
    return out;
  };

  /* ---- local edits (demo only) ---- */
  const clone = o => JSON.parse(JSON.stringify(o));
  const BASE = clone(groups.map(g => ({ id: g.id, days: g.days, start: g.start, duration: g.duration, room: g.room, status: g.status, subject: g.subject, grade: g.grade, level: g.level, profile: g.profile, size: g.size })));
  const BASE_S = Object.fromEntries(students.map(s => [s.id, { status: s.status, manager: s.manager, group: s.group }]));
  const baseBy = {};      // the people each group started with (a transfer never changes it)
  students.forEach(s => { if (s.group) (baseBy[s.group] = baseBy[s.group] || []).push(s); });
  let moves = {};         // student id -> his transfers, oldest first (rebuilt from edits.transfers)
  /* A few demo students already have a past in several groups (a transfer, two transfers, a transfer and then inactive),
     so the journey of a student has something to show from the first day. They are part of the data, not of the edits:
     "Resetează" does not remove them. Filled at the end of this file (buildSeeds). */
  const SEED = { transfers: {}, history: {}, students: {} };
  let BASE_NS = students.length, BASE_NG = groups.length;   // what the generator made; enrolment adds after these
  const dynS = {}, dynG = {};                                   // enrolled students / created groups keep their object between rebuilds
  const idxS = Object.fromEntries(students.map(s => [s.id, s]));
  const BASE_T = clone(teachers.map(t => ({ id: t.id, availability: t.availability, teach: t.teach })));
  const baseG = Object.fromEntries(BASE.map(b => [b.id, b]));
  let edits = {};
  try { edits = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { edits = {}; }
  function applyEdits() {
    BASE.forEach(b => Object.assign(idx.groups[b.id], { days: b.days.slice(), start: b.start, duration: b.duration, room: b.room, status: b.status, subject: b.subject, grade: b.grade, level: b.level, profile: b.profile, size: b.size }));
    applyEnrol();
    Object.entries(edits.groups || {}).forEach(([id, patch]) => { if (idx.groups[id]) Object.assign(idx.groups[id], patch); });
    Object.entries(BASE_S).forEach(([id, b]) => { idxS[id].status = b.status; idxS[id].manager = b.manager; idxS[id].group = b.group; });
    Object.entries(SEED.students).forEach(([id, patch]) => { if (idxS[id]) Object.assign(idxS[id], patch); });
    Object.entries(edits.students || {}).forEach(([id, patch]) => { if (idxS[id]) Object.assign(idxS[id], patch); });
    applyTransfers();
    BASE_T.forEach(b => {
      const t = idx.teachers[b.id], e = (edits.teachers || {})[b.id] || {};
      t.availability = clone(e.availability || b.availability);
      t.teach = clone(e.teach || b.teach);
      t.subjects = subjectsOf(t);
    });
  }
  /* A transfer moves a person to another group: s.group is the group he is in now. The group he left keeps him
     (status Transferat there, his marks and money stay), so nothing of his history is lost. */
  /* Students enrolled and groups created at the enrolment desk (edits.newStudents / edits.newGroups): appended after
     the generated ones, rebuilt from the edits every time, with the same object kept for the same id. */
  function applyEnrol() {
    const ordered = o => Object.entries(o || {}).sort((a, b) => (a[1].at || 0) - (b[1].at || 0) || a[0].localeCompare(b[0]));
    groups.length = BASE_NG;
    Object.keys(dynG).forEach(id => { if (!(edits.newGroups || {})[id]) { delete idx.groups[id]; delete dynG[id]; } });
    ordered(edits.newGroups).forEach(([id, d]) => {
      const g = dynG[id] = dynG[id] || {};
      Object.assign(g, d, { id, days: d.days.slice() });
      idx.groups[id] = g; groups.push(g);
    });
    students.length = BASE_NS;
    Object.keys(dynS).forEach(id => { if (!(edits.newStudents || {})[id]) { delete idxS[id]; delete dynS[id]; } });
    ordered(edits.newStudents).forEach(([id, d]) => {
      const s = dynS[id] = dynS[id] || {};
      Object.assign(s, { id, first: d.first, last: d.last, name: `${d.last} ${d.first}`, phone: d.phone, studentPhone: d.studentPhone || '', status: d.status || 'proba', manager: d.manager, balance: 0, presence: [], level: d.level, group: d.group, origin: d.group, joinedAt: d.joinedAt, isNew: true, by: d.by || null }, { _p0: [] });
      idxS[id] = s; students.push(s);
    });
    teachers.forEach(t => { t.subjects = subjectsOf(t); });
  }
  function applyTransfers() {
    moves = {};
    const list = Object.entries(Object.assign({}, SEED.transfers, edits.transfers || {})).map(([id, t]) => Object.assign({ id }, t))
      .filter(t => idxS[t.s] && idx.groups[t.to]).sort((a, b) => (a.at || 0) - (b.at || 0) || a.id.localeCompare(b.id));
    Object.keys(studentsByGroup).forEach(k => { delete studentsByGroup[k]; });
    Object.keys(baseBy).forEach(k => { studentsByGroup[k] = baseBy[k].slice(); });
    students.slice(BASE_NS).forEach(s => { s.group = s.origin; (studentsByGroup[s.origin] = studentsByGroup[s.origin] || []).push(s); });
    list.forEach(t => {
      const s = idxS[t.s];
      (moves[t.s] = moves[t.s] || []).push(t);
      s.group = t.to;
      const arr = studentsByGroup[t.to] = studentsByGroup[t.to] || [];
      if (!arr.includes(s)) arr.push(s);
    });
  }
  applyEdits();
  const listeners = new Set();
  const saveHooks = [];
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(edits)); } catch (e) { /* private mode */ }
    listeners.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
    saveHooks.forEach(fn => { try { fn(edits); } catch (e) { console.error(e); } });   // js/admin/demo-sync.js sends the changes to Supabase
  }
  /* Edits that arrive from another device (Realtime): applied at once, announced after a short pause so a burst
     of them (a reset on the other side) redraws the views once. */
  let extT = 0;
  function replaceEdits(next) {
    if (registry) return;                    // the registers are the source: another device's demo edits do not apply
    edits = next || {};
    applyEdits();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(edits)); } catch (e) { /* private mode */ }
    clearTimeout(extT);
    extT = setTimeout(() => {
      listeners.forEach(fn => { try { fn(); } catch (err) { console.error(err); } });
      document.dispatchEvent(new CustomEvent('bm:demo-external'));
    }, 60);
  }
  // The register (registru.html) edits the same store from another tab: pick its changes up live.
  window.addEventListener('storage', e => {
    if (e.key !== STORE_KEY || registry) return;
    try { edits = JSON.parse(e.newValue || '{}') || {}; } catch (err) { edits = {}; }
    applyEdits();
    listeners.forEach(fn => { try { fn(); } catch (err) { console.error(err); } });
    document.dispatchEvent(new CustomEvent('bm:demo-external'));
  });

  /* ---- helpers ---- */
  const enrolled = g => (studentsByGroup[g.id] || []).filter(s => s.group === g.id && !['inactiv', 'transferat'].includes(s.status));
  /* the status a person has in one group: in the group he left it is always Transferat */
  const statusIn = (s, gid) => (s.group === gid ? s.status : 'transferat');
  /* when a person joined a group and when he left it (ISO dates, null if not by a transfer) */
  function stint(s, gid) {
    const list = moves[s.id] || [];
    const into = list.filter(t => t.to === gid).pop(), out = list.filter(t => t.from === gid).pop();
    const gone = s.group !== gid && !!out;
    // a student enrolled here (not by a transfer) joined on his enrolment day: the lessons before it stay closed for him
    const born = !into && s.isNew && s.origin === gid;
    return { join: into ? into.iso : born ? s.joinedAt : null, leave: gone ? out.iso : null, from: into ? into.from : null, to: gone ? out.to : null, finIn: (into && into.fin) || null, finOut: (gone && out && out.fin) || null, inEntry: into || null, outEntry: gone ? out : null };
  }
  const freeSeats = g => Math.max(0, g.size - enrolled(g).length);

  // Overlaps for one day: the same room or the same teacher twice in an hour.
  function conflicts(day) {
    const room = {}, teacher = {};
    groups.forEach(g => {
      if (g.status === 'inactiv' || !g.days.includes(day)) return;
      for (let h = g.start; h < g.start + g.duration; h++) {
        if (g.room) (room[`${g.room}|${h}`] = room[`${g.room}|${h}`] || []).push(g.id);
        (teacher[`${g.teacher}|${h}`] = teacher[`${g.teacher}|${h}`] || []).push(g.id);
      }
    });
    const out = [];
    const seen = new Set();
    Object.entries(room).forEach(([k, ids]) => {
      if (ids.length < 2) return;
      const key = 'r|' + k.split('|')[0] + '|' + ids.slice().sort().join(',');
      if (seen.has(key)) return; seen.add(key);
      out.push({ kind: 'room', room: k.split('|')[0], hour: +k.split('|')[1], groups: ids });
    });
    Object.entries(teacher).forEach(([k, ids]) => {
      if (ids.length < 2) return;
      const key = 't|' + k.split('|')[0] + '|' + ids.slice().sort().join(',');
      if (seen.has(key)) return; seen.add(key);
      out.push({ kind: 'teacher', teacher: k.split('|')[0], hour: +k.split('|')[1], groups: ids });
    });
    return out;
  }

  /* ---- transfers ---- */
  const LEVEL_I = l => (l === 'Repetat' ? 100 : LADDER.indexOf(l));            // a repeat group is far from every step of the ladder, and next to another repeat group
  /* The groups a set of students could move to: the same way of teaching (an offline group only offers offline groups,
     an online one only online groups), the same subject, grade and profile, not closed, with room for all of them, never
     one they already were in. Ordered: if the group he leaves is Activ, the Activ groups come first; then by level (the
     same level first, then the nearest ones). */
  function transferCandidates(sids) {
    const people = sids.map(id => idxS[id]).filter(Boolean);
    if (!people.length) return [];
    const from = idx.groups[people[0].group];
    if (!from) return [];
    const been = new Set();
    people.forEach(s => { been.add(s.group); (moves[s.id] || []).forEach(t => { been.add(t.from); been.add(t.to); }); });
    const modeOf = g => (PROJECTS.find(p => p.id === g.project) || {}).mode;
    const wantMode = modeOf(from);
    return groups.filter(g => g.id !== from.id && !been.has(g.id) && g.status !== 'inactiv' && modeOf(g) === wantMode && g.subject === from.subject && g.grade === from.grade && (g.profile || '') === (from.profile || ''))
      .map(g => {
        const free = Math.max(0, g.size - enrolled(g).length);
        const dLevel = Math.abs(LEVEL_I(g.level) - LEVEL_I(from.level));
        const sameProject = g.project === from.project;
        const fits = free >= people.length;
        const pop = g.size - free;
        // the level decides (1000 a step); the rest only orders groups of the same level
        const score = (fits ? 100000 : 0) + (from.status === 'activ' && g.status === 'activ' ? 20000 : 0) - dLevel * 1000 + (pop === 0 ? -150 : Math.min(pop, 4) * 12) + (sameProject ? 60 : 0) + (g.status === 'activ' ? 20 : 0);
        return { g, free, fits, dLevel, sameLevel: dLevel === 0, sameProject, score };
      })
      .sort((a, b) => b.score - a.score || a.g.id.localeCompare(b.g.id));
  }
  function transfer(sids, toGid, fins) {
    if (ro()) return [];
    const to = idx.groups[toGid];
    if (!to) return [];
    edits.transfers = edits.transfers || {};
    edits.students = edits.students || {};
    const out = [];
    sids.forEach((sid, i) => {
      const s = idxS[sid];
      if (!s || !s.group || s.group === toGid) return;
      const id = 'tr' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + i;
      edits.transfers[id] = { s: sid, from: s.group, to: toGid, iso: iso(today), prev: s.status, at: Date.now() + i };
      if (fins && fins[sid]) edits.transfers[id].fin = fins[sid];      // the money split, frozen when the transfer is confirmed
      edits.students[sid] = Object.assign({}, edits.students[sid] || {}, { status: 'activ' });
      out.push(id);
    });
    if (!out.length) return out;
    applyEdits();
    save();
    return out;
  }
  /* takes a transfer back (only the person's latest one), with the status he had before */
  function undoTransfer(ids) {
    if (ro()) return;
    let did = 0;
    ids.forEach(id => {
      const t = (edits.transfers || {})[id];
      if (!t) return;
      const mine = moves[t.s] || [];
      if (!mine.length || mine[mine.length - 1].id !== id) return;
      delete edits.transfers[id];
      edits.students = edits.students || {};
      edits.students[t.s] = Object.assign({}, edits.students[t.s] || {}, { status: t.prev });
      did++;
      applyEdits();
    });
    if (!Object.keys(edits.transfers || {}).length) delete edits.transfers;
    if (did) save();
    return did;
  }

  /* ---- the enrolment desk ----
     A manager types what the parent says on the phone (subject, grade, profile for the lyceum, level) and gets the
     ACTIVE groups that fit, best level first; the parent's wishes (days, hours, format, a teacher) only narrow it.
     No group fits: a new group is created for the student with the teacher the manager picks, in a free slot. */
  const LICEU = g => GRADES.indexOf(g) >= 9;                       // the lyceum is X-XII: only there a profile exists
  function enrolCandidates(q) {
    if (!q || !q.subject || !q.grade) return [];
    const li = LEVEL_I(q.level);
    const days = q.days && q.days.length ? q.days : null, from = q.from == null ? 0 : q.from, to = q.to == null ? 24 : q.to;
    return groups.filter(g => {
      if (g.status !== 'activ' && g.status !== 'starteaza' && !(q.filling && g.status === 'completare')) return false;
      if (g.subject !== q.subject || g.grade !== q.grade) return false;
      if (LICEU(q.grade) && q.profile && (g.profile || '') !== q.profile) return false;
      if (q.project && q.project.length && !q.project.includes(g.project)) return false;
      if (q.teacher && g.teacher !== q.teacher) return false;
      if (days && !g.days.every(d => days.includes(d))) return false;
      if (g.start < from || g.start + g.duration > to) return false;
      return enrolled(g).length < g.size;
    }).map(g => {
      const free = g.size - enrolled(g).length, pop = enrolled(g).length;
      const dLevel = q.level ? Math.abs(LEVEL_I(g.level) - li) : 0;
      return { g, free, pop, dLevel, sameLevel: dLevel === 0 };
    }).sort((a, b) => a.dLevel - b.dLevel || (b.pop > 0) - (a.pop > 0) || Math.min(...a.g.days) - Math.min(...b.g.days) || a.g.start - b.g.start || a.g.id.localeCompare(b.g.id));
  }
  /* the first free room (offline groups) at these days and hours */
  function freeRoom(days, start, duration) {
    const used = new Set();
    groups.forEach(g => { if (g.status === 'inactiv' || !g.room) return; if (g.days.some(d => days.includes(d)) && g.start < start + duration && start < g.start + g.duration) used.add(g.room); });
    const r = rooms.find(x => !used.has(x.id));
    return r ? r.id : null;
  }
  /* teachers who teach this subject in this grade, with the hours each can still take, per day */
  function newGroupOptions(q) {
    if (!q || !q.subject || !q.grade) return [];
    return teachers.filter(t => t.teach.some(r => r.subject === q.subject && r.grades.includes(q.grade)) && (!q.project || t.projects.includes(q.project)) && (!q.teacher || t.id === q.teacher)).map(t => {
      const busy = new Set();
      groups.forEach(g => { if (g.teacher === t.id && g.status !== 'inactiv') g.days.forEach(d => { for (let h = g.start; h < g.start + g.duration; h++) busy.add(d + '|' + h); }); });
      const free = {};
      let total = 0;
      DAYS.forEach(d => {
        const hs = [];
        (t.availability[d.id] || []).forEach(([a, b]) => { for (let h = a; h < b; h++) if (!busy.has(d.id + '|' + h)) hs.push(h); });
        free[d.id] = hs; total += hs.length;
      });
      return { t, free, total, hasGroups: groups.some(g => g.teacher === t.id && g.status === 'activ') };
    }).filter(o => o.total > 0).sort((a, b) => b.total - a.total || a.t.name.localeCompare(b.t.name, 'ro'));
  }
  /* Enrols a student (status Ora de proba, first lesson free) in a group; with newGroup the group is created first.
     Returns { student, group, newGroup } for undoEnrol. */
  function enrolStudent(d) {
    if (ro()) return null;
    const at = Date.now(), stamp = at.toString(36) + Math.random().toString(36).slice(2, 5);
    edits.newStudents = edits.newStudents || {};
    let gid = d.group, created = null;
    if (d.newGroup) {
      gid = 'g' + at + String(Math.floor(Math.random() * 90) + 10);
      edits.newGroups = edits.newGroups || {};
      edits.newGroups[gid] = Object.assign({ regime: 'normal', status: 'completare', startDate: iso(today), createdAt: iso(today), room: null, at }, d.newGroup);
      created = gid;
    }
    const sid = 'sn' + stamp;
    edits.newStudents[sid] = { first: d.first, last: d.last, phone: d.phone, studentPhone: d.studentPhone || '', manager: d.manager, level: d.level, group: gid, joinedAt: iso(today), status: 'proba', by: d.by || null, at };
    applyEdits();
    save();
    return { student: sid, group: gid, newGroup: created };
  }
  function undoEnrol(r) {
    if (ro()) return;
    if (!r) return;
    if (edits.newStudents) delete edits.newStudents[r.student];
    if (r.newGroup && edits.newGroups) { delete edits.newGroups[r.newGroup]; if (edits.ledger) delete edits.ledger[r.newGroup]; }
    if (edits.students) delete edits.students[r.student];
    if (edits.history) { Object.keys(edits.history).forEach(k => { if (edits.history[k].s === r.student) delete edits.history[k]; }); if (!Object.keys(edits.history).length) delete edits.history; }
    ['newStudents', 'newGroups'].forEach(k => { if (edits[k] && !Object.keys(edits[k]).length) delete edits[k]; });
    applyEdits();
    save();
  }

  /* ---- comments on register cells: a thread of notes per cell, as in a spreadsheet ----
     One row per message (edits.comments[id] = { k: cell key, g: group, by, role, t: text, at }), so two people
     writing at the same time never overwrite each other. */
  const comments = () => Object.entries(edits.comments || {}).map(([id, c]) => Object.assign({ id }, c)).sort((a, b) => (a.at || 0) - (b.at || 0) || a.id.localeCompare(b.id));
  function addComment(c) {
    if (ro()) return null;
    edits.comments = edits.comments || {};
    const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    edits.comments[id] = { k: c.k, g: c.g, by: c.by, role: c.role, t: c.t, at: Date.now() };
    save();
    return id;
  }
  function deleteComments(ids) {
    if (ro()) return 0;
    let n = 0;
    ids.forEach(id => { if (edits.comments && edits.comments[id]) { delete edits.comments[id]; n++; } });
    if (edits.comments && !Object.keys(edits.comments).length) delete edits.comments;
    if (n) save();
    return n;
  }

  function isAvailable(teacherId, day, start, duration) {
    const wins = (idx.teachers[teacherId] && idx.teachers[teacherId].availability[day]) || [];
    return wins.some(([a, b]) => start >= a && start + duration <= b);
  }

  function patchGroup(id, patch) {
    if (ro()) return;
    edits.groups = edits.groups || {};
    edits.groups[id] = Object.assign({}, edits.groups[id] || {}, patch);
    Object.assign(idx.groups[id], patch);
    if ('subject' in patch) teachers.forEach(t => { t.subjects = subjectsOf(t); });
    save();
  }
  /* every change of a student's status is written down with its day (edits.history), for the journey of the student */
  function logStatus(id, to) {
    const s = idxS[id];
    if (!s || s.status === to) return;
    edits.history = edits.history || {};
    edits.history['h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)] = { s: id, from: s.status, to, iso: iso(today), at: Date.now() };
  }
  const statusLog = sid => Object.entries(Object.assign({}, SEED.history, edits.history || {})).filter(([, h]) => h.s === sid).map(([id, h]) => Object.assign({ id }, h)).sort((a, b) => a.at - b.at);
  function patchStudent(id, patch) {
    if (ro()) return;
    edits.students = edits.students || {};
    edits.students[id] = Object.assign({}, edits.students[id] || {}, patch);
    Object.assign(idxS[id], patch);
    save();
  }

  /* A teacher's weekly availability ({ day: [[from, to), ...] }) or teaching table, as the register writes it. */
  function patchTeacher(id, patch) {
    if (ro()) return;
    edits.teachers = edits.teachers || {};
    edits.teachers[id] = Object.assign({}, edits.teachers[id] || {}, clone(patch));
    const t = idx.teachers[id];
    if (patch.availability) t.availability = clone(patch.availability);
    if (patch.teach) { t.teach = clone(patch.teach); t.subjects = subjectsOf(t); }
    save();
  }

  /* A fingerprint of the generated people: two devices that show the same one run the same data. */
  let fp = 2166136261;
  students.forEach(s => { if (!BASE_S[s.id]) return; const t = s.name + s.phone + BASE_S[s.id].group; for (let k = 0; k < t.length; k++) { fp ^= t.charCodeAt(k); fp = Math.imul(fp, 16777619); } });

  /* the story students: the first matching students, far apart, get a deterministic past (dates are days before the demo day) */
  function buildSeeds() {
    const back = n => iso(addDays(today, -n));
    const live = s => s.group && s.status === 'activ' && idx.groups[s.group] && idx.groups[s.group].status === 'activ' && s.joinedAt < back(75) && idx.groups[s.group].startDate < back(75) && enrolled(idx.groups[s.group]).includes(s);
    const hasPast = g => (baseBy[g.id] || []).length > 0;          // its lessons exist (a group with no base students has no history)
    let at = 1000, taken = 0;
    const add = (s, from, to, daysAgo) => {
      SEED.transfers['seed' + (at)] = { s: s.id, from, to, iso: back(daysAgo), prev: 'activ', at: at++, seed: true };
      applyEdits();
    };
    const next = s => transferCandidates([s.id]).find(c => c.fits && c.g.status === 'activ' && hasPast(c.g));
    const pool = students.filter(live);
    let last = -100;
    for (let i = 0; i < pool.length && taken < 3; i++) {
      if (i - last < 30) continue;
      const s = pool[i], g0 = idx.groups[s.group], c1 = next(s);
      if (!c1) continue;
      if (taken === 0) { add(s, g0.id, c1.g.id, 21); }
      else if (taken === 1) {
        add(s, g0.id, c1.g.id, 63);
        const c2 = next(s); if (!c2) { delete SEED.transfers['seed' + (at - 1)]; applyEdits(); continue; }
        add(s, c1.g.id, c2.g.id, 16);
      } else {
        add(s, g0.id, c1.g.id, 40);
        SEED.students[s.id] = { status: 'inactiv' };
        SEED.history['seedh' + s.id] = { s: s.id, from: 'activ', to: 'inactiv', iso: back(12), at: at + 1000 };
        applyEdits();
      }
      taken++; last = i;
    }
  }
  applyEdits();
  buildSeeds();


  /* ---- the Google Sheets registers as the source (js/admin/registry-mode.js) ----
     useData(ds) puts the data built from the registers (js/admin/registry-dataset.js) in place of the generated demo data,
     INSIDE the same arrays and indexes (every view keeps working on the same objects); useDemo() puts the demo data back.
     While the registers are the source the console is read only: every write below answers with the 'bm:registry-readonly'
     event and changes nothing, edits that arrive from other devices are ignored, and nothing is saved or sent to the shared demo state. */
  let registry = null, DEMO = null;
  const fill = (arr, items) => { arr.splice(0, arr.length, ...items); };
  const clearObj = o => { Object.keys(o).forEach(k => { delete o[k]; }); };
  function reindex() {
    clearObj(idx.teachers); clearObj(idx.managers); clearObj(idx.rooms); clearObj(idx.groups); clearObj(idxS);
    teachers.forEach(x => { idx.teachers[x.id] = x; }); managers.forEach(x => { idx.managers[x.id] = x; });
    rooms.forEach(x => { idx.rooms[x.id] = x; }); groups.forEach(x => { idx.groups[x.id] = x; }); students.forEach(x => { idxS[x.id] = x; });
  }
  function keepDemo() {
    DEMO = {
      teachers: teachers.slice(), managers: managers.slice(), rooms: rooms.slice(), groups: groups.slice(), students: students.slice(),
      BASE: BASE.slice(), BASE_S: Object.assign({}, BASE_S), BASE_T: BASE_T.slice(), baseG: Object.assign({}, baseG),
      baseBy: Object.fromEntries(Object.entries(baseBy).map(([k, v]) => [k, v.slice()])),
      SEED: { transfers: Object.assign({}, SEED.transfers), history: Object.assign({}, SEED.history), students: Object.assign({}, SEED.students) },
      edits, BASE_NS, BASE_NG, dynS: Object.assign({}, dynS), dynG: Object.assign({}, dynG), today: AdminDataRef.today, todayISO: AdminDataRef.todayISO
    };
  }
  function announce() { listeners.forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); }
  function useData(ds, o) {
    if (!DEMO) keepDemo();
    registry = ds;
    fill(teachers, ds.teachers); fill(managers, ds.managers); fill(rooms, ds.rooms); fill(groups, ds.groups); fill(students, ds.students);
    reindex();
    fill(BASE, groups.map(g => ({ id: g.id, days: g.days.slice(), start: g.start, duration: g.duration, room: g.room, status: g.status, subject: g.subject, grade: g.grade, level: g.level, profile: g.profile, size: g.size })));
    clearObj(baseG); BASE.forEach(b => { baseG[b.id] = b; });
    clearObj(BASE_S); students.forEach(s => { BASE_S[s.id] = { status: s.status, manager: s.manager, group: s._base }; });
    fill(BASE_T, teachers.map(t => ({ id: t.id, availability: clone(t.availability), teach: clone(t.teach) })));
    clearObj(baseBy); Object.keys(ds.baseBy).forEach(k => { baseBy[k] = ds.baseBy[k].slice(); });
    clearObj(SEED.transfers); Object.assign(SEED.transfers, ds.transfers); clearObj(SEED.history); Object.assign(SEED.history, ds.history); clearObj(SEED.students);
    BASE_NS = students.length; BASE_NG = groups.length; clearObj(dynS); clearObj(dynG);
    edits = {}; moves = {};
    const day = (o && o.today) || new Date();
    AdminDataRef.today = new Date(day.getFullYear(), day.getMonth(), day.getDate());
    AdminDataRef.todayISO = iso(AdminDataRef.today);
    applyEdits();
    announce();
  }
  function useDemo() {
    if (!DEMO) return;
    registry = null;
    fill(teachers, DEMO.teachers); fill(managers, DEMO.managers); fill(rooms, DEMO.rooms); fill(groups, DEMO.groups); fill(students, DEMO.students);
    reindex();
    fill(BASE, DEMO.BASE); fill(BASE_T, DEMO.BASE_T);
    clearObj(baseG); Object.assign(baseG, DEMO.baseG); clearObj(BASE_S); Object.assign(BASE_S, DEMO.BASE_S);
    clearObj(baseBy); Object.keys(DEMO.baseBy).forEach(k => { baseBy[k] = DEMO.baseBy[k].slice(); });
    clearObj(SEED.transfers); Object.assign(SEED.transfers, DEMO.SEED.transfers); clearObj(SEED.history); Object.assign(SEED.history, DEMO.SEED.history); clearObj(SEED.students); Object.assign(SEED.students, DEMO.SEED.students);
    BASE_NS = DEMO.BASE_NS; BASE_NG = DEMO.BASE_NG; clearObj(dynS); Object.assign(dynS, DEMO.dynS); clearObj(dynG); Object.assign(dynG, DEMO.dynG);
    edits = DEMO.edits; moves = {};
    AdminDataRef.today = DEMO.today; AdminDataRef.todayISO = DEMO.todayISO;
    applyEdits();
    announce();
  }
  const ro = () => { if (!registry) return false; document.dispatchEvent(new CustomEvent('bm:registry-readonly')); return true; };

  const AdminDataRef = window.AdminData = {
    fingerprint: (fp >>> 0).toString(36),
    DAYS, HOURS, PROJECTS, SUBJECTS, GRADES, LEVELS, GROUP_STATUS, STUDENT_STATUS,
    rooms, teachers, managers, groups, students,
    today,
    iso,
    todayISO: iso(today),
    group: id => idx.groups[id],
    teacher: id => idx.teachers[id],
    manager: id => idx.managers[id],
    room: id => idx.rooms[id],
    project: id => PROJECTS.find(p => p.id === id),
    studentsOf: gid => studentsByGroup[gid] || [],
    baseMembers: gid => baseBy[gid] || [],
    enrolled, freeSeats, conflicts, isAvailable, statusIn, stint, transferCandidates, transfer, undoTransfer, comments, addComment, deleteComments, statusLog,
    enrolCandidates, newGroupOptions, freeRoom, enrolStudent, undoEnrol, needsProfile: LICEU,
    transfersOf: sid => (moves[sid] || []).slice(),
    move: (id, patch) => patchGroup(id, patch),
    setStatus: (id, status) => patchGroup(id, { status }),
    edited: () => Object.keys(edits.groups || {}).length,
    setGroup: (id, patch) => patchGroup(id, patch),
    setStudentStatus: (id, status) => { if (ro()) return; logStatus(id, status); patchStudent(id, { status }); },
    baseStatus: id => BASE_S[id].status,
    setStudentManager: (id, manager) => patchStudent(id, { manager }),
    ledgerEdits: () => edits.ledger || {},
    setLedgerEdits(v) { if (ro()) return; edits.ledger = v; save(); },
    setAvailability: (id, availability) => patchTeacher(id, { availability }),
    setTeach: (id, teach) => patchTeacher(id, { teach }),
    teacherEdited: id => !!((edits.teachers || {})[id]),
    resetTeacher(id) { if (ro()) return; if (edits.teachers) delete edits.teachers[id]; applyEdits(); save(); },
    base: id => baseG[id],
    reset() { if (ro()) return; edits = {}; applyEdits(); save(); },
    sync: { edits: () => edits, replace: replaceEdits, onSave: fn => saveHooks.push(fn) },
    /* Registre: show a change on the screen BEFORE the register has it (the write takes a few seconds). Changes the group in memory only, nothing is
       saved or queued; the data read back from the register replaces it (useData), so a refused write simply disappears. */
    optimistic(id, patch) { if (!registry || !idx.groups[id]) return; Object.assign(idx.groups[id], patch); announce(); },
    touch: announce,
    useData, useDemo, readOnly: () => !!registry, blocked: () => ro(),
    get registry() { return registry; },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
  };
})();

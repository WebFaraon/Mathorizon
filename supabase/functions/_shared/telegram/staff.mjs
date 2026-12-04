/* The assistant of the admin and of the managers: what the bot answers when one of them asks (today's lessons, the starts to confirm, the lesson changes,
   the level tests to call, the groups that need students, the replacements, the numbers, the state of the registers).
   Pure functions, like ./assistant.mjs: they get a "view" and the time and give back the text (Telegram HTML) and the buttons. scripts/check-telegram.js tests them.
   The data is read by supabase/functions/telegram-bot/index.ts (db.staffView). No phone numbers go into a chat: the number is in the console, next to the person.

   view = {
     role: 'admin' | 'manager', name,
     groups:       [{ id, workbook_id, sheet_id, format_size, state, subject, grade, level, mode, schedule, teacher }]       a manager: only groups where he has a student
     students:     [{ group_id, name, status, sold, mine }]                                                                   mine: his own student (the admin: everyone)
     starts:       [{ id, status, subject, grade, schedule, teacher, decided_at, reason, manager_done_at, created_at, hasOwner, hasTelegram }]
     changes:      [{ kind, orig_start, new_start, reason, created_at, teacher, subject, grade, seen }]                       already limited to what he may see
     tests:        [{ student_name, class_no, grade, level, created_at, status, source }]
     replacements: [{ status, orig_workbook, orig_sheet, repl_workbook, repl_sheet, dates, orig, origTeacher, replTeacher }]
     workbooks:    [{ teacher_name, last_status, last_error, last_synced_at, enabled }]                                       the admin only
   } */
import { START_MIN } from '../registru/start-rule.mjs';
import { esc, plural, plain, hh, quote, table, cap, ago, groupName, dateText, whenText, slotsOf, localNow, addDays, dowOf, dayName, stateKey, isCounted, gradeText } from './assistant.mjs';

export const isStaff = role => role === 'admin' || role === 'manager';
const ROLE_NAME = { admin: 'administrator', manager: 'manager' };
const realGroups = view => (view.groups || []).filter(g => stateKey(g.state) !== 'inlocuire');
const studentsOf = (view, g) => (view.students || []).filter(s => s.group_id === g.id);
const countedOf = (view, g) => studentsOf(view, g).filter(s => isCounted(s.status));
const mgr = view => view.role === 'manager';
const who = x => (x.teacher ? esc(x.teacher) : 'profesor necunoscut');

/* "2026-12-03T15:00:00" (a time on the wall clock of Chisinau, no zone) -> "joi, 3 decembrie, 15:00" */
const tsText = ts => ts ? `${dateText(String(ts).slice(0, 10))}, ${String(ts).slice(11, 16)}` : '';

/* ---------- today and tomorrow, across the groups he sees ---------- */
export function dayText(view, now, offset) {
  const t = localNow(now), iso = addDays(t.iso, offset), dow = dowOf(iso), label = dayName(iso, t.iso);
  const away = new Map();
  (view.replacements || []).filter(r => r.status === 'active').forEach(r => (r.dates || []).forEach(d => { if (!d.cancelled && d.iso === iso) away.set(`${r.orig_workbook}|${r.orig_sheet}|${d.start}`, r.replTeacher || ''); }));
  const items = [];
  realGroups(view).forEach(g => {
    const k = stateKey(g.state);
    if (k !== 'activ' && k !== 'starteaza') return;
    slotsOf(g.schedule).filter(s => s.day === dow).forEach(slot => items.push({ g, slot, by: away.get(`${g.workbook_id}|${g.sheet_id}|${slot.start}`) }));
  });
  items.sort((a, b) => a.slot.start - b.slot.start || String(a.g.teacher || '').localeCompare(String(b.g.teacher || '')));
  const head = `📅 <b>${esc(cap(label))}</b>`;
  if (!items.length) return `${head}\n\n🌿 Nicio lecție${mgr(view) ? ' la grupele tale' : ''}.`;
  const blocks = items.map(({ g, slot, by }) => {
    const mine = mgr(view) ? countedOf(view, g).filter(s => s.mine).length : 0, all = countedOf(view, g).length;
    const place = String(g.mode || '').toLowerCase() === 'online' ? '💻 Online' : slot.cabinet ? `📍 cab. ${esc(slot.cabinet)}` : '📍 fără cabinet';
    const lines = [`<b>${hh(slot.start)} – ${hh(slot.end)}</b> · ${groupName(g)}`, `👤 ${who(g)} · ${place} · 👥 ${all}${mine ? ` (${mine} ai tăi)` : ''}`];
    if (by !== undefined) lines.push(`🔄 înlocuit${by ? ' de ' + esc(by) : ''}`);
    if (stateKey(g.state) === 'starteaza') lines.push('🚀 lecție de probă, grupă nouă');
    return quote(lines);
  });
  return `${head} · ${plural(items.length, 'lecție', 'lecții')}\n\n` + blocks.join('\n\n');
}

/* ---------- the starts ---------- */
const bucketOf = r => r.status === 'confirmed' ? (r.manager_done_at ? 'done' : 'call') : r.status === 'declined' ? (r.manager_done_at ? 'done' : 'declined') : r.status === 'cancelled' ? 'done' : 'waiting';
const startName = r => [esc(r.subject || 'Grupă'), esc(gradeText(r.grade))].filter(Boolean).join(', ');
export function startsText(view, now) {
  const by = { call: [], declined: [], waiting: [] };
  (view.starts || []).forEach(r => { const b = bucketOf(r); if (by[b]) by[b].push(r); });
  if (!by.call.length && !by.declined.length && !by.waiting.length) return '🚀 <b>Starturi</b>\n\n🌿 Nimic de făcut acum.';
  const out = ['🚀 <b>Starturi</b>'];
  if (by.call.length) out.push(`📞 <b>De sunat</b> · ${by.call.length}\n` + quote(by.call.map(r => `<b>${startName(r)}</b> · ${who(r)}\n${esc(whenText(r.schedule) || 'fără program')} · confirmat ${esc(ago(r.decided_at, now))}`).join('\n\n')) + '\nNumerele elevilor sunt în consolă, la Starturi.');
  if (by.declined.length) out.push(`❌ <b>Profesorul nu a confirmat</b> · ${by.declined.length}\n` + quote(by.declined.map(r => `<b>${startName(r)}</b> · ${who(r)}\n<i>${r.reason ? esc(r.reason) : 'fără motiv scris'}</i>`).join('\n\n')));
  if (by.waiting.length) out.push(`⏳ <b>Așteaptă profesorul</b> · ${by.waiting.length}\n` + quote(by.waiting.map(r => `<b>${startName(r)}</b> · ${who(r)}\nîntrebat ${esc(ago(r.created_at, now))}${!r.hasOwner ? ' · profesorul nu are cont legat' : !r.hasTelegram ? ' · fără Telegram, sună-l' : ''}`).join('\n\n')));
  return out.join('\n\n');
}

/* ---------- the lesson changes ---------- */
const KIND = {
  moved: c => `🔀 mutată: ${esc(tsText(c.orig_start))} → <b>${esc(tsText(c.new_start))}</b>`,
  extra: c => `➕ lecție în plus: <b>${esc(tsText(c.new_start))}</b>`,
  cancelled: c => `🚫 anulată: <b>${esc(tsText(c.orig_start))}</b>${c.reason ? `\n<i>${esc(c.reason)}</i>` : ''}`,
  restored: c => `↩️ readusă la ora din program: ${esc(tsText(c.orig_start))}`,
  extra_removed: c => `➖ lecție în plus ștearsă: ${esc(tsText(c.new_start))}`
};
export function changesText(view, now) {
  const t = localNow(now), nowN = Date.parse(t.iso + 'T00:00:00Z') + t.minutes * 60000;
  const soon = c => [c.orig_start, c.new_start].some(x => { if (!x) return false; const ms = Date.parse(String(x).slice(0, 19).replace(' ', 'T') + 'Z'); return ms >= nowN && ms - nowN <= 864e5; });
  const list = (view.changes || []).slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  if (!list.length) return '🔔 <b>Schimbări de lecții</b>\n\n🌿 Nicio schimbare în ultimele zile.';
  const fresh = list.filter(c => !c.seen).length, shown = list.slice(0, 8);
  const out = [`🔔 <b>Schimbări de lecții</b> · ${fresh ? `${fresh} ${fresh === 1 ? 'nouă' : 'noi'}` : 'toate văzute'}`];
  out.push(shown.map(c => quote([`${c.seen ? '' : '🆕 '}${soon(c) && c.kind !== 'restored' ? '⚠️ ' : ''}<b>${[esc(c.subject || 'Grupă'), esc(gradeText(c.grade))].filter(Boolean).join(', ')}</b> · ${esc(c.teacher || 'profesor necunoscut')}`, (KIND[c.kind] || (() => ''))(c), `<i>${esc(ago(c.created_at, now))}</i>`])).join('\n\n'));
  if (list.length > shown.length) out.push(`<i>+ ${plural(list.length - shown.length, 'schimbare mai veche', 'schimbări mai vechi')}, în consolă, la Schimbări</i>`);
  if (shown.some(c => soon(c) && c.kind !== 'restored')) out.push('⚠️ atinge o lecție din următoarele 24 de ore');
  out.push('Le marchezi ca „văzute” în consolă.');
  return out.join('\n\n');
}

/* ---------- the level tests waiting for a call ---------- */
export function testsText(view, now) {
  const waiting = (view.tests || []).filter(x => x.status === 'nou').sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  if (!waiting.length) return '📝 <b>Teste de nivel</b>\n\n🌿 Niciun rezultat de sunat.';
  const shown = waiting.slice(0, 10);
  const out = [`📝 <b>Teste de nivel</b> · ${waiting.length} de sunat`, quote(shown.map(x => `<b>${esc(x.student_name || 'Fără nume')}</b> · ${x.class_no ? `clasa a ${esc(String(x.class_no))}-a` : 'clasă necunoscută'}\n${x.grade != null ? `nota ${esc(String(x.grade))}` : 'fără notă'}${x.level ? ` · nivel ${esc(x.level)}` : ''} · ${esc(ago(x.created_at, now))}${x.source === 'public' ? ' · fără link' : ''}`).join('\n\n'))];
  if (waiting.length > shown.length) out.push(`<i>+ încă ${waiting.length - shown.length}, în consolă</i>`);
  out.push('Numărul părintelui e în consolă, la Teste de nivel.');
  return out.join('\n\n');
}

/* ---------- the groups that need him ---------- */
export function groupsText(view) {
  const gs = realGroups(view);
  if (!gs.length) return `👥 <b>Grupe</b>\n\n${mgr(view) ? 'Nu ai încă elevi în nicio grupă.' : 'Nu e nicio grupă în registre.'}`;
  const by = k => gs.filter(g => stateKey(g.state) === k);
  const out = [`👥 <b>Grupe</b>${mgr(view) ? ' · cele cu elevii tăi' : ''}`, table([['Active', String(by('activ').length)], ['Pornesc', String(by('starteaza').length)], ['Se completează', String(by('completare').length)], ['Inactive', String(by('inactiv').length)]])];
  const fill = by('completare').map(g => { const need = START_MIN[g.format_size], have = countedOf(view, g).length; return { g, need, have, miss: need ? Math.max(0, need - have) : null }; })
    .sort((a, b) => (a.miss == null) - (b.miss == null) || (a.miss || 0) - (b.miss || 0));
  if (fill.length) {
    const shown = fill.slice(0, 12);
    out.push('🟠 <b>Se completează</b>\n' + quote(shown.map(({ g, need, have, miss }) => `<b>${groupName(g)}</b> · ${who(g)}\n${esc(whenText(g.schedule) || 'fără program')} · ${have}${g.format_size ? '/' + g.format_size : ''} elevi${need ? (miss ? ` · mai trebuie ${plural(miss, 'elev', 'elevi')}` : ' · are destui, pornește singură') : ''}`).join('\n\n')) + (fill.length > shown.length ? `\n<i>+ ${fill.length - shown.length} grupe</i>` : ''));
  }
  const go = by('starteaza');
  if (go.length) out.push('🚀 <b>Pornesc</b>\n' + quote(go.slice(0, 12).map(g => `<b>${groupName(g)}</b> · ${who(g)}\n${esc(whenText(g.schedule) || 'fără program')} · ${countedOf(view, g).length} elevi`).join('\n\n')));
  return out.join('\n\n');
}

/* ---------- replacements ---------- */
export function replacementsText(view, now) {
  const t = localNow(now), rows = [];
  (view.replacements || []).filter(r => r.status === 'active').forEach(r => (r.dates || []).forEach(d => {
    if (d.cancelled || !d.iso || d.iso < t.iso) return;
    rows.push({ iso: d.iso, start: d.start, end: d.start + (d.duration || 1), name: groupName(r.orig || {}), from: r.origTeacher, to: r.replTeacher, cabinet: d.cabinet });
  }));
  if (!rows.length) return '🔄 <b>Înlocuiri</b>\n\n🌿 Nicio înlocuire programată.';
  rows.sort((a, b) => a.iso.localeCompare(b.iso) || a.start - b.start);
  const shown = rows.slice(0, 15);
  const out = [`🔄 <b>Înlocuiri</b> · ${plural(rows.length, 'lecție', 'lecții')}`, quote(shown.map(r => `<b>${esc(dayName(r.iso, t.iso))} · ${hh(r.start)}–${hh(r.end)}</b>\n${r.name} · ${r.to ? esc(r.to) : 'profesor necunoscut'} înlocuiește${r.from ? ' pe ' + esc(r.from) : ''}${r.cabinet ? ` · cab. ${esc(r.cabinet)}` : ''}`).join('\n\n'))];
  if (rows.length > shown.length) out.push(`<i>+ încă ${rows.length - shown.length}</i>`);
  return out.join('\n\n');
}

/* ---------- the numbers ---------- */
export function numbersText(view) {
  const gs = realGroups(view), ids = new Set(gs.map(g => g.id));
  const people = new Map();
  (view.students || []).filter(s => ids.has(s.group_id) && s.mine && isCounted(s.status) && String(s.name || '').trim()).forEach(s => {
    const k = plain(s.name), p = people.get(k) || { active: false, trial: false, neg: false };
    if (plain(s.status) === 'activ') p.active = true; else p.trial = true;
    if (Number(s.sold) < 0) p.neg = true;
    people.set(k, p);
  });
  const all = [...people.values()];
  const rows = [
    ['Elevi înscriși', String(all.length)],
    ['Activi', String(all.filter(p => p.active).length)],
    ['La oră de probă', String(all.filter(p => !p.active).length)],
    ['Grupe', String(gs.filter(g => stateKey(g.state) !== 'inactiv').length)],
    ['Cu sold negativ', String(all.filter(p => p.neg).length)]
  ];
  const out = [`📊 <b>${mgr(view) ? 'Cifrele tale' : 'Cifre'}</b>${mgr(view) ? ' · elevii scriși pe numele tău' : ' · toată platforma'}`, table(rows)];
  const todo = [
    [`Starturi de sunat`, (view.starts || []).filter(r => bucketOf(r) === 'call' || bucketOf(r) === 'declined').length],
    [`Schimbări noi`, (view.changes || []).filter(c => !c.seen).length],
    [`Teste de sunat`, (view.tests || []).filter(x => x.status === 'nou').length]
  ];
  out.push('<b>De făcut</b>\n' + table(todo.map(([a, b]) => [a, String(b)])));
  return out.join('\n\n');
}

/* ---------- the registers (admin) ---------- */
export function syncText(view, now) {
  const ws = (view.workbooks || []).filter(w => w.enabled !== false), off = (view.workbooks || []).length - ws.length;
  if (!ws.length) return '🔌 <b>Registre</b>\n\nNu e niciun registru adăugat.';
  const bad = ws.filter(w => w.last_status === 'failed'), part = ws.filter(w => w.last_status === 'partial'), okN = ws.length - bad.length - part.length;
  const seen = ws.map(w => w.last_synced_at).filter(Boolean).sort().pop();
  const out = ['🔌 <b>Registre</b>', table([['Registre', String(ws.length)], ['La zi', String(okN)], ['Cu avertismente', String(part.length)], ['Cu eroare', String(bad.length)]].concat(off ? [['Oprite', String(off)]] : []))];
  if (bad.length) out.push('❌ <b>Nu se citesc</b>\n' + quote(bad.slice(0, 8).map(w => `<b>${esc(w.teacher_name || 'Registru')}</b>\n${esc(String(w.last_error || 'fără mesaj').slice(0, 140))}`).join('\n\n')));
  if (part.length) out.push('⚠️ <b>Citite cu avertismente</b>\n' + quote(part.slice(0, 8).map(w => esc(w.teacher_name || 'Registru')).join('\n')));
  if (seen) out.push(`<i>Ultima verificare: ${esc(ago(seen, now))}</i>`);
  return out.join('\n\n');
}

/* ---------- help, menu, words ---------- */
export const COMMANDS_BY_ROLE = {
  admin: [['azi', '📅 Azi'], ['maine', '📅 Mâine'], ['starturi', '🚀 Starturi'], ['schimbari', '🔔 Schimbări'], ['teste', '📝 Teste'], ['grupe', '👥 Grupe'], ['inlocuiri', '🔄 Înlocuiri'], ['cifre', '📊 Cifre'], ['sincronizare', '🔌 Registre']],
  manager: [['azi', '📅 Azi'], ['maine', '📅 Mâine'], ['starturi', '🚀 Starturi'], ['schimbari', '🔔 Schimbări'], ['teste', '📝 Teste'], ['grupe', '👥 Grupe'], ['inlocuiri', '🔄 Înlocuiri'], ['cifre', '📊 Cifre']]
};
export const staffCommandNames = role => (COMMANDS_BY_ROLE[role] || []).map(c => c[0]);
export const helpKeyboard = role => { const c = COMMANDS_BY_ROLE[role] || [], rows = []; for (let i = 0; i < c.length; i += 3) rows.push(c.slice(i, i + 3).map(([k, text]) => ({ text, callback_data: 'cmd:' + k }))); return { inline_keyboard: rows }; };
export const helpText = role => `🤖 <b>Asistentul Teorema</b> · ${ROLE_NAME[role] || ''}`;
export const MENU = [['📅 Azi', '🚀 Starturi'], ['🔔 Schimbări', '📝 Teste'], ['❓ Ajutor']];
export const menuKeyboard = () => ({ keyboard: MENU.map(r => r.map(text => ({ text }))), resize_keyboard: true, is_persistent: true });

/* the list of commands Telegram shows when he types a slash (set for his chat only, the teachers keep theirs) */
const DESC = { azi: 'Lecțiile de azi', maine: 'Lecțiile de mâine', starturi: 'Grupe de pornit și de sunat', schimbari: 'Lecții mutate sau anulate', teste: 'Teste de nivel de sunat', grupe: 'Grupe: starea și ce lipsește', inlocuiri: 'Înlocuirile programate', cifre: 'Elevi, grupe, ce e de făcut', sincronizare: 'Starea registrelor' };
export const telegramCommands = role => staffCommandNames(role).map(c => ({ command: c, description: DESC[c] })).concat([{ command: 'ajutor', description: 'Ce poate face asistentul' }, { command: 'start', description: 'Conectează contul Teorema' }, { command: 'stop', description: 'Oprește mesajele' }]);

const WORDS = { azi: 'azi', maine: 'maine', starturi: 'starturi', start: 'starturi', schimbari: 'schimbari', schimbarile: 'schimbari', teste: 'teste', 'teste de nivel': 'teste', grupe: 'grupe', grupele: 'grupe', inlocuiri: 'inlocuiri', cifre: 'cifre', statistici: 'cifre', sincronizare: 'sincronizare', registre: 'sincronizare', sync: 'sincronizare', ajutor: 'ajutor', help: 'ajutor', meniu: 'ajutor' };
export function commandOf(text) {
  const t = plain(String(text || '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}️]/gu, '')).replace(/^\//, '').replace(/@\w+$/, '').trim();
  return WORDS[t] || null;
}

/* a manager whose official name was not set yet: nothing can be tied to him */
export const NO_NAME = 'Administratorul nu ți-a pus încă numele oficial, cel din registre. Până atunci nu pot afla care sunt elevii și grupele tale.';

/* the answer to a command, as the text of the message (null: not a command of this role) */
export function answer(cmd, view, now) {
  if (!staffCommandNames(view.role).includes(cmd)) return null;
  if (view.noName && ['azi', 'maine', 'grupe', 'cifre', 'schimbari'].includes(cmd)) return NO_NAME;
  switch (cmd) {
    case 'azi': return dayText(view, now, 0);
    case 'maine': return dayText(view, now, 1);
    case 'starturi': return startsText(view, now);
    case 'schimbari': return changesText(view, now);
    case 'teste': return testsText(view, now);
    case 'grupe': return groupsText(view);
    case 'inlocuiri': return replacementsText(view, now);
    case 'cifre': return numbersText(view);
    case 'sincronizare': return syncText(view, now);
    default: return null;
  }
}

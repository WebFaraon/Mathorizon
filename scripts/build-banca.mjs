/* data/banca/*.txt -> js/banca.js (npm run build:banca). Nu se editează js/banca.js de mână. */
import fs from 'node:fs';
import { readAll, figure, OUT } from './banca-lib.mjs';
const all = readAll();
// rândurile cu fracții dintr-un aligned au nevoie de aer între ele
const air = t => t.replace(/\\begin\{aligned\}[\s\S]*?\\end\{aligned\}/g, m => /\\d?frac/.test(m) ? m.replace(/ \\\\ /g, ' \\\\[1em] ') : m);
const data = all.map(c => ({ g: c.grade, c: c.chapters, e: c.ex.map(x => { const o = [x.id, x.cat, x.sub, x.d, x.title, x.st, x.steps.map(s => [s.p, s.d, air(s.x)]), x.ans]; if (x.fig || x.off) o.push(x.fig ? figure(x.fig) : ''); if (x.off) o.push(x.alt ? [x.ans, ...x.alt] : 1); return o; }) }));
const head = `/* GENERAT de scripts/build-banca.mjs din data/banca/*.txt. Nu se editeaza de mana: se schimba sursa, apoi npm run build:banca. */
window.BM = window.BM || {};
(function () {
  'use strict';
  var TINT = { algebra: '#6C47BC', geometrie: '#3E7D00', analiza: '#B4341F' };
  BM.GRADE_CHAPTERS = {};
  BM.addBank = function (b) {
    if (b.c.length) BM.GRADE_CHAPTERS[b.g] = b.c.map(function (c) {
      var col = TINT[c.legend] || '#6C47BC';
      return { id: c.id, name: c.name, symbol: c.symbol, color: col, gradient: 'linear-gradient(135deg,#6C47BC,#3F236E)', description: c.desc, grade: String(b.g), legend: c.legend,
        subcategories: c.subs.map(function (s) { return { id: s.id, name: s.name, symbol: s.symbol, color: col, description: s.desc }; }) };
    });
    b.e.forEach(function (x) {
      var pts = 0, last = x[6].length - 1, box = '$\\\\boxed{' + x[7] + '}$';
      var barem = x[6].map(function (s, i) { pts += s[0]; var o = { descriere: s[1] + (i === last ? ': ' + box : ''), puncte_maxime: s[0] }; if (s[2]) o.explicatie = s[2]; return o; });
      var ex = { id: x[0], categoryId: x[1], subcategoryId: x[2], grade: String(b.g), puncteTotal: pts, difficulty: x[3], source: (x[9] ? 'Examen clasa' : 'Clasa') + ' a ' + b.g + '-a', title: x[4], statement: x[5],
        solution: x[6].map(function (s, i) { return '**Pasul ' + (i + 1) + '.** ' + s[1] + '.' + (s[2] ? '\\n' + s[2] : ''); }).join('\\n\\n') + '\\n$$\\\\boxed{' + x[7] + '}$$', barem: barem };
      if (b.g === 9 && !x[9]) ex.baremEstimat = true;
      if (x[8]) ex.figureSvg = x[8];
      if (x[9] && x[9].length) ex.choices = x[9];
      BM.EXERCISES.push(ex);
    });
  };
})();
`;
fs.writeFileSync(OUT, head + data.map(d => 'BM.addBank(' + JSON.stringify(d).replace(/\u2028|\u2029/g, ' ') + ');').join('\n') + '\n');
console.log('js/banca.js', Math.round(fs.statSync(OUT).size / 1024) + ' KB', data.map(d => 'clasa ' + d.g + ': ' + d.e.length).join(', '));

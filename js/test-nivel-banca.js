/* ============================================================
   Teorema: banca testului de nivel (test-nivel.html), pornită 2026-12-02
   ============================================================
   Se citește înainte de js/test-nivel.js și pune în `window.TeoremaTestBank` cele trei cârlige pe care le cere pagina:
     ready(cls)               -> true dacă există test pentru clasa respectivă
     questions(cls)           -> cele 8 exerciții ale clasei
     score(questions, answers)-> { grade, points, max, level, levelSub, topics, recs }

   Acum există doar clasa a 7-a (clasa pilot). Textele exercițiilor și ale recomandărilor sunt scrise de AI și NU sunt validate
   de profesori: trebuie citite înainte să se dea testul elevilor. Cum se adaugă o clasă: o intrare nouă în `BANK` (8 exerciții,
   greutăți care dau 10 puncte, de la ușor la greu) și numărul clasei în `ready`.

   Greutățile: șase exerciții de câte 1 punct și două de câte 2 (cele mai grele, la sfârșit) = 10 puncte. Nota e punctele, rotunjite,
   între 1 și 10. NIVELUL GRUPEI se alege din notă (tabelul `BANDS`): e o PROPUNERE, o confirmă afacerea.
   ============================================================ */
(function (root) {
  'use strict';

  var sup = function (b, e) { return b + '<sup>' + e + '</sup>'; };

  /* type: 'number' (se scrie un număr) sau 'choice' (varianta corectă are id-ul din `answer`) */
  var BANK = {
    7: [
      { topic: 'Ordinea operațiilor', w: 1, type: 'number', answer: '3',
        html: 'Calculează: <b>20 − 4 · (3 + 2) + 18 : 6</b>.' },
      { topic: 'Fracții', w: 1, type: 'choice', answer: 'b',
        html: 'Cât este <b>2/3 + 3/4</b>?',
        options: [['a', '5/7'], ['b', '17/12'], ['c', '5/12'], ['d', '1 și 1/2']] },
      { topic: 'Procente', w: 1, type: 'number', answer: '204',
        html: 'Un tricou costă <b>240 de lei</b>. Prețul lui scade cu <b>15%</b>. Câți lei costă tricoul după reducere?' },
      { topic: 'Numere întregi', w: 1, type: 'number', answer: '15',
        html: 'Calculează: <b>(−3) · (−4) − 18 : (−6)</b>.' },
      { topic: 'Ecuații', w: 1, type: 'number', answer: '17',
        html: 'Rezolvă ecuația <b>3(x − 4) = 2x + 5</b>. Cât este <b>x</b>?' },
      { topic: 'Puteri', w: 1, type: 'number', answer: '8',
        html: 'Calculează: <b>' + sup('2', '6') + ' · ' + sup('4', '3') + ' : ' + sup('8', '3') + '</b>.' },
      { topic: 'Probleme cu fracții', w: 2, type: 'number', answer: '300',
        html: 'Ana a citit în prima zi <b>2/5</b> dintr-o carte, iar a doua zi <b>1/3</b> din ce rămăsese. Acum mai are de citit <b>120 de pagini</b>. Câte pagini are cartea?' },
      { topic: 'Geometrie', w: 2, type: 'choice', answer: 'c',
        html: 'În triunghiul <b>ABC</b>, măsura unghiului <b>A</b> este <b>60°</b>, iar unghiul <b>B</b> este de două ori mai mare decât unghiul <b>C</b>. Cât este măsura unghiului <b>B</b>?',
        options: [['a', '60°'], ['b', '120°'], ['c', '80°'], ['d', '40°']] }
    ]
  };

  /* ce spune testul când un subiect a fost greșit */
  var HINTS = {
    'Ordinea operațiilor': 'Întâi parantezele, apoi puterile, apoi înmulțirea și împărțirea (de la stânga la dreapta), la urmă adunarea și scăderea.',
    'Fracții': 'Ca să aduni fracții, le aduci la același numitor: 2/3 + 3/4 = 8/12 + 9/12.',
    'Procente': 'Un procent înseamnă o sutime. Ca să afli 15% din 240, calculezi 240 · 15 : 100, apoi scazi rezultatul din preț.',
    'Numere întregi': 'La înmulțire și împărțire, minus cu minus dă plus, iar plus cu minus dă minus. Ține minte semnul fiecărui rezultat.',
    'Ecuații': 'Desfaci parantezele, strângi termenii cu x într-o parte și numerele în cealaltă, apoi împarți la numărul din fața lui x.',
    'Puteri': 'Aduci toate puterile la aceeași bază. La înmulțire exponenții se adună, la împărțire se scad.',
    'Probleme cu fracții': 'Desenează cartea ca o bară. Află ce parte a rămas, apoi cât valorează o parte, din cele 120 de pagini.',
    'Geometrie': 'Suma unghiurilor unui triunghi este 180°. Scrie ce știi ca ecuație și rezolv-o.'
  };

  /* nota -> nivelul grupei (registrul are: Repetat, 4-5, 5-6, 6-7, 7-8, 8-9, 9-10). PROPUNERE, de confirmat. */
  var BANDS = [
    { min: 9, level: '9-10', sub: 'știi foarte bine materia, mergi pe subiecte grele' },
    { min: 8, level: '8-9', sub: 'ai o bază solidă' },
    { min: 7, level: '7-8', sub: 'ai o bază bună, mai sunt lucruri de fixat' },
    { min: 6, level: '6-7', sub: 'știi lucrurile de bază, cu câteva lipsuri' },
    { min: 5, level: '5-6', sub: 'ai nevoie să fixezi materia pas cu pas' },
    { min: 0, level: '4-5', sub: 'începem de la bază, pas cu pas' }
  ];

  /* un număr scris de elev: "204", "204 lei", "17,0", "x = 17", "−3" */
  function num(v) {
    var s = String(v == null ? '' : v).toLowerCase().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.').replace(/^[a-z]=/, '');
    var m = /^(-?\d+(?:\.\d+)?)(?:lei|cm|pagini|grade|°)?$/.exec(s);
    return m ? parseFloat(m[1]) : NaN;
  }
  function right(q, a) {
    if (q.type === 'choice') return String(a) === q.answer;
    var x = num(a), y = num(q.answer);
    return !isNaN(x) && !isNaN(y) && Math.abs(x - y) < 1e-9;
  }

  var Bank = {
    ready: function (cls) { return !!BANK[cls]; },
    questions: function (cls) {
      return (BANK[cls] || []).map(function (d, i) {
        return {
          id: 'c' + cls + 'q' + (i + 1), topic: d.topic, html: d.html, type: d.type, points: d.w, answer: d.answer,
          options: (d.options || []).map(function (o) { return { id: o[0], html: o[1] }; })
        };
      });
    },
    score: function (qs, ans) {
      var pts = 0, max = 0, by = {}, order = [];
      qs.forEach(function (q, i) {
        var ok = right(q, ans[i]);
        max += q.points; if (ok) pts += q.points;
        if (!by[q.topic]) { by[q.topic] = { name: q.topic, got: 0, max: 0 }; order.push(q.topic); }
        by[q.topic].max += q.points; if (ok) by[q.topic].got += q.points;
      });
      var grade = Math.max(1, Math.min(10, Math.round(max ? pts / max * 10 : 0)));
      var band = BANDS.filter(function (b) { return grade >= b.min; })[0];
      var topics = order.map(function (t) { return by[t]; });
      var weak = topics.filter(function (t) { return t.got < t.max; }).sort(function (a, b) { return (a.got / a.max) - (b.got / b.max); });
      var recs = weak.slice(0, 3).map(function (t) { return { title: 'Recapitulează: ' + t.name, text: HINTS[t.name] || 'Aici ai pierdut puncte. Începe cu lecțiile scurte din Învață.' }; });
      if (!recs.length) recs.push({ title: 'Ești pe drum bun', text: 'Poți trece direct la exerciții mai grele și la simulări.' });
      recs.push({ title: 'Ia o grupă, ca să nu înveți singur', text: 'Un profesor te ajută unde te blochezi. Scrie-ne și îți găsim grupa potrivită.' });
      return { grade: grade, points: pts, max: max, level: 'Nivel ' + band.level, levelSub: band.sub, topics: topics, recs: recs };
    },
    _bank: BANK, _bands: BANDS, _right: right, _num: num
  };

  root.TeoremaTestBank = Bank;
})(typeof window !== 'undefined' ? window : globalThis);

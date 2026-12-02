/* ============================================================
   Teorema: banca testului de nivel (test-nivel.html), pornită 2026-12-02, refăcută pe manualele clasei a 5-a și a 6-a
   ============================================================
   Se citește înainte de js/test-nivel.js și pune în `window.TeoremaTestBank` cele patru cârlige pe care le cere pagina:
     ready(cls)               -> true dacă există test pentru clasa respectivă
     questions(cls)           -> cele 8 exerciții ale clasei
     score(questions, answers)-> { grade, points, max, level, levelSub, topics, recs }

   Acum există doar testul pentru clasa a 7-a (clasa pilot). Un elev care intră în clasa a 7-a e testat pe ce a învățat în clasa a 5-a
   și a 6-a (cuprinsul manualelor oficiale din Republica Moldova, dat de fondator). Textele exercițiilor și ale recomandărilor sunt scrise
   de AI și NU sunt validate de profesori: trebuie citite înainte să se dea testul elevilor.

   Cum e construit testul (decis cu fondatorul):
     exercițiile 1 și 2: ușoare, 2,5 puncte fiecare. Cine le face pe amândouă are 5 garantat;
     exercițiile 3 până la 6: medii, 0,75 puncte fiecare, nota ajunge între 6 și 8;
     exercițiile 7 și 8: cele mai grele, 1 punct fiecare. Cine le face are 9 sau 10 și e bun pentru grupe de nivel 8-9 sau 9-10.
   Total 10 puncte. Nota = punctele rotunjite, între 1 și 10. Exercițiile din a doua jumătate cer mai mulți pași de calcul pe caiet
   (testul are 50 de minute). Răspunsul e un singur număr, fără punctaj parțial.
   Nivelul grupei se alege din notă (tabelul `BANDS`): e o PROPUNERE, o confirmă afacerea.
   Cum se adaugă o clasă: o intrare nouă în `BANK` (8 exerciții, aceleași greutăți) și completarea `check-test-nivel.mjs`.
   ============================================================ */
(function (root) {
  'use strict';

  var sup = function (b, e) { return b + '<sup>' + e + '</sup>'; };
  /* a fraction drawn the way it is written on paper (numerator over denominator); an expression or equation goes on ONE line (.tn-eq) */
  var fr = function (a, b) { return '<span class="tn-fr"><span class="tn-fr__n">' + a + '</span><span class="tn-fr__d">' + b + '</span></span>'; };
  var eq = function (h) { return '<span class="tn-eq"><b>' + h + '</b></span>'; };
  var W = [2.5, 2.5, 0.75, 0.75, 0.75, 0.75, 1, 1];

  /* type: 'number' (se scrie un număr) sau 'choice' (varianta corectă are id-ul din `answer`).
     ref = unde se găsește materia în manuale (clasa, capitolul și paragraful din cuprins) */
  var BANK = {
    7: [
      { topic: 'Calcul cu numere naturale', type: 'number', answer: '36',
        ref: 'manualul clasei a 5-a, Capitolul 1, §5 și §7 (puterile și ordinea efectuării operațiilor)',
        tip: 'Întâi parantezele, apoi puterile, apoi înmulțirea și împărțirea (de la stânga la dreapta), la urmă adunarea și scăderea. Scrie fiecare pas pe rând.',
        html: 'Calculează:' + eq('(' + sup('2', '5') + ' + 3 · 14) : 2 − ' + sup('5', '2') + ' + 4 · (36 : 9 + 2)') },
      { topic: 'Fracții și numere zecimale', type: 'number', answer: '8.5',
        ref: 'manualul clasei a 5-a, Capitolul 4 (Fracții) și Capitolul 5 (Numere zecimale)',
        tip: 'Calculează trei pătrimi din 12, apoi împarte zecimalele (împărțirea lui 1,2 la 0,4 e ca împărțirea lui 12 la 4) și abia la urmă adună și scade. Răspunsul poate avea virgulă.',
        html: 'Calculează:' + eq(fr(3, 4) + ' · 12 + 2,5 − 1,2 : 0,4') },
      { topic: 'Divisibilitate', type: 'number', answer: '6',
        ref: 'manualul clasei a 6-a, Capitolul 1, §2 (divizibilitate, cel mai mare divizor comun)',
        tip: 'Latura celei mai mari parcele pătrate este cel mai mare divizor comun al lui 84 și 126. Apoi vezi câte laturi încap pe fiecare dimensiune.',
        html: 'Un teren dreptunghiular are lungimea <b>126 m</b> și lățimea <b>84 m</b>. El trebuie împărțit în parcele pătrate egale, cât mai mari, fără să rămână teren. Câte parcele se obțin?' },
      { topic: 'Rapoarte', type: 'number', answer: '28',
        ref: 'manualul clasei a 6-a, Capitolul 4, §1 și §2 (rapoarte și proporții)',
        tip: 'Dacă raportul e de 3 la 5, împarte suma în 3 + 5 = 8 părți egale. Află cât e o parte, apoi diferența dintre cele două numere este de 2 părți.',
        html: 'Lungimile a două segmente sunt în raportul <b>' + fr(3, 5) + '</b>, iar suma lor este <b>112 cm</b>. Cu câți centimetri este mai lung segmentul mai mare?' },
      { topic: 'Numere întregi și ecuații', type: 'number', answer: '31',
        ref: 'manualul clasei a 6-a, Capitolul 2, §5 până la §8 (înmulțirea numerelor întregi și ecuațiile în mulțimea ℤ)',
        tip: 'Desfaci parantezele cu atenție la semne, aduni termenii cu x într-o parte și numerele în cealaltă, apoi împarți la numărul din fața lui x.',
        html: 'Rezolvă în mulțimea numerelor întregi ecuația:' + eq('3 · (x − 4) − 2 · (x + 1) = (−5) · (−2) + 7') + 'Cât este <b>x</b>?' },
      { topic: 'Unghiuri', type: 'number', answer: '132',
        ref: 'manualul clasei a 6-a, Capitolul 5, §2 (unghiuri, unghiuri adiacente și suplementare)',
        tip: 'Două unghiuri adiacente suplementare au suma 180°. Notează unghiul mic cu y, scrie pe celălalt cu y și rezolvă ecuația.',
        html: 'Unghiurile <b>AOB</b> și <b>BOC</b> sunt adiacente și suplementare. Măsura unghiului <b>AOB</b> este cu <b>36°</b> mai mare decât dublul măsurii unghiului <b>BOC</b>. Cât este măsura unghiului <b>AOB</b>, în grade?' },
      { topic: 'Fracții și procente', type: 'number', answer: '3000',
        ref: 'manualul clasei a 5-a, Capitolul 4, §5 (aflarea unei fracții dintr-un număr) și manualul clasei a 6-a, Capitolul 4, §5 și §6 (procente)',
        tip: 'Notează suma totală cu un număr necunoscut (sau cu 100%). Scade pe rând ce s-a cheltuit: întâi două cincimi, apoi 30% din ce a rămas. Restul de 1260 de lei e partea rămasă.',
        html: 'Un grup de elevi a cheltuit în excursie <b>' + fr(2, 5) + '</b> din banii strânși pe transport, <b>30%</b> din restul banilor pe masă, iar ultimii <b>1260 de lei</b> pe bilete. Câți lei au strâns în total?' },
      { topic: 'Volum și unități de măsură', type: 'number', answer: '24',
        ref: 'manualul clasei a 5-a, Capitolul 7, §3 (unități de măsură pentru volum) și manualul clasei a 6-a, Capitolul 5, §5 (corpuri geometrice)',
        tip: 'Află înălțimea apei acum și înălțimea dorită, apoi diferența. Volumul adăugat este lungime · lățime · diferența de înălțime, în cm³. Un litru este 1 dm³ = 1000 cm³.',
        html: 'Un acvariu în formă de paralelipiped dreptunghic are baza cu dimensiunile <b>80 cm</b> și <b>40 cm</b> și înălțimea <b>50 cm</b>. Apa din el ajunge la <b>' + fr(3, 4) + '</b> din înălțime. Câți litri de apă trebuie turnați ca nivelul apei să ajungă la <b>90%</b> din înălțime?' }
    ]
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

  /* un număr scris de elev: "204", "204 lei", "17,0", "x = 17", "−3", "24 litri" */
  function num(v) {
    var s = String(v == null ? '' : v).toLowerCase().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.').replace(/^[a-z]=/, '');
    var m = /^(-?\d+(?:\.\d+)?)(?:lei|cm|m|pagini|grade|°|l|litri|parcele|zile)?$/.exec(s);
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
          id: 'c' + cls + 'q' + (i + 1), topic: d.topic, html: d.html, type: d.type, points: W[i], answer: d.answer, ref: d.ref, tip: d.tip,
          options: (d.options || []).map(function (o) { return { id: o[0], html: o[1] }; })
        };
      });
    },
    score: function (qs, ans) {
      var pts = 0, max = 0, by = {}, order = [];
      qs.forEach(function (q, i) {
        var ok = right(q, ans[i]);
        max += q.points; if (ok) pts += q.points;
        if (!by[q.topic]) { by[q.topic] = { name: q.topic, got: 0, max: 0, ref: q.ref, tip: q.tip }; order.push(q.topic); }
        by[q.topic].max += q.points; if (ok) by[q.topic].got += q.points;
      });
      var grade = Math.max(1, Math.min(10, Math.round(max ? pts / max * 10 : 0)));
      var band = BANDS.filter(function (b) { return grade >= b.min; })[0];
      var topics = order.map(function (t) { return { name: by[t].name, got: by[t].got, max: by[t].max }; });
      var weak = order.map(function (t) { return by[t]; }).filter(function (t) { return t.got < t.max; })
        .sort(function (a, b) { return (a.got / a.max) - (b.got / b.max) || b.max - a.max; });
      var recs = weak.slice(0, 3).map(function (t) { return { title: 'Recapitulează: ' + t.name, text: (t.tip || 'Aici ai pierdut puncte.') + (t.ref ? ' Găsești materia în ' + t.ref + '.' : '') }; });
      if (!recs.length) recs.push({ title: 'Ești pe drum bun', text: 'Poți trece direct la exerciții mai grele și la simulări.' });
      recs.push({ title: 'Ia o grupă, ca să nu înveți singur', text: 'Un profesor te ajută unde te blochezi. Scrie-ne și îți găsim grupa potrivită.' });
      return { grade: grade, points: pts, max: max, level: 'Nivel ' + band.level, levelSub: band.sub, topics: topics, recs: recs };
    },
    _bank: BANK, _bands: BANDS, _weights: W, _right: right, _num: num
  };

  root.TeoremaTestBank = Bank;
})(typeof window !== 'undefined' ? window : globalThis);

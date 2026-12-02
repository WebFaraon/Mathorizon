/* ============================================================
   Teorema: banca testului de nivel (test-nivel.html), pornită 2026-12-02, refăcută pe manualele clasei a 5-a și a 6-a
   ============================================================
   Se citește înainte de js/test-nivel.js și pune în `window.TeoremaTestBank` cele patru cârlige pe care le cere pagina:
     ready(cls)               -> true dacă există test pentru clasa respectivă
     questions(cls)           -> cele 8 exerciții ale clasei
     score(questions, answers)-> { grade, points, max, level, levelSub, topics, recs }

   Teste existente: clasele a 5-a până la a 12-a. Un elev care intră într-o clasă e testat pe ce a învățat în clasa de dinainte
   (cuprinsul manualelor oficiale din Republica Moldova, dat de fondator): testul pentru clasa a 7-a se bazează pe manualele clasei a 5-a
   și a 6-a, cel pentru clasa a 8-a pe manualul clasei a 7-a, cel pentru a 9-a pe manualul clasei a 8-a, cel pentru a 10-a pe manualul clasei
   a 9-a; cel pentru a 5-a pe manualul clasei a 4-a, a 6-a pe a 5-a, a 11-a pe a 10-a, a 12-a pe a 11-a. Textele exercițiilor și ale recomandărilor sunt scrise
   de AI și NU sunt validate de profesori: trebuie citite înainte să se dea testul elevilor.

   Cum e construit testul (decis cu fondatorul):
     exercițiile 1 și 2: ușoare, 2,5 puncte fiecare. Cine le face pe amândouă are 5 garantat;
     exercițiile 3 până la 6: medii, 0,75 puncte fiecare, nota ajunge între 6 și 8;
     exercițiile 7 și 8: cele mai grele, 1 punct fiecare. Cine le face are 9 sau 10 și e bun pentru grupe de nivel 8-9 sau 9-10.
   Total 10 puncte. Nota = punctele rotunjite, între 1 și 10. Exercițiile din a doua jumătate cer mai mulți pași de calcul pe caiet
   (testul are 50 de minute). Răspunsul e un singur număr, fără punctaj parțial.
   Nivelul grupei se alege din notă (tabelul `BANDS`), confirmat de fondator la 2026-12-02.
   Răspunsul e un număr; se acceptă și unitatea (lei, cm, km, ore, %, m², litri, grade). Exercițiile cu mai multe linii (ecuații, sisteme)
   le scriu cu `eq(...)`, fracțiile cu `fr(a, b)`, radicalii cu `rt(x)`.
   Cum se adaugă o clasă: o intrare nouă în `BANK` (8 exerciții, aceleași greutăți) și completarea `check-test-nivel.mjs`.
   ============================================================ */
(function (root) {
  'use strict';

  var sup = function (b, e) { return b + '<sup>' + e + '</sup>'; };
  /* a fraction drawn the way it is written on paper (numerator over denominator); an expression or equation goes on ONE line (.tn-eq) */
  /* a square root drawn with its bar over the number */
  var rt = function (x) { return '<span class="tn-rt">√<span class="tn-rt__v">' + x + '</span></span>'; };
  var fr = function (a, b) { return '<span class="tn-fr"><span class="tn-fr__n">' + a + '</span><span class="tn-fr__d">' + b + '</span></span>'; };
  var eq = function (h) { return '<span class="tn-eq"><b>' + h + '</b></span>'; };
  var sub = function (b, i) { return b + '<sub>' + i + '</sub>'; };
  /* a matrix (round brackets) or, with kind 'd', a determinant (vertical bars); rows = array of arrays */
  var mx = function (rows, kind) {
    return '<span class="tn-mx' + (kind === 'd' ? ' tn-mx--d' : '') + '" style="--c:' + rows[0].length + '">' + rows.map(function (r) { return r.map(function (c) { return '<span>' + c + '</span>'; }).join(''); }).join('') + '</span>';
  };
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
    ],

    /* clasa a 8-a: se testează materia clasei a 7-a (manualul clasei a 7-a, Algebră și Geometrie) */
    8: [
      { topic: 'Calcul cu numere reale', type: 'number', answer: '-4',
        ref: 'manualul clasei a 7-a, Algebră, Capitolul 1, §3 și §4 (numere reale, operații cu numere reale)',
        tip: 'Întâi rădăcinile și puterile (atenție: la (−2)² minus la pătrat dă plus), apoi înmulțirile și împărțirile, la urmă adunările și scăderile.',
        html: 'Calculează:' + eq(rt(144) + ' : 4 − 3 · ' + sup('(−2)', '2') + ' + ' + sup('5', '2') + ' : 5') },
      { topic: 'Calcul algebric', type: 'number', answer: '84',
        ref: 'manualul clasei a 7-a, Algebră, Capitolul 2, §3 (formulele de calcul prescurtat)',
        tip: 'Poți înlocui x direct în expresie, sau mai întâi folosești formulele pentru pătratul sumei și pătratul diferenței: expresia se reduce la 12x.',
        html: 'Calculează valoarea expresiei' + eq(sup('(x + 3)', '2') + ' − ' + sup('(x − 3)', '2')) + 'pentru <b>x = 7</b>.' },
      { topic: 'Funcții', type: 'number', answer: '14',
        ref: 'manualul clasei a 7-a, Algebră, Capitolul 3, §3 și §4 (graficul funcției, funcția de gradul I)',
        tip: 'Scrie f(1) = 5 și f(−2) = −4. Scade cele două egalități ca să afli a, apoi află b și calculează f(4).',
        html: 'Graficul funcției <b>f(x) = ax + b</b> trece prin punctele <b>A(1, 5)</b> și <b>B(−2, −4)</b>. Cât este <b>f(4)</b>?' },
      { topic: 'Unghiuri în triunghi', type: 'number', answer: '80',
        ref: 'manualul clasei a 7-a, Geometrie, Capitolul 4, §1 și §3 (unghiul exterior, triunghiul isoscel)',
        tip: 'Unghiul exterior și unghiul B al triunghiului sunt suplementare (suma 180°). Într-un triunghi isoscel unghiurile de la bază sunt egale, iar suma unghiurilor este 180°.',
        html: 'În triunghiul isoscel <b>ABC</b>, cu <b>AB = AC</b>, unghiul exterior de la vârful <b>B</b> măsoară <b>130°</b>. Cât măsoară unghiul <b>A</b>, în grade?' },
      { topic: 'Inecuații', type: 'number', answer: '13',
        ref: 'manualul clasei a 7-a, Algebră, Capitolul 4, §4 și §5 (inecuații cu o necunoscută, inecuații de gradul I)',
        tip: 'Rezolvă fiecare inecuație separat, ca pe o ecuație (atenție la sensul semnului când împarți sau înmulțești cu un număr negativ), apoi caută numerele întregi comune celor două intervale.',
        html: 'Câte numere întregi <b>x</b> verifică <b>simultan</b> cele două inecuații?' + eq('3x − 7 ≤ 11') + eq('2x + 5 > −9') },
      { topic: 'Linia mijlocie', type: 'number', answer: '18',
        ref: 'manualul clasei a 7-a, Geometrie, Capitolul 3, §2 (linia mijlocie a triunghiului)',
        tip: 'Fiecare latură a triunghiului MNP este linie mijlocie în ABC, deci este jumătate din latura cu care e paralelă. Perimetrul lui ABC este dublul perimetrului lui MNP.',
        html: 'În triunghiul <b>ABC</b>, laturile <b>AB</b> și <b>AC</b> au lungimile <b>20 cm</b> și <b>16 cm</b>. Punctele <b>M</b>, <b>N</b>, <b>P</b> sunt mijloacele laturilor <b>AB</b>, <b>BC</b>, <b>AC</b>, iar perimetrul triunghiului <b>MNP</b> este <b>27 cm</b>. Cât este lungimea laturii <b>BC</b>, în cm?' },
      { topic: 'Funcții și arii', type: 'number', answer: '9',
        ref: 'manualul clasei a 7-a, Algebră, Capitolul 3, §1, §3 și §4 (sistemul de coordonate, graficul funcției de gradul I)',
        tip: 'Pe axa Ox ordonata este 0 (rezolvă f(x) = 0), iar pe axa Oy abscisa este 0 (calculează f(0)). Triunghiul AOB este dreptunghic în O, deci aria este jumătate din produsul catetelor.',
        html: 'Graficul funcției <b>f(x) = 2x − 6</b> intersectează axa <b>Ox</b> în punctul <b>A</b> și axa <b>Oy</b> în punctul <b>B</b>. Calculează aria triunghiului <b>AOB</b>, unde <b>O</b> este originea sistemului de coordonate (în unități pătrate).' },
      { topic: 'Probleme cu ecuații', type: 'number', answer: '180',
        ref: 'manualul clasei a 7-a, Algebră, Capitolul 4, §3 (rezolvarea problemelor cu ajutorul ecuațiilor)',
        tip: 'Notează lungimea drumului cu x. Scrie cât s-a parcurs în fiecare zi, în funcție de x, adună cele trei părți și egalează suma cu x. Rezolvă apoi ecuația cu numitori.',
        html: 'Un drum a fost parcurs în trei zile. În prima zi s-au parcurs <b>' + fr(2, 5) + '</b> din drum, în a doua zi cu <b>18 km</b> mai puțin decât în prima zi, iar în a treia zi ultimii <b>54 km</b>. Câți kilometri are drumul?' }
    ],

    /* clasa a 9-a: se testează materia clasei a 8-a (manualul clasei a 8-a, Algebră și Geometrie) */
    9: [
      { topic: 'Puteri și radicali', type: 'number', answer: '-1',
        ref: 'manualul clasei a 8-a, Algebră, Capitolul 1, §3 și §4 (puteri și radicali)',
        tip: 'Puterea cu exponent negativ înseamnă inversul: 2 la minus 3 este 1 împărțit la 2 la puterea a treia. Rădăcinile se împart sub un singur radical, iar orice număr nenul la puterea 0 este 1.',
        html: 'Calculează:' + eq(sup('2', '−3') + ' · 16 + ' + rt(45) + ' : ' + rt(5) + ' − ' + sup('(' + rt(7) + ')', '2') + ' + ' + sup('3', '0')) },
      { topic: 'Ecuații de gradul I', type: 'number', answer: '7',
        ref: 'manualul clasei a 8-a, Algebră, Capitolul 3, §1 (ecuații de gradul I cu o necunoscută)',
        tip: 'Înmulțește ecuația cu 6 (cel mai mic multiplu comun al numitorilor) ca să scapi de fracții, apoi desfă parantezele cu atenție la semne.',
        html: 'Rezolvă ecuația:' + eq(fr('x + 3', 2) + ' − ' + fr('x − 1', 3) + ' = 3') + 'Cât este <b>x</b>?' },
      { topic: 'Sisteme de ecuații', type: 'number', answer: '13',
        ref: 'manualul clasei a 8-a, Algebră, Capitolul 3, §2 (sisteme de ecuații de gradul I)',
        tip: 'Din a doua ecuație scoate y în funcție de x și înlocuiește în prima (metoda substituției), sau înmulțește a doua ecuație cu 3 și adun-o la prima. Apoi calculează suma pătratelor.',
        html: 'Rezolvă sistemul de ecuații:' + eq('2x + 3y = 12') + eq('5x − y = 13') + 'Cât este <b>' + sup('x', '2') + ' + ' + sup('y', '2') + '</b>?' },
      { topic: 'Funcția de gradul I', type: 'number', answer: '-7',
        ref: 'manualul clasei a 8-a, Algebră, Capitolul 4, §2 (funcția de gradul I)',
        tip: 'Înlocuiește x = 2 și f(x) = 8 în formula funcției și află m. Apoi scrie funcția completă și calculează f(−3).',
        html: 'Graficul funcției <b>f(x) = (m + 1)x + m</b> trece prin punctul <b>A(2, 8)</b>. Cât este <b>f(−3)</b>?' },
      { topic: 'Ecuații de gradul II', type: 'number', answer: '28',
        ref: 'manualul clasei a 8-a, Algebră, Capitolul 5, §6 (relațiile lui Viète)',
        tip: 'Nu e nevoie să afli soluțiile. Relațiile lui Viète dau suma lor (6) și produsul lor (4), iar suma pătratelor este pătratul sumei minus dublul produsului.',
        html: 'Numerele <b>x<sub>1</sub></b> și <b>x<sub>2</sub></b> sunt soluțiile ecuației' + eq(sup('x', '2') + ' − 6x + 4 = 0') + 'Cât este <b>' + sup('x<sub>1</sub>', '2') + ' + ' + sup('x<sub>2</sub>', '2') + '</b>?' },
      { topic: 'Triunghiul dreptunghic', type: 'number', answer: '7.2',
        ref: 'manualul clasei a 8-a, Geometrie, Capitolul 4, §1 și §2 (teorema înălțimii, teorema lui Pitagora)',
        tip: 'Află ipotenuza cu teorema lui Pitagora. Apoi aria triunghiului se poate scrie în două feluri: jumătate din produsul catetelor sau jumătate din produsul ipotenuzei cu înălțimea.',
        html: 'Un triunghi dreptunghic are catetele de <b>9 cm</b> și <b>12 cm</b>. Cât este lungimea înălțimii duse din vârful unghiului drept pe ipotenuză, în cm?' },
      { topic: 'Asemănarea triunghiurilor', type: 'number', answer: '12',
        ref: 'manualul clasei a 8-a, Geometrie, Capitolul 3, §1 și §2 (teorema lui Thales, triunghiuri asemenea) și Capitolul 2, §3 (trapezul)',
        tip: 'Triunghiurile AOB și COD sunt asemenea, pentru că AB este paralelă cu CD. Raportul de asemănare este 18 la 12, adică 3 la 2, deci AO reprezintă 3 din cele 5 părți ale diagonalei AC.',
        html: 'În trapezul <b>ABCD</b>, cu <b>AB ∥ CD</b>, bazele au lungimile <b>AB = 18 cm</b> și <b>CD = 12 cm</b>. Diagonalele <b>AC</b> și <b>BD</b> se intersectează în <b>O</b>, iar <b>AC = 20 cm</b>. Cât este lungimea segmentului <b>AO</b>, în cm?' },
      { topic: 'Dreptunghi: diagonală și perimetru', type: 'number', answer: '300',
        ref: 'manualul clasei a 8-a, Algebră, Capitolul 2, §2 (formule de calcul prescurtat) și Geometrie, Capitolul 4, §2 (teorema lui Pitagora)',
        tip: 'Notează laturile cu a și b. Din perimetru, a + b = 35; din teorema lui Pitagora, a² + b² = 625. Folosește pătratul sumei, (a + b)² = a² + 2ab + b², ca să afli produsul ab, adică aria.',
        html: 'Un teren dreptunghiular are perimetrul de <b>70 m</b> și diagonala de <b>25 m</b>. Calculează aria terenului, în m².' }
    ],

    /* clasa a 10-a: se testează materia clasei a 9-a (manualul clasei a 9-a, Algebră și Geometrie) */
    10: [
      { topic: 'Puteri și radicali', type: 'number', answer: '5',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 1, §3 (puteri și radicali)',
        tip: 'Înmulțește fiecare termen din paranteză cu rădăcina din 2 (rădăcina din 18 ori rădăcina din 2 este rădăcina din 36). Puterea cu exponent negativ înseamnă inversul: 3 la minus 2 este 1 împărțit la 9.',
        html: 'Calculează:' + eq('(' + rt(18) + ' − ' + rt(8) + ') · ' + rt(2) + ' + ' + sup('3', '−2') + ' · 27') },
      { topic: 'Ecuații de gradul II', type: 'number', answer: '7',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 4, §2 (ecuații de gradul II cu o necunoscută)',
        tip: 'Calculează discriminantul Δ = b² − 4ac, apoi folosește formula soluțiilor. Sau caută două numere cu suma 5 și produsul −14.',
        html: 'Rezolvă ecuația:' + eq(sup('x', '2') + ' − 5x − 14 = 0') + 'Care este soluția pozitivă?' },
      { topic: 'Rapoarte algebrice', type: 'number', answer: '1.5',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 2, §2 și §4 (amplificarea și simplificarea rapoartelor algebrice, transformări identice)',
        tip: 'Descompune în factori numărătorul (x² − 9 = (x − 3)(x + 3)) și numitorul (x² − 3x = x(x − 3)), simplifică raportul și abia apoi înlocuiește x.',
        html: 'Calculează valoarea expresiei' + eq(fr(sup('x', '2') + ' − 9', sup('x', '2') + ' − 3x')) + 'pentru <b>x = 6</b>.' },
      { topic: 'Probabilități', type: 'number', answer: '65',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 6, §1 și §2 (evenimente, probabilitate)',
        tip: 'Probabilitatea este raportul dintre numărul cazurilor favorabile și al celor posibile. Sunt 20 de bile, iar cele care nu sunt albe sunt 5 + 8. Apoi transformă raportul în procente.',
        html: 'O urnă conține <b>5</b> bile roșii, <b>7</b> bile albe și <b>8</b> bile negre, toate la fel la atingere. Se extrage la întâmplare o bilă. Care este probabilitatea, în procente, ca bila extrasă să <b>nu</b> fie albă?' },
      { topic: 'Funcția de gradul II', type: 'number', answer: '-4',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 3, §3 (funcția de gradul II)',
        tip: 'Graficul este o parabolă cu ramurile în sus, deci cea mai mică valoare este ordonata vârfului. Abscisa vârfului este −b : 2a = 3, apoi calculezi f(3).',
        html: 'Care este cea mai mică valoare pe care o ia funcția' + eq('f(x) = ' + sup('x', '2') + ' − 6x + 5') + '?' },
      { topic: 'Inecuații de gradul II', type: 'number', answer: '9',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 5, §2 (inecuații de gradul II, metoda intervalelor)',
        tip: 'Află rădăcinile ecuației de gradul II asociate și folosește metoda intervalelor: expresia este negativă sau zero între rădăcini. Numără apoi numerele întregi din acel interval, inclusiv capetele.',
        html: 'Câte numere întregi <b>x</b> verifică inecuația' + eq(sup('x', '2') + ' − 4x − 12 ≤ 0') + '?' },
      { topic: 'Piramida', type: 'number', answer: '240',
        ref: 'manualul clasei a 9-a, Geometrie, Capitolul 3, §3 (piramida) și Capitolul 2, §3 (aria triunghiului)',
        tip: 'Apotema piramidei se află cu teorema lui Pitagora, în triunghiul dreptunghic format din înălțime, jumătate din latura bazei și apotemă. Aria laterală este suma ariilor celor 4 fețe triunghiulare egale.',
        html: 'O piramidă patrulateră regulată are latura bazei de <b>12 cm</b> și înălțimea de <b>8 cm</b>. Calculează aria laterală a piramidei, în cm².' },
      { topic: 'Probleme cu ecuații raționale', type: 'number', answer: '30',
        ref: 'manualul clasei a 9-a, Algebră, Capitolul 4, §3 și §5 (ecuații raționale, probleme cu ecuații)',
        tip: 'Într-o oră primul robinet umple o douăzecime din bazin, iar cele două împreună o douăsprezecime. Notează cu x orele celui de-al doilea, scrie ecuația cu numitori și rezolv-o.',
        html: 'Două robinete umplu împreună un bazin în <b>12 ore</b>. Primul robinet, singur, îl umple în <b>20 de ore</b>. În câte ore îl umple al doilea robinet, singur?' }
    ],

    /* clasa a 5-a: se testează materia clasei a 4-a (manualul clasei a 4-a, cuprinsul are lecții, nu paragrafe numerotate) */
    5: [
      { topic: 'Calcul cu numere naturale', type: 'number', answer: '44000',
        ref: 'manualul clasei a 4-a, Capitolul 4 (înmulțirea cu un număr de o cifră) și Capitolul 3 (adunarea și scăderea numerelor mai mari decât 10 000)',
        tip: 'Înmulțirea se face înaintea adunării și scăderii. Calculează întâi 2 · 6 500, apoi efectuează scăderea și adunarea de la stânga la dreapta.',
        html: 'Calculează:' + eq('48 000 − 2 · 6 500 + 9 000') },
      { topic: 'Perimetrul dreptunghiului', type: 'number', answer: '410',
        ref: 'manualul clasei a 4-a, Capitolul 6 („Perimetrul dreptunghiului")',
        tip: 'Perimetrul este suma lungimilor tuturor laturilor: două lungimi și două lățimi. Poți aduna lungimea cu lățimea și să înmulțești rezultatul cu 2.',
        html: 'Un teren dreptunghiular are lungimea de <b>125 m</b> și lățimea de <b>80 m</b>. Cât este perimetrul terenului, în metri?' },
      { topic: 'Probleme despre cumpărături', type: 'number', answer: '80',
        ref: 'manualul clasei a 4-a, Capitolul 4 („Probleme despre cumpărături")',
        tip: 'Află mai întâi cât costă caietele (6 ori prețul unui caiet) și cât costă pixurile, apoi adună cele două sume. Restul este diferența dintre suma dată și cât s-a plătit.',
        html: 'Maria cumpără <b>6 caiete</b> a câte <b>14 lei</b> bucata și <b>4 pixuri</b> a câte <b>9 lei</b> bucata. Ea plătește cu o bancnotă de <b>200 de lei</b>. Câți lei primește rest?' },
      { topic: 'Fracții dintr-un număr', type: 'number', answer: '300',
        ref: 'manualul clasei a 4-a, Capitolul 5 („Aflarea unei fracții dintr-un număr")',
        tip: 'Împarte 480 la 8 ca să afli cât este o optime, apoi înmulțește cu 3. Scade din 480 ce s-a cheltuit.',
        html: 'Ion avea <b>480 de lei</b> și a cheltuit <b>' + fr(3, 8) + '</b> din această sumă. Câți lei i-au rămas?' },
      { topic: 'Probleme cu suma și diferența', type: 'number', answer: '340',
        ref: 'manualul clasei a 4-a, Capitolul 3 („Probleme cu două sume sau două diferențe")',
        tip: 'Dacă scazi diferența din sumă, obții dublul numărului mai mic. Împarte la 2 și află numărul mic, apoi adaugă diferența ca să obții numărul mare.',
        html: 'Suma a două numere naturale este <b>560</b>, iar diferența lor este <b>120</b>. Care este numărul mai mare?' },
      { topic: 'Timpul', type: 'number', answer: '335',
        ref: 'manualul clasei a 4-a, Capitolul 6 („Unități de măsură pentru timp")',
        tip: 'Calculează întâi cât timp trece de la 8:45 până la 14:45, apoi scade cele 25 de minute în plus. O oră are 60 de minute.',
        html: 'Un tren pleacă la ora <b>8:45</b> și ajunge la ora <b>14:20</b>, în aceeași zi. Câte minute a durat călătoria?' },
      { topic: 'Probleme în mai mulți pași', type: 'number', answer: '6075',
        ref: 'manualul clasei a 4-a, Capitolul 5 („Aflarea unei fracții dintr-un număr") și Capitolul 4 („Rezolvare și creare de exerciții și probleme")',
        tip: 'Află mai întâi câte kilograme de mere sunt în total (24 de lăzi a câte 25 kg). Apoi află cât este o optime, 3 optimi și restul. Calculează banii pentru fiecare parte și adună-i.',
        html: 'Un magazin a primit <b>24 de lăzi</b> cu câte <b>25 kg</b> de mere în fiecare. Din toată cantitatea, <b>' + fr(3, 8) + '</b> s-a vândut cu <b>12 lei</b> kilogramul, iar restul cu <b>9 lei</b> kilogramul. Câți lei s-au încasat în total?' },
      { topic: 'Probleme cu mai multe numere', type: 'number', answer: '120',
        ref: 'manualul clasei a 4-a, Capitolul 3 („Probleme cu două sume sau două diferențe") și Capitolul 4 („Rezolvare și creare de exerciții și probleme")',
        tip: 'Notează suma Anei cu o bară. Bogdan are o bară și încă 30 de lei, iar Corina are două bare. Desenează cele patru bare și scade cei 30 de lei din total, apoi împarte la 4.',
        html: 'Ana, Bogdan și Corina au împreună <b>270 de lei</b>. Bogdan are cu <b>30 de lei</b> mai mult decât Ana, iar Corina are de <b>2 ori</b> cât are Ana. Câți lei are Corina?' }
    ],

    /* clasa a 6-a: se testează materia clasei a 5-a (manualul clasei a 5-a, Capitolele 1 până la 7) */
    6: [
      { topic: 'Ordinea operațiilor și puteri', type: 'number', answer: '46',
        ref: 'manualul clasei a 5-a, Capitolul 1, §5 și §7 (ridicarea la putere, ordinea efectuării operațiilor)',
        tip: 'Întâi puterea și parantezele, apoi înmulțirile și împărțirile, la urmă adunările și scăderile. Atenție: 3 la a patra este 3 · 3 · 3 · 3.',
        html: 'Calculează:' + eq('(' + sup('3', '4') + ' − 5 · 12) · 2 + 100 : 25') },
      { topic: 'Fracții dintr-un număr', type: 'number', answer: '54',
        ref: 'manualul clasei a 5-a, Capitolul 4, §5 (aflarea unei fracții dintr-un număr)',
        tip: 'Ca să afli o fracție dintr-un număr, împarți numărul la numitor și înmulțești cu numărătorul. Calculează separat cele două părți, apoi adună-le.',
        html: 'Calculează:' + eq(fr(2, 3) + ' din 45 + ' + fr(3, 5) + ' din 40') },
      { topic: 'Numere zecimale', type: 'number', answer: '37.85',
        ref: 'manualul clasei a 5-a, Capitolul 5, §4 și §5 (adunarea, scăderea, înmulțirea și împărțirea numerelor zecimale)',
        tip: 'Efectuează întâi înmulțirile și împărțirea, fiecare separat, ținând cont de virgulă. Apoi adună și scade de la stânga la dreapta. Răspunsul are virgulă.',
        html: 'Calculează:' + eq('4,25 · 8 − 12,6 : 4 + 0,35 · 20') },
      { topic: 'Divizibilitate', type: 'number', answer: '30',
        ref: 'manualul clasei a 5-a, Capitolul 3, §1 și §2 (divizor, multiplu, criterii de divizibilitate)',
        tip: 'Un număr divizibil cu 2, cu 3 și cu 5 este multiplu de 30. Află cel mai mic și cel mai mare multiplu de 30 cu trei cifre, apoi numără-i.',
        html: 'Câte numere naturale de trei cifre sunt divizibile cu <b>2</b>, cu <b>3</b> și cu <b>5</b> în același timp?' },
      { topic: 'Unghiuri', type: 'number', answer: '57',
        ref: 'manualul clasei a 5-a, Capitolul 6, §2 (unghiuri)',
        tip: 'Două unghiuri complementare au suma 90°. Dacă unul este cu 24° mai mare, scoate cei 24° din 90° și împarte rămasul în două părți egale.',
        html: 'Două unghiuri sunt complementare. Unul dintre ele măsoară cu <b>24°</b> mai mult decât celălalt. Cât măsoară unghiul mai mare, în grade?' },
      { topic: 'Unități de măsură pentru arie', type: 'number', answer: '120',
        ref: 'manualul clasei a 5-a, Capitolul 7, §2 (unități de măsură pentru arie)',
        tip: 'Aria dreptunghiului este lungimea înmulțită cu lățimea, în metri pătrați. Un ar este 100 de metri pătrați.',
        html: 'Un teren dreptunghiular are lungimea de <b>150 m</b> și lățimea de <b>80 m</b>. Câți ari are terenul?' },
      { topic: 'Fracții în probleme', type: 'number', answer: '80',
        ref: 'manualul clasei a 5-a, Capitolul 4, §5 (aflarea unei fracții dintr-un număr) și Capitolul 1, §8 (metoda mersului invers)',
        tip: 'Începe de la sfârșit. După cartea de 2 cincimi i-au rămas 3 cincimi din sumă. Din acest rest a cheltuit 3 pătrimi, deci i-a rămas 1 pătrime din rest, adică 12 lei. Întoarce-te pas cu pas.',
        html: 'Ana a cheltuit <b>' + fr(2, 5) + '</b> din banii ei pe o carte, apoi <b>' + fr(3, 4) + '</b> din restul banilor pe dulciuri. Acum îi mai rămân <b>12 lei</b>. Câți lei a avut la început?' },
      { topic: 'Probleme cu reducere la unitate', type: 'number', answer: '19',
        ref: 'manualul clasei a 5-a, Capitolul 1, §8 (rezolvarea problemelor: metoda reducerii la unitate)',
        tip: 'Compară cele două cumpărături: mere sunt aceleași, deci diferența de preț vine doar din pere. Află câte kilograme de pere sunt în plus și cât costă în plus, apoi împarte.',
        html: '<b>3 kg</b> de mere și <b>2 kg</b> de pere costă <b>68 de lei</b>, iar <b>3 kg</b> de mere și <b>5 kg</b> de pere costă <b>125 de lei</b>. Câți lei costă un kilogram de pere?' }
    ],

    /* clasa a 11-a: se testează materia clasei a 10-a (manualul clasei a 10-a) */
    11: [
      { topic: 'Logaritmi', type: 'number', answer: '6',
        ref: 'manualul clasei a 10-a, capitolul despre logaritmi (definiția logaritmului și valoarea lui)',
        tip: 'Logaritmul în baza a din numărul a ridicat la puterea n este n. Calculează fiecare logaritm separat: la ce putere ridici 2 ca să obții 32, 5 ca să obții 25 și 10 ca să obții 10.',
        html: 'Calculează:' + eq(sub('log', '2') + ' 32 + ' + sub('log', '5') + ' 25 − lg 10') },
      { topic: 'Valoarea unei funcții', type: 'number', answer: '18',
        ref: 'manualul clasei a 10-a, capitolul despre funcții (valoarea unei funcții într-un punct)',
        tip: 'Înlocuiește x cu 3 în formula funcției și efectuează calculele: întâi puterea, apoi adunarea.',
        html: 'Se dă funcția' + eq('f(x) = ' + sup('x', '2') + ' + 3x') + 'Calculează <b>f(3)</b>.' },
      { topic: 'Trigonometrie', type: 'number', answer: '2.75',
        ref: 'manualul clasei a 10-a, capitolul despre trigonometrie (valorile funcțiilor trigonometrice ale unghiurilor de 30°, 45°, 60°)',
        tip: 'Folosește valorile cunoscute: sinus de 60° este radical din 3 supra 2, iar cosinus de 60° este o doime. Pătratul sinusului de 60° este trei pătrimi. Scrie rezultatul ca număr zecimal.',
        html: 'Calculează:' + eq(sup('sin', '2') + ' 60° + 4 · cos 60°') },
      { topic: 'Ecuații iraționale', type: 'number', answer: '5',
        ref: 'manualul clasei a 10-a, capitolul despre ecuații iraționale (rezolvare prin ridicare la pătrat și verificare)',
        tip: 'Ridică ambii membri la pătrat și rezolvă ecuația de gradul II obținută. Apoi verifică fiecare rădăcină în ecuația inițială: o rădăcină nu convine dacă partea dreaptă a ecuației ar ieși negativă.',
        html: 'Rezolvă ecuația' + eq(rt('x + 11') + ' = x − 1') + 'Care este soluția ei?' },
      { topic: 'Combinatorică', type: 'number', answer: '4',
        ref: 'manualul clasei a 10-a, capitolul despre elemente de combinatorică (combinări)',
        tip: 'Numărul de moduri de a alege 2 elevi dintr-un grup de n elevi este n ori n minus 1, împărțit la 2. Egalează cu 6 și rezolvă ecuația, sau încearcă pe rând n = 3, 4, 5.',
        html: 'Dintr-un grup de <b>n</b> elevi se aleg <b>2</b> elevi pentru un concurs, fără să conteze ordinea. Se pot alege în <b>6</b> moduri. Câți elevi are grupul?' },
      { topic: 'Ecuații logaritmice', type: 'number', answer: '10',
        ref: 'manualul clasei a 10-a, capitolul despre logaritmi (proprietăți) și ecuații logaritmice',
        tip: 'Mai întâi condițiile: x − 6 trebuie să fie pozitiv, deci x este mai mare ca 6. Suma logaritmilor este logaritmul produsului, iar 2 la puterea a cincea este 32. Rezolvă ecuația de gradul II și păstrează doar soluția care respectă condiția.',
        html: 'Rezolvă ecuația' + eq(sub('log', '2') + '(x − 2) + ' + sub('log', '2') + '(x − 6) = 5') + 'Care este soluția ei?' },
      { topic: 'Funcția de gradul II', type: 'number', answer: '-2',
        ref: 'manualul clasei a 10-a, capitolul despre funcția de gradul II (vârful parabolei, valoarea minimă)',
        tip: 'Parabola are ramurile în sus, deci cea mai mică valoare se află în vârf. Abscisa vârfului este minus b supra 2a. Calculează apoi valoarea funcției în acel punct.',
        html: 'Care este cea mai mică valoare pe care o ia funcția' + eq('f(x) = 2' + sup('x', '2') + ' + 8x + 6') + '?' },
      { topic: 'Progresia geometrică', type: 'number', answer: '12',
        ref: 'manualul clasei a 10-a, capitolul despre progresii (progresia geometrică, termenul general)',
        tip: 'Raportul dintre b5 și b2 este q la puterea a treia: 108 împărțit la 4 este 27, deci q este 3. Apoi b3 se obține înmulțind b2 cu q.',
        html: 'Într-o progresie geometrică, al doilea termen este ' + sub('b', '2') + ' = 4, iar al cincilea termen este ' + sub('b', '5') + ' = 108. Află al treilea termen, ' + sub('b', '3') + '.' }
    ],

    /* clasa a 12-a: se testează materia clasei a 11-a (manualul clasei a 11-a) */
    12: [
      { topic: 'Determinanți de ordinul doi', type: 'number', answer: '175',
        ref: 'manualul clasei a 11-a, capitolul despre matrice și determinanți (determinantul de ordinul doi)',
        tip: 'La un determinant de ordinul doi înmulțești elementele de pe diagonala principală și scazi produsul elementelor de pe cealaltă diagonală.',
        html: 'Calculează determinantul' + eq(mx([[20, 5], [5, 10]], 'd')) },
      { topic: 'Derivata unei funcții', type: 'number', answer: '4',
        ref: 'manualul clasei a 11-a, capitolul despre derivate (reguli de derivare, valoarea derivatei într-un punct)',
        tip: 'Derivata lui x la puterea n este n ori x la puterea n minus 1. Derivează fiecare termen al funcției, apoi înlocuiește x cu 2.',
        html: 'Se dă funcția' + eq('f(x) = ' + sup('x', '3') + ' − 2' + sup('x', '2') + ' + 1') + 'Calculează <b>f ′(2)</b>, adică valoarea derivatei în punctul 2.' },
      { topic: 'Limite de funcții', type: 'number', answer: '16',
        ref: 'manualul clasei a 11-a, capitolul despre limite de funcții (limita la infinit a unui raport de polinoame)',
        tip: 'La limita unui raport de două polinoame de același grad, când x tinde la infinit, rezultatul este raportul coeficienților termenilor de grad maxim. Poți și împărți numărătorul și numitorul la x pătrat.',
        html: 'Calculează limita' + eq(sub('lim', 'x→∞') + ' ' + fr('16' + sup('x', '2') + ' + 3x − 1', sup('x', '2') + ' + 5')) },
      { topic: 'Produsul a două matrice', type: 'number', answer: '11',
        ref: 'manualul clasei a 11-a, capitolul despre matrice și determinanți (înmulțirea matricelor)',
        tip: 'Elementul de pe linia a doua și coloana întâi a produsului se obține înmulțind, termen cu termen, linia a doua din prima matrice cu coloana întâi din a doua matrice și adunând produsele.',
        html: 'Se dau matricele' + eq('A = ' + mx([[1, 2], [3, 1]])) + eq('B = ' + mx([[3, 1], [2, 4]])) + 'Care este elementul de pe linia a doua și coloana întâi a matricei <b>A&nbsp;·&nbsp;B</b>?' },
      { topic: 'Punct de extrem', type: 'number', answer: '2.5',
        ref: 'manualul clasei a 11-a, capitolul despre aplicațiile derivatei (puncte de extrem)',
        tip: 'Într-un punct de extrem derivata funcției este zero. Derivează funcția, egalează derivata cu zero și rezolvă ecuația obținută.',
        html: 'Funcția' + eq('f(x) = ' + sup('x', '2') + ' − 5x + 3') + 'are un punct de minim. Folosește derivata și află abscisa acestui punct. Scrie răspunsul ca număr zecimal.' },
      { topic: 'Sisteme de ecuații liniare', type: 'number', answer: '1.5',
        ref: 'manualul clasei a 11-a, capitolul despre sisteme de ecuații liniare (rezolvare prin substituție sau prin regula lui Cramer)',
        tip: 'Din a doua ecuație exprimă y în funcție de x și înlocuiește în prima ecuație. Sau înmulțește a doua ecuație cu 3 și adun-o la prima: se anulează y. Răspunsul este un număr zecimal.',
        html: 'Rezolvă sistemul de ecuații' + eq('4x + 3y = 12') + eq('2x − y = 1') + 'Care este valoarea lui <b>x</b>?' },
      { topic: 'Determinanți de ordinul trei', type: 'number', answer: '-11',
        ref: 'manualul clasei a 11-a, capitolul despre determinanți (determinantul de ordinul trei, regula triunghiului)',
        tip: 'Folosește regula triunghiului (Sarrus): adună produsele de pe diagonala principală și de pe cele două triunghiuri paralele cu ea, apoi scade produsele corespunzătoare diagonalei secundare. Atenție la semne.',
        html: 'Calculează determinantul' + eq(mx([[3, 1, 1], [1, 0, 2], [0, 2, 1]], 'd')) },
      { topic: 'Geometrie în spațiu', type: 'number', answer: '6',
        ref: 'manualul clasei a 11-a, capitolul de geometrie în spațiu (teorema celor trei perpendiculare, distanța de la un punct la o dreaptă)',
        tip: 'Duci AD perpendicular pe BC. Atunci VD este perpendicular pe BC, conform teoremei celor trei perpendiculare. Află BC cu teorema lui Pitagora, apoi AD din aria triunghiului (AB ori AC, împărțit la BC), apoi VD cu teorema lui Pitagora în triunghiul VAD.',
        html: 'Triunghiul <b>ABC</b> este dreptunghic în <b>A</b>, cu <b>AB = 6 cm</b> și <b>AC = 8 cm</b>. Din <b>A</b> se ridică perpendiculara <b>VA</b> pe planul triunghiului, cu <b>VA = 3,6 cm</b>. Calculează distanța de la punctul <b>V</b> la dreapta <b>BC</b>, în cm.' }
    ]
  };

  /* nota -> nivelul grupei (registrul are: Repetat, 4-5, 5-6, 6-7, 7-8, 8-9, 9-10). confirmat de fondator la 2026-12-02. */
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
    var m = /^(-?\d+(?:\.\d+)?)(?:lei|cm|m|km|pagini|grade|°|l|litri|parcele|zile|ore|%|m²|m2|mp|cm²|cm2|ari|ar|ha|kg|min|minute|metri)?$/.exec(s);
    return m ? parseFloat(m[1]) : NaN;
  }
  function right(q, a) {
    if (q.type === 'choice') return String(a) === q.answer;
    var x = num(a), y = num(q.answer);
    return !isNaN(x) && !isNaN(y) && Math.abs(x - y) < 1e-9;
  }

  var Bank = {
    ready: function (cls) { return !!BANK[cls]; },
    classes: function () { return Object.keys(BANK).map(Number).sort(function (a, b) { return a - b; }); },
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

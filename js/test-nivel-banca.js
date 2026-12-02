/* ============================================================
   Teorema: banca testului de nivel (test-nivel.html), pornită 2026-12-02, refăcută pe manualele clasei a 5-a și a 6-a
   ============================================================
   Se citește înainte de js/test-nivel.js și pune în `window.TeoremaTestBank` cele patru cârlige pe care le cere pagina:
     ready(cls)               -> true dacă există test pentru clasa respectivă
     questions(cls)           -> cele 8 exerciții ale clasei
     score(questions, answers)-> { grade, points, max, level, levelSub, topics, recs }

   Teste existente: clasa a 7-a, a 8-a, a 9-a și a 10-a. Un elev care intră într-o clasă e testat pe ce a învățat în clasa de dinainte
   (cuprinsul manualelor oficiale din Republica Moldova, dat de fondator): testul pentru clasa a 7-a se bazează pe manualele clasei a 5-a
   și a 6-a, cel pentru clasa a 8-a pe manualul clasei a 7-a, cel pentru a 9-a pe manualul clasei a 8-a, cel pentru a 10-a pe manualul clasei
   a 9-a. Testele pentru clasele a 5-a, a 6-a, a 11-a și a 12-a nu există încă. Textele exercițiilor și ale recomandărilor sunt scrise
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
    var m = /^(-?\d+(?:\.\d+)?)(?:lei|cm|m|km|pagini|grade|°|l|litri|parcele|zile|ore|%|m²|m2|mp|cm²|cm2)?$/.exec(s);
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

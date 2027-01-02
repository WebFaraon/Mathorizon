/* ============================================================
   Parcurs, clasa a 5-a, capitolul 1: Numere naturale (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele sunt în gens5a.js și gens5b.js, jocurile în games5.js.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   În texte, spațiul dintre clasele unui număr mare („43 805”) devine la sfârșitul fișierului un spațiu care nu se rupe.
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Citirea și scrierea numerelor', short: 'Citire și scriere',
    circles: [
      { id: 'c1', title: 'Cifre, ordine și clase', icon: 'list',
        learn: [
          { title: 'Zece cifre, oricâte numere', p: 'Numerele **0, 1, 2, 3** și așa mai departe se numesc **numere naturale**. Le scriem cu doar zece cifre. Pune bile pe abac și vezi ce număr iese.', game: { k: 'abac', n: 4 } },
          { title: 'Locul contează', p: 'Aceeași cifră valorează altfel după **ordinul** la care stă. Citim ordinele de la dreapta la stânga.', rows: ['# În numărul 5 555', 'la unități: 5', 'la zeci: 50', 'la sute: 500', 'la mii: 5 000'] },
          { title: 'Clasele', p: 'Grupăm cifrele câte trei, de la dreapta. Fiecare grup este o **clasă**: unitățile, miile, milioanele, miliardele. Între clase lăsăm un spațiu mic. La numerele de 4 cifre îl putem sări: 5555.', rows: ['43 805 are 43 de mii și 805 unități', '2 670 100 are 2 milioane, 670 de mii și 100 de unități', '# Un miliard', '1 000 000 000 este o mie de milioane'] }
        ],
        pools: [['c5DigAt', 'c5DigWhere', 'c5DigVal', 'c5AbacUnits', 'c5DigPop', 'c5DigMaze', 'c5Safe'], ['c5DigAt', 'c5DigWhere', 'c5DigVal', 'c5AbacUnits', 'c5DigPop', 'c5DigMaze', 'c5Safe'], ['c5DigAt', 'c5DigVal', 'c5AbacUnits', 'c5DigPop', 'c5DigMaze', 'c5Safe']] },
      { id: 'c2', title: 'Citim și scriem numere', icon: 'book',
        learn: [
          { title: 'Citim pe clase', p: 'Citim întâi clasa din stânga și îi spunem numele, apoi trecem la următoarea.', rows: ['# 43 805', '43 de mii', 'apoi 805', 'patruzeci și trei de mii opt sute cinci'] },
          { title: 'Zero ține locul', p: 'Când lipsește un ordin, scriem acolo **0**. Fără el, celelalte cifre s-ar muta.', rows: ['trei mii cinci se scrie 3 005', 'trei mii cincizeci se scrie 3 050', 'trei mii cinci sute se scrie 3 500'] },
          { title: 'Încearcă pe abac', p: 'Formează numărul **douăzeci de mii patruzeci**. Ce ordine rămân goale?', game: { k: 'abac', n: 5 } }
        ],
        pools: [['c5Write', 'c5ReadMc', 'c5WordMatch', 'c5ReadSwipe', 'c5AbacWords'], ['c5Write', 'c5ReadMc', 'c5WordMatch', 'c5ReadSwipe', 'c5AbacWords'], ['c5Write', 'c5ReadMc', 'c5WordMatch', 'c5ReadSwipe', 'c5AbacWords']] },
      { id: 'c3', title: 'Descompunere și vecini', icon: 'link',
        learn: [
          { title: 'Desfacem numărul', p: 'Orice număr este o **sumă**: fiecare cifră înmulțită cu valoarea ordinului ei.', rows: ['5 703 = 5 000 + 700 + 3', '5 703 = 5 · 1 000 + 7 · 100 + 3'] },
          { title: 'Vecinii unui număr', p: '**Succesorul** vine imediat după număr, deci este cu 1 mai mare. **Predecesorul** este cu 1 mai mic. Numărul 0 nu are predecesor natural.', rows: ['predecesorul lui 400 este 399', 'succesorul lui 399 este 400', '399, 400, 401 sunt numere consecutive'] },
          { title: 'Cel mai mic, cel mai mare', p: 'Cel mai mic număr natural este **0**. Cel mai mare **nu există**: oricât de mare ar fi un număr, îi putem aduna 1.', rows: ['cel mai mare număr de 3 cifre este 999', 'cel mai mic număr de 3 cifre este 100', 'cel mai mic număr de 3 cifre diferite este 102'] }
        ],
        pools: [['c5Join', 'c5JoinFill', 'c5JoinMatch', 'c5PayPlace', 'c5Next', 'c5NextSwipe', 'c5Compose'], ['c5Join', 'c5JoinFill', 'c5JoinMatch', 'c5PayPlace', 'c5Next', 'c5NextSwipe', 'c5Extreme', 'c5Compose'], ['c5Join', 'c5JoinFill', 'c5PayPlace', 'c5Next', 'c5Extreme', 'c5Compose']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Comparare și rotunjire', short: 'Comparare, rotunjire',
    circles: [
      { id: 'c1', title: 'Comparăm și ordonăm', icon: 'order',
        learn: [
          { title: 'Numărăm cifrele', p: 'Dacă două numere au **număr diferit de cifre**, mai mare este cel cu mai multe cifre.', rows: ['9 876 < 10 000', '9 876 are 4 cifre, 10 000 are 5'] },
          { title: 'La fel de multe cifre', p: 'Comparăm de la **stânga la dreapta**. Prima cifră diferită hotărăște.', rows: ['# 47 381 și 47 529', 'zecile de mii și miile sunt la fel', 'la sute: 3 < 5', 'deci 47 381 < 47 529'] },
          { title: 'Semnele ≤ și ≥', p: 'Semnul **≤** se citește „mai mic sau egal”. El primește și capătul, semnul **<** nu îl primește.', rows: ['# 3 < x ≤ 6', 'x poate fi 4, 5, 6', '# 3 ≤ x < 6', 'x poate fi 3, 4, 5'] },
          { title: 'Un truc de detectiv', p: 'Ca să ghicești repede un număr, încearcă mereu **mijlocul**. La fiecare răspuns scapi de jumătate dintre posibilități.', rows: ['0 < x < 100, încerci 50', '„mai mic”: 0 < x < 50', 'încerci 25 și așa mai departe'] }
        ],
        pools: [['c5Cmp', 'c5Hilo', 'c5NumWord', 'c5Rank', 'c5IneqMulti', 'c5IneqCount', 'c5GtMaze', 'c5IneqSwipe'], ['c5Cmp', 'c5Hilo', 'c5NumWord', 'c5Rank', 'c5IneqMulti', 'c5IneqCount', 'c5DigMax', 'c5GtMaze', 'c5LtPop'], ['c5Hilo', 'c5NumWord', 'c5Rank', 'c5IneqMulti', 'c5IneqCount', 'c5DigMax', 'c5GtMaze', 'c5LtPop', 'c5IneqSwipe']] },
      { id: 'c2', title: 'Axa numerelor', icon: 'axis',
        learn: [
          { title: 'O dreaptă cu numere', p: 'Axa are o **origine** (numărul 0), un **sens** și o **unitate de măsură**. Fiecărui număr îi corespunde un punct.', iv: { min: 0, max: 10, pts: [[0, '0'], [3, 'A(3)'], [8, 'B(8)']] } },
          { title: 'Mai mare, mai la dreapta', p: 'Dintre două numere, cel mai mare stă mai la **dreapta**. Numărul din paranteză se numește **coordonata** punctului.', iv: { min: 0, max: 10, pts: [[2, 'M(2)'], [9, 'N(9)']] }, rows: ['2 < 9, deci M este la stânga lui N'] },
          { title: 'Cât valorează o diviziune?', p: 'Când pe axă scriu doar câteva numere, afli întâi valoarea unei diviziuni.', rows: ['# De la 100 la 200 sunt 4 diviziuni', '200 − 100 = 100', '100 : 4 = 25', 'o diviziune valorează 25'] }
        ],
        pools: [['c5FlagPut', 'c5FlagRead', 'c5AxHop', 'c5AxMid', 'c5AxSwipe'], ['c5FlagPut', 'c5FlagRead', 'c5AxHop', 'c5AxMid', 'c5AxSwipe'], ['c5FlagPut', 'c5FlagRead', 'c5AxHop', 'c5AxMid']] },
      { id: 'c3', title: 'Rotunjirea', icon: 'repeat',
        learn: [
          { title: 'Spre cel mai apropiat', p: 'A rotunji la zeci înseamnă a găsi **zecea cea mai apropiată**. Alege un număr și lasă bila să se rostogolească.', game: { k: 'roll', lo: 30, step: 10 } },
          { title: 'Regula cifrei din dreapta', p: 'Ne uităm la cifra din **dreapta** ordinului la care rotunjim. Dacă este 0, 1, 2, 3 sau 4, rotunjim în jos. Dacă este 5, 6, 7, 8 sau 9, rotunjim în sus.', rows: ['# 3 847 la zeci: cifra 7', '3 847 ≈ 3 850', '# 3 847 la sute: cifra 4', '3 847 ≈ 3 800'] },
          { title: 'La ce ne ajută', p: 'Cu numere rotunde facem repede o **estimare** și vedem dacă un rezultat este posibil.', rows: ['# Cam cât face 398 + 203?', '400 + 200 = 600', '398 + 203 = 601'] }
        ],
        pools: [['c5Round', 'c5RoundMatch', 'c5RoundBins', 'c5RoundPop', 'c5Estimate', 'c5RoundMaze'], ['c5Round', 'c5RoundMatch', 'c5RoundBins', 'c5RoundPop', 'c5RoundMaze', 'c5RoundBack', 'c5Estimate'], ['c5Round', 'c5RoundMatch', 'c5RoundPop', 'c5RoundMaze', 'c5RoundBack', 'c5Estimate']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Adunarea și scăderea', short: 'Adunare, scădere',
    circles: [
      { id: 'c1', title: 'Adunăm isteț', icon: 'plus',
        learn: [
          { title: 'Termeni și sumă', p: 'Numerele pe care le adunăm se numesc **termeni**, iar rezultatul se numește **sumă**. Ordinea termenilor nu schimbă suma: adunarea este **comutativă**.', rows: ['37 + 48 = 85', '48 + 37 = 85'] },
          { title: 'Grupăm cum ne convine', p: 'Adunarea este și **asociativă**: putem începe cu oricare doi termeni. Căutăm numere care dau împreună 10, 100 sau 1 000.', rows: ['37 + 48 + 63', '= (37 + 63) + 48', '= 100 + 48', '= 148'] },
          { title: 'Numărul 0', p: '0 este **element neutru**: adunat cu el, orice număr rămâne la fel.', rows: ['25 + 0 = 25', '0 + 25 = 25'] },
          { title: 'Trucul lui Gauss', p: 'Carl Friedrich Gauss a găsit încă din copilărie un drum scurt: a unit primul număr cu ultimul, al doilea cu penultimul și tot așa.', rows: ['# 1 + 2 + 3 + … + 10', '1 + 10 = 11, 2 + 9 = 11, 3 + 8 = 11', 'sunt 5 perechi', '5 · 11 = 55'] }
        ],
        pools: [['c5Pairs', 'c5SmartSum', 'c5SumMem', 'c5SumPyr', 'c5Magic', 'c5SumProp', 'c5SumTarget', 'c5SumScale'], ['c5Pairs', 'c5SmartSum', 'c5SumMem', 'c5SumPyr', 'c5Magic', 'c5SumProp', 'c5SumTarget', 'c5SumOrder', 'c5Gauss', 'c5SumScale'], ['c5Pairs', 'c5SmartSum', 'c5SumMem', 'c5SumPyr', 'c5Magic', 'c5SumTarget', 'c5Gauss', 'c5SumScale']] },
      { id: 'c2', title: 'Scăderea și coloana', icon: 'signs',
        learn: [
          { title: 'Descăzut, scăzător, diferență', p: 'Din **descăzut** luăm **scăzătorul** și rămâne **diferența**. Facem proba prin adunare.', rows: ['85 − 48 = 37', 'proba: 37 + 48 = 85'] },
          { title: 'Adunarea în coloană', p: 'Scriem unitățile sub unități, zecile sub zeci. Lucrăm de la **dreapta la stânga**. Când iese 10 sau mai mult, trecem 1 la ordinul următor.', rows: ['# 268 + 175', 'unități: 8 + 5 = 13, scriem 3 și trecem 1', 'zeci: 6 + 7 + 1 = 14, scriem 4 și trecem 1', 'sute: 2 + 1 + 1 = 4', '268 + 175 = 443'] },
          { title: 'Scăderea cu împrumut', p: 'Dacă cifra de sus este prea mică, **împrumutăm 1** de la ordinul din stânga. El face cât 10 aici.', rows: ['# 542 − 217', 'unități: 12 − 7 = 5', 'zeci: 3 − 1 = 2', 'sute: 5 − 2 = 3', '542 − 217 = 325'] },
          { title: 'Un truc la scădere', p: 'În loc de 98 scădem **100**, care este mai ușor. Am luat cu 2 prea mult, deci dăm 2 înapoi.', rows: ['345 − 98', '= 345 − 100 + 2', '= 245 + 2', '= 247'] }
        ],
        pools: [['c5ColAdd', 'c5ColSub', 'c5Sub', 'c5SumChain', 'c5MoreWord', 'c5DiffPop'], ['c5ColAdd', 'c5ColSub', 'c5Sub', 'c5SubBug', 'c5SumChain', 'c5MoreWord', 'c5DiffPop'], ['c5ColAdd', 'c5ColSub', 'c5Sub', 'c5SubBug', 'c5SumChain', 'c5MoreWord', 'c5DiffPop']] },
      { id: 'c3', title: 'Numărul necunoscut', icon: 'scale',
        learn: [
          { title: 'Cine este x?', p: 'Litera **x** ține locul unui număr pe care nu îl știm. Îl căutăm astfel încât egalitatea să fie adevărată.', rows: ['x + 28 = 63', 'x = 63 − 28', 'x = 35', 'proba: 35 + 28 = 63'] },
          { title: 'Când scădem', p: 'Descăzutul se află prin **adunare**. Scăzătorul se află prin **scădere**.', rows: ['# x − 24 = 50', 'x = 50 + 24, deci x = 74', '# 90 − x = 41', 'x = 90 − 41, deci x = 49'] },
          { title: 'O poveste cu x', p: 'M-am gândit la un număr, i-am adăugat 15 și am obținut 42. Scriem povestea cu x și o rezolvăm.', rows: ['x + 15 = 42', 'x = 42 − 15', 'x = 27'] }
        ],
        pools: [['c5Unknown', 'c5UnkMatch', 'c5UnkSwipe', 'c5Think', 'c5UnkFill'], ['c5Unknown', 'c5UnkMatch', 'c5UnkSwipe', 'c5UnkBug', 'c5Think', 'c5UnkFill'], ['c5Unknown', 'c5UnkMatch', 'c5UnkSwipe', 'c5UnkBug', 'c5Think', 'c5UnkFill']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Înmulțirea', short: 'Înmulțirea',
    circles: [
      { id: 'c1', title: 'Proprietățile înmulțirii', icon: 'times',
        learn: [
          { title: 'Factori și produs', p: 'Înmulțirea este o adunare repetată. Numerele pe care le înmulțim se numesc **factori**, iar rezultatul este **produsul**.', rows: ['6 + 6 + 6 + 6 = 4 · 6', '4 · 6 = 24', '6 · 4 = 24'] },
          { title: 'Schimbăm ordinea', p: 'Ca la adunare, putem schimba ordinea și putem grupa. Căutăm perechi care dau 10, 100 sau 1 000.', rows: ['25 · 17 · 4', '= (25 · 4) · 17', '= 100 · 17', '= 1 700'] },
          { title: 'Tăiem dreptunghiul', p: 'O înmulțire grea se poate **despărți** în două ușoare. Mută linia și privește: suma rămâne la fel.', game: { k: 'split', a: 6, w: 14, b: 10 } },
          { title: 'Numerele 1 și 0', p: 'Înmulțit cu **1**, orice număr rămâne la fel. Înmulțit cu **0**, orice număr dă 0.', rows: ['38 · 1 = 38', '38 · 0 = 0'] }
        ],
        pools: [['c5MulProp', 'c5MulSmart', 'c5MulMem', 'c5DistFill', 'c5MulMaze', 'c5MulSwipe'], ['c5MulProp', 'c5MulSmart', 'c5MulMem', 'c5DistFill', 'c5MulOrder', 'c5MulMaze', 'c5MulSwipe'], ['c5MulSmart', 'c5MulMem', 'c5DistFill', 'c5MulOrder', 'c5MulMaze', 'c5MulSwipe']] },
      { id: 'c2', title: 'Factorul comun și trucuri', icon: 'out',
        learn: [
          { title: 'Factorul comun', p: 'Dacă același factor apare în ambele produse, îl scriem **o singură dată**, în fața unei paranteze.', rows: ['17 · 36 + 17 · 64', '= 17 · (36 + 64)', '= 17 · 100', '= 1 700'] },
          { title: 'Trucul cu 9 și 99', p: '9 este 10 − 1, iar 99 este 100 − 1. Înmulțim cu numărul rotund și scădem o dată.', rows: ['38 · 99', '= 38 · 100 − 38', '= 3 800 − 38', '= 3 762'] },
          { title: 'Trucul cu 11 și 101', p: 'Aici adunăm o dată în plus.', rows: ['45 · 11 = 45 · 10 + 45', '= 450 + 45 = 495', '45 · 101 = 45 · 100 + 45', '= 4 500 + 45 = 4 545'] }
        ],
        pools: [['c5Factor', 'c5FactOrder', 'c5Trick', 'c5TrickMatch', 'c5MulCmp', 'c5FactSwipe'], ['c5Factor', 'c5FactOrder', 'c5Trick', 'c5TrickMatch', 'c5FactBug', 'c5MulCmp', 'c5FactSwipe'], ['c5Factor', 'c5Trick', 'c5TrickMatch', 'c5FactBug', 'c5MulCmp', 'c5FactSwipe']] },
      { id: 'c3', title: 'Coloana, zerourile și x', icon: 'list',
        learn: [
          { title: 'Înmulțim în coloană', p: 'Înmulțim pe rând fiecare cifră, de la **dreapta la stânga**, și ținem minte ce trece mai departe.', rows: ['# 236 · 4', 'unități: 6 · 4 = 24, scriem 4 și ținem 2', 'zeci: 3 · 4 + 2 = 14, scriem 4 și ținem 1', 'sute: 2 · 4 + 1 = 9', '236 · 4 = 944'] },
          { title: 'Zerourile de la sfârșit', p: 'Înmulțim fără ele, apoi le punem pe toate la sfârșit.', rows: ['340 · 200', '34 · 2 = 68', 'zerouri: unu și încă două, adică 3', '340 · 200 = 68 000'] },
          { title: 'Factorul necunoscut', p: 'Îl aflăm prin **împărțire**: produsul se împarte la factorul cunoscut.', rows: ['x · 7 = 84', 'x = 84 : 7', 'x = 12', 'proba: 12 · 7 = 84'] }
        ],
        pools: [['c5ColMul', 'c5Zeros', 'c5ZeroMc', 'c5MulUnknown', 'c5Price', 'c5MulTarget', 'c5MulWord'], ['c5ColMul', 'c5Zeros', 'c5ZeroMc', 'c5MulUnknown', 'c5Price', 'c5MulTarget', 'c5MulWord'], ['c5ColMul', 'c5Zeros', 'c5ZeroMc', 'c5MulUnknown', 'c5Price', 'c5MulTarget', 'c5MulWord']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Puterea unui număr', short: 'Puteri',
    circles: [
      { id: 'c1', title: 'Ce este o putere', icon: 'power',
        learn: [
          { title: 'O înmulțire scurtă', p: 'Când același factor se repetă, scriem mai scurt. **Baza** este factorul, iar **exponentul** arată de câte ori apare.', rows: ['2 · 2 · 2 · 2 · 2 = 2^5', '2^5 = 32', 'baza este 2, exponentul este 5'] },
          { title: 'Atenție', p: 'Puterea nu este bază înmulțită cu exponent.', rows: ['3^4 = 3 · 3 · 3 · 3 = 81', '3 · 4 = 12'] },
          { title: 'Cazuri speciale', p: 'La exponentul 1 rămâne baza. La exponentul 0, orice număr **nenul** dă 1.', rows: ['7^1 = 7', '7^0 = 1', '1^{50} = 1'] }
        ],
        pools: [['c5PowMatch', 'c5PowNum', 'c5PowMem', 'c5PowSwipe', 'c5PowMaze', 'c5PowExp', 'c5PowWord'], ['c5PowMatch', 'c5PowNum', 'c5PowMem', 'c5PowSwipe', 'c5PowMaze', 'c5PowExp', 'c5PowWord', 'c5PowCmp'], ['c5PowNum', 'c5PowMem', 'c5PowSwipe', 'c5PowMaze', 'c5PowExp', 'c5PowWord', 'c5PowCmp']] },
      { id: 'c2', title: 'Pătrate și cuburi', icon: 'square',
        learn: [
          { title: 'La pătrat', p: 'Puterea a doua se numește **pătrat**, pentru că ea dă aria unui pătrat. Trage de colț și urmărește.', square: { side: 4, max: 8 } },
          { title: 'La cub', p: 'Puterea a treia se numește **cub**: atâtea cubulețe intră într-un cub mai mare.', rows: ['2^3 = 2 · 2 · 2 = 8', '5^3 = 5 · 5 · 5 = 125', '10^3 = 1 000'] },
          { title: 'Pătrate perfecte', p: 'Numerele care ies din ridicarea la pătrat se numesc **pătrate perfecte**. Merită să le știi pe de rost.', rows: ['1, 4, 9, 16, 25, 36, 49, 64, 81, 100', '11^2 = 121', '12^2 = 144', '15^2 = 225'] }
        ],
        pools: [['c5SqPop', 'c5SqNum', 'c5SqDraw', 'c5SqMatch', 'c5SqMem', 'c5SqNear', 'c5SqSum'], ['c5SqPop', 'c5SqNum', 'c5SqDraw', 'c5SqMatch', 'c5SqMem', 'c5SqNear', 'c5SqSum'], ['c5SqPop', 'c5SqNum', 'c5SqMatch', 'c5SqMem', 'c5SqNear', 'c5SqSum']] },
      { id: 'c3', title: 'Puterile lui 10 și becurile', icon: 'bolt',
        learn: [
          { title: 'Câte zerouri?', p: 'Exponentul lui 10 arată **numărul de zerouri**. Atinge treptele.', game: { k: 'pw', base: 10, lo: 0, hi: 4 } },
          { title: 'Baza 10', p: 'Orice număr se scrie cu ajutorul puterilor lui 10. De aceea spunem că scriem în **baza 10**.', rows: ['5 207 = 5 · 1 000 + 2 · 100 + 7', '5 207 = 5 · 10^3 + 2 · 10^2 + 7 · 10^0'] },
          { title: 'Numerele calculatorului', p: 'Calculatorul folosește doar două cifre: **1** (aprins) și **0** (stins). Becurile valorează 1, 2, 4, 8, 16: puterile lui 2. Aprinde-le!', game: { k: 'bulbs', n: 5 } }
        ],
        pools: [['c5TenMatch', 'c5TenDec', 'c5TenFill', 'c5TenAbac', 'c5TenMc', 'c5Bulbs', 'c5TenSwipe'], ['c5TenMatch', 'c5TenDec', 'c5TenFill', 'c5TenAbac', 'c5TenMc', 'c5Bulbs', 'c5TenSwipe'], ['c5TenMatch', 'c5TenDec', 'c5TenFill', 'c5TenAbac', 'c5TenMc', 'c5Bulbs', 'c5TenSwipe']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Împărțirea', short: 'Împărțirea',
    circles: [
      { id: 'c1', title: 'Împărțirea exactă', icon: 'divide',
        learn: [
          { title: 'Cine este cine', p: '**Deîmpărțitul** se împarte la **împărțitor** și dă **câtul**. Împărțirea desface înmulțirea.', rows: ['96 : 4 = 24', 'proba: 24 · 4 = 96'] },
          { title: 'Cu 0 și cu 1', p: 'Zero împărțit la orice număr nenul dă 0. La **0 nu se poate împărți** niciodată.', rows: ['0 : 8 = 0', '8 : 1 = 8', '8 : 8 = 1'] },
          { title: 'Tăiem zerourile', p: 'Dacă ambele numere se termină cu zerouri, tăiem **la fel de multe** de la fiecare.', rows: ['4 800 : 60', '= 480 : 6', '= 80'] },
          { title: 'x la împărțire', p: 'Deîmpărțitul se află prin **înmulțire**. Împărțitorul se află prin **împărțire**.', rows: ['# x : 6 = 14', 'x = 14 · 6, deci x = 84', '# 84 : x = 7', 'x = 84 : 7, deci x = 12'] }
        ],
        pools: [['c5Div', 'c5DivMem', 'c5DivMaze', 'c5DivUnknown', 'c5DivSwipe', 'c5DivZeros', 'c5DivChain'], ['c5Div', 'c5DivMem', 'c5DivMaze', 'c5DivUnknown', 'c5DivSwipe', 'c5DivZeros', 'c5DivChain'], ['c5Div', 'c5DivMem', 'c5DivMaze', 'c5DivUnknown', 'c5DivSwipe', 'c5DivZeros', 'c5DivChain']] },
      { id: 'c2', title: 'Împărțirea cu rest', icon: 'grid',
        learn: [
          { title: 'Umplem cofraje', p: 'Ai 23 de ouă și cofraje de 6. Umple cât mai multe și vezi ce rămâne.', game: { k: 'share', n: 23, box: 6, btn: 'Umple un cofraj' } },
          { title: 'Formula', p: 'Deîmpărțitul este **împărțitor · cât + rest**. Restul este mereu **mai mic** decât împărțitorul.', rows: ['23 = 6 · 3 + 5', '5 < 6'] },
          { title: 'Drumul înapoi', p: 'Dacă știi câtul și restul, afli deîmpărțitul cu aceeași formulă.', rows: ['# Împărțitor 7, cât 5, rest 3', '7 · 5 + 3 = 35 + 3', '35 + 3 = 38'] }
        ],
        pools: [['c5Share', 'c5DivRest', 'c5RestBack', 'c5RestMulti', 'c5RestPop', 'c5RestMatch', 'c5RestSwipe'], ['c5Share', 'c5DivRest', 'c5RestBack', 'c5RestMulti', 'c5RestPop', 'c5RestMaze', 'c5RestMatch', 'c5RestSwipe'], ['c5DivRest', 'c5RestBack', 'c5RestMulti', 'c5RestPop', 'c5RestMaze', 'c5RestMatch', 'c5RestSwipe']] },
      { id: 'c3', title: 'Tehnica și problemele', icon: 'check',
        learn: [
          { title: 'Pe bucăți', p: 'Despărțim deîmpărțitul în numere care se împart ușor.', rows: ['936 : 9', '= (900 + 36) : 9', '= 100 + 4', '= 104'] },
          { title: 'Nu pierde zeroul', p: 'Dacă un ordin nu se poate împărți, la cât scriem **0** și coborâm cifra următoare.', rows: ['# 1 428 : 7', 'sute: 14 : 7 = 2', 'zeci: 2 nu ajunge, scriem 0', 'unități: 28 : 7 = 4', '1 428 : 7 = 204'] },
          { title: 'Ce facem cu restul?', p: 'Depinde de poveste. Uneori restul **nu contează**, alteori mai trebuie **încă unul**.', rows: ['50 = 8 · 6 + 2', '# 50 de flori, buchete de câte 8', 'facem 6 buchete', '# 50 de elevi, microbuze de 8 locuri', 'este nevoie de 7 microbuze'] }
        ],
        pools: [['c5QuotDigits', 'c5DivSplit', 'c5DivLong', 'c5DivTrips', 'c5DivTable', 'c5DivPay'], ['c5QuotDigits', 'c5DivSplit', 'c5DivBug', 'c5DivLong', 'c5DivTrips', 'c5DivTable', 'c5DivPay'], ['c5QuotDigits', 'c5DivSplit', 'c5DivBug', 'c5DivLong', 'c5DivTrips', 'c5DivTable', 'c5DivPay']] }
    ]
  };

  /* ------------------------------ tema 7 ------------------------------ */
  var S7 = {
    id: 's7', title: 'Ordinea operațiilor', short: 'Ordinea operațiilor',
    circles: [
      { id: 'c1', title: 'Fără paranteze', icon: 'order',
        learn: [
          { title: 'Cine are întâietate', p: 'Întâi **puterile**, apoi **înmulțirile și împărțirile**, la urmă **adunările și scăderile**.', rows: ['5 + 3 · 4', '= 5 + 12', '= 17'] },
          { title: 'La egalitate, de la stânga', p: 'Înmulțirea și împărțirea au același rang, la fel adunarea și scăderea. Le facem de la **stânga la dreapta**.', rows: ['# 24 : 6 · 2', '= 4 · 2 = 8', '# 20 − 8 + 5', '= 12 + 5 = 17'] },
          { title: 'Toate la un loc', p: 'Scriem calculul pe rânduri și la fiecare pas rezolvăm o singură operație.', rows: ['40 − 2 · 3^2 + 6', '= 40 − 2 · 9 + 6', '= 40 − 18 + 6', '= 22 + 6 = 28'] }
        ],
        pools: [['c5First', 'c5Ops', 'c5OpsOrder', 'c5OpsSigns', 'c5OpsMaze', 'c5OpsTarget', 'c5OpsScale'], ['c5First', 'c5Ops', 'c5OpsOrder', 'c5OpsSigns', 'c5OpsMaze', 'c5OpsBug', 'c5OpsTarget', 'c5OpsScale'], ['c5First', 'c5Ops', 'c5OpsOrder', 'c5OpsSigns', 'c5OpsMaze', 'c5OpsBug', 'c5OpsTarget', 'c5OpsScale']] },
      { id: 'c2', title: 'Cu paranteze', icon: 'paren',
        learn: [
          { title: 'Paranteza schimbă ordinea', p: 'Ce este în **paranteză** se calculează primul.', rows: ['5 + 3 · 4 = 17', '(5 + 3) · 4 = 8 · 4', '8 · 4 = 32'] },
          { title: 'Din interior spre exterior', p: 'Întâi parantezele **rotunde**, apoi cele **pătrate**, la urmă **acoladele**.', rows: ['[(5 + 3) · 4 − 2] · 3', '= [8 · 4 − 2] · 3', '= [32 − 2] · 3', '= 30 · 3 = 90'] },
          { title: 'Când putem renunța la ea', p: 'Uneori paranteza nu schimbă nimic. Când **scădem o sumă**, schimbă.', rows: ['(9 · 2) + 4 = 9 · 2 + 4', '20 − (9 + 4) = 20 − 13', '20 − 9 − 4 = 7', '20 − 9 + 4 = 15'] }
        ],
        pools: [['c5Paren', 'c5ParNum', 'c5ParOrder', 'c5ParSwipe', 'c5Phrase', 'c5ParTarget', 'c5ParMem'], ['c5Paren', 'c5ParNum', 'c5ParOrder', 'c5ParSwipe', 'c5Phrase', 'c5ParTarget', 'c5ParMem'], ['c5Paren', 'c5ParNum', 'c5ParOrder', 'c5ParSwipe', 'c5Phrase', 'c5ParTarget']] }
    ]
  };

  /* ------------------------------ tema 8 ------------------------------ */
  var S8 = {
    id: 's8', title: 'Probleme cu metodă', short: 'Probleme',
    circles: [
      { id: 'c1', title: 'Metoda mersului invers', icon: 'repeat',
        learn: [
          { title: 'Pornim de la sfârșit', p: 'Când știm rezultatul și căutăm începutul, mergem **înapoi**. La fiecare pas facem operația **inversă**.', rows: ['# Mă gândesc la un număr', 'îl înmulțesc cu 3, adaug 5 și obțin 26', '26 − 5 = 21', '21 : 3 = 7', 'm-am gândit la 7'] },
          { title: 'Perechile inverse', p: 'Adunarea se desface prin scădere, înmulțirea prin împărțire. Ultimul pas făcut se desface **primul**.', rows: ['# Înainte', '7 · 3 = 21', '21 + 5 = 26', '# Înapoi', '26 − 5 = 21', '21 : 3 = 7'] },
          { title: 'O poveste cu bani', p: 'Ana cheltuie jumătate din bani, apoi încă 10 lei. Îi rămân 15 lei. Câți a avut?', rows: ['15 + 10 = 25', '25 este jumătate din bani', '25 · 2 = 50', 'Ana a avut 50 de lei'] }
        ],
        pools: [['c5BackChain', 'c5BackNum', 'c5BackMoney', 'c5BackMatch', 'c5BackSafe', 'c5BackOrder'], ['c5BackChain', 'c5BackNum', 'c5BackOrder', 'c5BackMoney', 'c5BackMatch', 'c5BackSafe'], ['c5BackChain', 'c5BackNum', 'c5BackOrder', 'c5BackMoney', 'c5BackMatch', 'c5BackSafe']] },
      { id: 'c2', title: 'Reducerea la unitate', icon: 'scale',
        learn: [
          { title: 'Trecem prin 1', p: 'Aflăm întâi cât înseamnă **o bucată**, apoi înmulțim cu câte avem nevoie.', rows: ['# 5 caiete costă 45 de lei. Cât costă 8?', 'un caiet: 45 : 5 = 9', '8 caiete: 9 · 8 = 72', '8 caiete costă 72 de lei'] },
          { title: 'Drum, viteză, timp', p: '**Viteza** spune câți kilometri parcurgem într-o oră. Este tot o reducere la unitate.', rows: ['# 180 de kilometri în 3 ore', 'într-o oră: 180 : 3 = 60', 'în 5 ore: 60 · 5 = 300', 'distanța = viteza · timpul'] },
          { title: 'Care ofertă este mai bună?', p: 'Nu comparăm sumele întregi, ci **prețul unei bucăți**.', rows: ['# A: 3 pixuri cu 24 de lei', '24 : 3 = 8', '# B: 5 pixuri cu 35 de lei', '35 : 5 = 7', 'la B o bucată este mai ieftină'] }
        ],
        pools: [['c5Unit', 'c5UnitTable', 'c5UnitOrder', 'c5Speed', 'c5UnitPay', 'c5Offer'], ['c5Unit', 'c5UnitTable', 'c5UnitOrder', 'c5Speed', 'c5UnitPay', 'c5Offer'], ['c5Unit', 'c5UnitTable', 'c5Speed', 'c5UnitPay', 'c5Offer']] }
    ]
  };

  var API = {
    grade: 5, title: 'Clasa a 5-a', soon: ['Mulțimi', 'Divizibilitate', 'Fracții', 'Numere zecimale', 'Elemente de geometrie', 'Unități de măsură'],
    chapters: [{ id: 'k1', n: 1, title: 'Numere naturale', sections: [S1, S2, S3, S4, S5, S6, S7, S8], upcoming: [] }]
  };
  /* spațiul dintre clasele unui număr mare nu se rupe la capăt de rând; numerele de 4 cifre se scriu legat, ca în exerciții */
  (function nb(o) { Object.keys(o).forEach(function (k) { if (typeof o[k] === 'string') o[k] = o[k].replace(/(^|[^\d ])( ?)(\d) (\d{3})(?! ?\d)/g, '$1$2$3$4').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0'); else if (o[k] && typeof o[k] === 'object') nb(o[k]); }); })(API.chapters);
  root.PCONTENT5 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);

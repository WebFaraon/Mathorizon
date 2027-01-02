/* ============================================================
   Parcurs, clasa a 11-a, capitolul 1: Șiruri de numere reale (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele sunt în gens11a.js și gens11b.js, jocurile în games11.js.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   ============================================================ */
(function (root) {
  'use strict';
  var alt = function (n) { return n % 2 ? -1 : 1; };

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Noțiunea de șir', short: 'Noțiunea de șir',
    circles: [
      { id: 'c1', title: 'Termenii unui șir', icon: 'order',
        learn: [
          { title: 'Numere cu număr de ordine', p: 'Un **șir** este o listă de numere în care contează locul. Primul termen se notează **x_1**, al doilea **x_2**, iar cel de pe locul n este **x_n**.', rows: ['3, 7, 11, 15, …', 'x_1 = 3', 'x_2 = 7', 'x_4 = 15'] },
          { title: 'Formula termenului general', p: 'De multe ori avem o formulă pentru x_n. Punem **rangul** în locul lui n și aflăm termenul.', rows: ['# x_n = 4n − 1', 'x_1 = 4 · 1 − 1 = 3', 'x_{10} = 4 · 10 − 1 = 39', 'x_{100} = 4 · 100 − 1 = 399'] },
          { title: 'Șirul se vede', p: 'Fiecare termen este un **punct**: locul lui pe orizontală, valoarea pe verticală. Alege o formulă și privește.', game: { k: 'look', list: [{ t: '2n − 1', f: function (n) { return 2 * n - 1; }, s: '1, 3, 5, 7, 9, …' }, { t: 'n^2', f: function (n) { return n * n; }, s: '1, 4, 9, 16, 25, …' }, { t: '{1/n}', f: function (n) { return 1 / n; }, s: '1, {1/2}, {1/3}, {1/4}, …' }, { t: '(−1)^n · n', f: function (n) { return alt(n) * n; }, s: '−1, 2, −3, 4, −5, …' }] } },
          { title: 'Este termen al șirului?', p: 'Punem formula egală cu numărul și căutăm n. Numărul este termen doar dacă **n este natural nenul**.', rows: ['# Este 51 termen al șirului x_n = 4n − 1?', '4n − 1 = 51', '4n = 52, deci n = 13', 'Da, x_{13} = 51', '# Dar 50?', '4n = 51, iar n nu este natural', 'Nu este termen'] }
        ],
        pools: [['yTerm', 'yFirst', 'yRank', 'yIs', 'yInMaze', 'yTermSwipe'], ['yTerm', 'yFirst', 'yRank', 'yIs', 'yInMaze', 'yTermSwipe'], ['yTerm', 'yFirst', 'yRank', 'yIs', 'yInMaze', 'yTermSwipe']] },
      { id: 'c2', title: 'Găsim formula', icon: 'link',
        learn: [
          { title: 'Privim cum cresc', p: 'Dacă termenii cresc mereu cu **3**, formula conține **3n**. Apoi corectăm cu un număr, ca să iasă primul termen.', rows: ['5, 8, 11, 14, …', '3 · 1 = 3, dar x_1 = 5', 'Mai adunăm 2', 'x_n = 3n + 2'] },
          { title: 'Modele cunoscute', p: 'Merită să recunoști repede câteva șiruri.', rows: ['1, 4, 9, 16, … are x_n = n^2', '2, 4, 8, 16, … are x_n = 2^n', '1, {1/2}, {1/3}, … are x_n = {1/n}', '{1/2}, {2/3}, {3/4}, … are x_n = {n/n + 1}'] },
          { title: 'Semne care alternează', p: 'Puterile lui **−1** schimbă semnul la fiecare pas: la rang impar obținem −1, la rang par 1.', rows: ['(−1)^n dă −1, 1, −1, 1, …', '3 · (−1)^n dă −3, 3, −3, 3, …', '(−1)^{n + 1} dă 1, −1, 1, −1, …'] }
        ],
        pools: [['yForm', 'yFormFill', 'yStairs', 'yIntr', 'yFormMatch'], ['yForm', 'yFormFill', 'yStairs', 'yIntr', 'yFormMatch'], ['yForm', 'yFormFill', 'yStairs', 'yIntr', 'yFormMatch']] },
      { id: 'c3', title: 'Recurență și Fibonacci', icon: 'repeat',
        learn: [
          { title: 'Un termen îl dă pe următorul', p: 'O **relație de recurență** spune cum obținem termenul următor din cel dinainte. Avem nevoie și de primul termen.', rows: ['# x_1 = 3 și x_{n+1} = 2x_n − 1', 'x_2 = 2 · 3 − 1 = 5', 'x_3 = 2 · 5 − 1 = 9', 'x_4 = 2 · 9 − 1 = 17'] },
          { title: 'Șirul lui Fibonacci', p: 'Primii doi termeni sunt 1 și 1. Apoi fiecare termen este **suma celor doi dinainte**. Numerele acestea apar la petalele florilor și la conurile de brad.', rows: ['1, 1, 2, 3, 5, 8, 13, 21, …', '5 + 8 = 13', '8 + 13 = 21'] },
          { title: 'Recurență sau formulă', p: 'Același șir se poate scrie în ambele feluri. Cu formula ajungi direct la termenul 100, cu recurența mergi pas cu pas.', rows: ['# Recurența', 'x_1 = 5 și x_{n+1} = x_n + 3', '# Formula', 'x_n = 3n + 2', 'x_{100} = 302'] }
        ],
        pools: [['yRec', 'yFib', 'yRiver', 'yRecForm', 'yFibIntr', 'yRecChain'], ['yRec', 'yFib', 'yRiver', 'yRecForm', 'yFibIntr', 'yRecChain', 'yRecMatch'], ['yRec', 'yFib', 'yRiver', 'yRecForm', 'yFibIntr', 'yRecChain', 'yRecMatch']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Șiruri monotone și mărginite', short: 'Monotone și mărginite',
    circles: [
      { id: 'c1', title: 'Crește sau scade', icon: 'bars',
        learn: [
          { title: 'Sus, jos sau zigzag', p: 'Un șir este **crescător** dacă termenii urcă, **descrescător** dacă termenii coboară. Atinge formulele și privește punctele.', game: { k: 'look', list: [{ t: '3n', f: function (n) { return 3 * n; }, s: '3, 6, 9, 12, …' }, { t: '{8/n}', f: function (n) { return 8 / n; }, s: '8, 4, {8/3}, 2, …' }, { t: '(−1)^n', f: alt, s: '−1, 1, −1, 1, …' }] } },
          { title: 'Monoton', p: 'Șirurile crescătoare și cele descrescătoare se numesc **monotone**. Un șir care urcă și coboară nu este monoton.', rows: ['x_n < x_{n+1} pentru orice n: strict crescător', 'x_n > x_{n+1} pentru orice n: strict descrescător', '−1, 1, −1, 1, … nu este monoton'] },
          { title: 'Atenție la fracții', p: 'La {1/n} numitorul crește, deci fracția **scade**. La 5 − {1/n} scădem tot mai puțin, deci șirul **crește**.', rows: ['1, {1/2}, {1/3}, {1/4}, … scade', '4, {9/2}, {14/3}, … crește'] }
        ],
        pools: [['yTrend', 'yMonoBins', 'yMonoSwipe', 'yMonoPick'], ['yTrend', 'yMonoBins', 'yMonoSwipe', 'yMonoPick', 'yNext'], ['yMonoBins', 'yMonoSwipe', 'yMonoPick', 'yNext']] },
      { id: 'c2', title: 'Cum arătăm monotonia', icon: 'signs',
        learn: [
          { title: 'Termenul x_{n+1}', p: 'Ca să comparăm doi termeni vecini, scriem întâi x_{n+1}: punem **n + 1** în locul lui n.', rows: ['x_n = 5n − 2', 'x_{n+1} = 5(n + 1) − 2', 'x_{n+1} = 5n + 3'] },
          { title: 'Metoda diferenței', p: 'Calculăm **x_{n+1} − x_n**. Dacă este pozitiv pentru orice n, șirul crește. Dacă este negativ, șirul scade.', rows: ['(5n + 3) − (5n − 2) = 5', '5 > 0, deci șirul crește'] },
          { title: 'Metoda raportului', p: 'Dacă toți termenii sunt **pozitivi**, putem compara raportul a doi termeni vecini cu 1.', rows: ['x_n = 3 · 2^n', '{x_{n+1}/x_n} = {3 · 2^{n + 1}/3 · 2^n} = 2', '2 > 1, deci șirul crește'] },
          { title: 'Un exemplu cu fracții', p: 'Aducem la același numitor și ne uităm la semn.', rows: ['# x_n = {n/n + 1}', '{n + 1/n + 2} − {n/n + 1}', '= {(n + 1)^2 − n(n + 2)/(n + 1)(n + 2)}', '= {1/(n + 1)(n + 2)} > 0', 'Șirul este strict crescător'] }
        ],
        pools: [['yNext', 'yDiff', 'yRatio', 'yConc', 'yMonoSteps', 'yMonoBug'], ['yNext', 'yDiff', 'yRatio', 'yConc', 'yMonoSteps', 'yMonoBug'], ['yNext', 'yDiff', 'yRatio', 'yConc', 'yMonoSteps', 'yMonoBug']] },
      { id: 'c3', title: 'Șiruri mărginite', icon: 'interval',
        learn: [
          { title: 'Între două margini', p: 'Un șir este **mărginit** dacă toți termenii stau între două numere fixe. Privește care șiruri rămân prinse și care pleacă.', game: { k: 'look', list: [{ t: '{n/n + 1}', f: function (n) { return n / (n + 1); }, a: 1, s: 'mărginit: 0 < x_n < 1' }, { t: 'n^2', f: function (n) { return n * n; }, s: 'nu este mărginit superior' }, { t: '2 · (−1)^n', f: function (n) { return 2 * alt(n); }, s: 'mărginit: −2 ≤ x_n ≤ 2' }] } },
          { title: 'Despărțim fracția', p: 'Așa vedem marginile: scoatem întregul din fracție.', rows: ['{2n + 5/n + 1} = {2(n + 1) + 3/n + 1}', '= 2 + {3/n + 1}', 'Termenii sunt puțin mai mari decât 2'] },
          { title: 'Sup și inf', p: 'Marginea **superioară** (sup) este cel mai mic număr care nu este depășit de niciun termen. Marginea **inferioară** (inf) este cel mai mare număr sub care nu coboară niciun termen.', rows: ['# x_n = {1/n}', 'sup = 1, chiar primul termen', 'inf = 0, dar 0 nu este termen'] },
          { title: 'Pe axă', p: 'Termenii șirului x_n = 3 − {2/n} încep din 1 și se apropie de 3, fără să ajungă acolo.', iv: { min: 0, max: 4, a: 1, b: 3, ca: true, cb: false, la: '1', lb: '3' } },
          { title: 'Cel mai mare și cel mai mic', p: 'Cel mai mare element al unei mulțimi se notează **max A**, iar cel mai mic se notează **min A**. Ele trebuie să fie chiar **elemente** ale mulțimii, de aceea uneori nu există.', rows: ['# A = mulțimea termenilor x_n = {1/n}', 'max A = 1, primul termen', 'min A nu există: 0 nu este termen', '# A = [2; 5)', 'min A = 2', 'max A nu există: 5 nu este în A'] }
        ],
        pools: [['yBndBins', 'yBndSwipe', 'yFrame', 'yWhole', 'yOver', 'yMaxMin'], ['yBndBins', 'yBndSwipe', 'yFrame', 'yWhole', 'yOver', 'ySup', 'yMaxMin', 'yMaxSwipe'], ['yBndSwipe', 'yFrame', 'yWhole', 'yOver', 'ySup', 'yMaxMin', 'yMaxSwipe']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Progresia aritmetică', short: 'Progresia aritmetică',
    circles: [
      { id: 'c1', title: 'Rația', icon: 'plus',
        learn: [
          { title: 'Mereu același pas', p: 'La o **progresie aritmetică** adunăm mereu același număr, numit **rație** și notat cu r. Schimbă primul termen și rația.', game: { k: 'prog', m: 'a', a: 2, q: 3, lo: 0, hi: 12 } },
          { title: 'Cum aflăm rația', p: 'Scădem dintr-un termen termenul **dinainte**. Rația poate fi și negativă.', rows: ['7, 11, 15, 19: r = 11 − 7 = 4', '20, 17, 14, 11: r = 17 − 20 = −3'] },
          { title: 'Verificăm toate diferențele', p: 'Dacă o singură diferență este alta, nu mai avem progresie aritmetică.', rows: ['3, 7, 11, 16', '7 − 3 = 4 și 11 − 7 = 4', '16 − 11 = 5', 'Nu este progresie aritmetică'] }
        ],
        pools: [['yApR', 'yApStairs', 'yApIntr', 'yApRiver', 'yApBins', 'yApSwipe'], ['yApR', 'yApStairs', 'yApIntr', 'yApRiver', 'yApBins', 'yApSwipe'], ['yApR', 'yApStairs', 'yApIntr', 'yApRiver', 'yApBins', 'yApSwipe']] },
      { id: 'c2', title: 'Termenul general', icon: 'order',
        learn: [
          { title: 'Numărăm pașii', p: 'De la primul termen la al cincilea sunt **4 pași**, nu 5. La fiecare pas adunăm rația.', jump: { start: -7, moves: [3, 3, 3, 3] }, rows: ['a_1 = −7 și r = 3', 'a_5 = −7 + 4 · 3 = 5'] },
          { title: 'Formula', p: 'Până la termenul n sunt n − 1 pași.', rows: ['a_n = a_1 + (n − 1) · r', '# a_1 = 7 și r = 4', 'a_{20} = 7 + 19 · 4 = 83'] },
          { title: 'Doi termeni ajung', p: 'Dacă știm doi termeni, aflăm rația din pașii dintre ei.', rows: ['# a_5 = 27 și a_{12} = 62', 'Sunt 12 − 5 = 7 pași', '7r = 62 − 27 = 35, deci r = 5', 'a_1 = 27 − 4 · 5 = 7'] },
          { title: 'Al câtelea termen', p: 'Împărțim drumul la rație și adunăm 1.', rows: ['# 4, 10, 16, … Al câtelea este 100?', '(100 − 4) : 6 = 16 pași', 'Rangul este 16 + 1 = 17'] }
        ],
        pools: [['yApN', 'yApA1', 'yApRank', 'yApTwo', 'yApFormFill', 'yApWordT'], ['yApN', 'yApA1', 'yApRank', 'yApTwo', 'yApFormFill', 'yApSteps', 'yApWordT', 'yTemp'], ['yApN', 'yApA1', 'yApRank', 'yApTwo', 'yApFormFill', 'yApSteps', 'yTemp']] },
      { id: 'c3', title: 'Media vecinilor', icon: 'scale',
        learn: [
          { title: 'De ce se numește aritmetică', p: 'Fiecare termen este **media aritmetică** a vecinilor lui.', rows: ['5, 9, 13', '{5 + 13/2} = 9', 'a_n = {a_{n−1} + a_{n+1}/2}'] },
          { title: 'Ecuații cu progresii', p: 'Dublul celui din mijloc este suma vecinilor. Așa apare o ecuație.', rows: ['# x, x + 4, 3x în progresie aritmetică', '2(x + 4) = x + 3x', '2x + 8 = 4x, deci x = 4', 'Numerele sunt 4, 8, 12'] },
          { title: 'Perechi cu aceeași sumă', p: 'Dacă rangurile au aceeași sumă, și termenii au aceeași sumă.', rows: ['3, 5, 7, 9, 11, 13', 'a_1 + a_6 = 3 + 13 = 16', 'a_2 + a_5 = 5 + 11 = 16', 'a_3 + a_4 = 7 + 9 = 16'] }
        ],
        pools: [['yMean', 'yInsert', 'yApMaze', 'yPairSum', 'yMeanX'], ['yMean', 'yInsert', 'yApMaze', 'yPairSum', 'yMeanX'], ['yMean', 'yInsert', 'yApMaze', 'yPairSum', 'yMeanX']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Suma unei progresii aritmetice', short: 'Suma aritmetică',
    circles: [
      { id: 'c1', title: 'Ideea lui Gauss', icon: 'plus',
        learn: [
          { title: 'O poveste de la școală', p: 'Se spune că micul Gauss a adunat numerele de la 1 la 100 în câteva secunde. A pus primul număr cu ultimul, al doilea cu penultimul. Încearcă și tu: găsește perechile.', game: { k: 'pairs', vals: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], s: 11 } },
          { title: 'De la 1 la 100', p: 'Sunt **50 de perechi**, fiecare cu suma 101.', rows: ['1 + 100 = 101', '2 + 99 = 101', '3 + 98 = 101', '50 · 101 = 5050'] },
          { title: 'Câți termeni sunt', p: 'Înainte de a aduna, numărăm termenii: **pașii plus 1**.', rows: ['# 5 + 8 + 11 + … + 50', '(50 − 5) : 3 = 15 pași', '15 + 1 = 16 termeni', '(5 + 50) · 16 : 2 = 440'] }
        ],
        pools: [['yGauss', 'ySumN', 'yCount', 'ySumFill', 'ySumSteps'], ['yGauss', 'ySumN', 'yCount', 'ySumFill', 'ySumSteps', 'ySumSwipe'], ['yGauss', 'ySumN', 'yCount', 'ySumFill', 'ySumSteps', 'ySumSwipe']] },
      { id: 'c2', title: 'Formula sumei', icon: 'paren',
        learn: [
          { title: 'Formula', p: 'Suma primilor n termeni se notează **S_n**: primul plus ultimul, împărțit la 2, ori numărul de termeni.', rows: ['S_n = {a_1 + a_n/2} · n', '# a_1 = 10, a_{100} = 150', 'S_{100} = {10 + 150/2} · 100 = 8000'] },
          { title: 'Când știm rația', p: 'Aflăm întâi ultimul termen, apoi suma.', rows: ['# a_1 = 4, r = 3, n = 10', 'a_{10} = 4 + 9 · 3 = 31', 'S_{10} = {4 + 31/2} · 10 = 175'] },
          { title: 'Amfiteatrul', p: 'Primul rând are 4 locuri, fiecare rând următor cu 2 mai multe. Adaugă rânduri și urmărește suma.', game: { k: 'seats', a: 4, r: 2 } },
          { title: 'Din sumă aflăm termenul', p: 'Dacă din suma primilor 7 termeni scădem suma primilor 6, rămâne exact al **șaptelea** termen.', rows: ['a_n = S_n − S_{n−1}', '# S_n = n^2 + n', 'a_7 = S_7 − S_6 = 56 − 42 = 14'] }
        ],
        pools: [['yS1', 'yS2', 'ySeats', 'ySumFill', 'ySumSwipe', 'yFromS'], ['yS1', 'yS2', 'ySeats', 'ySBug', 'ySumSwipe', 'yFromS'], ['yS1', 'yS2', 'ySeats', 'ySBug', 'yFromS']] },
      { id: 'c3', title: 'Probleme cu sume', icon: 'list',
        learn: [
          { title: 'Termen sau sumă?', p: 'Citește întrebarea cu atenție. **În total** cere o sumă, **în ziua a zecea** cere un termen.', rows: ['# Citesc 10 pagini, apoi zilnic cu 2 mai multe', '# În ziua a zecea', 'a_{10} = 10 + 9 · 2 = 28', '# În total în 10 zile', 'S_{10} = {10 + 28/2} · 10 = 190'] },
          { title: 'Săparea unei fântâni', p: 'Primul metru costă 150 de lei, fiecare metru următor cu 60 de lei mai mult. Cât costă 5 metri?', rows: ['a_5 = 150 + 4 · 60 = 390', 'S_5 = {150 + 390/2} · 5 = 1350'] },
          { title: 'Când nu știm câți termeni sunt', p: 'Scriem suma cu n și rezolvăm ecuația. Păstrăm doar soluția **naturală**.', rows: ['# 8 + 10 + 12 + … = 60', 'S_n = {16 + 2(n − 1)/2} · n = n(n + 7)', 'n(n + 7) = 60', '5 · 12 = 60, deci n = 5'] }
        ],
        pools: [['yWordKind', 'yApWordS', 'yHike', 'ySumX', 'yMult'], ['yWordKind', 'yApWordS', 'yHike', 'ySumX', 'yMult', 'ySeats'], ['yWordKind', 'yApWordS', 'yHike', 'ySumX', 'yMult']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Progresia geometrică', short: 'Progresia geometrică',
    circles: [
      { id: 'c1', title: 'Rația q', icon: 'times',
        learn: [
          { title: 'Mereu aceeași înmulțire', p: 'La o **progresie geometrică** înmulțim mereu cu același număr nenul, rația **q**. Schimbă rația și privește termenii.', game: { k: 'prog', m: 'g', a: 2, q: 2, lo: 1, hi: 8 } },
          { title: 'Cum aflăm rația', p: 'Împărțim un termen la cel **dinainte**.', rows: ['3, 12, 48: q = 12 : 3 = 4', '8, 4, 2: q = 4 : 8 = {1/2}', '2, −6, 18: q = −6 : 2 = −3'] },
          { title: 'Aritmetică sau geometrică', p: 'La cea aritmetică sunt egale **diferențele**. La cea geometrică sunt egale **rapoartele**.', rows: ['2, 4, 6, 8: diferențe egale, r = 2', '2, 4, 8, 16: rapoarte egale, q = 2', '1, 4, 9, 16: niciuna'] },
          { title: 'Când crește', p: 'Contează și semnul primului termen. Dacă q este negativ, semnele alternează și șirul nu este monoton.', rows: ['b_1 = 1 și q = 3: crește', 'b_1 = −1 și q = 3: scade', 'b_1 = 8 și q = {1/2}: scade', 'b_1 = 1 și q = −2: nu este monotonă'] }
        ],
        pools: [['yGpQ', 'yGpStairs', 'yGpIntr', 'yGpRiver', 'yApGp', 'yGpMono'], ['yGpQ', 'yGpStairs', 'yGpIntr', 'yGpRiver', 'yApGp', 'yGpMono', 'yGpSwipe'], ['yGpQ', 'yGpStairs', 'yGpIntr', 'yGpRiver', 'yApGp', 'yGpMono', 'yGpSwipe']] },
      { id: 'c2', title: 'Termenul general', icon: 'power',
        learn: [
          { title: 'Tabla de șah', p: 'Legenda spune că inventatorul șahului a cerut un bob de grâu pe primul pătrat, 2 pe al doilea, 4 pe al treilea și tot așa. Atinge pătratele și vezi câte boabe sunt.', game: { k: 'chess' } },
          { title: 'Formula', p: 'Până la termenul n înmulțim cu q de n − 1 ori.', rows: ['b_n = b_1 · q^{n − 1}', '# b_1 = 5 și q = 2', 'b_6 = 5 · 2^5 = 160'] },
          { title: 'Doi termeni ajung', p: 'Împărțim termenii și aflăm o putere a rației.', rows: ['# b_2 = 6 și b_5 = 48', 'q^3 = 48 : 6 = 8', 'q = 2 și b_1 = 6 : 2 = 3'] },
          { title: 'Scade la jumătate', p: 'În fiecare oră în corp rămâne jumătate din medicament. Este tot o progresie geometrică.', rows: ['# 320 mg la început', 'După o oră: 320 · {1/2} = 160', 'După 4 ore: 320 · ({1/2})^4 = 20'] }
        ],
        pools: [['yGpN', 'yGpB1', 'yGpRank', 'yChess', 'yGpForm', 'yGpWord', 'yGpDom'], ['yGpN', 'yGpB1', 'yGpRank', 'yGpTwo', 'yChess', 'yGpForm', 'yGpWord', 'yPiano', 'yGpDom'], ['yGpN', 'yGpB1', 'yGpRank', 'yGpTwo', 'yChess', 'yGpForm', 'yPiano', 'yGpDom']] },
      { id: 'c3', title: 'Media geometrică', icon: 'root',
        learn: [
          { title: 'Produsul vecinilor', p: 'Pătratul unui termen este egal cu **produsul vecinilor**. Dacă numerele sunt pozitive, termenul este media geometrică a vecinilor.', rows: ['4, 12, 36', '4 · 36 = 144 = 12^2', '12 = √[4 · 36]'] },
          { title: 'Ecuații', p: 'Pătratul celui din mijloc este produsul vecinilor. Așa apare o ecuație.', rows: ['# x, x + 4, x + 16 în progresie geometrică', '(x + 4)^2 = x(x + 16)', 'x^2 + 8x + 16 = x^2 + 16x', '16 = 8x, deci x = 2', 'Numerele sunt 2, 6, 18'] },
          { title: 'Perechi cu același produs', p: 'Ca la Gauss, dar cu înmulțire. Găsește perechile cu produsul 64.', game: { k: 'pairs', vals: [1, 2, 4, 16, 32, 64], s: 64, prod: true } }
        ],
        pools: [['yGMean', 'yGInsert', 'yGpMaze', 'yGPair', 'yGGauss', 'yGpX'], ['yGMean', 'yGInsert', 'yGpMaze', 'yGPair', 'yGGauss', 'yGpX'], ['yGMean', 'yGInsert', 'yGpMaze', 'yGPair', 'yGGauss', 'yGpX']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Suma unei progresii geometrice', short: 'Suma geometrică',
    circles: [
      { id: 'c1', title: 'Câte boabe în total', icon: 'grid',
        learn: [
          { title: 'Suma puterilor lui 2', p: 'Adună câțiva termeni și privește: suma este mereu cu **1** mai mică decât următoarea putere.', rows: ['1 + 2 + 4 = 7 = 8 − 1', '1 + 2 + 4 + 8 = 15 = 16 − 1', '1 + 2 + … + 2^{n − 1} = 2^n − 1'] },
          { title: 'De ce', p: 'Înmulțim suma cu 2 și scădem suma inițială. Aproape totul **se reduce**.', rows: ['S = 1 + 2 + 4 + 8', '2S = 2 + 4 + 8 + 16', '2S − S = 16 − 1', 'S = 15'] },
          { title: 'Răsplata imposibilă', p: 'Pe toată tabla de șah ar fi 2^{64} − 1 boabe, un număr cu **20 de cifre**. Atinge ultimul pătrat și citește suma.', game: { k: 'chess' } }
        ],
        pools: [['yChess', 'yPow2Sum', 'yGpS', 'yGpSFill', 'yGpSSteps', 'yGpSDuel'], ['yChess', 'yPow2Sum', 'yGpS', 'yGpSFill', 'yGpSSteps', 'yGpSDuel'], ['yChess', 'yPow2Sum', 'yGpS', 'yGpSFill', 'yGpSSteps', 'yGpSDuel']] },
      { id: 'c2', title: 'Formula sumei', icon: 'paren',
        learn: [
          { title: 'Formula', p: 'Pentru q diferit de 1, exponentul este **numărul de termeni**.', rows: ['S_n = {b_1 · (q^n − 1)/q − 1}', '# b_1 = 3, q = 2, n = 5', 'S_5 = {3 · (2^5 − 1)/2 − 1} = 3 · 31 = 93'] },
          { title: 'Când q este mai mic decât 1', p: 'Schimbăm semnele sus și jos, ca să lucrăm cu numere pozitive.', rows: ['S_n = {b_1 · (1 − q^n)/1 − q}', '# b_1 = 16, q = {1/2}, n = 4', '16 + 8 + 4 + 2 = 30'] },
          { title: 'Când q este 1', p: 'Toți termenii sunt egali, deci suma este o simplă înmulțire.', rows: ['5 + 5 + 5 + 5 = 4 · 5 = 20', 'S_n = n · b_1'] },
          { title: 'Capcana', p: 'La **termen** exponentul este n − 1, la **sumă** exponentul este n.', rows: ['# b_1 = 2, q = 3, n = 4', 'b_4 = 2 · 3^3 = 54', 'S_4 = {2 · (3^4 − 1)/2} = 80'] }
        ],
        pools: [['yGpSPick', 'yGpS', 'yGpSn', 'yGpSB', 'yGpSBug', 'yGpTotal'], ['yGpSPick', 'yGpS', 'yGpSn', 'yGpSB', 'yGpSBug', 'yGpTotal'], ['yGpS', 'yGpSn', 'yGpSB', 'yGpSBug', 'yGpTotal']] },
      { id: 'c3', title: 'Suma infinită', icon: 'square',
        learn: [
          { title: 'O infinitate de bucăți într-un pătrat', p: 'Colorăm jumătate din pătrat, apoi jumătate din rest și tot așa. Partea colorată se apropie de **1**, dar nu îl depășește.', game: { k: 'halves' } },
          { title: 'Formula', p: 'Dacă **|q| < 1**, termenii se apropie de 0 și suma tuturor este un număr.', rows: ['S = {b_1/1 − q}', '# {1/2} + {1/4} + {1/8} + …', 'S = {1/2} : (1 − {1/2}) = 1'] },
          { title: 'Numerele periodice', p: 'Un număr periodic este o sumă infinită ascunsă.', rows: ['0,(7) = 0,7 + 0,07 + 0,007 + …', 'b_1 = 0,7 și q = 0,1', '0,7 : 0,9 = {7/9}'] },
          { title: 'Mingea care sare', p: 'O minge cade de la 4 m și urcă de fiecare dată la jumătate. În afară de prima cădere, fiecare înălțime se parcurge de **două ori**.', rows: ['Urcările: 2 + 1 + {1/2} + … = 4', 'În total: 4 + 2 · 4 = 12 m'] }
        ],
        pools: [['yHalves', 'yInf', 'yInfSum', 'yInfPer', 'yInfPop'], ['yHalves', 'yInf', 'yInfSum', 'yInfPer', 'yInfPop', 'yInfQ', 'yBall'], ['yInf', 'yInfSum', 'yInfPer', 'yInfPop', 'yInfQ', 'yBall']] },
      { id: 'c4', title: 'Care progresie?', icon: 'scale',
        learn: [
          { title: 'Cu cât sau de câte ori', p: '**Cu 5 mai mult** înseamnă adunare: progresie aritmetică. **De 2 ori mai mult** înseamnă înmulțire: progresie geometrică.', rows: ['Cu 20 de lei mai mult pe lună: aritmetică', 'Se dublează în fiecare oră: geometrică', 'Crește cu 5% pe an: geometrică, q = 1,05'] },
          { title: 'Cine câștigă cursa', p: 'La început progresia aritmetică poate fi înainte. Cea geometrică cu q > 1 o întrece **mereu**.', rows: ['100, 110, 120, 130, 140, 150, 160, 170, …', '1, 2, 4, 8, 16, 32, 64, 128, 256, …', 'La rangul 9: 180 < 256'] },
          { title: 'Dintr-una în alta', p: 'Numerele 2, 6, 10 sunt în progresie aritmetică. Dacă mărim ultimul cu 8, obținem 2, 6, 18: o progresie geometrică.', rows: ['6 − 2 = 4 și 10 − 6 = 4', '6 : 2 = 3 și 18 : 6 = 3'] }
        ],
        pools: [['yWordPick', 'yApGp', 'yRace', 'yMixXYZ', 'yApWordS', 'yGpTotal'], ['yWordPick', 'yApGp', 'yRace', 'yMixXYZ', 'yApWordS', 'yGpTotal'], ['yWordPick', 'yApGp', 'yRace', 'yMixXYZ', 'yHike', 'yGpTotal']] }
    ]
  };

  /* ------------------------------ tema 7 ------------------------------ */
  var S7 = {
    id: 's7', title: 'Limita unui șir', short: 'Limita unui șir',
    circles: [
      { id: 'c1', title: 'Ne apropiem', icon: 'axis',
        learn: [
          { title: 'Spre ce număr merg', p: 'Unele șiruri se apropie tot mai mult de un număr. Acel număr se numește **limita** șirului.', game: { k: 'look', n: 12, list: [{ t: '{4/n}', f: function (n) { return 4 / n; }, a: 0, s: 'se apropie de 0' }, { t: '3 − {2/n}', f: function (n) { return 3 - 2 / n; }, a: 3, s: 'se apropie de 3' }, { t: '2 + {(−1)^n/n}', f: function (n) { return 2 + alt(n) / n; }, a: 2, s: 'se apropie de 2, din ambele părți' }] } },
          { title: 'Cum scriem', p: 'Citim: **limita lui x_n când n tinde la infinit**. Înseamnă că n crește oricât de mult.', rows: ['lim {1/n} = 0', 'lim (3 − {2/n}) = 3', 'x_n → a se citește „x_n tinde la a”'] },
          { title: 'Cu numere', p: 'Pentru n mare fracția {1/n} este cât vrem de mică.', rows: ['{1/10} = 0,1', '{1/1000} = 0,001', '{1/1000000} = 0,000001'] }
        ],
        pools: [['yLimSimple', 'yLimTrend', 'yLimSwipe', 'yBand', 'yOut'], ['yLimSimple', 'yLimTrend', 'yLimSwipe', 'yBand', 'yOut'], ['yLimSimple', 'yLimTrend', 'yLimSwipe', 'yBand', 'yOut']] },
      { id: 'c2', title: 'Convergent sau divergent', icon: 'signs',
        learn: [
          { title: 'Trei situații', p: 'Un șir este **convergent** dacă limita lui este un număr. Altfel este **divergent**.', rows: ['lim {1/n} = 0: convergent', 'lim n^2 = +∞: divergent', '(−1)^n nu are limită: divergent'] },
          { title: 'Subșiruri', p: 'Dacă termenii de rang par și cei de rang impar se apropie de numere **diferite**, șirul nu are limită.', rows: ['# x_n = 3 + (−1)^n', 'Rang par: 4, 4, 4, …', 'Rang impar: 2, 2, 2, …', 'Nu are limită'] },
          { title: 'Teorema lui Weierstrass', p: 'Orice șir **monoton și mărginit** este convergent. Un șir crescător care nu poate trece de o margine trebuie să se apropie de un număr.', iv: { min: 0, max: 4, a: 1, b: 3, ca: true, cb: false, la: '1', lb: '3' }, rows: ['x_n = 3 − {2/n} crește și este sub 3', 'lim x_n = 3'] },
          { title: 'Un șir recurent', p: 'Uneori nu avem o formulă cu n, dar tot putem arăta că șirul are limită. Întâi găsim o **margine**.', rows: ['# x_1 = √2 și x_{n+1} = √[2 + x_n]', 'x_1 = √2 < 2', 'Dacă x_n < 2, atunci x_{n+1} < √[2 + 2] = 2', 'Deci toți termenii sunt mai mici decât 2'] },
          { title: 'Apoi arătăm că crește', p: 'Termenii sunt pozitivi, așa că putem compara pătratele lor.', rows: ['x_{n+1}^2 − x_n^2 = 2 + x_n − x_n^2', '= (2 − x_n)(1 + x_n)', 'Ambele paranteze sunt pozitive, deci x_{n+1} > x_n', '# Concluzia', 'Șirul este crescător și mărginit, deci este **convergent**'] }
        ],
        pools: [['yConvBins', 'yConvMaze', 'yConvSwipe', 'yInfLim', 'ySub'], ['yConvBins', 'yConvMaze', 'yConvSwipe', 'yInfLim', 'ySub', 'yWeier', 'yRecSteps', 'yRecSwipe'], ['yConvBins', 'yConvMaze', 'yInfLim', 'ySub', 'yWeier', 'yRecSteps', 'yRecSwipe']] },
      { id: 'c3', title: 'Vecinătăți', icon: 'interval',
        learn: [
          { title: 'O bandă în jurul limitei', p: 'Vecinătatea lui **a** cu raza **ε** este intervalul (a − ε; a + ε).', iv: { min: 0, max: 4, a: 1.5, b: 2.5, ca: false, cb: false, la: '1,5', lb: '2,5' }, rows: ['a = 2 și ε = 0,5', '|x − 2| < 0,5'] },
          { title: 'De la un rang încolo', p: 'Limita este 2. Alege o bandă mai îngustă și mută linia: găsești mereu un rang de la care **toate** punctele sunt înăuntru.', game: { k: 'epsband', a: 2, eps: [1, 0.5, 0.3], f: function (n) { return 2 + alt(n) * 3 / n; } } },
          { title: 'Rangul, prin calcul', p: 'Rezolvăm inecuația |x_n − a| < ε.', rows: ['# x_n = 5 + {1/n}, ε = 0,01', '|x_n − 5| = {1/n}', '{1/n} < 0,01 înseamnă n > 100', 'Primul rang bun este 101'] },
          { title: 'Partea întreagă', p: 'Partea întreagă a lui x, scrisă **[x]**, este cel mai mare număr întreg care nu depășește x. Cu ea scriem rangul printr-o singură formulă.', rows: ['[2,7] = 2', '[5] = 5', '[−2,3] = −3', 'Avem −3 ≤ −2,3 < −2', '# {1/n} < 0,03', 'n > {1/0,03} = 33,(3)', 'Primul rang bun este [33,(3)] + 1 = 34'] },
          { title: 'Definiția', p: 'Numărul a este limita șirului dacă pentru **orice** ε > 0 există un rang de la care |x_n − a| < ε. În afara benzii rămâne doar un număr finit de termeni.', rows: ['ε = 0,1: în afara benzii rămân 10 termeni', 'ε = 0,001: rămân 1000 de termeni', 'Restul, o infinitate, sunt în bandă'] }
        ],
        pools: [['yBand', 'yNbh', 'yInNbh', 'yOut', 'yEps', 'yFloor', 'yFloorSwipe'], ['yBand', 'yNbh', 'yInNbh', 'yOut', 'yEps', 'yFloor', 'yFloorSwipe', 'yFloorRank'], ['yBand', 'yNbh', 'yInNbh', 'yOut', 'yEps', 'yFloor', 'yFloorRank']] }
    ]
  };

  /* ------------------------------ tema 8 ------------------------------ */
  var S8 = {
    id: 's8', title: 'Calculul limitelor', short: 'Calculul limitelor',
    circles: [
      { id: 'c1', title: 'Operații cu limite', icon: 'link',
        learn: [
          { title: 'Limita trece prin operații', p: 'Dacă șirurile sunt convergente, limita sumei este **suma limitelor**. La fel la produs și la cât, dacă limita de jos nu este 0.', rows: ['# lim x_n = 6 și lim y_n = 2', 'lim (x_n + y_n) = 6 + 2 = 8', 'lim (x_n · y_n) = 6 · 2 = 12', 'lim {x_n/y_n} = {6/2} = 3'] },
          { title: 'Împărțim la n', p: 'La o fracție cu n sus și jos, împărțim la n fiecare termen.', rows: ['{3n + 5/n + 2} = {3 + {5/n}/1 + {2/n}}', '{5/n} și {2/n} se apropie de 0', 'lim {3n + 5/n + 2} = {3/1} = 3'] },
          { title: 'Ce nu avem voie', p: 'Nu putem șterge n dintr-o **sumă**. Putem simplifica doar factori comuni.', rows: ['# {2n + 7/n + 3}', 'Limita este 2', '{2 + 7/1 + 3} = {9/4}, un rezultat greșit'] },
          { title: 'Limita unui șir recurent', p: 'Dacă știm că șirul este convergent, notăm limita cu **L**. Și x_n, și x_{n+1} se apropie de L, deci înlocuim în formulă.', rows: ['# x_1 = √2 și x_{n+1} = √[2 + x_n]', 'L = √[2 + L]', 'L^2 − L − 2 = 0', 'L = 2 sau L = −1', 'Termenii sunt pozitivi, deci lim x_n = 2'] }
        ],
        pools: [['yLimLaw', 'yLimMem', 'yLimDom', 'yLimFill', 'yLimSimple'], ['yLimLaw', 'yLimMem', 'yLimDom', 'yLimFill', 'yRat', 'yRecLim'], ['yLimLaw', 'yLimMem', 'yLimDom', 'yLimFill', 'yRat', 'yRecLim']] },
      { id: 'c2', title: 'Rapoarte', icon: 'divide',
        learn: [
          { title: 'Grade egale', p: 'Dacă cele mai mari puteri ale lui n sunt la fel sus și jos, limita este **raportul coeficienților**.', rows: ['lim {5n + 1/2n + 7} = {5/2}', 'lim {4n^2 + n/2n^2 − 1} = {4/2} = 2'] },
          { title: 'Gradul mai mare jos', p: 'Numitorul crește mai repede, deci limita este **0**.', rows: ['# {n + 3/n^2 + 1}', 'n = 10: {13/101} ≈ 0,13', 'n = 100: {103/10001} ≈ 0,01', 'lim {n + 3/n^2 + 1} = 0'] },
          { title: 'Gradul mai mare sus', p: 'Numărătorul crește mai repede, deci fracția crește **oricât**.', rows: ['# {n^2 + 1/n + 3}', 'n = 10: {101/13} ≈ 7,8', 'n = 100: {10001/103} ≈ 97', 'Limita este +∞'] }
        ],
        pools: [['yRat', 'yRatBins', 'yRatPop', 'yRatSteps', 'yRatBug'], ['yRat', 'yRatBins', 'yRatPop', 'yRatSteps', 'yRatBug'], ['yRat', 'yRatBins', 'yRatPop', 'yRatSteps', 'yRatBug']] },
      { id: 'c3', title: 'Puteri și radicali', icon: 'root',
        learn: [
          { title: 'Șirul q^n', p: 'Totul depinde de rația q. Atinge și compară.', game: { k: 'look', n: 10, list: [{ t: '0,7^n', f: function (n) { return Math.pow(0.7, n); }, a: 0, s: '|q| < 1: limita este 0' }, { t: '(−0,8)^n', f: function (n) { return Math.pow(-0.8, n); }, a: 0, s: '|q| < 1: limita este 0' }, { t: '1,3^n', f: function (n) { return Math.pow(1.3, n); }, s: 'q > 1: crește oricât' }, { t: '(−1,2)^n', f: function (n) { return Math.pow(-1.2, n); }, s: 'q ≤ −1: nu se apropie de un număr' }] } },
          { title: 'Fracții cu puteri', p: 'Împărțim la puterea cu **baza cea mai mare**.', rows: ['# {2 · 5^n + 3^n/5^n + 1}', '= {2 + ({3/5})^n/1 + ({1/5})^n}', 'Limita este {2/1} = 2'] },
          { title: 'Diferențe cu radicali', p: 'La o diferență dintre un radical și n amplificăm cu **expresia conjugată**.', rows: ['# √[n^2 + 6n] − n', '= {6n/√[n^2 + 6n] + n}', '= {6/√[1 + {6/n}] + 1}', 'Limita este {6/2} = 3'] }
        ],
        pools: [['yQn', 'yExpRat', 'yConj', 'yConjSteps', 'yGeoLim'], ['yQn', 'yExpRat', 'yConj', 'yConjSteps', 'yGeoLim'], ['yQn', 'yExpRat', 'yConj', 'yConjSteps', 'yGeoLim']] },
      { id: 'c4', title: 'Numărul e', icon: 'power',
        learn: [
          { title: 'Un leu și multă răbdare', p: 'Ai 1 leu cu dobândă de 100% pe an. Dacă dobânda se adaugă mai des, primești mai mult. Dar suma nu crește oricât: se apropie de un număr.', game: { k: 'euler' } },
          { title: 'Definiția', p: 'Șirul (1 + {1/n})^n este crescător și mărginit, deci are limită. Limita se notează cu **e**, după matematicianul Euler.', rows: ['lim (1 + {1/n})^n = e', 'e ≈ 2,718', 'e este un număr irațional'] },
          { title: 'Rude ale lui e', p: 'Înmulțim fracția din paranteză cu exponentul. Rezultatul este noul exponent al lui e.', rows: ['lim (1 + {1/n})^{3n} = e^3', 'lim (1 + {5/n})^n = e^5', 'lim (1 + {2/n})^{4n} = e^8'] },
          { title: 'Trei capcane', p: 'Obținem e doar dacă baza se apropie de 1 **și** exponentul crește.', rows: ['# Exponentul este fix', 'lim (1 + {1/n})^5 = 1', '# Baza este fixă', 'lim (1 + {1/2})^n = +∞', '# Baza se apropie de 1, exponentul crește', 'lim (1 + {1/n})^n = e'] }
        ],
        pools: [['yE', 'yEMatch', 'yESwipe', 'yELimBins', 'yEBox'], ['yE', 'yEMatch', 'yESwipe', 'yELimBins', 'yEBox'], ['yE', 'yEMatch', 'yESwipe', 'yELimBins', 'yEBox']] }
    ]
  };

  var API = {
    grade: 11, title: 'Clasa a 11-a', soon: ['Limite de funcții', 'Funcții continue', 'Funcții derivabile', 'Aplicații ale derivatelor', 'Numere complexe', 'Matrice, determinanți, sisteme', 'Paralelism în spațiu', 'Perpendicularitate în spațiu', 'Transformări geometrice'],
    chapters: [{ id: 'k1', n: 1, title: 'Șiruri de numere reale', sections: [S1, S2, S3, S4, S5, S6, S7, S8], upcoming: [] }]
  };
  root.PCONTENT11 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);

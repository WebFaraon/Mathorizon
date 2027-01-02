/* ============================================================
   Parcurs, clasa a 7-a, capitolul 1: temele 5 - 12 (paginile „Învață” și exercițiile fiecărui cerculeț). Structura e explicată în content7.js, care le adaugă după primele patru.
   CONȚINUT DE VALIDAT: textele explicative sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Numere iraționale. Numere reale', short: 'Numere reale',
    circles: [
      { id: 'c1', title: 'Ce este un număr irațional', icon: 'decimal',
        learn: [
          { title: 'Trei feluri de zecimale', p: 'Partea zecimală a unui număr se poate **termina**, se poate **repeta** sau poate continua **la nesfârșit fără să se repete**.', rows: ['# Se termină', '{3/4} = 0,75', '# Se repetă', '{5/11} = 0,(45)', '# Nu se termină și nu se repetă', '√2 = 1,41421356…'] },
          { title: 'Raționale și iraționale', p: 'Orice zecimală care se termină sau se repetă se scrie ca fracție: numărul este **rațional**. Dacă are o infinitate de zecimale fără perioadă, numărul este **irațional** și nu se poate scrie ca fracție.', rows: ['0,75 = {3/4}, deci este rațional', '0,(45) = {5/11}, deci este rațional', '√2 este irațional'] },
          { title: 'O regulă nu este o perioadă', p: 'Uită-te la numărul **0,1010010001…** După fiecare 1 apare cu un 0 mai mult. Știm ce cifră urmează, dar nicio grupă nu se repetă la fel. Numărul este irațional.', rows: ['0,101010… = 0,(10) este rațional', '0,1010010001… este irațional'] },
          { title: 'Numărul π', p: 'Împarte lungimea oricărui cerc la diametrul lui. Obții mereu același număr, **π**. Și el este irațional.', rows: ['π = 3,14159265…', 'π ≈ 3,14'] }
        ],
        pools: [['irrDec', 'irrMulti', 'irrRule', 'irrTrue'], ['irrDec', 'irrMulti', 'irrRule', 'irrTrue', 'irrBetween'], ['irrDec', 'irrMulti', 'irrRule', 'irrTrue', 'irrBetween']] },
      { id: 'c2', title: 'Radicali raționali și iraționali', icon: 'root',
        learn: [
          { title: 'Când scăpăm de radical', p: 'Dacă sub radical este un **pătrat perfect**, rezultatul este număr natural. Altfel, radicalul unui număr natural este **irațional**.', rows: ['√49 = 7 este rațional', '48 < 50 și niciunul nu este pătrat', '√48 și √50 sunt iraționale'] },
          { title: 'Fracții și zecimale', p: 'La fel și aici: căutăm un **număr rațional** al cărui pătrat este sub radical.', rows: ['√[{9/16}] = {3/4} este rațional', '√0,09 = 0,3 este rațional', '# Atenție la virgulă', '0,3^2 = 0,09, nu 0,9', '√0,9 este irațional'] },
          { title: 'Un număr irațional între 3 și 4', p: 'Căutăm sub radical un număr între **3^2** și **4^2** care nu este pătrat perfect. Apasă „Mai departe” și vezi unde se află √12.', squeeze: { a: 12, k: 0, lo: 3, depth: 2 } },
          { title: 'Calculăm înainte să hotărâm', p: 'Un calcul cu radicali poate da un număr rațional. Nu ne oprim la prima privire.', rows: ['(√5)^2 = 5 este rațional', '√[2 · 8] = √16 = 4 este rațional', '√[{50/2}] = √25 = 5 este rațional'] }
        ],
        pools: [['rootBins', 'ratProd', 'irrBetween', 'irrCount', 'squeezeInt'], ['rootBins', 'ratProd', 'irrBetween', 'irrCount', 'squeezeDec'], ['rootBins', 'ratProd', 'irrBetween', 'irrCount', 'squeezeDec']] },
      { id: 'c3', title: 'Mulțimea numerelor reale', icon: 'link',
        learn: [
          { title: 'Raționale și iraționale la un loc', p: 'Numerele raționale și cele iraționale formează împreună mulțimea **numerelor reale**, notată **ℝ**. Atinge câteva numere și vezi unde stau.', reals: [['12', 'n'], ['−3', 'z'], ['{2/5}', 'q'], ['√16', 'n'], ['√7', 'i'], ['0,(6)', 'q'], ['π', 'i']] },
          { title: 'Cum scriem', p: 'Semnul **⊂** înseamnă „este inclusă în”. Semnul **∪** adună două mulțimi la un loc, iar **∩** păstrează doar ce au în comun. Mulțimea fără elemente este **∅**.', rows: ['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', 'ℚ ∪ I = ℝ', 'ℚ ∩ I = ∅', 'Un număr real este ori rațional, ori irațional'] },
          { title: 'Steluța și semnele de jos', p: 'Steluța îl scoate pe **0**. Semnul **+** de jos păstrează numerele nenegative, iar semnul **−** pe cele nepozitive.', rows: ['ℝ* : fără 0', 'ℝ_+ : numerele x ≥ 0', 'ℝ_− : numerele x ≤ 0', 'ℝ*_+ : numerele x > 0', 'ℝ*_− : numerele x < 0'] }
        ],
        pools: [['realBins', 'realIn', 'realIncl', 'realNote', 'realSign'], ['realBins', 'realIn', 'realIncl', 'realSign', 'realNote'], ['realBins', 'realIn', 'realIncl', 'realSign', 'irrMulti']] },
      { id: 'c4', title: 'Numere reale pe axă', icon: 'axis',
        learn: [
          { title: 'Fiecare punct este un număr real', p: 'Axa numerelor nu are goluri. Fiecărui punct îi corespunde un număr real, rațional sau irațional. Aici sunt −√7, −1,5 și √3.', iv: { min: -4, max: 4, pts: [[-2.646, '−√7'], [-1.5, '−1,5'], [1.732, '√3']] }, rows: ['−3 < −√7 < −2', '1 < √3 < 2'] },
          { title: 'Numere opuse', p: 'Două numere **opuse** sunt la aceeași distanță de 0, de o parte și de alta. Atinge axa și urmărește opusul.', axis: { min: -5, max: 5, sub: 2, mirror: true } },
          { title: 'Opusul unui număr cu radicali', p: 'Suma dintre un număr și opusul lui este **0**. La o sumă sau o diferență schimbăm semnul **fiecărui** termen.', rows: ['Opusul lui √5 este −√5', 'Opusul lui 2 + √3 este −2 − √3', 'Opusul lui 2 − √3 este √3 − 2'] },
          { title: 'Unde se află −√20', p: 'Găsim întâi locul lui √20, apoi mergem în oglindă, la stânga lui 0.', rows: ['4 < √20 < 5', '−5 < −√20 < −4'] }
        ],
        pools: [['axWhich', 'axBetween', 'oppReal', 'oppDist'], ['axWhich', 'axBetween', 'oppReal', 'oppDist'], ['axWhich', 'axBetween', 'oppReal', 'oppDist', 'binsBetween']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Modulul numărului real', short: 'Modulul',
    circles: [
      { id: 'c1', title: 'Distanța până la 0', icon: 'bars',
        learn: [
          { title: 'Ce este modulul', p: '**Modulul** unui număr este distanța lui până la 0 pe axă. Îl scriem între două bare: **|x|**. Mută punctul și urmărește distanța.', mod: { min: -6, max: 6, sub: 1, start: -4 } },
          { title: 'Cum îl aflăm', p: 'Modulul unui număr pozitiv este chiar el. Modulul unui număr negativ este **opusul** lui. Modulul lui 0 este 0.', rows: ['|7| = 7', '|−7| = 7', '|0| = 0', '|−√3| = √3'] },
          { title: 'Niciodată negativ', p: 'O distanță nu poate fi negativă. Dar în fața modulului poate sta un minus, care nu dispare.', rows: ['|−4| = 4', '−|−4| = −4', '|3 − 8| = |−5| = 5'] },
          { title: 'Două numere, același modul', p: 'La aceeași distanță de 0 sunt mereu două numere **opuse**. Doar 0 este singur.', rows: ['|2,5| = |−2,5| = 2,5', '# Dacă |x| = 2,5', 'x = 2,5 sau x = −2,5'] }
        ],
        pools: [['modAxis', 'modNum', 'modMatch', 'modTwo', 'modTrue'], ['modAxis', 'modNum', 'modMatch', 'modTwo', 'modTrue'], ['modAxis', 'modNum', 'modMatch', 'modTwo', 'modTrue']] },
      { id: 'c2', title: 'Scriem modulul fără bare', icon: 'signs',
        learn: [
          { title: 'Întâi semnul', p: 'Cât este |3 − √5|? Nu putem calcula exact, dar putem afla **semnul** numărului dintre bare.', rows: ['3 = √9 și 9 > 5', '3 > √5, deci 3 − √5 > 0', '|3 − √5| = 3 − √5'] },
          { title: 'Dacă este negativ', p: 'Când numărul dintre bare este negativ, modulul este **opusul** lui. La o diferență, termenii își schimbă locul.', rows: ['2 = √4 și 4 < 7', '2 < √7, deci 2 − √7 < 0', '|2 − √7| = √7 − 2'] },
          { title: 'De ce ne ajută', p: 'Fără bare putem continua calculul. Aici radicalii se anulează.', rows: ['|√6 − 5| + √6', '√6 < 5, deci |√6 − 5| = 5 − √6', '5 − √6 + √6 = 5'] }
        ],
        pools: [['signDiff', 'modExp', 'modSteps', 'modBug', 'diffBins'], ['signDiff', 'modExp', 'modSteps', 'modBug', 'modSum'], ['modExp', 'modBug', 'modSum', 'signDiff']] },
      { id: 'c3', title: 'Proprietățile modulului', icon: 'bars',
        learn: [
          { title: 'Produsul și câtul', p: 'Modulul unui produs este **produsul modulelor**. La fel la împărțire, cu împărțitorul diferit de 0.', rows: ['|−3 · 5| = 15', '|−3| · |5| = 3 · 5 = 15', '|{−8/2}| = {|−8|/|2|} = 4'] },
          { title: 'La sumă nu merge', p: 'Modulul unei sume poate fi **mai mic** decât suma modulelor. Calculăm întâi ce este între bare.', rows: ['|−3 + 5| = |2| = 2', '|−3| + |5| = 3 + 5 = 8', '2 < 8'] },
          { title: 'Modulul și pătratul', p: 'Pătratul șterge semnul, la fel ca modulul. De aceea **√[a^2] = |a|**, nu a.', rows: ['|−6|^2 = (−6)^2 = 36', '√[(−6)^2] = |−6| = 6'] },
          { title: 'Același lucru, cu radicali', p: 'Când sub radical este pătratul unei diferențe, trecem la modul și căutăm semnul.', rows: ['√[(1 − √3)^2] = |1 − √3|', '1 < √3, deci 1 − √3 < 0', '√[(1 − √3)^2] = √3 − 1'] }
        ],
        pools: [['modOps', 'modProp', 'modRootMc', 'modCmp'], ['modOps', 'modProp', 'modRootMc', 'modCmp', 'modSum'], ['modOps', 'modProp', 'modRootMc', 'modCmp', 'modSum']] },
      { id: 'c4', title: 'Ecuații cu modul', icon: 'scale',
        learn: [
          { title: 'Câte soluții', p: 'Ecuația |x| = a întreabă ce numere sunt la distanța **a** de 0. Totul depinde de semnul lui a.', rows: ['|x| = 4 are soluțiile 4 și −4', '|x| = 0 are doar soluția 0', '|x| = −4 nu are soluții'] },
          { title: 'Îl lăsăm singur pe |x|', p: 'Dacă mai sunt și alte numere, facem operațiile inverse până rămâne doar |x|.', rows: ['2 · |x| + 3 = 13', '2 · |x| = 10', '|x| = 5', 'x = 5 sau x = −5'] },
          { title: 'Când între bare este o diferență', p: '|x − 3| = 5 înseamnă că numărul dintre bare este 5 sau −5. Rezolvăm două ecuații scurte.', rows: ['x − 3 = 5, deci x = 8', 'x − 3 = −5, deci x = −2'] },
          { title: 'Modul mai mic decât un număr', p: '|x| < 3 cuprinde numerele aflate la distanță **mai mică decât 3** de 0, în ambele părți.', iv: { min: -6, max: 6, a: -3, b: 3, ca: false, cb: false } }
        ],
        pools: [['modEq', 'modEqCount', 'modEqBins', 'modTwo', 'modLess'], ['modEq', 'modEqCount', 'modEqBins', 'modLess', 'modShift'], ['modEq', 'modEqCount', 'modEqBins', 'modLess', 'modShift']] }
    ]
  };

  /* ------------------------------ tema 7 ------------------------------ */
  var S7 = {
    id: 's7', title: 'Compararea și ordonarea numerelor reale', short: 'Compararea',
    circles: [
      { id: 'c1', title: 'Comparăm două numere reale', icon: 'scale',
        learn: [
          { title: 'Mai la dreapta, mai mare', p: 'Pe axă, dintre două numere mai mare este cel din **dreapta**. Un număr negativ este mai mic decât 0 și decât orice număr pozitiv.', iv: { min: -4, max: 4, a: -2, b: 3, ca: true, cb: true, la: '−2', lb: '3' }, rows: ['−2 < 3', '−√5 < 0 < √2'] },
          { title: 'Numere pozitive', p: 'Scriem și numărul fără radical ca **radical**, ridicându-l la pătrat. Apoi comparăm ce este sub radicali.', rows: ['# 3,5 și √12', '3,5 = √12,25', '12,25 > 12, deci 3,5 > √12'] },
          { title: 'Numere negative', p: 'Dintre două numere negative, mai mic este cel cu **modulul mai mare**, pentru că este mai departe de 0.', rows: ['# −3,5 și −√12', '3,5 > √12', '−3,5 < −√12'] }
        ],
        pools: [['cmpReal', 'cmpWhy', 'binsCmpNeg', 'cmpTrue'], ['cmpReal', 'cmpWhy', 'binsCmpNeg', 'cmpTrue'], ['cmpReal', 'binsCmpNeg', 'cmpTrue', 'rankReal']] },
      { id: 'c2', title: 'Ordonare și semnul diferenței', icon: 'order',
        learn: [
          { title: 'Punem mai multe numere în ordine', p: 'Separăm numerele negative de cele pozitive. Apoi ordonăm fiecare grupă.', rows: ['# √8, −3, 2,5 și −√5', '−3 < −√5, pentru că 3 > √5', '2,5 < √8, pentru că 6,25 < 8', '−3 < −√5 < 2,5 < √8'] },
          { title: 'Diferența ne spune ordinea', p: 'Dacă **a − b** este pozitiv, atunci a > b. Dacă este negativ, atunci a < b.', rows: ['√17 > 4, deci √17 − 4 > 0', '√15 < 4, deci √15 − 4 < 0'] },
          { title: 'Compararea a două negative, pas cu pas', p: 'Comparăm întâi modulele, apoi **întoarcem semnul**.', rows: ['# −7 și −√47', '7 = √49 și 49 > 47', '7 > √47', '−7 < −√47'] }
        ],
        pools: [['rankReal', 'diffBins', 'diffBetween', 'signDiff', 'cmpProof'], ['rankReal', 'diffBins', 'diffBetween', 'cmpProof', 'signDiff'], ['rankReal', 'diffBins', 'diffBetween', 'cmpProof', 'cmpReal']] },
      { id: 'c3', title: 'Mulțimi de numere pe axă', icon: 'interval',
        learn: [
          { title: 'Toate numerele dintre două capete', p: 'Mulțimea **⟨x ∈ ℝ ∣ −2 ≤ x < 3⟩** se citește „numerele reale x cu proprietatea că x este cel puțin −2 și mai mic decât 3”.', iv: { min: -5, max: 5, a: -2, b: 3, ca: true, cb: false }, rows: ['Punct plin: −2 este inclus', 'Punct gol: 3 nu este inclus'] },
          { title: 'Fără capăt', p: 'Condiția **x > −1** nu are capăt în dreapta. Pe axă, linia merge până la săgeată.', iv: { min: -5, max: 5, a: -1, b: null, ca: false, cb: false } },
          { title: 'Capete cu radicali', p: 'Un capăt poate fi și irațional. Îi găsim locul între două numere întregi.', iv: { min: -4, max: 4, a: null, b: 1.73, ca: false, cb: true, lb: '√3' }, rows: ['x ≤ √3', '1 < √3 < 2'] },
          { title: 'Aparține sau nu', p: 'Verificăm condiția pentru fiecare număr. Atenție la capete.', rows: ['# Condiția −2 ≤ x < 3', '−2 aparține, pentru că −2 ≤ −2', '3 nu aparține, pentru că 3 nu este mai mic decât 3', '√8 aparține, pentru că √8 < √9'] }
        ],
        pools: [['ivDraw', 'ivRead', 'ivIn', 'ivRoot'], ['ivDraw', 'ivRead', 'ivIn', 'ivRoot'], ['ivDraw', 'ivRead', 'ivIn', 'ivRoot']] },
      { id: 'c4', title: 'Mulțimi cu modul', icon: 'interval',
        learn: [
          { title: 'Aproape de 0', p: '**|x| ≤ 4** înseamnă numerele aflate la distanță cel mult 4 de 0.', iv: { min: -6, max: 6, a: -4, b: 4, ca: true, cb: true }, rows: ['|x| ≤ 4 înseamnă −4 ≤ x ≤ 4'] },
          { title: 'Departe de 0', p: '**|x| > 4** înseamnă numerele aflate la distanță mai mare decât 4. Sunt două bucăți, una în fiecare parte.', iv: { min: -6, max: 6, list: [{ a: null, b: -4 }, { a: 4, b: null }] }, rows: ['x < −4 sau x > 4'] },
          { title: 'Doar numerele întregi', p: 'Uneori căutăm doar numerele **întregi** dintr-o mulțime. Le scriem pe rând și nu îl uităm pe 0.', rows: ['# Întregi cu |x| < √10', '3 < √10 < 4', '⟨−3, −2, −1, 0, 1, 2, 3⟩', 'Sunt 7 numere'] }
        ],
        pools: [['ivMod', 'ivModMc', 'ivInts', 'ivList', 'modLess'], ['ivMod', 'ivModMc', 'ivInts', 'ivList', 'modLess'], ['ivMod', 'ivModMc', 'ivInts', 'ivList', 'ivIn']] }
    ]
  };

  /* ------------------------------ tema 8 ------------------------------ */
  var S8 = {
    id: 's8', title: 'Scoaterea și introducerea factorilor sub radical', short: 'Factori sub radical',
    circles: [
      { id: 'c1', title: 'Radicalul unui produs', icon: 'times',
        learn: [
          { title: 'Doi radicali devin unul', p: 'Produsul a doi radicali este **radicalul produsului**. Verificăm cu numere pe care le știm.', rows: ['√4 · √9 = 2 · 3 = 6', '√[4 · 9] = √36 = 6', '√4 · √9 = √[4 · 9]'] },
          { title: 'La fel la împărțire', p: 'Câtul a doi radicali este **radicalul câtului**. Împărțitorul nu poate fi 0.', rows: ['√50 : √2 = √[50 : 2]', '√[50 : 2] = √25 = 5', '{√12/√3} = √[{12/3}] = √4 = 2'] },
          { title: 'De ce ne ajută', p: 'Uneori niciun radical nu se poate calcula singur, dar produsul lor da. Alteori este mai ușor să desfacem.', rows: ['√3 · √27 = √81 = 9', '√[49 · 16] = √49 · √16', '√49 · √16 = 7 · 4 = 28'] },
          { title: 'La sumă nu merge', p: 'Un radical **nu se desface** la adunare sau la scădere. Întâi adunăm, apoi extragem rădăcina.', rows: ['√[9 + 16] = √25 = 5', '√9 + √16 = 3 + 4 = 7', '5 ≠ 7'] }
        ],
        pools: [['rootMul', 'rootSplit', 'rootDiv', 'rootOne', 'rootTrue'], ['rootMul', 'rootSplit', 'rootDiv', 'rootOne', 'rootTrue'], ['rootMul', 'rootSplit', 'rootDiv', 'rootOne', 'rootTrue']] },
      { id: 'c2', title: 'Scoatem factorul de sub radical', icon: 'out',
        learn: [
          { title: 'Factorii ies doi câte doi', p: '72 = 2 · 2 · 2 · 3 · 3. Atinge doi factori egali: perechea iese de sub radical ca **un singur** factor.', pull: [2, 2, 2, 3, 3] },
          { title: 'Drumul scurt', p: 'Căutăm cel mai mare **pătrat perfect** la care se împarte numărul. Radicalul lui îl calculăm și îl scriem în față.', rows: ['√72 = √[36 · 2]', '√36 · √2 = 6 · √2', '√72 = 6√2'] },
          { title: 'Cum citim 6√2', p: '**6√2** înseamnă 6 · √2, adică de 6 ori √2. Semnul de înmulțire nu se mai scrie.', rows: ['6√2 = 6 · √2', 'Nu este 6 + √2'] },
          { title: 'Oprirea', p: 'Ne oprim când sub radical nu mai este niciun factor la pătrat. Dacă am ales un pătrat prea mic, continuăm.', rows: ['√48 = √[4 · 12] = 2√12', '√12 = 2√3', '√48 = 2 · 2√3 = 4√3'] }
        ],
        pools: [['pullOut', 'outRad', 'outSquare', 'outMatch', 'outBug'], ['pullOut', 'outRad', 'outSquare', 'outMatch', 'outBug'], ['pullOut', 'outRad', 'outSquare', 'outMatch', 'outBug']] },
      { id: 'c3', title: 'Introducem factorul sub radical', icon: 'root',
        learn: [
          { title: 'Drumul invers', p: 'Un factor pozitiv intră sub radical **ridicat la pătrat**.', rows: ['3 = √9', '3√5 = √9 · √5 = √45'] },
          { title: 'Minusul rămâne afară', p: 'Un radical nu este niciodată negativ. De aceea, la un număr negativ intră doar partea fără semn, iar **minusul rămâne în față**.', rows: ['−2√7 = −√[4 · 7] = −√28', '−2√7 ≠ √28'] },
          { title: 'Verificarea', p: 'Dacă scoatem din nou factorul, trebuie să ajungem de unde am plecat.', rows: ['5√2 = √[25 · 2] = √50', '√50 = √[25 · 2] = 5√2'] }
        ],
        pools: [['inRad', 'inNeg', 'inMatch', 'inTrue', 'inBug'], ['inRad', 'inNeg', 'inMatch', 'inTrue', 'inBug'], ['inRad', 'inNeg', 'inMatch', 'inTrue', 'inBug']] },
      { id: 'c4', title: 'Comparăm radicali cu factori', icon: 'scale',
        learn: [
          { title: 'Totul sub radical', p: 'Ca să comparăm 3√2 cu 2√3, introducem factorii sub radicali. Apoi comparăm numerele de sub ei.', rows: ['3√2 = √18', '2√3 = √12', '18 > 12, deci 3√2 > 2√3'] },
          { title: 'Numere negative', p: 'Comparăm întâi modulele, apoi întoarcem semnul.', rows: ['3√5 = √45 și 4√3 = √48', '3√5 < 4√3', '−3√5 > −4√3'] },
          { title: 'Între ce numere se află', p: 'Același truc ne arată locul numărului pe axă.', rows: ['4√2 = √32', '25 < 32 < 36', '5 < 4√2 < 6'] }
        ],
        pools: [['cmpCoef', 'rankCoef', 'binsCoef', 'coefBetween'], ['cmpCoef', 'rankCoef', 'binsCoef', 'coefBetween'], ['cmpCoef', 'rankCoef', 'binsCoef', 'coefBetween']] }
    ]
  };

  /* ------------------------------ tema 9 ------------------------------ */
  var S9 = {
    id: 's9', title: 'Operații cu radicali', short: 'Operații cu radicali',
    circles: [
      { id: 'c1', title: 'Radicali asemenea', icon: 'plus',
        learn: [
          { title: 'Același radical', p: '3√2 și 5√2 sunt **radicali asemenea**: au același număr sub radical. Îi adunăm ca pe obiecte: 3 mere și 5 mere fac 8 mere.', rows: ['3√2 + 5√2 = (3 + 5)√2 = 8√2', '7√3 − 2√3 = 5√3'] },
          { title: 'Când nu se poate', p: '√2 și √3 nu sunt asemenea. Suma lor rămâne scrisă așa, nu devine √5.', rows: ['√2 ≈ 1,41 și √3 ≈ 1,73', '√2 + √3 ≈ 3,14', '√5 ≈ 2,24'] },
          { title: 'Un radical fără număr în față', p: '√5 înseamnă **1√5**, chiar dacă nu scriem 1.', rows: ['4√5 + √5 = 5√5', '4√5 − √5 = 3√5'] },
          { title: 'Uneori sunt ascunși', p: 'Doi radicali pot fi asemenea chiar dacă nu pare. Scoatem întâi factorii.', rows: ['√8 = 2√2', '√18 = 3√2', 'Sunt asemenea cu √2'] }
        ],
        pools: [['addSim', 'simMulti', 'simBins', 'addWhy'], ['addSim', 'simMulti', 'simBins', 'addWhy'], ['addSim', 'simMulti', 'simBins', 'addWhy']] },
      { id: 'c2', title: 'Adunăm după ce scoatem factorii', icon: 'order',
        learn: [
          { title: 'Trei pași', p: 'Scoatem factorii, înmulțim cu numerele din față, apoi adunăm radicalii asemenea.', rows: ['√50 + 3√8', '= 5√2 + 3 · 2√2', '= 5√2 + 6√2', '= 11√2'] },
          { title: 'Cu scădere', p: 'Păstrăm semnul din fața fiecărui termen.', rows: ['√75 − √12 + √3', '= 5√3 − 2√3 + √3', '= 4√3'] },
          { title: 'Greșeala de evitat', p: 'Nu adunăm numerele de sub radicali.', rows: ['√8 + √18 = 2√2 + 3√2', '= 5√2', '√8 + √18 ≠ √26'] }
        ],
        pools: [['addOut', 'addOutMc', 'addOutSteps', 'addOutBug', 'simBins'], ['addOut', 'addOutMc', 'addOutSteps', 'addOutBug'], ['addOut', 'addOutMc', 'addOutSteps', 'addOutBug']] },
      { id: 'c3', title: 'Înmulțirea', icon: 'times',
        learn: [
          { title: 'Separat, apoi împreună', p: 'Înmulțim numerele din față între ele și radicalii între ei.', rows: ['2√3 · 4√5', '2 · 4 = 8 și √3 · √5 = √15', '2√3 · 4√5 = 8√15'] },
          { title: 'Același radical', p: 'Doi radicali la fel dau chiar numărul de sub ei: **√a · √a = a**.', rows: ['√7 · √7 = 7', '3√2 · 5√2 = 15 · 2 = 30'] },
          { title: 'Mai avem de scos', p: 'După înmulțire verificăm dacă mai putem scoate un factor.', rows: ['√6 · √10 = √60', '√60 = √[4 · 15] = 2√15'] }
        ],
        pools: [['mulRad', 'mulMatch', 'mulTrue', 'rootMul'], ['mulRad', 'mulMatch', 'mulTrue'], ['mulRad', 'mulMatch', 'mulTrue']] },
      { id: 'c4', title: 'Împărțirea', icon: 'divide',
        learn: [
          { title: 'Tot separat', p: 'Împărțim numerele din față, apoi radicalii.', rows: ['12√15 : (4√3)', '12 : 4 = 3 și √15 : √3 = √5', '12√15 : (4√3) = 3√5'] },
          { title: 'Un număr împărțit la un radical', p: 'Folosim faptul că un număr pozitiv este produsul a doi radicali egali: 5 = √5 · √5.', rows: ['5 : √5 = √5', '15 : √5 = 3 · 5 : √5 = 3√5'] },
          { title: 'O fracție cu radical', p: 'Simplificăm doar numerele care nu sunt sub radical.', rows: ['{6√5/3} = 2√5', '{√20/2} = {2√5/2} = √5'] }
        ],
        pools: [['divRad', 'divRadMc', 'divInv', 'rootDiv'], ['divRad', 'divRadMc', 'divInv'], ['divRad', 'divRadMc', 'divInv']] },
      { id: 'c5', title: 'Paranteze, perimetre și arii', icon: 'square',
        learn: [
          { title: 'Desfacem paranteza', p: 'Numărul din față înmulțește **fiecare** termen din paranteză.', rows: ['√2 · (√8 + √18)', '= √16 + √36', '= 4 + 6 = 10'] },
          { title: 'Factor comun', p: 'Mergem și invers: dacă un radical apare în toți termenii, îl scriem o singură dată.', rows: ['17√3 − 7√3', '= (17 − 7) · √3', '= 10√3'] },
          { title: 'Un dreptunghi', p: 'Laturile sunt de 5√2 cm și 3√2 cm. Aflăm perimetrul și aria.', rows: ['# Perimetrul', '5√2 + 3√2 = 8√2', '2 · 8√2 = 16√2 cm', '# Aria', '5√2 · 3√2 = 30 cm^2'] }
        ],
        pools: [['distRad', 'commonRad', 'radRect', 'radTri'], ['distRad', 'commonRad', 'radRect', 'radTri'], ['distRad', 'commonRad', 'radRect', 'radTri']] }
    ]
  };

  /* ------------------------------ tema 10 ------------------------------ */
  var S10 = {
    id: 's10', title: 'Ridicarea la putere a radicalilor', short: 'Puteri',
    circles: [
      { id: 'c1', title: 'Puterea unui număr real', icon: 'power',
        learn: [
          { title: 'Factori egali', p: 'O putere este o înmulțire de factori egali. **Baza** se repetă, iar **exponentul** spune de câte ori.', rows: ['2^5 = 2 · 2 · 2 · 2 · 2 = 32', '(√3)^2 = √3 · √3 = 3'] },
          { title: 'Puterile 0 și 1', p: 'Orice număr **diferit de 0**, la puterea 0, este 1. Orice număr la puterea 1 este chiar el.', rows: ['(√7)^0 = 1', '(√7)^1 = √7', '1^{20} = 1'] },
          { title: 'Baze negative', p: 'La un exponent **par** minusurile se anulează două câte două. La un exponent **impar** rămâne un minus.', rows: ['(−2)^4 = 16', '(−2)^3 = −8', '(−1)^{50} = 1', '(−1)^{51} = −1'] },
          { title: 'Paranteza contează', p: 'Fără paranteză, puterea se aplică doar numărului, nu și minusului.', rows: ['(−3)^2 = 9', '−3^2 = −9'] }
        ],
        pools: [['powNum', 'powSpecial', 'powSign', 'powTrue'], ['powNum', 'powSpecial', 'powSign', 'powTrue'], ['powNum', 'powSpecial', 'powSign', 'powTrue']] },
      { id: 'c2', title: 'Reguli de calcul cu puteri', icon: 'link',
        learn: [
          { title: 'Înmulțirea', p: 'La puteri cu aceeași bază, exponenții se **adună**: punem factorii unii lângă alții.', rows: ['(√2)^3 · (√2)^4 = (√2)^7', '3 + 4 = 7'] },
          { title: 'Împărțirea', p: 'La împărțire, exponenții se **scad**: factorii comuni se simplifică.', rows: ['(√5)^9 : (√5)^2 = (√5)^7', '9 − 2 = 7'] },
          { title: 'Puterea unei puteri', p: 'La puterea unei puteri, exponenții se **înmulțesc**: aceeași grupă se repetă.', rows: ['[(√3)^2]^5 = (√3)^{10}', '2 · 5 = 10'] }
        ],
        pools: [['expoFind', 'ruleMatch', 'powRule', 'ruleBug'], ['expoFind', 'ruleMatch', 'powRule', 'ruleBug'], ['expoFind', 'ruleMatch', 'powRule', 'ruleBug']] },
      { id: 'c3', title: 'Puterile unui radical', icon: 'root',
        learn: [
          { title: 'Exponent par', p: 'Grupăm factorii doi câte doi. Fiecare grupă √2 · √2 este 2.', rows: ['(√2)^6 = 2 · 2 · 2 = 8', '(√3)^4 = 3 · 3 = 9'] },
          { title: 'Exponent impar', p: 'Rămâne un factor fără pereche, deci rezultatul are un radical.', rows: ['(√2)^3 = 2√2', '(√3)^5 = 3 · 3 · √3 = 9√3'] },
          { title: 'Comparăm puteri', p: 'Le scriem ca un singur radical: (√a)^n este radicalul din a^n.', rows: ['(√2)^5 = √32', '(√3)^3 = √27', '32 > 27, deci (√2)^5 > (√3)^3'] }
        ],
        pools: [['radPowEven', 'radPowOdd', 'radPowMatch', 'radPowCmp'], ['radPowEven', 'radPowOdd', 'radPowMatch', 'radPowCmp'], ['radPowEven', 'radPowOdd', 'radPowMatch', 'radPowCmp']] },
      { id: 'c4', title: 'Produsul și câtul la putere', icon: 'times',
        learn: [
          { title: 'Fiecare factor', p: 'Puterea unui produs se aplică **fiecărui factor**, și numărului din față, și radicalului.', rows: ['(3√2)^2 = 3^2 · (√2)^2', '= 9 · 2 = 18'] },
          { title: 'Sus și jos', p: 'Puterea unei fracții se aplică și numărătorului, și numitorului.', rows: ['({√5/3})^2 = {5/9}', '({√2/3})^4 = {4/81}'] },
          { title: 'Mai multe reguli odată', p: 'Folosim întâi regulile, apoi calculăm. Numerele rămân mici.', rows: ['(2√7)^3 : (√7)^2', '= 2^3 · (√7)^3 : (√7)^2', '= 8√7'] }
        ],
        pools: [['prodPow', 'quotPow', 'powMix', 'prodPowBug'], ['prodPow', 'quotPow', 'powMix', 'prodPowBug'], ['prodPow', 'quotPow', 'powMix', 'prodPowBug']] }
    ]
  };

  /* ------------------------------ tema 11 ------------------------------ */
  var S11 = {
    id: 's11', title: 'Ordinea operațiilor cu radicali', short: 'Ordinea operațiilor',
    circles: [
      { id: 'c1', title: 'Fără paranteze', icon: 'order',
        learn: [
          { title: 'Trei trepte', p: 'Când nu sunt paranteze, urcăm pe trei trepte, mereu în aceeași ordine.', rows: ['1. Puterile și radicalii', '2. Înmulțirile și împărțirile', '3. Adunările și scăderile'] },
          { title: 'Un exemplu', p: 'La fiecare rând facem o singură treaptă.', rows: ['5 + 3 · √16 − 2^3', '= 5 + 3 · 4 − 8', '= 5 + 12 − 8', '= 9'] },
          { title: 'Pe aceeași treaptă', p: 'Operațiile de pe aceeași treaptă se fac **de la stânga la dreapta**.', rows: ['√36 : 2 · 3', '= 6 : 2 · 3', '= 3 · 3 = 9'] }
        ],
        pools: [['ordPlain', 'ordFirst', 'ordBug', 'ordCmp'], ['ordPlain', 'ordFirst', 'ordBug', 'ordCmp'], ['ordPlain', 'ordFirst', 'ordBug', 'ordCmp']] },
      { id: 'c2', title: 'Cu paranteze', icon: 'paren',
        learn: [
          { title: 'Paranteza trece înainte', p: 'Calculăm întâi ce este în paranteză, oricare ar fi operația.', rows: ['(9 − √25) · 3 = 4 · 3 = 12', '9 − √25 · 3 = 9 − 15 = −6'] },
          { title: 'Paranteză în paranteză', p: 'Pornim din **interior**: paranteza rotundă, apoi cea pătrată.', rows: ['[7 + 2 · (6 − √4)] · 2', '= [7 + 2 · 4] · 2', '= 15 · 2 = 30'] },
          { title: 'Barele de modul', p: 'Barele modulului se comportă ca o paranteză: calculăm întâi ce este între ele.', rows: ['|3 − 8| · 2 − √9', '= 5 · 2 − 3', '= 7'] }
        ],
        pools: [['ordPar', 'ordSteps', 'ordFirst', 'ordCmp'], ['ordPar', 'ordSteps', 'ordFirst', 'ordMod'], ['ordPar', 'ordSteps', 'ordFirst', 'ordMod']] },
      { id: 'c3', title: 'Calcule cu radicali', icon: 'root',
        learn: [
          { title: 'Scoatem factorii din mers', p: 'Când radicalul nu se poate calcula, scoatem factorii de sub el.', rows: ['4√3 + 2 · √27', '= 4√3 + 2 · 3√3', '= 4√3 + 6√3 = 10√3'] },
          { title: 'Cu paranteze', p: 'În paranteză adunăm radicalii asemenea, apoi înmulțim.', rows: ['3 · (√2 + √50) − 4√2', '= 3 · (√2 + 5√2) − 4√2', '= 3 · 6√2 − 4√2', '= 18√2 − 4√2 = 14√2'] },
          { title: 'Puteri și paranteza pătrată', p: 'Regulile sunt aceleași, oricât de lung este calculul.', rows: ['[2^2 · 3√5 − 2√5] · √5', '= [12√5 − 2√5] · √5', '= 10√5 · √5 = 50'] }
        ],
        pools: [['ordRad', 'addOut', 'ordFirst', 'distRad'], ['ordRad', 'ordMod', 'addOut', 'distRad'], ['ordRad', 'ordMod', 'ordPar']] },
      { id: 'c4', title: 'Ecuații și probleme', icon: 'scale',
        learn: [
          { title: 'Ecuații cu x la pătrat', p: 'Lăsăm x^2 singur, apoi extragem rădăcina. Sunt **două soluții**, una pozitivă și una negativă.', rows: ['x^2 − 5 = 11', 'x^2 = 16', 'x = 4 sau x = −4'] },
          { title: 'Ecuații cu radicali', p: 'Folosim operația inversă, ca la orice ecuație.', rows: ['x − 2√3 = 5√3', 'x = 5√3 + 2√3 = 7√3', '# Și cu înmulțire', 'x · √2 = 6', 'x = 6 : √2 = 3√2'] },
          { title: 'O problemă', p: 'O grădină pătrată are aria 49 m^2. Latura crește cu 3 m. Aria nu crește cu 3, ci trebuie recalculată din latură.', rows: ['Latura: √49 = 7 m', 'Latura nouă: 7 + 3 = 10 m', 'Aria nouă: 10^2 = 100 m^2'] }
        ],
        pools: [['eqSq', 'eqRadX', 'radProb', 'eqTwo'], ['eqSq', 'eqRadX', 'radProb'], ['eqSq', 'eqRadX', 'radProb']] }
    ]
  };

  /* ------------------------------ tema 12 ------------------------------ */
  var S12 = {
    id: 's12', title: 'Operații cu mulțimi', short: 'Mulțimi',
    circles: [
      { id: 'c1', title: 'Elemente și submulțimi', icon: 'book',
        learn: [
          { title: 'Cum scriem o mulțime', p: 'O mulțime este o colecție de obiecte **diferite**, numite elemente. Le scriem între acolade, în orice ordine.', rows: ['A = ⟨2, 4, 6⟩', '4 ∈ A și 5 ∉ A', '⟨2, 4, 6⟩ = ⟨6, 2, 4⟩'] },
          { title: 'Printr-o regulă', p: 'Uneori spunem doar **ce condiție** îndeplinesc elementele. Bara se citește „astfel încât”.', rows: ['B = ⟨x ∈ ℕ ∣ x < 4⟩', 'B = ⟨0, 1, 2, 3⟩'] },
          { title: 'Cardinalul', p: '**Cardinalul** este numărul de elemente. Mulțimea fără elemente se numește **mulțimea vidă**, ∅.', rows: ['A = ⟨2, 4, 6⟩, deci card A = 3', 'card ∅ = 0'] },
          { title: 'Submulțimi', p: 'B este **submulțime** a lui A dacă toate elementele lui B sunt și în A. Mulțimea vidă și A însăși sunt mereu submulțimi ale lui A.', rows: ['⟨2, 6⟩ ⊂ ⟨2, 4, 6⟩', '∅ ⊂ ⟨2, 4, 6⟩', '⟨2, 5⟩ nu este submulțime: 5 lipsește'] }
        ],
        pools: [['setRel', 'setCard', 'setDesc', 'subMulti'], ['setRel', 'setCard', 'setDesc', 'subMulti'], ['setRel', 'setCard', 'setDesc', 'subMulti']] },
      { id: 'c2', title: 'Reuniunea și intersecția', icon: 'venn',
        learn: [
          { title: 'Două cercuri', p: 'Punem elementele comune la mijloc. Atinge pe rând cele două operații și privește ce se colorează.', venn: { a: [1, 2], m: [3, 4], b: [5, 6, 7], ops: ['A ∪ B', 'A ∩ B'] } },
          { title: 'Reuniunea', p: '**A ∪ B** are toate elementele, din A **sau** din B. Pe cele comune le scriem o singură dată.', rows: ['A = ⟨1, 2, 3⟩ și B = ⟨3, 4⟩', 'A ∪ B = ⟨1, 2, 3, 4⟩'] },
          { title: 'Intersecția', p: '**A ∩ B** are doar elementele comune, din A **și** din B. Dacă nu există, intersecția este vidă și mulțimile se numesc **disjuncte**.', rows: ['⟨1, 2, 3⟩ ∩ ⟨3, 4⟩ = ⟨3⟩', '⟨1, 2⟩ ∩ ⟨5, 6⟩ = ∅'] },
          { title: 'La ce folosește', p: 'Divizorii comuni a două numere sunt o intersecție. Cel mai mare dintre ei este cel mai mare divizor comun.', rows: ['Divizorii lui 8: ⟨1, 2, 4, 8⟩', 'Divizorii lui 12: ⟨1, 2, 3, 4, 6, 12⟩', 'Comuni: ⟨1, 2, 4⟩'] }
        ],
        pools: [['vennUI', 'setUI', 'setElInt', 'divSets'], ['vennUI', 'setUI', 'setElInt', 'divSets'], ['vennUI', 'setUI', 'setElInt', 'divSets']] },
      { id: 'c3', title: 'Diferența', icon: 'signs',
        learn: [
          { title: 'Ce rămâne', p: '**A \\ B** se citește „A minus B”: elementele din A care **nu** sunt în B. Atinge operațiile.', venn: { a: [1, 2], m: [3, 4], b: [5, 6, 7], ops: ['A \\ B', 'B \\ A'] } },
          { title: 'Ordinea contează', p: 'La reuniune și la intersecție ordinea nu schimbă nimic. La diferență, da.', rows: ['A = ⟨1, 2, 3⟩ și B = ⟨3, 4⟩', 'A \\ B = ⟨1, 2⟩', 'B \\ A = ⟨4⟩'] },
          { title: 'Trei părți', p: 'Desenul are trei părți care nu se suprapun: doar în A, în amândouă, doar în B. Împreună formează reuniunea.', venn: { a: [2, 5], m: [8], b: [9, 11], ops: true } }
        ],
        pools: [['vennDif', 'setDif', 'setElDif', 'setWhere', 'setBug'], ['vennDif', 'setDif', 'setElDif', 'setWhere', 'setBug', 'setTrue'], ['vennDif', 'setDif', 'setElDif', 'setWhere', 'setTrue']] },
      { id: 'c4', title: 'Câte elemente are reuniunea', icon: 'plus',
        learn: [
          { title: 'Numărate de două ori', p: 'Dacă adunăm cardinalele, elementele comune se numără **de două ori**. De aceea le scădem o dată.', rows: ['card(A ∪ B) =', 'card A + card B − card(A ∩ B)'] },
          { title: 'Pe un exemplu', p: 'Verificăm cu mulțimi mici.', rows: ['A = ⟨1, 2, 3⟩ și B = ⟨3, 4⟩', '3 + 2 − 1 = 4', 'A ∪ B = ⟨1, 2, 3, 4⟩ are 4 elemente'] },
          { title: 'O problemă', p: 'Într-o clasă, 15 elevi joacă fotbal, 12 joacă volei, iar 5 joacă și fotbal, și volei. Câți joacă cel puțin un sport?', rows: ['15 + 12 − 5 = 22', 'Doar fotbal: 15 − 5 = 10', 'Doar volei: 12 − 5 = 7', '10 + 5 + 7 = 22'] }
        ],
        pools: [['unionCard', 'unionWord', 'vennCount', 'unionBug'], ['unionCard', 'unionWord', 'vennCount', 'unionBug'], ['unionCard', 'unionWord', 'vennCount', 'unionBug']] },
      { id: 'c5', title: 'Produsul cartezian', icon: 'grid',
        learn: [
          { title: 'Perechi ordonate', p: 'Într-o pereche contează **ordinea**, ca la biletul de cinema: rândul 3, locul 5 nu este același cu rândul 5, locul 3.', rows: ['(3, 5) ≠ (5, 3)', '(x, y) = (3, 5) dacă x = 3 și y = 5'] },
          { title: 'Toate perechile', p: '**A × B** are toate perechile cu primul număr din A și al doilea din B. Atinge o căsuță.', cart: { a: [1, 2], b: [4, 5, 6] } },
          { title: 'Câte perechi sunt', p: 'Grila are atâtea linii câte elemente are A și atâtea coloane câte are B.', rows: ['card(A × B) = card A · card B', '2 · 3 = 6 perechi'] },
          { title: 'A × B sau B × A', p: 'Dacă schimbăm mulțimile între ele, perechile se întorc. De obicei A × B și B × A sunt diferite.', rows: ['A = ⟨1, 2⟩ și B = ⟨4⟩', 'A × B = ⟨(1, 4), (2, 4)⟩', 'B × A = ⟨(4, 1), (4, 2)⟩'] }
        ],
        pools: [['cartPick', 'cartCard', 'cartIn', 'cartList', 'pairEq'], ['cartPick', 'cartCard', 'cartIn', 'cartList', 'pairEq'], ['cartPick', 'cartCard', 'cartIn', 'cartList', 'pairEq']] }
    ]
  };

  root.PCONTENT7B = [S5, S6, S7, S8, S9, S10, S11, S12];
  if (typeof module !== 'undefined' && module.exports) module.exports = root.PCONTENT7B;
})(typeof window !== 'undefined' ? window : globalThis);

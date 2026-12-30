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

  root.PCONTENT7B = [S5, S6, S7];
  if (typeof module !== 'undefined' && module.exports) module.exports = root.PCONTENT7B;
})(typeof window !== 'undefined' ? window : globalThis);

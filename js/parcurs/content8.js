/* ============================================================
   Parcurs, clasa a 8-a, capitolul 1: Numere reale (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele noi sunt în gens8.js și gens8b.js, restul vin de la clasele a 7-a și a 9-a.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Mulțimea numerelor reale', short: 'Numere reale',
    circles: [
      { id: 'c1', title: 'Submulțimile lui ℝ', icon: 'link',
        learn: [
          { title: 'Toate numerele la un loc', p: '**ℝ** este mulțimea numerelor reale. În ea sunt numerele raționale și cele iraționale. Atinge un număr și vezi unde stă.', reals: [['5', 'n'], ['−8', 'z'], ['{2/7}', 'q'], ['√36', 'n'], ['√5', 'i'], ['1,(4)', 'q'], ['π', 'i']] },
          { title: 'Semnele de lângă literă', p: 'Steluța **scoate numărul 0**. Semnul **+** păstrează numerele pozitive și pe 0. Semnul **−** păstrează numerele negative și pe 0.', rows: ['ℕ^{*} = ⟨1, 2, 3, …⟩', 'ℤ_− = ⟨…, −2, −1, 0⟩', 'ℤ_−^{*} = ⟨…, −3, −2, −1⟩'] },
          { title: 'Cum citim', p: 'Citim întâi litera, apoi semnele. ℝ_+^{*} înseamnă numerele reale **strict pozitive**, adică fără 0.', rows: ['√5 aparține lui ℝ_+^{*}', '0 aparține lui ℝ_+, dar nu lui ℝ_+^{*}', '−√5 aparține lui ℝ_−, dar nu lui ℚ_−'] }
        ],
        pools: [['subSwipe', 'subPop', 'subMatch', 'realBins', 'irrMaze'], ['subSwipe', 'subPop', 'subMatch', 'realIn', 'setSwipe', 'irrMaze'], ['subSwipe', 'subPop', 'subMatch', 'setDiff9', 'irrMaze', 'realIncl']] },
      { id: 'c2', title: 'Fracții și zecimale', icon: 'decimal',
        learn: [
          { title: 'Un număr, multe scrieri', p: 'Același număr rațional se poate scrie ca fracție sau ca număr zecimal. Valoarea lui rămâne aceeași.', rows: ['{3/4} = {6/8} = {15/20}', '{3/4} = 3 : 4 = 0,75'] },
          { title: 'Cum arată zecimalele', p: 'La o fracție, zecimalele **se termină** sau **se repetă**. La un număr irațional nu se termină și nu se repetă.', rows: ['{1/8} = 0,125', '{5/11} = 0,(45)', '{7/12} = 0,58(3)', '√2 = 1,41421356…'] },
          { title: 'Înapoi la fracție', p: 'Punem un **9** la numitor pentru fiecare cifră din perioadă și un **0** pentru fiecare cifră dinaintea perioadei.', rows: ['0,(45) = {45/99} = {5/11}', '0,58(3) = {583 − 58/900}', '= {525/900} = {7/12}'] },
          { title: 'Atenție la perioadă', p: 'Numărul 0,(3) este puțin mai mare decât 0,33, pentru că cifra 3 se repetă **fără sfârșit**.', rows: ['0,(3) = 0,3333…', '0,33 < 0,(3)', '0,(3) < 0,34'] }
        ],
        pools: [['formMaze', 'decWord', 'perCmp', 'perMem', 'binsDec', 'fracToDec'], ['formMaze', 'decWord', 'perCmp', 'perMem', 'perMixedFrac', 'perOrder'], ['formMaze', 'decWord', 'perCmp', 'perMem', 'perSum9', 'perMixedBug']] },
      { id: 'c3', title: 'Modulul', icon: 'bars',
        learn: [
          { title: 'Distanța până la 0', p: 'Modulul unui număr este **distanța** lui până la 0 pe axă. Trage punctul și urmărește.', mod: { min: -5, max: 5, sub: 2 } },
          { title: 'Distanța dintre două puncte', p: 'Distanța dintre numerele a și b este **|a − b|**. Ordinea nu contează.', iv: { min: -5, max: 5, pts: [[-3, '−3'], [4, '4']] }, rows: ['|−3 − 4| = |−7| = 7', '|4 − (−3)| = 7'] },
          { title: 'Reguli utile', p: 'Modulul trece prin înmulțire și prin împărțire. La **adunare** nu merge.', rows: ['|(−3) · 4| = |−3| · |4| = 12', '|−8|^2 = (−8)^2 = 64', '√[(−8)^2] = |−8| = 8', '# Atenție', '|−3 + 4| = 1, dar |−3| + |4| = 7'] },
          { title: 'Scoatem barele', p: 'Dacă numărul dintre bare este negativ, îi schimbăm semnul.', rows: ['2 < √7, deci 2 − √7 < 0', '|2 − √7| = √7 − 2'] },
          { title: 'Mulțimi cu modul', p: '**|x − 1| < 3** înseamnă numerele aflate la distanță mai mică decât 3 de numărul **1**.', iv: { min: -6, max: 6, a: -2, b: 4, ca: false, cb: false }, rows: ['1 − 3 = −2 și 1 + 3 = 4', '−2 < x < 4', '# Semnul invers dă două bucăți', '|x| > 2 înseamnă x < −2 sau x > 2'] }
        ],
        pools: [['modPop', 'modScale', 'distAx', 'modMem', 'modAxis', 'modSetAx'], ['modPop', 'modScale', 'distAx', 'modSwipe', 'modMatch9', 'modTwoRoots', 'modSetAx', 'ivModMc'], ['modPop', 'modScale', 'distAx', 'modSwipe', 'modConj', 'modTwoRoots', 'modSetAx', 'ivModMc']] },
      { id: 'c4', title: 'Comparăm numere reale', icon: 'order',
        learn: [
          { title: 'Numere pozitive', p: 'Dacă apar radicali, comparăm **pătratele** numerelor.', rows: ['# 4 și √17', '4^2 = 16', '16 < 17, deci 4 < √17'] },
          { title: 'Numere negative', p: 'Dintre două numere negative, mai mic este cel mai **depărtat** de 0.', rows: ['4 < √17', '−4 > −√17', '−√17 < 0 < 4'] },
          { title: 'Aceeași unitate', p: 'Două prețuri, două lungimi sau două timpi se compară doar în **aceeași unitate**.', rows: ['# 30 de euro sau 590 de lei?', 'Un euro valorează 19,5 lei', '30 · 19,5 = 585', '585 < 590, deci 30 de euro înseamnă mai puțin'] }
        ],
        pools: [['realWord', 'shopCmp', 'cmpReal', 'gtMaze', 'binsCmpNeg'], ['realWord', 'shopCmp', 'cmp9', 'gtMaze', 'rankReal', 'negMaze'], ['realWord', 'shopCmp', 'cmp9', 'gtMaze', 'rank9', 'cmpProof']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Operații cu numere reale', short: 'Operații',
    circles: [
      { id: 'c1', title: 'Adunarea și scăderea', icon: 'plus',
        learn: [
          { title: 'Același semn', p: 'Adunăm modulele și păstrăm **semnul comun**.', rows: ['−5 + (−3) = −(5 + 3) = −8', '−1,2 − 0,8 = −2'] },
          { title: 'Semne diferite', p: 'Scădem modulele și păstrăm semnul numărului cu **modulul mai mare**.', rows: ['−9 + 4 = −(9 − 4) = −5', '−4 + 9 = 5'] },
          { title: 'Scăderea', p: 'A scădea un număr înseamnă a aduna **opusul** lui.', rows: ['6 − (−2) = 6 + 2 = 8', '−3 − 7 = −3 + (−7) = −10'] },
          { title: 'Pătratul magic', p: 'Într-un pătrat magic, suma este aceeași pe fiecare rând, pe fiecare coloană și pe cele două diagonale. Numărul din mijloc este **a treia parte** din sumă.', rows: ['2 + 7 + 6 = 15', '9 + 5 + 1 = 15', '4 + 3 + 8 = 15', '15 : 3 = 5, numărul din mijloc'] }
        ],
        pools: [['magSum', 'sumPop', 'addChain', 'tempNum', 'numPyr'], ['magSum', 'sumPop', 'addChain', 'tempNum', 'numPyr', 'addFracSign'], ['magSum', 'sumPop', 'addChain', 'tempNum', 'numPyr', 'addFracSign']] },
      { id: 'c2', title: 'Înmulțirea și împărțirea', icon: 'times',
        learn: [
          { title: 'Regula semnelor', p: 'Semne la fel dau un rezultat **pozitiv**. Semne diferite dau un rezultat **negativ**. Apasă pe semne și vezi.', signs: true },
          { title: 'Mai mulți factori', p: 'Numărăm factorii negativi. Dacă sunt în număr **impar**, produsul este negativ.', rows: ['(−2) · (−3) · (−4) = −24', '(−2) · (−3) · 4 = 24'] },
          { title: 'Împărțirea', p: 'A împărți la o fracție înseamnă a înmulți cu **fracția întoarsă**.', rows: ['−6 : {2/3} = −6 · {3/2} = −9', '{4/5} : (−2) = −{2/5}'] },
          { title: 'Mergem înapoi', p: 'Ca să aflăm numărul de la început, facem operațiile **inverse**, de la sfârșit spre început.', rows: ['Înmulțesc cu 3, adun 4 și obțin 19', '19 − 4 = 15', '15 : 3 = 5'] }
        ],
        pools: [['signMaze', 'mulChain', 'backChain', 'countMinus', 'mulSigned'], ['signMaze', 'mulChain', 'backChain', 'mulFracSign', 'divFrac', 'divWord'], ['signMaze', 'mulChain', 'backChain', 'mulFracSign', 'divFrac', 'inverse9']] },
      { id: 'c3', title: 'Opusul și inversul', icon: 'signs',
        learn: [
          { title: 'Opusul', p: 'Un număr și **opusul** lui au suma 0. Pe axă sunt de o parte și de alta a lui 0, la aceeași distanță.', iv: { min: -5, max: 5, pts: [[-2, '−2'], [2, '2']] }, rows: ['−2 + 2 = 0', 'Opusul lui 3 − √2 este √2 − 3'] },
          { title: 'Inversul', p: 'Un număr și **inversul** lui au produsul 1. Numărul 0 nu are invers.', rows: ['{3/5} · {5/3} = 1', '0,25 · 4 = 1', '−7 · (−{1/7}) = 1'] },
          { title: 'Nu le încurca', p: 'Opusul **schimbă semnul**. Inversul **păstrează semnul** și întoarce fracția.', rows: ['# Pentru numărul −{2/3}', 'opusul este {2/3}', 'inversul este −{3/2}'] }
        ],
        pools: [['invMem', 'oppSwipe', 'oppInv', 'inverse', 'opposite'], ['invMem', 'oppSwipe', 'oppInv', 'oppReal', 'inverse'], ['invMem', 'oppSwipe', 'oppInv', 'oppReal']] },
      { id: 'c4', title: 'Proprietăți și ordinea operațiilor', icon: 'paren',
        learn: [
          { title: 'Ce facem întâi', p: 'Întâi calculăm în **paranteze**, apoi **puterile și radicalii**, apoi înmulțirile și împărțirile, iar la sfârșit adunările și scăderile.', rows: ['20 − 2 · (7 − 4)^2', '= 20 − 2 · 3^2', '= 20 − 2 · 9', '= 20 − 18 = 2'] },
          { title: 'Schimbăm ordinea', p: 'La adunare și la înmulțire putem schimba ordinea și grupa termenii cum ne este **mai ușor**.', rows: ['25 · 37 · 4 = (25 · 4) · 37 = 3700', '−1,7 + 5 + 1,7 = 5'] },
          { title: 'Factorul comun', p: 'Dacă același număr apare în ambele produse, îl scoatem în față.', rows: ['3,7 · 48 + 3,7 · 52', '= 3,7 · (48 + 52)', '= 3,7 · 100 = 370'] }
        ],
        pools: [['opsScale', 'distSmart', 'opsFill', 'parMc', 'smart9'], ['opsScale', 'distSmart', 'opsFill', 'parMc', 'lawSwipe', 'propMatch'], ['opsScale', 'distSmart', 'opsFill', 'parMc', 'lawSwipe', 'ordMod']] },
      { id: 'c5', title: 'Surprize cu numere iraționale', icon: 'bolt',
        learn: [
          { title: 'Radicalii pot dispărea', p: 'Suma a două numere iraționale poate fi un număr **rațional**.', rows: ['(5 + √3) + (2 − √3)', '= 5 + 2 + √3 − √3', '= 7'] },
          { title: 'Și la înmulțire', p: 'Produsul și câtul a două numere iraționale pot fi raționale.', rows: ['√2 · √8 = √16 = 4', '√45 : √5 = √9 = 3', '# Dar nu mereu', '√2 · √3 = √6'] },
          { title: 'O regulă sigură', p: 'Dacă aduni un număr rațional cu unul irațional, rezultatul este mereu **irațional**.', rows: ['3 + √2 = 4,4142135…', '√7 − 1 = 1,6457513…'] }
        ],
        pools: [['ratPop', 'irrCancel', 'irrFill', 'irrStmt'], ['ratPop', 'irrCancel', 'irrFill', 'irrStmt', 'ratProd'], ['ratPop', 'irrCancel', 'irrFill', 'irrStmt', 'ratProd']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Puteri cu exponent natural', short: 'Puteri',
    circles: [
      { id: 'c1', title: 'Baza, exponentul, semnul', icon: 'power',
        learn: [
          { title: 'Înmulțire repetată', p: 'În **2^5**, numărul 2 este **baza**, iar 5 este **exponentul**. Atinge o treaptă a scării.', game: { k: 'pw', base: 2, lo: 0, hi: 6 } },
          { title: 'Exponent 1 și exponent 0', p: 'Orice număr la puterea 1 rămâne la fel. Orice număr **nenul** la puterea 0 este 1.', rows: ['(−7)^1 = −7', '(−7)^0 = 1', '({3/4})^0 = 1'] },
          { title: 'Bază negativă', p: 'La exponent **par** rezultatul este pozitiv. La exponent **impar** este negativ.', rows: ['(−2)^4 = 16', '(−2)^5 = −32', '(−1)^{100} = 1'] },
          { title: 'Capcana parantezei', p: 'Fără paranteză, minusul **nu** se ridică la putere.', rows: ['(−3)^2 = (−3) · (−3) = 9', '−3^2 = −(3 · 3) = −9'] }
        ],
        pools: [['powPop', 'powWord', 'unitSum', 'powRank8', 'powSpecial'], ['powPop', 'powWord', 'unitSum', 'powRank8', 'powSign'], ['powPop', 'powWord', 'unitSum', 'powRank8', 'powSign']] },
      { id: 'c2', title: 'Regulile puterilor', icon: 'times',
        learn: [
          { title: 'Înmulțire și împărțire', p: 'La aceeași bază, exponenții **se adună** la înmulțire și **se scad** la împărțire.', rows: ['2^3 · 2^4 = 2^{3 + 4} = 2^7', '5^8 : 5^6 = 5^{8 − 6} = 5^2'] },
          { title: 'Puterea unei puteri', p: 'Exponenții **se înmulțesc**.', rows: ['(3^2)^4 = 3^{2 · 4} = 3^8', '9^4 = (3^2)^4 = 3^8'] },
          { title: 'Același exponent', p: 'Dacă exponenții sunt la fel, putem înmulți **bazele**.', rows: ['2^3 · 5^3 = (2 · 5)^3 = 1000', '12^2 : 4^2 = (12 : 4)^2 = 9'] },
          { title: 'Adunarea nu are regulă', p: 'La adunare calculăm fiecare putere sau dăm **factor comun**.', rows: ['2^3 + 2^3 = 2 · 2^3 = 2^4', '2^3 + 2^2 = 8 + 4 = 12'] }
        ],
        pools: [['powScale', 'powMag', 'oneBase', 'expoFind', 'ruleMatch'], ['powScale', 'powMag', 'oneBase', 'ruleMatch', 'powRule', 'ruleBug'], ['powScale', 'powMag', 'oneBase', 'ruleMatch', 'ruleBug', 'prodPow']] },
      { id: 'c3', title: 'Comparare și divizibilitate', icon: 'scale',
        learn: [
          { title: 'Puteri uriașe', p: 'Ca să comparăm 2^{30} cu 3^{20}, le scriem cu **același exponent**.', rows: ['2^{30} = (2^3)^{10} = 8^{10}', '3^{20} = (3^2)^{10} = 9^{10}', '8 < 9, deci 2^{30} < 3^{20}'] },
          { title: 'Factor comun la puteri', p: 'Dăm factor comun **puterea mai mică**. Așa vedem cu ce număr se împarte suma.', rows: ['2^{20} + 2^{15}', '= 2^{15} · (2^5 + 1)', '= 2^{15} · 33', 'Suma se împarte exact la 33'] },
          { title: 'Ultima cifră', p: 'Ultimele cifre ale puterilor **se repetă**. La 3 se repetă din patru în patru: 3, 9, 7, 1.', rows: ['3^1 = 3 și 3^2 = 9', '3^3 = 27 și 3^4 = 81', '# Pentru 3^{26}', '26 = 4 · 6 + 2, deci luăm a doua cifră: 9'] },
          { title: 'Cât de repede cresc', p: 'Dacă un număr se dublează la fiecare pas, ajunge repede foarte mare.', rows: ['După 5 pași: 2^5 = 32', 'După 10 pași: 2^{10} = 1024', 'După 20 de pași: 2^{20} = 1048576'] }
        ],
        pools: [['cmpPow8', 'divPow', 'lastDigit', 'bact', 'powRank8'], ['cmpPow8', 'divPow', 'lastDigit', 'bact', 'radPowCmp'], ['cmpPow8', 'divPow', 'lastDigit', 'bact']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Puteri cu exponent întreg', short: 'Exponent întreg',
    circles: [
      { id: 'c1', title: 'Exponentul negativ', icon: 'power',
        learn: [
          { title: 'Coborâm sub 0', p: 'Fiecare pas la stânga pe scară **împarte la bază**. Atinge treptele cu exponent negativ.', game: { k: 'pw', base: 3, lo: -3, hi: 3 } },
          { title: 'Definiția', p: 'Un exponent negativ înseamnă **inversul** puterii. Rezultatul nu devine negativ.', rows: ['2^{−3} = {1/2^3} = {1/8}', '10^{−2} = {1/100} = 0,01', '(−2)^{−3} = −{1/8}'] },
          { title: 'La o fracție', p: '**Întoarcem** fracția și exponentul devine pozitiv.', rows: ['({2/3})^{−2} = ({3/2})^2 = {9/4}', '({1/5})^{−1} = 5'] }
        ],
        pools: [['negPop', 'negFrac', 'powMem', 'powBins9', 'powNeg'], ['negPop', 'negFrac', 'negSum', 'powMem', 'powSwipe', 'powBins9'], ['negPop', 'negFrac', 'negSum', 'powMem', 'powSwipe']] },
      { id: 'c2', title: 'Aceleași reguli, cu litere', icon: 'paren',
        learn: [
          { title: 'Regulile rămân', p: 'Regulile de la exponenți naturali merg și cu exponenți **negativi**.', rows: ['2^5 · 2^{−3} = 2^{5 + (−3)} = 2^2', '2^4 : 2^{−1} = 2^{4 − (−1)} = 2^5', '(2^{−3})^2 = 2^{−6}'] },
          { title: 'Litere în loc de numere', p: 'Litera a este un număr nenul. Lucrăm doar cu **exponenții**.', rows: ['# a^3 · a^{−5}', '3 + (−5) = −2', 'Rezultatul este a^{−2}'] },
          { title: 'Două litere', p: 'Grupăm puterile cu **aceeași literă**.', rows: ['# {a^5 · b^{−1}/a^2 · b^{−3}}', 'La a: 5 − 2 = 3', 'La b: −1 − (−3) = 2', 'Rezultatul este a^3 · b^2'] }
        ],
        pools: [['letPow', 'letMatch', 'letSwipe', 'expNeg', 'powMaze'], ['letPow', 'letMatch', 'letSwipe', 'expNeg', 'powFill', 'powMaze'], ['letPow', 'letMatch', 'letSwipe', 'powFill', 'powMaze', 'powBug9']] },
      { id: 'c3', title: 'Scrierea științifică', icon: 'decimal',
        learn: [
          { title: 'Mutăm virgula', p: 'Trage virgula și urmărește **exponentul**. Valoarea numărului nu se schimbă.', game: { k: 'comma', digits: '0000620', p0: 1 } },
          { title: 'Forma corectă', p: 'Scriem **a · 10^n**, cu 1 ≤ a < 10.', rows: ['# 12 · 10^3 nu este forma științifică', '12 · 10^3 = 1,2 · 10^4', '# 0,5 · 10^{−2} nu este forma științifică', '0,5 · 10^{−2} = 5 · 10^{−3}'] },
          { title: 'Comparăm', p: 'Comparăm întâi **exponenții**. Dacă sunt egali, comparăm numerele din față.', rows: ['9,1 · 10^3 < 1,2 · 10^5', '3,4 · 10^{−6} < 5 · 10^{−6}'] },
          { title: 'Mare și mic', p: 'Un fir de păr are grosimea de circa **8 · 10^{−5}** m, iar o bacterie are circa **2 · 10^{−6}** m.', rows: ['(8 · 10^{−5}) : (2 · 10^{−6})', '= 4 · 10^{−5 − (−6)} = 4 · 10 = 40', 'Pe grosimea firului încap circa 40 de bacterii'] }
        ],
        pools: [['sciPop', 'sciWord', 'commaSci', 'sciMatch', 'sciNorm'], ['sciPop', 'sciWord', 'commaSci', 'sciRank', 'sciCalc', 'sciSpace'], ['sciPop', 'sciWord', 'commaSci', 'sciCalc', 'sciSpace']] },
      { id: 'c4', title: 'Calcule cu puteri', icon: 'bolt',
        learn: [
          { title: 'O singură bază', p: 'Scriem toate numerele cu **aceeași bază**, apoi calculăm exponentul.', rows: ['{8^2 · 4^{−1}/2^3}', '= {2^6 · 2^{−2}/2^3}', '= 2^{6 − 2 − 3} = 2'] },
          { title: 'Sume cu exponent negativ', p: 'La adunare transformăm puterile în **fracții**.', rows: ['2^{−1} + 3^{−1} = {1/2} + {1/3} = {5/6}', '(2^{−1} + 3^{−1})^{−1} = {6/5}'] },
          { title: 'Pătrat magic cu puteri', p: 'Aici **produsul** este același pe fiecare linie. De aceea adunăm doar exponenții.', rows: ['2^{−1} · 2^4 · 2^3 = 2^6', '−1 + 4 + 3 = 6', '6 : 3 = 2, deci în mijloc este 2^2'] }
        ],
        pools: [['negMag', 'negSum', 'baseFill', 'egPow', 'powPyr'], ['negMag', 'negSum', 'baseFill', 'egPow', 'egTen', 'powPyr'], ['negMag', 'negSum', 'baseFill', 'egPow', 'egPowSteps', 'powRad9']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Rădăcina pătrată', short: 'Rădăcina pătrată',
    circles: [
      { id: 'c1', title: 'Ce este rădăcina pătrată', icon: 'root',
        learn: [
          { title: 'Latura unui pătrat', p: 'Dacă știm aria unui pătrat, latura lui este **rădăcina pătrată** a ariei. Trage colțul.', square: { side: 3, max: 8 } },
          { title: 'Definiția', p: '√a este numărul **nenegativ** al cărui pătrat este a.', rows: ['√81 = 9, pentru că 9^2 = 81', '√0 = 0', '√[{16/25}] = {4/5}', '√[0,09] = 0,3'] },
          { title: 'Pătrat sub radical', p: 'Rezultatul unui radical nu este niciodată negativ. De aceea **√[a^2] = |a|**.', rows: ['√[7^2] = 7', '√[(−7)^2] = |−7| = 7', '(√7)^2 = 7'] }
        ],
        pools: [['rootPop', 'rootChain', 'sqrtInt', 'rootMem9', 'sqSide'], ['rootPop', 'rootChain', 'sqrtFrac', 'sqrtDec', 'rootMem9', 'rootMixed9'], ['rootPop', 'rootChain', 'rootMixed9', 'modRootMc', 'rootMem9']] },
      { id: 'c2', title: 'Estimăm un radical', icon: 'axis',
        learn: [
          { title: 'Între ce numere', p: 'Căutăm **pătratele perfecte vecine**. Apasă „Mai departe” și apropie-te de √10.', squeeze: { a: 10, k: 0, lo: 3, depth: 2 } },
          { title: 'O metodă veche de 4000 de ani', p: 'Babilonienii porneau de la un dreptunghi cu aria 10 și îl făceau tot mai **aproape de un pătrat**. Apasă „Media laturilor”.', game: { k: 'bab', n: 10, a: 5 } },
          { title: 'Formula rapidă', p: 'Dintr-un singur pas obținem o aproximare **foarte bună**.', rows: ['√[a^2 + b] ≈ a + {b/2a}', '# Pentru √17', '√17 = √[4^2 + 1]', '√17 ≈ 4 + {1/8} = 4,125', '4,125^2 = 17,015625'] },
          { title: 'Un radical pe caroiaj', p: 'Ipotenuza unui triunghi dreptunghic poate avea lungimea √10. Trage colțul până la catetele 3 și 1.', game: { k: 'hyp', w: 6, h: 5, a: 2, b: 2 } }
        ],
        pools: [['squeezeInt', 'rootWord', 'babStep', 'hypRoot', 'betweenInt'], ['squeezeDec', 'rootWord', 'babStep', 'hypRoot', 'roundRoot', 'nearInt'], ['squeezeDec', 'rootWord', 'babStep', 'hypRoot', 'hypRad']] },
      { id: 'c3', title: 'Proprietățile radicalilor', icon: 'link',
        learn: [
          { title: 'Produs și cât', p: 'Radicalul **se desparte** la înmulțire și la împărțire.', rows: ['√[4 · 25] = √4 · √25 = 2 · 5 = 10', '√3 · √12 = √36 = 6', '√50 : √2 = √25 = 5'] },
          { title: 'Atenție la sumă', p: 'La adunare și la scădere radicalul **nu se desparte**.', rows: ['√[9 + 16] = √25 = 5', '√9 + √16 = 3 + 4 = 7'] },
          { title: 'O scurtătură', p: 'Când sub radical este o diferență de pătrate, folosim **a^2 − b^2 = (a − b) · (a + b)**.', rows: ['√[82^2 − 18^2]', '= √[(82 − 18) · (82 + 18)]', '= √[64 · 100]', '= 8 · 10 = 80'] }
        ],
        pools: [['sqDiff', 'sqDiffSteps', 'rootSwipe', 'rootMul', 'rootDiv'], ['sqDiff', 'sqDiffSteps', 'rootSwipe', 'rootMul', 'rootDiv', 'rootMix9'], ['sqDiff', 'sqDiffSteps', 'rootSwipe', 'rootMix9', 'rootOne']] },
      { id: 'c4', title: 'Când are sens un radical', icon: 'interval',
        learn: [
          { title: 'Fără numere negative', p: 'Niciun număr real nu are pătratul negativ. De aceea sub radical punem doar numere **mai mari sau egale cu 0**.', rows: ['√9 are sens', '√0 are sens și este 0', '√[−9] nu are sens în ℝ', '−√9 = −3 are sens'] },
          { title: 'Punem condiția', p: 'Pentru **√[x − 2]** cerem ca x − 2 să fie cel puțin 0.', iv: { min: -5, max: 5, a: 2, b: null, ca: true, cb: false, la: '2' }, rows: ['x − 2 ≥ 0', 'x ≥ 2'] },
          { title: 'Când x are un număr în față', p: 'Mutăm termenul liber, apoi împărțim la numărul din fața lui x. Dacă împărțim la un număr **negativ**, semnul se întoarce.', rows: ['# √[2x − 1]', '2x ≥ 1, deci x ≥ {1/2}', '# √[6 − 2x]', '−2x ≥ −6, deci x ≤ 3'] }
        ],
        pools: [['sensePop', 'senseMc', 'senseDraw', 'senseInts'], ['sensePop', 'senseMc', 'senseDraw', 'senseInts', 'senseSwipe'], ['sensePop', 'senseMc', 'senseDraw', 'senseInts', 'senseSwipe']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Operații cu radicali', short: 'Operații cu radicali',
    circles: [
      { id: 'c1', title: 'Scoatem și introducem factori', icon: 'out',
        learn: [
          { title: 'Factorii egali ies câte doi', p: 'Descompunem numărul în factori primi. O pereche de factori egali iese ca **un singur factor**. Atinge o pereche.', pull: [2, 2, 3, 3, 5] },
          { title: 'Varianta scurtă', p: 'Căutăm cel mai mare **pătrat perfect** la care se împarte numărul.', rows: ['√72 = √[36 · 2] = 6√2', '√75 = √[25 · 3] = 5√3'] },
          { title: 'Drumul înapoi', p: 'Un factor pozitiv intră sub radical **la pătrat**.', rows: ['4√3 = √[16 · 3] = √48', '3√[{2/3}] = √[9 · {2/3}] = √6'] },
          { title: 'Factor negativ', p: 'Minusul **rămâne în față**. Sub radical intră doar partea pozitivă.', rows: ['−2√5 = −√[4 · 5] = −√20'] }
        ],
        pools: [['pullOut', 'outFill', 'simMaze', 'outRad', 'inRad'], ['pullOut', 'outFill', 'simMaze', 'outMatch', 'inMatch', 'inNeg'], ['pullOut', 'simMaze', 'outBug', 'inBug', 'inNeg', 'outFill']] },
      { id: 'c2', title: 'Comparăm radicali', icon: 'order',
        learn: [
          { title: 'Totul sub radical', p: 'Introducem factorii sub radical și comparăm **numerele de sub radicali**.', rows: ['3√5 = √45', '5√2 = √50', '45 < 50, deci 3√5 < 5√2'] },
          { title: 'Cu fracții', p: 'Merge la fel. Uneori numerele sunt chiar **egale**.', rows: ['5√[{3/5}] = √[25 · {3/5}] = √15', '3√[{5/3}] = √[9 · {5/3}] = √15'] },
          { title: 'Numere negative', p: 'La numere negative ordinea **se întoarce**.', rows: ['3√5 < 5√2', '−3√5 > −5√2'] }
        ],
        pools: [['coefWord', 'cmpFracCoef', 'binsCoef', 'cmpCoef', 'rankCoef'], ['coefWord', 'cmpFracCoef', 'binsCoef', 'cmpCoef', 'rankCoef'], ['coefWord', 'cmpFracCoef', 'binsCoef', 'coefBetween', 'rankCoef']] },
      { id: 'c3', title: 'Adunăm și înmulțim radicali', icon: 'plus',
        learn: [
          { title: 'Radicali asemenea', p: 'Adunăm doar radicali cu **același număr** sub radical, ca și cum am aduna mere cu mere.', rows: ['2√3 + 5√3 = 7√3', '√12 + √27 = 2√3 + 3√3 = 5√3'] },
          { title: 'Înmulțirea', p: 'Înmulțim separat numerele din față și separat numerele de sub radicali.', rows: ['2√3 · 5√2 = 10√6', '3√2 · 4√2 = 12 · 2 = 24'] },
          { title: 'Formulele de calcul', p: 'Formulele de calcul prescurtat merg și cu radicali.', rows: ['(√3 + √2) · (√3 − √2) = 3 − 2 = 1', '(1 + √5)^2 = 1 + 2√5 + 5', '= 6 + 2√5'] }
        ],
        pools: [['radScale', 'addFill', 'radSum9', 'mulRad', 'simBins'], ['radScale', 'addFill', 'radSum9', 'mulRad', 'conjNum', 'sqFill'], ['radScale', 'radSum9', 'conjNum', 'sqForm', 'sqBug9', 'conjSwipe']] },
      { id: 'c4', title: 'Factor comun și probleme', icon: 'bolt',
        learn: [
          { title: 'Factor comun', p: 'Un radical poate fi **factor comun**, ca orice alt număr.', rows: ['√35 + √7 = √7 · √5 + √7', '= √7 · (√5 + 1)', '# Și un număr natural ajută', '7 − √7 = √7 · (√7 − 1)'] },
          { title: 'Simplificăm rapoarte', p: 'Dăm factor comun sus, apoi **simplificăm**.', rows: ['{√42 − √6/√6}', '= {√6 · (√7 − 1)/√6}', '= √7 − 1'] },
          { title: 'Cade un țurțure', p: 'De la h metri, un corp cade în **√[{h/5}]** secunde, dacă nu ținem cont de aer. Alege o înălțime și lasă-l să cadă.', game: { k: 'drop', hs: [5, 20, 45, 80] } }
        ],
        pools: [['comFactor', 'ratioSimp', 'icicle', 'lichen', 'commonRad'], ['comFactor', 'ratioSimp', 'icicle', 'lichen', 'radTri', 'distRad'], ['comFactor', 'ratioSimp', 'icicle', 'lichen', 'radTri', 'areaRad9']] }
    ]
  };

  var API = { grade: 8, title: 'Clasa a 8-a', soon: ['Calcul algebric', 'Ecuații și inecuații', 'Funcții și șiruri', 'Ecuații de gradul al doilea'],
    chapters: [{ id: 'k1', n: 1, title: 'Numere reale', sections: [S1, S2, S3, S4, S5, S6], upcoming: [] }] };
  root.PCONTENT8 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);

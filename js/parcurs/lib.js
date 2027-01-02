/* ============================================================
   Parcurs: aritmetica cu fracții și scrierea matematică (fără dependențe).
   Folosit de motorul lecțiilor (js/parcurs/engine.js), de generatoare (gens.js) și de verificările din scripts/check-parcurs.mjs.

   Scriere (m): {a/b} = fracție, ^{n} sau ^n = exponent, √[expresie] sau √25 = radical, |expresie| = modul, _+ = indice, ⟨1, 2⟩ = mulțime cu acolade, ∣ = bara din ⟨x ∈ ℝ ∣ x < 3⟩, **text** = îngroșat, [[text]] = evidențiat, ▢ = loc gol.
   ∫ 2x dx = x^2 + C (integrala), F′(x), sin 3x, cos^2 x, arctg {x/2} = funcții; argumentul se scrie după un spațiu.
   Numerele zecimale se scriu cu virgulă, perioada între paranteze: 0,(3).
   ============================================================ */
(function (root) {
  'use strict';

  var gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; };
  var lcm = function (a, b) { return Math.abs(a * b) / (gcd(a, b) || 1); };

  /* fracție redusă: {n, d} cu d > 0 */
  function F(n, d) {
    if (d === undefined) d = 1;
    if (d === 0) throw new Error('numitor 0');
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1;
    return { n: n / g, d: d / g };
  }
  var add = function (a, b) { return F(a.n * b.d + b.n * a.d, a.d * b.d); };
  var sub = function (a, b) { return F(a.n * b.d - b.n * a.d, a.d * b.d); };
  var mul = function (a, b) { return F(a.n * b.n, a.d * b.d); };
  var div = function (a, b) { return F(a.n * b.d, a.d * b.n); };
  var neg = function (a) { return { n: -a.n, d: a.d }; };
  var abs = function (a) { return { n: Math.abs(a.n), d: a.d }; };
  var eq = function (a, b) { return a.n * b.d === b.n * a.d; };
  var cmp = function (a, b) { var x = a.n * b.d - b.n * a.d; return x < 0 ? -1 : x > 0 ? 1 : 0; };
  var val = function (a) { return a.n / a.d; };
  /* rădăcina pătrată, dacă e număr rațional; altfel null */
  function isqrt(n) { if (n < 0) return null; var r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; }
  function sqrtF(a) { var f = F(a.n, a.d), n = isqrt(f.n), d = isqrt(f.d); return n === null || d === null ? null : { n: n, d: d }; }

  /* ---- scriere zecimală: {neg, ip, pre, per} din împărțirea n : d ---- */
  function decInfo(f) {
    var n = Math.abs(f.n), d = f.d;
    var ip = Math.floor(n / d), r = n % d, seen = {}, digits = [], at = -1;
    while (r !== 0) {
      if (seen[r] !== undefined) { at = seen[r]; break; }
      seen[r] = digits.length;
      r *= 10;
      digits.push(Math.floor(r / d));
      r = r % d;
      if (digits.length > 400) break;
    }
    var pre = at < 0 ? digits.join('') : digits.slice(0, at).join('');
    var per = at < 0 ? '' : digits.slice(at).join('');
    return { neg: f.n < 0, ip: ip, pre: pre, per: per };
  }
  function fmtDec(f) {
    var x = decInfo(f), s = (x.neg ? '−' : '') + x.ip;
    if (x.pre || x.per) s += ',' + x.pre + (x.per ? '(' + x.per + ')' : '');
    return s;
  }
  var isFinite_ = function (f) { return decInfo(f).per === ''; };

  /* ---- scriere ca fracție (markup) ---- */
  function fmtF(f) {
    var s = f.n < 0 ? '−' : '';
    return s + (f.d === 1 ? String(Math.abs(f.n)) : '{' + Math.abs(f.n) + '/' + f.d + '}');
  }
  /* fracție nereductibilă pe loc, cum o scrie elevul: n/d exact */
  function fmtRaw(n, d) {
    var s = (n < 0) !== (d < 0) ? '−' : '';
    return s + '{' + Math.abs(n) + '/' + Math.abs(d) + '}';
  }
  /* număr cu paranteze când e negativ, pentru expresii */
  function par(f, asDec) {
    var s = asDec ? fmtDec(f) : fmtF(f);
    return f.n < 0 ? '(' + s + ')' : s;
  }

  /* ---- citirea răspunsului scris de elev ----
     întoarce {f, raw:{n,d}, kind:'int'|'dec'|'frac'|'per', reduced} sau null */
  function parseAnswer(str) {
    var s = String(str == null ? '' : str).trim().replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
    if (!s) return null;
    var m;
    if ((m = /^(-?)(\d+)$/.exec(s))) {
      var iv = parseInt(m[1] + m[2], 10);
      return { f: F(iv), raw: { n: iv, d: 1 }, kind: 'int', reduced: true };
    }
    if ((m = /^(-?)(\d*)\.(\d+)$/.exec(s)) && (m[2] !== '' || m[3] !== '')) {
      var den = Math.pow(10, m[3].length), num = parseInt((m[2] || '0') + m[3], 10) * (m[1] ? -1 : 1);
      return { f: F(num, den), raw: { n: num, d: den }, kind: 'dec', reduced: false };
    }
    if ((m = /^(-?)(\d+)\/(-?)(\d+)$/.exec(s))) {
      var a = parseInt(m[2], 10) * (m[1] ? -1 : 1), b = parseInt(m[4], 10) * (m[3] ? -1 : 1);
      if (b === 0) return null;
      return { f: F(a, b), raw: { n: a, d: b }, kind: 'frac', reduced: gcd(a, b) === 1 && b > 0 };
    }
    /* periodic: 0.(3)  1.2(45)  -0.8(3) */
    if ((m = /^(-?)(\d*)\.(\d*)\((\d+)\)$/.exec(s))) {
      var ip = m[2] === '' ? 0 : parseInt(m[2], 10), pre = m[3], per = m[4];
      var all = parseInt((String(ip) + pre + per), 10), part = parseInt(String(ip) + pre, 10);
      var dd = Math.pow(10, pre.length) * (Math.pow(10, per.length) - 1);
      var nn = (all - part) * (m[1] ? -1 : 1);
      if (!isFinite(nn) || !isFinite(dd)) return null;
      return { f: F(nn, dd), raw: null, kind: 'per', reduced: true };
    }
    return null;
  }

  /* radicalul de ordin k al unei fracții, dacă e exact: ³√(8/27) = 2/3; altfel null */
  function rootF(f, k) {
    if (f.n < 0 && k % 2 === 0) return null;
    var r = function (n) { var a = Math.abs(n), x = Math.round(Math.pow(a, 1 / k)), p = 1; for (var i = 0; i < k; i++) p *= x; return p === a ? (n < 0 ? -x : x) : null; }, a = r(f.n), b = r(f.d);
    return a === null || b === null ? null : F(a, b);
  }

  /* ---- scrierea în HTML ---- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* tot ce e matematică (numere, zecimale, 0,(3), 3/4, x, =, +, −, ×, ÷, paranteze) primește <span class="mt">, ca să se scrie cu fontul formulelor din capitole (Space Grotesk) */
  var NUM = '\\d+(?:,(?:\\d+(?:\\(\\d+\\))?|\\(\\d+\\)))?';
  var ATOM = '(?:(?<!\\p{L})(?:d[xtuv]|dF|[fgFGuvst]′{1,2}|[gGs](?=\\()|[fuvt](?!-))(?!\\p{L})|' + NUM + '(?:\\/' + NUM + '|[xyzn](?![\\p{L}]))?|(?<![\\p{L}\\d])(?:[xyznkqrSεA-FMPQ]|log|lg|ln|arcsin|arctg|ctg|tg|sin|cos)(?![\\p{L}])|[=+−×÷·⋮≤≥≈≠()\\[\\]∪∩⊂∈∉∅∞\\\\]|&lt;|&gt;)';
  var RUN = null;
  try { RUN = new RegExp(ATOM + '(?:(?:[ \\u00a0]?| : )' + ATOM + ')*', 'gu');   /* „ : ” (cu spații în ambele părți) e semnul împărțirii */ } catch (e) { RUN = null; }
  function mathify(s) {
    if (!RUN) return s;
    return s.split(/(<[^>]*>)/).map(function (seg) {
      if (seg.charAt(0) === '<') return seg;
      /* I = mulțimea numerelor iraționale: cu serife, ca să nu semene cu o bară */
      return seg.split(/((?<![\p{L}\d])I(?![\p{L}\d-]))/u).map(function (part) { return part === 'I' ? '<span class="si">I</span>' : part.replace(RUN, function (r) {
        if (!/[\d=+−×÷·≤≥≈≠xyznkqrSε∪∩⊂∈∉∞\\]|&lt;|&gt;|log|lg|ln|sin|cos|tg|d[xtuv]|dF|′|[fgFGvsuvt]/.test(r)) return r;
        /* un calcul lung se poate rupe înaintea semnului „=” (nu în mijlocul unui termen) */
        if (r.replace(/&\w+;/g, '.').length <= 13) return '<span class="mt">' + r + '</span>';   /* o relație scurtă („0 < x < 4”) rămâne întreagă */
        return r.split(/ (?=(?:=|≈|≠|&lt;|&gt;|≤|≥) )/).map(function (x) {
          /* o sumă foarte lungă se poate rupe și înaintea lui „+” sau „−” */
          return (x.length > 24 ? x.split(/ (?=[+−] )/) : [x]).map(function (y) { return '<span class="mt">' + y + '</span>'; }).join(' ');
        }).join(' ');
      }); }).join('');
    }).join('').split(/(<[^>]*>)/).map(function (seg) { return seg.charAt(0) === '<' ? seg : seg.replace(/\p{L}+-\p{L}+/gu, '<span class="nw">$&</span>'); }).join('');   /* „m-am”, „s-ar” nu se rup la cratimă */
  }
  /* 1 pas, 5 pași, 20 de pași: „de” apare de la 20 în sus (și la 100, 200...), nu la 101 sau 115 */
  function pl(n, one, many) {
    n = Math.round(n);
    if (n === 1) return '1 ' + one;
    var r = Math.abs(n) % 100;
    return n + (n && (r === 0 || r >= 20) ? ' de ' : ' ') + many;
  }
  /* radicalul: semnul e un desen care se întinde pe înălțimea a ceea ce acoperă (număr, fracție, calcul), bara e marginea de sus */
  var SQ_SIGN = '<svg class="sq__s" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 12.2L2.7 10.8L5.6 19L10 0"/></svg>';
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵏ', SUPN = '0123456789nk';
  function sqrtHTML(inner, ord) {
    var say = inner.replace(/▢/g, 'loc gol').replace(/(\d)<span class="fr">/g, '$1 și ').replace(/<\/i><i>/g, ' supra ').replace(/<sup>/g, ' la puterea ').replace(/<[^>]+>/g, '').replace(/"/g, '');
    var ix = (ord || '').split('').map(function (c) { return SUPN.charAt(SUP.indexOf(c)); }).join('');
    return '<span class="sq' + (ix ? ' sq--n' + (ix.length > 1 ? ' sq--nn' : '') : '') + '" role="img" aria-label="radical ' + (ix ? 'de ordin ' + ix + ' ' : '') + 'din ' + say + '">' + (ix ? '<span class="sq__i">' + ix + '</span>' : '') + SQ_SIGN + '<span class="sq__r">' + inner + '</span></span>';
  }
  function roots(s) {
    s = s.replace(/√(\d+(?:,(?:\d+(?:\(\d+\))?|\(\d+\)))?|[a-zA-Z](?![a-zA-Zăâîșț])|▢)/g, '√[$1]');
    for (var k = 0; k < 4 && s.indexOf('√[') >= 0; k++) s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵏ]*)√\[([^\[\]]*)\]/g, function (_, o, x) { return sqrtHTML(x, o); });
    return s;
  }
  /* modulul: două bare cât înălțimea conținutului */
  function modHTML(inner) {
    var say = inner.replace(/√\[?/g, 'radical din ').replace(/\]/g, '').replace(/<\/i><i>/g, ' supra ').replace(/<sup>/g, ' la puterea ').replace(/<[^>]+>/g, '').replace(/▢/g, 'loc gol').replace(/"/g, '');
    return '<span class="ab" role="img" aria-label="modul din ' + say + '">' + inner + '</span>';
  }
  /* un exponent sau o bază scrisă ca fracție: 8^{2/3}, log_{1/3} 9 (fracția rămâne etajată, cu cifre mici) */
  function tiny(x) { var q = /^(−?)([^\/]+)\/([^\/]+)$/.exec(x); return q ? q[1] + '\uE004' + q[2] + '\uE005' + q[3] + '\uE006' : x; }
  /* logaritmul: „log_2 8”, „lg 100”, „log_3 (x + 1)”. Numele, baza și numărul rămân împreună (.lgx) */
  function logs(s) {
    var o = '', i = 0, LG = /(^|[^a-zA-ZăâîșțĂÂÎȘȚ;])(log_|log(?=\uE007)|lg |ln |(?:arcsin|arctg|ctg|tg|sin|cos)(?:\uE000\d\uE001)? )|;(log_|log(?=\uE007)|lg |ln )/g, q;
    function bal(j, a, b) { var d = 0; for (; j < s.length; j++) { if (s[j] === a) d++; if (s[j] === b && !--d) return j + 1; } return -1; }
    function unit(j) {   /* un factor: număr, literă, casetă, fracție, radical, paranteză, modul */
      var c = /^(?:\d+(?:,(?:\d+(?:\(\d+\))?|\(\d+\)))?|▢|π|[a-zA-Z](?![a-zA-Zăâîșț]))/.exec(s.slice(j)), k = j;
      if (c) k = j + c[0].length; else if (s[j] === '{') k = bal(j, '{', '}'); else if (s[j] === '(') k = bal(j, '(', ')'); else if (s[j] === '|') k = s.indexOf('|', j + 1) + 1;
      else { c = /^[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵏ]*√/.exec(s.slice(j)); if (!c) return -1; k = j + c[0].length; k = s[k] === '[' ? bal(k, '[', ']') : unit(k); }
      if (k > j && s[k] === '\uE000') k = s.indexOf('\uE001', k) + 1;
      return k > j ? k : -1;
    }
    while ((q = LG.exec(s))) {
      var nm = q[2] || q[3], at = q.index + q[0].length - nm.length, j = at + nm.length, b = '';
      if (nm === 'log_' || nm === 'log') { if (s[j] === '\uE007') { var e = s.indexOf('\uE008', j); b = s.slice(j + 1, e); j = e + 1; } else { b = s[j]; j++; } if (s[j] !== ' ') continue; j++; }
      var k = unit(j), z; if (k < 0) continue;
      while (/[a-z√⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(s[k] || '') && (z = unit(k)) > 0) k = z;
      o += s.slice(i, at) + '\uE009' + (b ? 'log\uE00B' + b + '\uE00C ' : nm) + s.slice(j, k) + '\uE00A'; i = k; LG.lastIndex = k;
    }
    return o + s.slice(i);
  }
  var LIM = '<span class="lim" role="img" aria-label="limita, când n tinde la infinit, din"><span>lim</span><small>n→∞</small></span>\u00a0';
  function m(src) {
    var s = esc(src == null ? '' : src).replace(/√(\{[^{}\/]+\/[^{}]+\})/g, '√[$1]');
    s = s.replace(/_\{([^{}]+)\}/g, function (_, x) { return '\uE007' + tiny(x) + '\uE008'; });
    s = s.replace(/\^\{([^{}]+)\}/g, function (_, x) { return '\uE000' + tiny(x) + '\uE001'; }).replace(/\^(−?\w)/g, '\uE000$1\uE001');   /* exponenții întâi, ca să meargă și în fracții */
    if (/log[_\uE007]|lg |ln |(?:sin|cos|tg)(?:\uE000\d\uE001)? /.test(s)) s = logs(s);
    s = s.replace(/(^|[^\p{L}])lim /gu, '$1\uE00D');   /* „lim x_n”: sub lim se scrie n → ∞ */
    /* fără spațiu înaintea semnelor de punctuație: „1/2 ?” devine „1/2?”, „3 + 4 .” devine „3 + 4.” */
    s = s.replace(/\s+([?!])/g, '$1').replace(/\s+\.(?=\s|$)/g, '.');
    /* o fracție singură în paranteză: parantezele sunt înalte cât ea */
    s = s.replace(/\(((?:−|\d+ [+−] )?\{[^{}\/]+\/[^{}]+\})\)/g, '\uE002$1\uE003').replace(/(^|[^√])\[(−?\{[^{}\/]+\/[^{}]+\})\]/g, '$1\uE0A1$2\uE0A2');   /* și partea întreagă a unei fracții: [{7/3}] */
    /* număr mixt (8{3/4}): întregul și fracția formează o singură unitate, care nu se rupe la capăt de rând */
    for (var lv = 0; lv < 3 && /\{[^{}]*\/[^{}]*\}/.test(s); lv++) {   /* fracția din fracție: întâi cea din interior */
      s = s.replace(/(\d+)\{([^{}\/]+)\/([^{}]+)\}/g, '\uE010$1\uE011$2\uE012$3\uE013\uE014').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '\uE011$1\uE012$2\uE013');
    }
    s = s.replace(/\uE010/g, '<span class="mx">').replace(/\uE011/g, '<span class="fr"><i>').replace(/\uE012/g, '</i><i>').replace(/\uE013/g, '</i></span>').replace(/\uE014/g, '</span>');
    s = s.replace(/\uE004/g, '<span class="fr fx"><i>').replace(/\uE005/g, '</i><i>').replace(/\uE006/g, '</i></span>').replace(/[\uE007\uE00B]/g, '<sub>').replace(/[\uE008\uE00C]/g, '</sub>').replace(/\uE009/g, '<span class="lgx">').replace(/\uE00A/g, '</span>');
    s = s.replace(/\uE000/g, '<sup>').replace(/\uE001/g, '</sup>').replace(/_([+−\d]|[a-z]\b)/g, '<sub>$1</sub>');
    s = s.replace(/(^|[^\p{L}<\/&])([a-zA-Z])(<sub>[^]*?<\/sub>)/gu, '$1<span class="sv">$2$3</span>');   /* x_n, a_{12}: litera cu indicele ei */
    s = s.replace(/\|([^|]+)\|/g, function (_, x) { return modHTML(x); });
    s = roots(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[\[([^\]]+)\]\]/g, '<mark>$1</mark>');
    s = s.replace(/▢/g, '<span class="bx" aria-label="loc gol"></span>');
    /* o mulțime scurtă rămâne pe un singur rând, cu tot cu numele ei („B = ⟨1, 2⟩”) */
    s = s.replace(/((?:^|[^\p{L}])(?=[A-Z] ))?((?:[A-Z](?: [∪∩\\] [A-Z])? = )?⟨[^⟨⟩]*⟩)/gu, function (_, p, x) { return (p || '') + (x.replace(/<[^>]*>/g, '').length <= (x.charAt(0) === '⟨' ? 24 : 28) ? '<span class="nwg set">' + x + '</span>' : x); });
    /* un interval („[−3; 5)”, „(2; +∞)”) nu se rupe la capăt de rând */
    s = s.replace(/[\[(]([^\[\]();]{1,400}); ([^\[\]();]{1,400})[\])]/g, function (x, a, b) { return (a + b).replace(/<[^>]*>/g, '').length <= 14 ? '<span class="nwg ivl">' + x + '</span>' : x; });
    /* integrala: „∫ x^2 dx” scurtă nu se rupe la capăt de rând; semnul ∫ e mai înalt (.int) */
    if (s.indexOf('∫') >= 0) s = s.replace(/∫ ([^∫]{1,1500}?) (d[xtuv]|dF)(?!\p{L})/gu, function (_, a, d) { var k = a.replace(/<[^>]*>/g, '').length; return (k <= 20 ? '<span class="nwg itg">' : '<span class="itg">') + '∫ ' + a + '\u00a0' + d + '</span>'; }).replace(/∫ ?/g, '<span class="int">∫</span>');
    s = s.replace(/(^|[^\p{L}])e(?=<sup>)/gu, '$1<span class="mt">e</span>');
    return mathify(s).replace(/⟨/g, '<span class="br">{</span>').replace(/⟩/g, '<span class="br">}</span>').replace(/∣/g, '<span class="br">|</span>').replace(/\uE00D/g, LIM).replace(/(<span class="sv">[^]*?<\/sub><\/span>) (<span class="mt">[=<>≤≥≠≈][^<]{1,14}<\/span>)/g, '<span class="nwg">$1 $2</span>').replace(/\uE002/g, '<span class="bp">(</span>').replace(/\uE003/g, '<span class="bp">)</span>').replace(/\uE0A1/g, '<span class="bp">[</span>').replace(/\uE0A2/g, '<span class="bp">]</span>');
  }
  /* aceeași scriere fără HTML, pentru titluri și aria */
  function plain(src) {
    return String(src == null ? '' : src).replace(/√\[([^\[\]]*)\]/g, function (_, x) { return /^[\d,()]+$/.test(x) ? '√' + x : '√(' + x + ')'; }).replace(/([\^_])\{([^{}\/]+\/[^{}]+)\}/g, '$1($2)').replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '$1/$2').replace(/([\^_])\{([^{}]+)\}/g, '$1$2').replace(/\*\*|\[\[|\]\]/g, '').replace(/⟨/g, '{').replace(/⟩/g, '}').replace(/∣/g, '|').replace(/_/g, '');
  }

  /* ---- hazard (se poate semăna, pentru verificări) ---- */
  function rng(seed) {
    var a = seed === undefined ? (Math.random() * 4294967296) >>> 0 : seed >>> 0;
    function next() { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var R = {
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      bool: function (p) { return next() < (p === undefined ? 0.5 : p); },
      shuffle: function (arr) { var o = arr.slice(); for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; } return o; },
      sign: function () { return next() < 0.5 ? -1 : 1; }
    };
    return R;
  }


  /* ---- doar în browser: aranjarea textului cu fracții ----
     glue: o fracție (sau un număr mixt) rămâne în același rând cu cuvântul dinaintea ei și cu semnul de punctuație de după ea
     ("între 1/3 și 1/2 ?" nu se mai rupe în „și” / „1/2” / „?”).
     fit: o expresie sau un rând de calcul care nu încape în lățime se micșorează puțin; dacă tot nu încape, se lasă să treacă pe rândul următor. */
  function glue(root) {
    if (typeof document === 'undefined' || !root) return;
    var units = root.querySelectorAll('.fr, .mx, .sq, .ab, .lgx');
    for (var i = 0; i < units.length; i++) {
      var u = units[i];
      if (u.closest('.nwg') || (u.parentNode.closest && u.parentNode.closest('.sq, .fr, .ab, .lgx, sup, sub')) || (u.classList.contains('fr') && u.parentNode.classList && u.parentNode.classList.contains('mx'))) continue;
      var par = u.parentNode, prev = u.previousSibling, next = u.nextSibling, wrap = document.createElement('span'), pre = null;
      wrap.className = 'nwg';
      /* ce era înaintea fracției: ultimul cuvânt din text sau elementul matematic dinainte (cu spațiul dintre ele) */
      var shortEl = function (n) { var x = n && n.nodeType === 1 ? (n.textContent || '') : ''; return x && x.length <= 9 && !/[.,;:]\s*$/.test(x); };
      if (prev && prev.nodeType === 3 && /^\s*$/.test(prev.nodeValue) && shortEl(prev.previousSibling)) { pre = [prev.previousSibling, prev]; }
      else if (prev && prev.nodeType === 3 && !/^\s*$/.test(prev.nodeValue)) {
        var mt = /(\S+\s*)$/.exec(prev.nodeValue);
        /* „1,1; √4”: după un semn de punctuație rândul se poate rupe */
        if (mt && !/^[.,;:]\s+$/.test(mt[1])) { var cut = prev.nodeValue.length - mt[1].length; var tail = prev.nodeValue.slice(cut); prev.nodeValue = prev.nodeValue.slice(0, cut); pre = [document.createTextNode(tail)]; }
      } else if (shortEl(prev)) pre = [prev];
      par.insertBefore(wrap, u);
      if (pre) pre.forEach(function (n) { wrap.appendChild(n); });
      wrap.appendChild(u);
      if (next && next.nodeType === 3) {
        var mp = /^(\s?[?.,;:!)\]”]+)/.exec(next.nodeValue);
        if (mp) { next.nodeValue = next.nodeValue.slice(mp[1].length); wrap.appendChild(document.createTextNode(mp[1])); }
      } else if (next && next.nodeType === 1 && /^\s?[?.,;:!)\]”]+$/.test(next.textContent || '')) wrap.appendChild(next);
      /* „√x = 5”: egalitatea scurtă de după radical rămâne în același rând */
      if (u.classList.contains('sq') || u.classList.contains('ab') || u.classList.contains('lgx')) {
        var g1 = wrap.nextSibling, g2 = g1 && g1.nodeType === 3 && /^\s+$/.test(g1.nodeValue) ? g1.nextSibling : null;
        if (g2 && g2.nodeType === 1 && /^[=≈<>≤≥]/.test(g2.textContent || '') && (g2.textContent || '').length <= 10 && !(g2.nextSibling && g2.nextSibling.nodeType === 1 && g2.nextSibling.matches('.sq, .fr, .ab, .lgx'))) { 
          /* pe un telefon îngust: cuvântul dinainte rămâne pe rândul de sus, dacă altfel bucata nu încape */
          if (pre && pre.length === 1 && pre[0].nodeType === 3 && (wrap.textContent + g2.textContent).length > 17) par.insertBefore(pre[0], wrap);
          wrap.appendChild(g1); wrap.appendChild(g2);
        }
      }
      /* „3/5 + 1/4 ?”: o expresie cu operator între fracții rămâne într-un singur rând, dacă încape în lățimea textului */
      var hasOp = pre && pre.some(function (n) { return n.nodeType === 1 && /^[=+−×÷·<>≤≥]/.test((n.textContent || '').trim()); });
      if (hasOp) {
        var pg = wrap.previousSibling; while (pg && pg.nodeType === 3 && /^\s*$/.test(pg.nodeValue)) pg = pg.previousSibling;
        /* „−8 < −√63 < −7”: primul număr al șirului rămâne lângă semnul de după el */
        if (pg && pg.nodeType === 1 && pg.classList.contains('mt') && (pg.textContent || '').length <= 6 && /^[<>≤≥=≈]/.test(wrap.textContent)) {
          while (pg.nextSibling && pg.nextSibling !== wrap) wrap.insertBefore(pg.nextSibling, wrap.firstChild);
          wrap.insertBefore(pg, wrap.firstChild); continue;
        }
        if (pg && pg.nodeType === 1 && pg.classList.contains('nwg')) {
          var cs = getComputedStyle(par), avail = par.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
          if (pg.getBoundingClientRect().width + wrap.getBoundingClientRect().width + 14 <= avail) {
            var between = pg.nextSibling;
            while (between && between !== wrap) { var nx = between.nextSibling; pg.appendChild(between); between = nx; }
            while (wrap.firstChild) pg.appendChild(wrap.firstChild);
            wrap.parentNode.removeChild(wrap);
          }
        }
      }
    }
  }
  function fit(root, again) {
    if (typeof document === 'undefined' || !root) return;
    var els = root.querySelectorAll('.lz-eq, .lz-row:not(.txt):not(.lbl)');
    /* literele calculelor vin după primul desen: se măsoară încă o dată când sunt aici */
    if (document.fonts && document.fonts.status !== 'loaded' && !again) document.fonts.ready.then(function () { fit(root, true); });
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.style.whiteSpace = 'nowrap'; el.style.fontSize = '';
      var base = parseFloat(getComputedStyle(el).fontSize) || 16, fs = base, guard = 0;
      while (el.scrollWidth > el.clientWidth + 1 && fs > base * 0.6 && guard++ < 24) { fs *= 0.95; el.style.fontSize = fs + 'px'; }
      if (el.scrollWidth > el.clientWidth + 1) { el.style.whiteSpace = ''; el.style.fontSize = ''; }
    }
  }

  /* numere mari pe clase: 43 800, 3 185 202 (spațiu care nu se rupe); sub 10 000 rămân legate */
  function gs(n) { var s = String(n); return n >= 10000 ? s.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : s; }
  var PM = { pl: pl, gs: gs, glue: glue, fit: fit, gcd: gcd, lcm: lcm, F: F, add: add, sub: sub, mul: mul, div: div, neg: neg, abs: abs, eq: eq, cmp: cmp, val: val, sqrtF: sqrtF, rootF: rootF,
    decInfo: decInfo, fmtDec: fmtDec, isFiniteDec: isFinite_, fmtF: fmtF, fmtRaw: fmtRaw, par: par, parseAnswer: parseAnswer, m: m, plain: plain, esc: esc, rng: rng };
  root.PM = PM;
  if (typeof module !== 'undefined' && module.exports) module.exports = PM;
})(typeof window !== 'undefined' ? window : globalThis);

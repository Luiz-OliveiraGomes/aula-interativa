/* Aula Interativa: interpretador seguro de expressões matemáticas.
   Não usa eval nem new Function. Aceita:
   - números com ponto ou vírgula decimal (2,5), constantes pi (π) e e;
   - + − * / ^, multiplicação implícita (2x, 3(x+1), x sen x), |x|, n!;
   - comparações < > <= >= (valem 1 ou 0), úteis para funções por partes;
   - funções: sen/sin, cos, tg/tan, sec, cossec/csc, cotg/cot, arcsen/asin, arccos/acos,
     arctg/atan, senh/sinh, cosh, tgh/tanh, exp, ln, log (natural), log10, raiz/sqrt, cbrt,
     abs, sinal/sign, piso/floor, teto/ceil, degrau/H (Heaviside, H(0) = 1).
   Argumentos múltiplos são separados por ponto e vírgula: min(a; b), max(a; b).
   Também calcula coeficientes de Taylor exatos (aritmética de séries truncadas). */
(function (global) {
  'use strict';

  var FUN = {
    sin: Math.sin, sen: Math.sin, cos: Math.cos, tan: Math.tan, tg: Math.tan,
    sec: function (x) { return 1 / Math.cos(x); }, csc: function (x) { return 1 / Math.sin(x); },
    cossec: function (x) { return 1 / Math.sin(x); }, cot: function (x) { return 1 / Math.tan(x); },
    cotg: function (x) { return 1 / Math.tan(x); },
    asin: Math.asin, arcsen: Math.asin, arcsin: Math.asin, acos: Math.acos, arccos: Math.acos,
    atan: Math.atan, arctg: Math.atan, arctan: Math.atan,
    sinh: Math.sinh, senh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, tgh: Math.tanh,
    exp: Math.exp, ln: Math.log, log: Math.log, log10: Math.log10,
    sqrt: Math.sqrt, raiz: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
    sign: Math.sign, sinal: Math.sign, floor: Math.floor, piso: Math.floor, ceil: Math.ceil, teto: Math.ceil,
    degrau: function (x) { return x >= 0 ? 1 : 0; }, H: function (x) { return x >= 0 ? 1 : 0; }
  };
  var FUN2 = { min: Math.min, max: Math.max };
  var CANON = { sen: 'sin', tg: 'tan', cossec: 'csc', cotg: 'cot', arcsen: 'asin', arcsin: 'asin', arccos: 'acos',
    arctg: 'atan', arctan: 'atan', senh: 'sinh', tgh: 'tanh', log: 'ln', raiz: 'sqrt', sinal: 'sign',
    piso: 'floor', teto: 'ceil', H: 'degrau' };

  function tokenize(src) {
    var s = String(src).replace(/π/g, 'pi').replace(/·|×/g, '*').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3');
    s = s.replace(/(\d),(\d)/g, '$1.$2');
    var out = [], i = 0, m;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if ((m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i))) && !/^\d+e[a-z]/i.test(s.slice(i))) {
        out.push({ t: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue;
      }
      if ((m = /^\d+/.exec(s.slice(i)))) { out.push({ t: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if ((m = /^[A-Za-z_][A-Za-z_0-9]*/.exec(s.slice(i)))) { out.push({ t: 'id', v: m[0] }); i += m[0].length; continue; }
      if ((m = /^(<=|>=|<|>)/.exec(s.slice(i)))) { out.push({ t: 'cmp', v: m[0] }); i += m[0].length; continue; }
      if ('+-*/^()|!;,'.indexOf(c) >= 0) { out.push({ t: c }); i++; continue; }
      throw new Error('Caractere não reconhecido: "' + c + '"');
    }
    return out;
  }

  /* Divide identificadores colados (ex.: "xsen" → x · sen, "pix" → pi · x) quando o nome não é conhecido. */
  function splitId(name, vars) {
    if (FUN[name] || FUN2[name] || name === 'pi' || name === 'e' || vars.indexOf(name) >= 0) return [name];
    var known = Object.keys(FUN).concat(Object.keys(FUN2), ['pi', 'e'], vars).sort(function (a, b) { return b.length - a.length; });
    var parts = [], rest = name;
    while (rest) {
      var hit = null;
      for (var k = 0; k < known.length; k++) if (rest.indexOf(known[k]) === 0) { hit = known[k]; break; }
      if (!hit) throw new Error('Nome desconhecido: "' + name + '"');
      parts.push(hit); rest = rest.slice(hit.length);
    }
    return parts;
  }

  function parse(src, vars) {
    vars = vars || ['x'];
    var raw = tokenize(src), toks = [];
    raw.forEach(function (t) {
      if (t.t === 'id') splitId(t.v, vars).forEach(function (p) { toks.push({ t: 'id', v: p }); });
      else toks.push(t);
    });
    var pos = 0, absDepth = 0;
    function peek() { return toks[pos]; }
    function eat(t) { var k = toks[pos]; if (!k || k.t !== t) throw new Error('Esperava "' + t + '"'); pos++; return k; }
    function startsPrimary(k) {
      if (!k) return false;
      if (k.t === 'num' || k.t === 'id' || k.t === '(') return true;
      if (k.t === '|' && absDepth === 0) return true;
      return false;
    }
    function expr() {
      var a = add();
      var k = peek();
      if (k && k.t === 'cmp') { pos++; var b = add(); return { op: 'cmp', v: k.v, a: a, b: b }; }
      return a;
    }
    function add() {
      var a = mul();
      for (;;) {
        var k = peek();
        if (k && (k.t === '+' || k.t === '-')) { pos++; a = { op: k.t, a: a, b: mul() }; } else return a;
      }
    }
    function mul() {
      var a = unary();
      for (;;) {
        var k = peek();
        if (k && (k.t === '*' || k.t === '/')) { pos++; a = { op: k.t, a: a, b: unary() }; }
        else if (startsPrimary(k)) { a = { op: '*', a: a, b: pow() }; }
        else return a;
      }
    }
    function unary() {
      var k = peek();
      if (k && k.t === '-') { pos++; return { op: 'neg', a: unary() }; }
      if (k && k.t === '+') { pos++; return unary(); }
      return pow();
    }
    function pow() {
      var b = postfix();
      var k = peek();
      if (k && k.t === '^') { pos++; return { op: '^', a: b, b: unary() }; }
      return b;
    }
    function postfix() {
      var p = primary();
      while (peek() && peek().t === '!') { pos++; p = { op: 'fact', a: p }; }
      return p;
    }
    function primary() {
      var k = peek();
      if (!k) throw new Error('Expressão incompleta');
      if (k.t === 'num') { pos++; return { op: 'num', v: k.v }; }
      if (k.t === '(') { pos++; var e = expr(); eat(')'); return e; }
      if (k.t === '|') {
        pos++; absDepth++; var inner = expr(); absDepth--; eat('|');
        return { op: 'fn', f: 'abs', a: inner };
      }
      if (k.t === 'id') {
        pos++;
        var name = k.v;
        if (FUN2[name]) {
          eat('('); var x = expr(); if (peek() && (peek().t === ';' || peek().t === ',')) pos++; else throw new Error(name + ' precisa de dois argumentos: ' + name + '(a; b)');
          var y = expr(); eat(')'); return { op: 'fn2', f: name, a: x, b: y };
        }
        if (FUN[name]) {
          var arg;
          if (peek() && peek().t === '(') { pos++; arg = expr(); eat(')'); }
          else if (peek() && peek().t === '^') {
            // sen^2 x = (sen x)^2
            pos++; var ex = unary(); var a2 = pow();
            return { op: '^', a: { op: 'fn', f: CANON[name] || name, a: a2 }, b: ex };
          }
          else arg = pow();
          return { op: 'fn', f: CANON[name] || name, a: arg };
        }
        if (name === 'pi') return { op: 'num', v: Math.PI, sym: 'pi' };
        if (name === 'e' && vars.indexOf('e') < 0) return { op: 'num', v: Math.E, sym: 'e' };
        if (vars.indexOf(name) >= 0) return { op: 'var', v: name };
        throw new Error('Variável desconhecida: "' + name + '". Use ' + vars.join(', ') + '.');
      }
      throw new Error('Expressão inválida perto de "' + (k.t === 'num' ? k.v : k.v || k.t) + '"');
    }
    if (!toks.length) throw new Error('Digite uma expressão');
    var tree = expr();
    if (pos < toks.length) throw new Error('Sobrou algo na expressão perto de "' + (toks[pos].v || toks[pos].t) + '"');
    return tree;
  }

  function fact(n) {
    if (n < 0 || Math.floor(n) !== n) return NaN;
    var r = 1; for (var i = 2; i <= n; i++) r *= i; return r;
  }

  function build(node, vars) {
    switch (node.op) {
      case 'num': var v = node.v; return function () { return v; };
      case 'var': var idx = vars.indexOf(node.v); return function (a) { return a[idx]; };
      case 'neg': var f = build(node.a, vars); return function (a) { return -f(a); };
      case 'fact': var g = build(node.a, vars); return function (a) { return fact(g(a)); };
      case 'fn': var fn = FUN[node.f], h = build(node.a, vars); return function (a) { return fn(h(a)); };
      case 'fn2': var fn2 = FUN2[node.f], p = build(node.a, vars), q = build(node.b, vars); return function (a) { return fn2(p(a), q(a)); };
      case 'cmp':
        var l = build(node.a, vars), r = build(node.b, vars), o = node.v;
        return function (a) {
          var x = l(a), y = r(a);
          return (o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y) ? 1 : 0;
        };
    }
    var A = build(node.a, vars), B = build(node.b, vars);
    switch (node.op) {
      case '+': return function (a) { return A(a) + B(a); };
      case '-': return function (a) { return A(a) - B(a); };
      case '*': return function (a) { return A(a) * B(a); };
      case '/': return function (a) { return A(a) / B(a); };
      case '^':
        return function (a) {
          var x = A(a), y = B(a);
          if (x < 0 && Math.abs(y) < 1 && y !== 0) {
            // raízes ímpares de negativos: (-8)^(1/3) = -2
            var inv = 1 / y, n = Math.round(inv);
            if (Math.abs(inv - n) < 1e-9 && n % 2 !== 0) return -Math.pow(-x, y);
          }
          return Math.pow(x, y);
        };
    }
    throw new Error('Operação desconhecida');
  }

  /* compile("x^2+1", ["x"]) → função f(x) (com os argumentos na ordem de vars). */
  function compile(src, vars) {
    vars = vars || ['x'];
    var tree = parse(src, vars), body = build(tree, vars);
    var fn = function () { return body(arguments); };
    fn.tree = tree; fn.vars = vars; fn.source = src;
    return fn;
  }

  function tryCompile(src, vars) {
    try { return { fn: compile(src, vars), error: null }; }
    catch (e) { return { fn: null, error: e.message }; }
  }

  /* ---------- Séries de Taylor truncadas ---------- */
  function sConst(c, N) { var r = new Array(N + 1).fill(0); r[0] = c; return r; }
  function sAdd(a, b) { return a.map(function (v, i) { return v + b[i]; }); }
  function sSub(a, b) { return a.map(function (v, i) { return v - b[i]; }); }
  function sMul(a, b) {
    var N = a.length - 1, r = new Array(N + 1).fill(0);
    for (var i = 0; i <= N; i++) if (a[i]) for (var j = 0; i + j <= N; j++) r[i + j] += a[i] * b[j];
    return r;
  }
  function sDiv(a, b) {
    var N = a.length - 1, r = new Array(N + 1).fill(0);
    if (b[0] === 0) throw new Error('Divisão por zero no ponto de expansão');
    for (var n = 0; n <= N; n++) {
      var s = a[n];
      for (var k = 1; k <= n; k++) s -= b[k] * r[n - k];
      r[n] = s / b[0];
    }
    return r;
  }
  function sDeriv(a) { var N = a.length - 1, r = new Array(N + 1).fill(0); for (var i = 1; i <= N; i++) r[i - 1] = i * a[i]; return r; }
  function sInteg(a, c0) { var N = a.length - 1, r = new Array(N + 1).fill(0); r[0] = c0; for (var i = 1; i <= N; i++) r[i] = a[i - 1] / i; return r; }
  function sExp(a) {
    var N = a.length - 1, r = new Array(N + 1).fill(0); r[0] = Math.exp(a[0]);
    for (var n = 1; n <= N; n++) { var s = 0; for (var k = 1; k <= n; k++) s += k * a[k] * r[n - k]; r[n] = s / n; }
    return r;
  }
  function sLn(a) {
    if (a[0] <= 0) throw new Error('ln fora do domínio no ponto de expansão');
    var N = a.length - 1, r = new Array(N + 1).fill(0); r[0] = Math.log(a[0]);
    for (var n = 1; n <= N; n++) { var s = 0; for (var k = 1; k < n; k++) s += k * r[k] * a[n - k]; r[n] = (a[n] - s / n) / a[0]; }
    return r;
  }
  function sSinCos(a) {
    var N = a.length - 1, s = new Array(N + 1).fill(0), c = new Array(N + 1).fill(0);
    s[0] = Math.sin(a[0]); c[0] = Math.cos(a[0]);
    for (var n = 1; n <= N; n++) {
      var ss = 0, cc = 0;
      for (var k = 1; k <= n; k++) { ss += k * a[k] * c[n - k]; cc += k * a[k] * s[n - k]; }
      s[n] = ss / n; c[n] = -cc / n;
    }
    return [s, c];
  }
  function isConstSeries(b) { for (var i = 1; i < b.length; i++) if (b[i] !== 0) return false; return true; }
  function sPowConst(a, r) {
    var N = a.length - 1, p = new Array(N + 1).fill(0);
    if (Number.isInteger(r) && r >= 0) { var acc = sConst(1, N); for (var i = 0; i < r; i++) acc = sMul(acc, a); return acc; }
    if (Number.isInteger(r) && r < 0) return sDiv(sConst(1, N), sPowConst(a, -r));
    if (a[0] === 0) throw new Error('Potência não inteira de zero no ponto de expansão');
    if (a[0] < 0) {
      var inv = 1 / r, n0 = Math.round(inv);
      if (Math.abs(inv - n0) < 1e-9 && n0 % 2 !== 0) return sPowConst(a.map(function (v) { return -v; }), r).map(function (v) { return -v; });
      throw new Error('Potência fora do domínio no ponto de expansão');
    }
    p[0] = Math.pow(a[0], r);
    for (var n = 1; n <= N; n++) { var s = 0; for (var k = 1; k <= n; k++) s += (r * k - (n - k)) * a[k] * p[n - k]; p[n] = s / (n * a[0]); }
    return p;
  }

  function series(node, varName, x0, N, env) {
    function S(nd) {
      switch (nd.op) {
        case 'num': return sConst(nd.v, N);
        case 'var':
          if (nd.v === varName) { var r = sConst(x0, N); if (N >= 1) r[1] = 1; return r; }
          if (env && nd.v in env) return sConst(env[nd.v], N);
          throw new Error('Variável sem valor: ' + nd.v);
        case 'neg': return S(nd.a).map(function (v) { return -v; });
        case '+': return sAdd(S(nd.a), S(nd.b));
        case '-': return sSub(S(nd.a), S(nd.b));
        case '*': return sMul(S(nd.a), S(nd.b));
        case '/': return sDiv(S(nd.a), S(nd.b));
        case '^':
          var b = S(nd.b), a = S(nd.a);
          if (isConstSeries(b)) return sPowConst(a, b[0]);
          return sExp(sMul(b, sLn(a)));
        case 'fn':
          var u = S(nd.a);
          switch (nd.f) {
            case 'exp': return sExp(u);
            case 'ln': return sLn(u);
            case 'log10': return sLn(u).map(function (v) { return v / Math.LN10; });
            case 'sin': return sSinCos(u)[0];
            case 'cos': return sSinCos(u)[1];
            case 'tan': var sc = sSinCos(u); return sDiv(sc[0], sc[1]);
            case 'sec': return sDiv(sConst(1, N), sSinCos(u)[1]);
            case 'csc': return sDiv(sConst(1, N), sSinCos(u)[0]);
            case 'cot': var sc2 = sSinCos(u); return sDiv(sc2[1], sc2[0]);
            case 'sinh': var ep = sExp(u), em = sExp(u.map(function (v) { return -v; })); return sSub(ep, em).map(function (v) { return v / 2; });
            case 'cosh': var ep2 = sExp(u), em2 = sExp(u.map(function (v) { return -v; })); return sAdd(ep2, em2).map(function (v) { return v / 2; });
            case 'tanh': var e1 = sExp(u), e2 = sExp(u.map(function (v) { return -v; })); return sDiv(sSub(e1, e2), sAdd(e1, e2));
            case 'sqrt': return sPowConst(u, 0.5);
            case 'cbrt': return sPowConst(u, 1 / 3);
            case 'atan': return sInteg(sDiv(sDeriv(u), sAdd(sConst(1, N), sMul(u, u))), Math.atan(u[0]));
            case 'asin': return sInteg(sMul(sDeriv(u), sPowConst(sSub(sConst(1, N), sMul(u, u)), -0.5)), Math.asin(u[0]));
            case 'acos': return sInteg(sMul(sDeriv(u), sPowConst(sSub(sConst(1, N), sMul(u, u)), -0.5)).map(function (v) { return -v; }), Math.acos(u[0]));
            case 'abs': if (u[0] === 0) throw new Error('|x| não é derivável no ponto de expansão'); return u[0] > 0 ? u : u.map(function (v) { return -v; });
          }
          throw new Error('A função ' + nd.f + ' não tem série de Taylor aqui');
      }
      throw new Error('Operação sem série de Taylor');
    }
    return S(node);
  }

  /* Coeficientes c_k de f(x) = Σ c_k (x − x0)^k, k = 0..N. */
  function taylor(fn, x0, N, env) {
    var tree = fn.tree || parse(fn, ['x']);
    var v = (fn.vars && fn.vars[0]) || 'x';
    return series(tree, v, x0, N, env);
  }

  /* Integral numérica por Simpson adaptativo (com limite de profundidade). */
  function integrate(f, a, b, tol) {
    tol = tol || 1e-10;
    function simpson(a, b, fa, fm, fb) { return (b - a) / 6 * (fa + 4 * fm + fb); }
    function rec(a, b, fa, fm, fb, whole, depth) {
      var m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2;
      var flm = f(lm), frm = f(rm);
      var left = simpson(a, m, fa, flm, fm), right = simpson(m, b, fm, frm, fb);
      if (depth <= 0 || Math.abs(left + right - whole) <= 15 * tol) return left + right + (left + right - whole) / 15;
      return rec(a, m, fa, flm, fm, left, depth - 1) + rec(m, b, fm, frm, fb, right, depth - 1);
    }
    if (a === b) return 0;
    var fa = f(a), fb = f(b), fm = f((a + b) / 2);
    return rec(a, b, fa, fm, fb, simpson(a, b, fa, fm, fb), 18);
  }

  /* Formata número para exibição em português (vírgula decimal). */
  function fmt(v, digits) {
    if (v === null || v === undefined || isNaN(v)) return '—';
    if (!isFinite(v)) return v > 0 ? '∞' : '−∞';
    if (Math.abs(v) < 1e-11) return '0';
    digits = digits == null ? 4 : digits;
    var a = Math.abs(v);
    var s = (a !== 0 && (a < 1e-4 || a >= 1e7)) ? v.toExponential(Math.max(1, digits - 1)) : String(Number(v.toFixed(digits)));
    return s.replace('.', ',').replace(/-/g, '−');
  }

  global.AulaExpr = { parse: parse, compile: compile, tryCompile: tryCompile, taylor: taylor, series: series,
    integrate: integrate, fmt: fmt, functions: FUN };
})(window);

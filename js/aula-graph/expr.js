  /* Leitor, derivação simbólica e formatação. Base: expr.js do Apêndice A. */
  (function (raiz, fabrica) {
    if (typeof module === 'object' && module.exports) module.exports = fabrica();
    else {
      raiz.AulaExpr = fabrica();
      (raiz.AulaGraph ??= {}).expr = raiz.AulaExpr;
    }
  })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';
    var FUNCOES = {
      sin: Math.sin, cos: Math.cos, tan: Math.tan,
      asin: Math.asin, acos: Math.acos, atan: Math.atan,
      sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
      exp: Math.exp, ln: Math.log, log: Math.log10,
      sqrt: Math.sqrt, abs: Math.abs,
      sen: Math.sin, tg: Math.tan // nomes em português
    };
    var CONSTANTES = { pi: Math.PI, e: Math.E };
    var ALIASES = { sen: 'sin', tg: 'tan', raiz: 'sqrt', senh: 'sinh',
      arctan: 'atan', arcsin: 'asin', arcsen: 'asin', arccos: 'acos' };
    var FUNCOES_INTEGRAIS = new Set(['sin','cos','tan','asin','acos','atan','sqrt','abs','exp','ln','log']);
    // ---------- 1. Tokens ----------
    function tokenizar(texto, modo) {
      var s = String(texto).trim();
      if (modo !== 'integrais') s = s.toLowerCase();
      if (modo !== 'integrais') s = s.replace(/√/g, 'sqrt').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      if (modo !== 'quiz') s = s.replace(/²/g, '^2').replace(/³/g, '^3');
      s = modo === 'quiz' ? s.replace(/\s+/g, '').replace(/π/g, 'pi') : s.replace(/\s+/g, ' ').replace(/π/g, ' pi ');
      s = s.replace(/(\d),(?=\d)/g, '$1.');
      if (!s.trim() || s.length > 220) throw new Error('Digite uma expressão com até 200 caracteres.');
      var tokens = [], i = 0;
      while (i < s.length) {
        var c = s[i];
        if (c === ' ') { i++; continue; }
        if (/[0-9.]/.test(c)) {
          var formato = modo === 'quiz' ? /^(?:\d+(?:\.\d+)?|\.\d+)/ : /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/;
          var m = formato.exec(s.slice(i));
          if (!m || !Number.isFinite(Number(m[0]))) throw new Error('Número inválido.');
          tokens.push({ t: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue;
        }
         if (/[a-zA-Zα-ωπ]/.test(c)) {
           var n = (modo ? /^[a-zA-Z]+/ : /^[a-zA-Zα-ω][a-zA-Zα-ω_0-9]*/).exec(s.slice(i));
           if (!n) throw new Error('Nome inválido.');
           tokens.push({ t: 'id', v: n[0] }); i += n[0].length; continue;
         }
         if ('+-*/^(),'.indexOf(c) >= 0) { tokens.push({ t: c }); i++; continue; }
         throw new Error('Caractere inesperado "' + c + '" na posição ' + i);
       }
       return modo === 'integrais' ? tokens : inserirMultiplicacaoImplicita(tokens, modo);
     }
     // "2x", "2(x+1)", "x(x+1)" se x não for função, ")(" , "2sin(x)", "x y"
     function inserirMultiplicacaoImplicita(tk, modo) {
       var saida = [];
       for (var i = 0; i < tk.length; i++) {
         var a = saida[saida.length - 1], b = tk[i];
         var aFecha = a && (a.t === 'num' || a.t === ')' || (a.t === 'id' &&
           (modo === 'quiz' ? Object.hasOwn(CONSTANTES, a.v) : !Object.hasOwn(FUNCOES, a.v) && !Object.hasOwn(ALIASES, a.v))));
         var bAbre = b.t === 'id' || b.t === '(' || (modo === 'quiz' && b.t === 'num');
         if (aFecha && bAbre) saida.push({ t: '*' });
         saida.push(b);
       }
       return saida;
     }
     // ---------- 2. Árvore (parser de Pratt) ----------
     var PRECEDENCIA = { '+': 10, '-': 10, '*': 20, '/': 20, '^': 30 };
     function ler(texto, modo) {
       var tk = tokenizar(texto, modo), p = 0;
       function espiar() { return tk[p]; }
       function consumir(t) {
         var x = tk[p];
         if (!x || (t && x.t !== t)) {
           if (t === ')') throw new Error('Confira o fechamento dos parênteses.');
           if (!x) throw new Error('A expressão está incompleta. Confira o final dela.');
           throw new Error('Confira a expressão perto de "' + (x.v !== undefined ? x.v : x.t) + '".');
         }
         p++; return x;
       }
       function prefixo() {
         var x = consumir();
         if (x.t === 'num') return { tipo: 'num', v: x.v };
         if (x.t === '-') return { tipo: 'neg', a: expressao(25) }; // -x^2 = -(x^2)
         if (x.t === '+') return expressao(25);
         if (x.t === '(') { var e = expressao(0); consumir(')'); return e; }
         if (x.t === 'id') {
           if (Object.hasOwn(FUNCOES, x.v) || Object.hasOwn(ALIASES, x.v)) {
             if (modo === 'integrais' && !FUNCOES_INTEGRAIS.has(x.v)) throw new Error('Função não permitida: ' + x.v);
             var nome = Object.hasOwn(ALIASES, x.v) ? ALIASES[x.v] : x.v;
             if (modo && nome === 'log') nome = 'ln';
             if (espiar() && espiar().t === '(') { consumir('('); var arg = expressao(0); consumir(')'); return { tipo: 'fn', nome: nome, a: arg }; }
             if (modo === 'integrais') throw new Error('Escreva ' + x.v + ' com parênteses.');
             if (modo === 'quiz' && espiar()?.t === '*') consumir('*');
             if (modo === 'quiz' && ['+', '-'].includes(espiar()?.t)) throw new Error('Use parênteses para argumentos com sinal.');
             return { tipo: 'fn', nome: nome, a: expressao(25) }; // "sin x"
           }
           return { tipo: 'var', nome: x.v };
         }
         throw new Error('Falta um número, uma variável ou um parêntese antes de "' + x.t + '".');
       }
       function expressao(minimo) {
         var esq = prefixo();
         while (espiar() && PRECEDENCIA[espiar().t] !== undefined) {
           var op = espiar().t, pr = PRECEDENCIA[op];
           if (pr < minimo) break;
           consumir();
           var dir = expressao(op === '^' ? pr : pr + 1); // ^ associa à direita
           esq = { tipo: 'op', op: op, a: esq, b: dir };
         }
        return esq;
      }
      var arvore = expressao(0);
      if (p < tk.length) throw new Error(tk[p].t === ')' ? 'Há um parêntese ")" a mais.' : 'Use * para multiplicar, por exemplo 2*x, e confira os parênteses.');
      return arvore;
    }
    // ---------- 3. Compilação para closures (sem eval/new Function) ----------
    function compilarArvore(n, indice) {
      switch (n.tipo) {
        case 'num': var v = n.v; return function () { return v; };
        case 'var':
          if (Object.hasOwn(indice, n.nome)) { var k = indice[n.nome]; return function (a) { return a[k]; }; }
          if (Object.hasOwn(CONSTANTES, n.nome)) { var c = CONSTANTES[n.nome]; return function () { return c; }; }
          throw new Error('Variável desconhecida: ' + n.nome);
        case 'neg': var f = compilarArvore(n.a, indice); return function (a) { return -f(a); };
        case 'fn':
          if (!Object.hasOwn(FUNCOES, n.nome)) throw new Error('Função desconhecida: ' + n.nome);
          var g = FUNCOES[n.nome], h = compilarArvore(n.a, indice);
          return function (a) { return g(h(a)); };
        case 'op':
          var A = compilarArvore(n.a, indice), B = compilarArvore(n.b, indice);
          switch (n.op) {
            case '+': return function (a) { return A(a) + B(a); };
            case '-': return function (a) { return A(a) - B(a); };
            case '*': return function (a) { return A(a) * B(a); };
            case '/': return function (a) { return A(a) / B(a); };
            case '^': return function (a) { return Math.pow(A(a), B(a)); };
          }
      }
      throw new Error('Nó inválido');
    }
    function compilar(entrada, variaveis) {
      variaveis = variaveis || ['x'];
      var arvore = typeof entrada === 'string' ? ler(entrada) : entrada;
      var indice = Object.create(null);
      variaveis.forEach(function (nome, i) { indice[nome] = i; });
      var f = compilarArvore(arvore, indice);
      return function () { return f(arguments); };
    }
    // ---------- 4. Derivada simbólica ----------
     function num(v) { return { tipo: 'num', v: v }; }
     function op(o, a, b) { return simplificar({ tipo: 'op', op: o, a: a, b: b }); }
     function fn(nome, a) { return { tipo: 'fn', nome: nome, a: a }; }
     function ehNum(n, v) { return n.tipo === 'num' && (v === undefined || n.v === v); }
     function simplificar(n) {
       if (n.tipo !== 'op') return n;
       var a = n.a, b = n.b;
       if (ehNum(a) && ehNum(b)) return num(compilar(n, [])());
       switch (n.op) {
         case '+': if (ehNum(a, 0)) return b; if (ehNum(b, 0)) return a; break;
         case '-': if (ehNum(b, 0)) return a; if (ehNum(a, 0)) return { tipo: 'neg', a: b }; break;
         case '*': if (ehNum(a, 0) || ehNum(b, 0)) return num(0); if (ehNum(a, 1)) return b; if(ehNum(b, 1)) return a; break;
         case '/': if (ehNum(a, 0)) return num(0); if (ehNum(b, 1)) return a; break;
         case '^': if (ehNum(b, 0)) return num(1); if (ehNum(b, 1)) return a; break;
       }
       return n;
     }
     function depende(n, x) {
       if (n.tipo === 'var') return n.nome === x;
       if (n.tipo === 'num') return false;
       if (n.tipo === 'op') return depende(n.a, x) || depende(n.b, x);
       return depende(n.a, x);
     }
     function derivar(n, x) {
       x = x || 'x';
       if (!depende(n, x)) return num(0);
       switch (n.tipo) {
         case 'var': return num(1);
         case 'neg': var dn = derivar(n.a, x); return ehNum(dn, 0) ? num(0) : { tipo: 'neg', a:dn };
         case 'op':
           var u = n.a, v = n.b, du = derivar(u, x), dv = derivar(v, x);
           switch (n.op) {
             case '+': return op('+', du, dv);
             case '-': return op('-', du, dv);
             case '*': return op('+', op('*', du, v), op('*', u, dv));
             case '/': return op('/', op('-', op('*', du, v), op('*', u, dv)), op('^', v, num(2)));
             case '^':
               if (u.tipo === 'var' && u.nome === 'e') return op('*', n, dv); // (e^v)' = e^v v'
               if (!depende(v, x)) // u^c
                 return op('*', op('*', v, op('^', u, op('-', v, num(1)))), du);
               // u^v = exp(v ln u)
               return op('*', n, op('+', op('*', dv, fn('ln', u)), op('/', op('*', v, du), u)));
           }
           break;
         case 'fn':
           var g = n.a, dg = derivar(g, x), externa;
           switch (n.nome) {
             case 'sin': externa = fn('cos', g); break;
             case 'cos': externa = { tipo: 'neg', a: fn('sin', g) }; break;
             case 'tan': externa = op('/', num(1), op('^', fn('cos', g), num(2))); break;
             case 'exp': externa = fn('exp', g); break;
             case 'ln': externa = op('/', num(1), g); break;
             case 'log': externa = op('/', num(1), op('*', g, num(Math.LN10))); break;
             case 'sqrt': externa = op('/', num(1), op('*', num(2), fn('sqrt', g))); break;
             case 'abs': externa = op('/', g, fn('abs', g)); break;
             case 'asin': externa = op('/', num(1), fn('sqrt', op('-', num(1), op('^', g, num(2))))); break;
             case 'acos': externa = { tipo: 'neg', a: op('/', num(1), fn('sqrt', op('-', num(1),
    op('^', g, num(2))))) }; break;
             case 'atan': externa = op('/', num(1), op('+', num(1), op('^', g, num(2)))); break;
             case 'sinh': externa = fn('cosh', g); break;
             case 'cosh': externa = fn('sinh', g); break;
             case 'tanh': externa = op('/', num(1), op('^', fn('cosh', g), num(2))); break;
           }
           return op('*', externa, dg);
       }
       throw new Error('Não sei derivar este nó');
     }
     // ---------- 5. Saída em texto e LaTeX ----------
     function prec(n) { return n.tipo === 'op' ? PRECEDENCIA[n.op] : n.tipo === 'neg' ? 25 : 40;
    }
     function paraTexto(n) {
       switch (n.tipo) {
         case 'num': return String(+n.v.toFixed(10));
         case 'var': return n.nome;
         case 'neg': return '-' + emParenteses(n.a, prec(n.a) < 25);
         case 'fn': return n.nome + '(' + paraTexto(n.a) + ')';
         case 'op':
           var p = PRECEDENCIA[n.op];
           var esq = emParenteses(n.a, prec(n.a) < p || (n.op === '^' && prec(n.a) <= p));
           var dir = emParenteses(n.b, prec(n.b) < p || (prec(n.b) === p && n.op !== '+' && n.op
    !== '*' && n.op !== '^'));
           return n.op === '+' || n.op === '-' ? esq + ' ' + n.op + ' ' + dir : esq + n.op + dir;
       }
     }
     function emParenteses(n, sim) { var s = paraTexto(n); return sim ? '(' + s + ')' : s; }
     var LATEX_FN = { sin: '\\sin', cos: '\\cos', tan: '\\tan', ln: '\\ln', log: '\\log', exp: '\\exp',
       asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan', sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh' };
     function paraLatex(n) {
       switch (n.tipo) {
         case 'num': return String(+n.v.toFixed(10));
         case 'var': return n.nome === 'pi' ? '\\pi' : n.nome.replace(/_/g, '\\_');
         case 'neg': return '-' + latexPar(n.a, prec(n.a) < 25);
         case 'fn':
           if (n.nome === 'sqrt') return '\\sqrt{' + paraLatex(n.a) + '}';
           if (n.nome === 'abs') return '\\left|' + paraLatex(n.a) + '\\right|';
           return LATEX_FN[n.nome] + '\\left(' + paraLatex(n.a) + '\\right)';
         case 'op':
           if (n.op === '/') return '\\frac{' + paraLatex(n.a) + '}{' + paraLatex(n.b) + '}';
           if (n.op === '^') return latexPar(n.a, n.a.tipo !== 'num' && n.a.tipo !== 'var') + '^{' + paraLatex(n.b) + '}';
           var p = PRECEDENCIA[n.op];
           var esq = latexPar(n.a, prec(n.a) < p), dir = latexPar(n.b, prec(n.b) < p || (n.op === '-' && prec(n.b) === p));
           if (n.op === '*') return esq + (n.b.tipo === 'num' ? ' \\cdot ' : ' ') + dir;
           return esq + ' ' + n.op + ' ' + dir;
       }
     }
     function latexPar(n, sim) { var s = paraLatex(n); return sim ? '\\left(' + s + '\\right)' :
    s; }
     function compile(texto, variaveis, modo) {
       var arvore = ler(texto, modo);
       return { fn: compilar(arvore, variaveis), tex: paraLatex(arvore) };
     }
     return { ler: ler, compilar: compilar, derivar: derivar, simplificar: simplificar,
       paraTexto: paraTexto, paraLatex: paraLatex, tokenizar: tokenizar, compile: compile };
   });

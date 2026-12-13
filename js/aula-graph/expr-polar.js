(function (root, factory) {
  'use strict';
  const expr = factory();
  if (typeof module === 'object' && module.exports) module.exports = expr;
  else (root.AulaGraph ??= {}).exprPolar = expr;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const aliases = new Map(Object.entries({
    raiz: 'sqrt', sen: 'sin', tg: 'tan', senh: 'sinh', arctan: 'atan',
    arcsin: 'asin', arcsen: 'asin', arccos: 'acos', log: 'ln'
  }));
  const functions = new Map(Object.entries({
    sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos,
    atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
    sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log,
    floor: Math.floor, ceil: Math.ceil, round: Math.round,
    atan2: Math.atan2, pow: Math.pow, min: Math.min, max: Math.max
  }));
  const multiple = new Map([['atan2', 2], ['pow', 2], ['min', Infinity], ['max', Infinity]]);
  const constants = new Map([['pi', Math.PI], ['e', Math.E]]);
  const operations = {
    '+': (left, right) => left + right, '-': (left, right) => left - right,
    '*': (left, right) => left * right, '/': (left, right) => left / right,
    '^': (left, right) => left ** right
  };
  const priority = new Map([['+', 1], ['-', 1], ['*', 2], ['/', 2], ['^', 4]]);
  const number = /^(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:e[+-]?\d+)?/i;
  const dotNumber = /^(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/i;
  const identifier = /^[a-z][a-z_0-9]*/i;
  const parentheses = tex => '\\left(' + tex + '\\right)';

  function tokenize(source) {
    if (typeof source !== 'string' || !source.trim() || source.length > 200) {
      throw new Error('Digite uma expressão com até 200 caracteres.');
    }
    let text = source.toLowerCase()
      .replace(/π/g, ' pi ').replace(/√/g, ' sqrt ')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-');
    const tokens = [];
    const calls = [];
    while ((text = text.trimStart())) {
      const numeric = text.match(calls.at(-1) ? dotNumber : number)?.[0];
      const word = text.match(identifier)?.[0];
      const symbol = /^[+\-*/^(),;]/.test(text) ? text[0] : null;
      const raw = numeric ?? word ?? symbol;
      if (!raw) throw new Error('Símbolo inválido: ' + text[0]);
      if (raw === '(') calls.push(multiple.has(tokens.at(-1)?.text));
      if (raw === ')') calls.pop();
      tokens.push({ kind: numeric ? 'number' : word ? 'name' : 'symbol', text: numeric ? raw.replace(',', '.') : raw });
      text = text.slice(raw.length);
    }
    return tokens;
  }

  function callTex(name, tex) {
    if (name === 'sqrt') return '\\sqrt{' + tex + '}';
    if (name === 'abs') return '\\left|' + tex + '\\right|';
    if (name === 'exp') return 'e^{' + tex + '}';
    if (multiple.has(name) || ['floor', 'ceil', 'round'].includes(name)) {
      return '\\operatorname{' + name + '}' + parentheses(tex);
    }
    const label = { asin: 'arcsin', acos: 'arccos', atan: 'arctan' }[name] ?? name;
    return '\\' + label + parentheses(tex);
  }

  function combine(op, left, right) {
    const fn = args => operations[op](left.fn(args), right.fn(args));
    let tex;
    if (op === '/') tex = '\\frac{' + left.tex + '}{' + right.tex + '}';
    else if (op === '^') tex = '{' + left.tex + '}^{' + right.tex + '}';
    else tex = left.tex + (op === '*' ? '\\cdot ' : op) + right.tex;
    return { fn, tex };
  }

  function compile(source, variables = ['x']) {
    if (!Array.isArray(variables) || variables.some(name => typeof name !== 'string')) {
      throw new Error('Informe uma lista de nomes de variáveis.');
    }
    const indices = new Map();
    variables.forEach((raw, index) => {
      const name = raw.toLowerCase();
      if (name.match(identifier)?.[0] !== name || constants.has(name) ||
          functions.has(name) || aliases.has(name) || indices.has(name)) {
        throw new Error('Nome de variável inválido ou reservado: ' + raw);
      }
      indices.set(name, index);
    });
    const tokens = tokenize(source);
    let index = 0;
    const peek = () => tokens[index];
    const take = () => tokens[index++];
    const takeClose = () => {
      if (take()?.text !== ')') throw new Error('Confira o fechamento dos parênteses.');
    };

    function atom(depth) {
      const token = take();
      if (token?.text === '(') {
        const content = parse(1, depth + 1);
        takeClose();
        return { fn: content.fn, tex: parentheses(content.tex), endsProduct: true };
      }
      if (token?.kind === 'number') {
        const value = Number(token.text);
        if (!Number.isFinite(value)) throw new Error('Use um número finito.');
        const [mantissa, exponent] = token.text.split('e');
        const tex = exponent === undefined ? mantissa : mantissa + '\\times 10^{' + exponent + '}';
        return { fn: () => value, tex, endsProduct: true };
      }
      if (constants.has(token?.text)) {
        const name = token.text;
        return { fn: () => constants.get(name), tex: name === 'pi' ? '\\pi' : name, endsProduct: true };
      }
      if (indices.has(token?.text)) {
        const position = indices.get(token.text);
        const tex = token.text.replace(/_/g, '\\_');
        return { fn: args => args[position], tex, endsProduct: true };
      }
      const name = aliases.get(token?.text) ?? token?.text;
      if (functions.has(name)) {
        if (take()?.text !== '(') throw new Error('Use parênteses para chamar ' + token.text + '.');
        const params = [parse(1, depth + 1)];
        if (multiple.has(name)) {
          while ([',', ';'].includes(peek()?.text)) {
            take();
            params.push(parse(1, depth + 1));
          }
          const arity = multiple.get(name);
          if (arity !== Infinity && params.length !== arity) {
            throw new Error(name + ' precisa de ' + arity + ' argumentos.');
          }
        }
        takeClose();
        const evaluate = functions.get(name);
        return {
          fn: args => params.length === 1 ? evaluate(params[0].fn(args)) : evaluate(...params.map(param => param.fn(args))),
          tex: callTex(name, params.map(param => param.tex).join(', ')),
          endsProduct: true
        };
      }
      if (token?.kind === 'name') throw new Error('Nome desconhecido: ' + token.text);
      throw new Error('Esperava um número, variável, função ou parêntese.');
    }

    function parse(minimum, depth) {
      if (depth > 40) throw new Error('A expressão tem operadores ou parênteses aninhados demais.');
      let left;
      if (peek()?.text === '+' || peek()?.text === '-') {
        const sign = take().text;
        const arg = parse(3, depth + 1);
        left = { ...arg, fn: args => sign === '-' ? -arg.fn(args) : +arg.fn(args), tex: sign + arg.tex };
      } else {
        left = atom(depth);
      }
      while (peek()) {
        const token = peek();
        const implicit = left.endsProduct && (token.kind === 'name' || token.text === '(');
        const operator = implicit ? '*' : token.text;
        const strength = priority.get(operator);
        if (strength === undefined || strength < minimum) break;
        if (!implicit) take();
        const right = parse(strength + Number(operator !== '^'), depth + 1);
        left = { ...combine(operator, left, right), endsProduct: right.endsProduct };
      }
      return left;
    }

    const expression = parse(1, 0);
    if (peek()) throw new Error('Confira os operadores e parênteses da expressão.');
    return { fn: (...args) => expression.fn(args), tex: expression.tex };
  }

  return { compile };
});

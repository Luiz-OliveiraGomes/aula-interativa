/* Somas inferior e superior de Darboux, por busca numérica dos extremos. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else (root.AulaGraph ??= {}).riemann = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const ouro = (Math.sqrt(5) - 1) / 2;

  function refinar(f, a, b, sinal) {
    let p = b - (b - a) * ouro;
    let q = a + (b - a) * ouro;
    let fp = sinal * f(p);
    let fq = sinal * f(q);
    for (let i = 0; i < 35; i++) {
      if (fp < fq) {
        a = p; p = q; fp = fq;
        q = a + (b - a) * ouro; fq = sinal * f(q);
      } else {
        b = q; q = p; fq = fp;
        p = b - (b - a) * ouro; fp = sinal * f(p);
      }
    }
    return sinal * Math.max(fp, fq);
  }

  function extremos(f, a, b, divisoes) {
    const xs = Array.from({ length: divisoes + 1 }, (_, i) => i === divisoes ? b : a + (b - a) * i / divisoes);
    const ys = xs.map(f);
    let min = Math.min(...ys);
    let max = Math.max(...ys);
    for (let i = 1; i < divisoes; i++) {
      const p = ys[i - 1], q = ys[i], r = ys[i + 1];
      if (q >= p && q >= r && (q > p || q > r)) max = Math.max(max, refinar(f, xs[i - 1], xs[i + 1], 1));
      if (q <= p && q <= r && (q < p || q < r)) min = Math.min(min, refinar(f, xs[i - 1], xs[i + 1], -1));
    }
    // Um extremo pode estar entre a extremidade do intervalo e a primeira amostra interna.
    if (ys[0] !== ys[1]) {
      const sinal = ys[0] > ys[1] ? 1 : -1;
      const v = refinar(f, xs[0], xs[1], sinal);
      min = Math.min(min, v); max = Math.max(max, v);
    }
    if (ys.at(-1) !== ys.at(-2)) {
      const sinal = ys.at(-1) > ys.at(-2) ? 1 : -1;
      const v = refinar(f, xs.at(-2), xs.at(-1), sinal);
      min = Math.min(min, v); max = Math.max(max, v);
    }
    return [min, max];
  }

  function amostra(f, x) {
    const y = f(x);
    if (!Number.isFinite(y)) throw new Error('A função deve ter valores finitos em todo o intervalo.');
    return y;
  }

  function validar(a, b) {
    if (![a, b, b - a].every(Number.isFinite) || b <= a) throw new Error('Use limites finitos com a menor que b.');
  }

  function somas(f, a, b, n) {
    validar(a, b);
    if (!Number.isInteger(n) || n < 1 || n > 1000) throw new Error('Informe um número inteiro de partições entre 1 e 1000.');
    const avaliar = x => amostra(f, x);
    const dx = (b - a) / n;
    if (a + dx === a || b - dx === b) throw new Error('As partições são pequenas demais para estes limites.');
    const inferior = { soma: 0, pecas: [], dx };
    const superior = { soma: 0, pecas: [], dx };
    const amostras = Math.max(12, Math.ceil(768 / n));
    for (let i = 0; i < n; i++) {
      const x0 = a + i * dx;
      const x1 = i === n - 1 ? b : a + (i + 1) * dx;
      const [min, max] = extremos(avaliar, x0, x1, amostras);
      inferior.pecas.push({ x0, x1, y0: min, y1: min });
      superior.pecas.push({ x0, x1, y0: max, y1: max });
      inferior.soma += min * dx;
      superior.soma += max * dx;
    }
    if (![inferior.soma, superior.soma].every(Number.isFinite)) throw new Error('As somas excedem a faixa numérica.');
    return { inferior, superior, dx };
  }

  // Compara duas partições para evitar confiar em um único conjunto de amostras.
  function integral(f, a, b, integrar) {
    validar(a, b);
    let avaliacoes = 0;
    function avaliar(x) {
      if (++avaliacoes > 150000) throw new Error('A integral numérica não estabilizou neste intervalo. Verifique a continuidade de f.');
      return amostra(f, x);
    }
    function calcular(n, deslocamento) {
      const divisao = i => a + (b - a) * (i + deslocamento * Math.sin(i)) / n;
      let total = 0;
      for (let i = 0; i < n; i++) {
        total += integrar(avaliar, divisao(i), i === n - 1 ? b : divisao(i + 1), 1e-9 / n);
      }
      return total;
    }
    const primeira = calcular(127, .13);
    const segunda = calcular(149, -.17);
    if (![primeira, segunda].every(Number.isFinite) ||
        Math.abs(primeira - segunda) > 1e-6 * Math.max(1, Math.abs(segunda))) {
      throw new Error('A integral numérica não estabilizou neste intervalo. Verifique a continuidade de f.');
    }
    return segunda;
  }

  function integralDupla(f, x, y, integrar) {
    validar(x[0], x[1]);
    validar(y[0], y[1]);
    let avaliacoes = 0;
    function estimar(n) {
      function eixo(fn, [a, b]) {
        const largura = (b - a) / n;
        let soma = 0;
        for (let i = 0; i < n; i++) {
          const esquerda = a + i * largura;
          const direita = i + 1 === n ? b : a + (i + 1) * largura;
          soma += integrar(fn, esquerda, direita, 1e-8 / n);
        }
        return soma;
      }
      return eixo(px => eixo(py => {
        if (++avaliacoes > 150000) throw new Error('A integral dupla não estabilizou para a região escolhida.');
        const valor = f(px, py);
        if (!Number.isFinite(valor)) throw new Error('A função deve ter valores finitos em toda a região.');
        return valor;
      }, y), x);
    }
    const a = estimar(7);
    const b = estimar(11);
    if (![a, b].every(Number.isFinite) || Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b))) {
      throw new Error('A integral dupla não estabilizou para a região escolhida.');
    }
    return b;
  }

  return { somas, integral, integralDupla };
});

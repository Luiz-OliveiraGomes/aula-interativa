/* Marching Cubes por contornos das faces, com decisão comum para faces ambíguas. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else (raiz.AulaGraph ??= {}).malhaImplicita = fabrica();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const CANTOS = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  const ARESTAS = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  const FACES = [
    { pontos: [0, 1, 2, 3], lados: [0, 1, 2, 3] },
    { pontos: [4, 5, 6, 7], lados: [4, 5, 6, 7] },
    { pontos: [0, 1, 5, 4], lados: [0, 9, 4, 8] },
    { pontos: [1, 2, 6, 5], lados: [1, 10, 5, 9] },
    { pontos: [3, 2, 6, 7], lados: [2, 10, 6, 11] },
    { pontos: [0, 3, 7, 4], lados: [3, 11, 7, 8] }
  ];

  function cruzamentos(valores) {
    const ativos = ARESTAS.map(([a, b]) => (valores[a] < 0) !== (valores[b] < 0));
    const contatos = Array.from({ length: 12 }, () => []);
    function ligar(a, b) {
      contatos[a].push(b);
      contatos[b].push(a);
    }
    for (const { pontos, lados } of FACES) {
      const cortes = lados.filter(i => ativos[i]);
      if (cortes.length === 2) {
        ligar(...cortes);
      } else if (cortes.length === 4) {
        const v = pontos.map(i => valores[i]);
        const escala = Math.max(...v.map(Math.abs));
        const [a, b, c, d] = v.map(w => w / escala);
        // A mesma face é decidida pelos seus próprios quatro valores.
        if (a * c - b * d >= 0) {
          ligar(lados[0], lados[1]);
          ligar(lados[2], lados[3]);
        } else {
          ligar(lados[0], lados[3]);
          ligar(lados[1], lados[2]);
        }
      }
    }
    const contornos = [];
    const vistos = new Set();
    for (let i = 0; i < contatos.length; i++) {
      if (!ativos[i] || vistos.has(i)) continue;
      const anel = [];
      let atual = i;
      let anterior = -1;
      while (atual !== undefined && !vistos.has(atual)) {
        vistos.add(atual);
        anel.push(atual);
        const proximo = contatos[atual].find(lado => lado !== anterior);
        anterior = atual;
        atual = proximo;
      }
      if (atual === i && anel.length >= 3) contornos.push(anel);
    }
    return contornos;
  }

  function montar(f, limites, n = 36, nivel = 0) {
    if (typeof f !== 'function' || !Number.isFinite(nivel)) throw new Error('Defina uma função escalar e um nível finito.');
    if (!Number.isInteger(n) || n < 2 || n > 100) throw new Error('Use entre 2 e 100 divisões por eixo.');
    const faixas = [limites.x, limites.y, limites.z];
    for (const faixa of faixas) {
      if (faixa?.length !== 2 || !Number.isFinite(Math.fround(faixa[0])) || !Number.isFinite(Math.fround(faixa[1])) ||
          !(faixa[1] > faixa[0]) || Math.fround(faixa[0]) === Math.fround(faixa[1])) {
        throw new Error('Informe limites finitos e crescentes para x, y e z.');
      }
    }
    const lado = n + 1;
    const passo = faixas.map(([a, b]) => (b - a) / n);
    const indice = (i, j, k) => (k * lado + j) * lado + i;
    const coordenada = (eixo, i) => faixas[eixo][0] + i * passo[eixo];
    const amostras = new Float64Array(lado ** 3);
    for (let k = 0; k < lado; k++) {
      for (let j = 0; j < lado; j++) {
        for (let i = 0; i < lado; i++) {
          amostras[indice(i, j, k)] = f(coordenada(0, i), coordenada(1, j), coordenada(2, k)) - nivel;
        }
      }
    }

    const posicoes = [];
    const indices = [];
    const cache = new Map();
    let zmin = Infinity;
    let zmax = -Infinity;

    function percorrerCubo(i, j, k) {
      const origem = [i, j, k];
      const pontos = CANTOS.map(canto => canto.map((offset, eixo) => origem[eixo] + offset));
      const ids = pontos.map(p => indice(...p));
      const valores = ids.map(id => amostras[id]);
      if (!valores.every(Number.isFinite) || valores.every(v => v >= 0) || valores.every(v => v < 0)) return;

      function vertice(ladoCubo) {
        const [a, b] = ARESTAS[ladoCubo];
        const va = Math.abs(valores[a]);
        const vb = Math.abs(valores[b]);
        const chave = va === 0 ? ids[a] : vb === 0 ? ids[b] : Math.min(ids[a], ids[b]) + ':' + Math.max(ids[a], ids[b]);
        if (cache.has(chave)) return cache.get(chave);
        const escala = Math.max(va, vb);
        const t = (va / escala) / (va / escala + vb / escala);
        const p = pontos[a].map((v, eixo) => coordenada(eixo, v + (pontos[b][eixo] - v) * t));
        const index = posicoes.length / 3;
        posicoes.push(...p);
        zmin = Math.min(zmin, p[2]);
        zmax = Math.max(zmax, p[2]);
        cache.set(chave, index);
        return index;
      }

      // O gradiente no centro orienta as faces para os valores crescentes de f.
      const escala = Math.max(...valores.map(Math.abs));
      const [a, b, c, d, e, f, g, h] = valores.map(valor => valor / escala);
      const normal = [(b + c + f + g - a - d - e - h) / passo[0],
        (c + d + g + h - a - b - e - f) / passo[1], (e + f + g + h - a - b - c - d) / passo[2]];
      for (const contorno of cruzamentos(valores)) {
        const anel = [...new Set(contorno.map(vertice))];
        if (anel.length < 3) continue;
        for (let p = 1; p + 1 < anel.length; p++) {
          const i0 = anel[0] * 3, i1 = anel[p] * 3, i2 = anel[p + 1] * 3;
          const ux = posicoes[i1] - posicoes[i0], uy = posicoes[i1 + 1] - posicoes[i0 + 1], uz = posicoes[i1 + 2] - posicoes[i0 + 2];
          const vx = posicoes[i2] - posicoes[i0], vy = posicoes[i2 + 1] - posicoes[i0 + 1], vz = posicoes[i2 + 2] - posicoes[i0 + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          if (!nx && !ny && !nz) continue;
          if (nx * normal[0] + ny * normal[1] + nz * normal[2] < 0) indices.push(anel[0], anel[p + 1], anel[p]);
          else indices.push(anel[0], anel[p], anel[p + 1]);
        }
      }
    }

    for (let k = 0; k < n; k++) {
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) percorrerCubo(i, j, k);
      }
    }
    return { posicoes: new Float32Array(posicoes), indices, zmin, zmax };
  }

  return { montar };
});

/*
 * algebra-linear.js — vetores, matrizes, sistemas e transformações para as atividades de Álgebra Linear.
 *
 * Uso:
 *   const AL = AulaGraph.algebraLinear;          // ou require('./algebra-linear.js')
 *   const A = AL.lerMatriz('1; 2\n3; 4');        // linhas separadas por quebra de linha, entradas por ;
 *   AL.det(A);                                   // -2
 *   AL.escalonar(A).posto;                       // 2
 *   AL.resolver(A, [5, 6]);                      // { tipo: 'unica', solucao: [-4, 4.5] }
 *   AL.multiplicar(AL.rotacao2(Math.PI / 2), [1, 0]);   // [0, 1] (a menos de arredondamento)
 *
 * No navegador, AL.desenho cria objetos para o plano da AulaGraph (plano.js):
 *   plano.adicionar(AL.desenho.malha(() => M));            // imagem da grade por M
 *   plano.adicionar(AL.desenho.vetor([0, 0], () => v, { cor: '#6239a2', rotulo: 'v' }));
 *   plano.adicionar(AL.desenho.paralelogramo(u, v));         // área = |det(u, v)|
 *
 * Matrizes são listas de linhas (arrays de números). Vetores são arrays.
 * As funções não alteram os argumentos. Formato UMD; não depende do DOM.
 */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica(raiz);
  else (raiz.AulaGraph ??= {}).algebraLinear = fabrica(raiz);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (raiz) {
  'use strict';

  // Tolerância relativa à maior entrada: valores menores que isso contam como zero.
  // Assim a matriz 10⁻¹² I continua com posto cheio, como I.
  function tolerancia(A) {
    let maior = 0;
    for (const linha of A) for (const v of linha) maior = Math.max(maior, Math.abs(v));
    return 1e-10 * maior;
  }
  const limpar = (v, tol = 1e-12) => (Math.abs(v) < tol ? 0 : v);

  // ---------- Leitura ----------
  // Cada entrada aceita número com vírgula decimal ou expressão (pi/2, sqrt(2)) quando expr.js está carregado.
  function lerNumero(texto) {
    const s = String(texto).trim();
    if (!s) throw new Error('Há uma entrada vazia.');
    const simples = Number(s.replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-'));
    if (Number.isFinite(simples)) return simples;
    const expr = raiz.AulaGraph?.expr || raiz.AulaExpr;
    if (expr && typeof expr.compilar === 'function') {
      const v = expr.compilar(s, [])();
      if (Number.isFinite(v)) return v;
    }
    throw new Error('Não consegui ler o número "' + s + '".');
  }
  function lerVetor(texto, n) {
    const partes = String(texto).trim().replace(/^[(\[]|[)\]]$/g, '').split(';');
    if (n != null && partes.length !== n) throw new Error('Informe ' + n + ' coordenadas separadas por ponto e vírgula.');
    return partes.map(lerNumero);
  }
  function lerMatriz(texto) {
    const linhas = String(texto).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (!linhas.length) throw new Error('Digite ao menos uma linha.');
    const A = linhas.map(l => lerVetor(l));
    if (A.some(l => l.length !== A[0].length)) throw new Error('Cada linha precisa ter o mesmo número de entradas.');
    return A;
  }
  function validar(A) {
    if (!Array.isArray(A) || !A.length || !Array.isArray(A[0]) || !A[0].length) throw new Error('A matriz está vazia.');
    if (A.some(l => l.length !== A[0].length)) throw new Error('Cada linha precisa ter o mesmo número de entradas.');
    return A;
  }

  // ---------- Vetores ----------
  const soma = (a, b) => a.map((v, i) => v + b[i]);
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const escala = (a, k) => a.map(v => v * k);
  const produto = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const norma = a => Math.hypot(...a);
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function unidade(a) { const n = norma(a); if (!n) throw new Error('O vetor nulo não tem direção.'); return escala(a, 1 / n); }
  // Ângulo entre a e b em radianos, em [0, π].
  function angulo(a, b) {
    const n = norma(a) * norma(b);
    if (!n) throw new Error('O ângulo não está definido para o vetor nulo.');
    return Math.acos(Math.max(-1, Math.min(1, produto(a, b) / n)));
  }
  // Projeção ortogonal de a sobre a direção de b: (a·b / b·b) b.
  function projecao(a, b) {
    const bb = produto(b, b);
    if (!bb) throw new Error('Não há projeção sobre o vetor nulo.');
    return escala(b, produto(a, b) / bb);
  }
  // c₁v₁ + c₂v₂ + … + cₖvₖ
  function combinacao(coeficientes, vetores) {
    return vetores.reduce((s, v, i) => soma(s, escala(v, coeficientes[i])), vetores[0].map(() => 0));
  }

  // ---------- Matrizes ----------
  const copia = A => A.map(l => l.slice());
  const dimensoes = A => [A.length, A[0].length];
  const identidade = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  const transposta = A => A[0].map((_, j) => A.map(l => l[j]));
  // Matriz cujas colunas são os vetores dados.
  const deColunas = vetores => transposta(vetores);
  const colunas = A => transposta(A);
  const somaMatrizes = (A, B) => A.map((l, i) => soma(l, B[i]));
  const escalaMatriz = (A, k) => A.map(l => escala(l, k));
  // A·B (B matriz) ou A·v (v vetor).
  function multiplicar(A, B) {
    if (!Array.isArray(B[0])) {
      if (A[0].length !== B.length) throw new Error('O vetor precisa ter ' + A[0].length + ' coordenadas.');
      return A.map(l => produto(l, B));
    }
    if (A[0].length !== B.length) throw new Error('O número de colunas de A precisa ser igual ao de linhas de B.');
    return A.map(l => B[0].map((_, j) => l.reduce((s, v, k) => s + v * B[k][j], 0)));
  }
  function potencia(A, n) {
    if (!Number.isInteger(n) || n < 0) throw new Error('Use um expoente inteiro não negativo.');
    let R = identidade(A.length);
    for (let i = 0; i < n; i++) R = multiplicar(R, A);
    return R;
  }
  // Composição: aplica T₁, depois T₂, … Retorna Tₖ ⋯ T₂ T₁.
  function composicao(...matrizes) {
    return matrizes.reduce((R, M) => multiplicar(M, R));
  }
  const traco = A => A.reduce((s, l, i) => s + l[i], 0);

  // Eliminação de Gauss-Jordan com pivoteamento parcial.
  // Retorna a forma escalonada reduzida, as colunas pivô, o posto e as operações feitas.
  function escalonar(A, opcoes = {}) {
    validar(A);
    const R = copia(A), [m, n] = dimensoes(R), tol = tolerancia(R);
    const limite = opcoes.colunas ?? n;
    const pivos = [], passos = [];
    let linha = 0, sinal = 1;
    for (let c = 0; c < limite && linha < m; c++) {
      let p = linha;
      for (let i = linha + 1; i < m; i++) if (Math.abs(R[i][c]) > Math.abs(R[p][c])) p = i;
      if (Math.abs(R[p][c]) <= tol) continue;
      if (p !== linha) { [R[p], R[linha]] = [R[linha], R[p]]; sinal = -sinal; passos.push({ tipo: 'troca', i: linha, j: p }); }
      const piv = R[linha][c];
      if (piv !== 1) { R[linha] = R[linha].map(v => v / piv); passos.push({ tipo: 'escala', i: linha, fator: 1 / piv }); }
      for (let i = 0; i < m; i++) {
        if (i === linha || R[i][c] === 0) continue;
        const k = R[i][c];
        R[i] = R[i].map((v, j) => v - k * R[linha][j]);
        passos.push({ tipo: 'soma', i, j: linha, fator: -k });
      }
      pivos.push(c);
      linha++;
    }
    const forma = R.map(l => l.map(v => limpar(v, tol)));
    return { forma, pivos, posto: pivos.length, passos, sinalTrocas: sinal };
  }
  const posto = A => escalonar(A).posto;

  // Determinante por eliminação com pivoteamento.
  function det(A) {
    validar(A);
    const n = A.length;
    if (A[0].length !== n) throw new Error('O determinante só existe para matrizes quadradas.');
    const U = copia(A), tol = tolerancia(U);
    let d = 1;
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let i = c + 1; i < n; i++) if (Math.abs(U[i][c]) > Math.abs(U[p][c])) p = i;
      if (Math.abs(U[p][c]) <= tol) return 0;
      if (p !== c) { [U[p], U[c]] = [U[c], U[p]]; d = -d; }
      d *= U[c][c];
      for (let i = c + 1; i < n; i++) {
        const k = U[i][c] / U[c][c];
        for (let j = c; j < n; j++) U[i][j] -= k * U[c][j];
      }
    }
    return d;
  }

  function inversa(A) {
    validar(A);
    const n = A.length;
    if (A[0].length !== n) throw new Error('Só matrizes quadradas podem ser invertíveis.');
    const aumentada = A.map((l, i) => l.concat(identidade(n)[i]));
    const { forma, posto: r } = escalonar(aumentada, { colunas: n });
    if (r < n) throw new Error('A matriz não é invertível: det(A) = 0.');
    return forma.map(l => l.slice(n));
  }

  // Base do núcleo N(A) = { x : Ax = 0 }, a partir das variáveis livres da forma reduzida.
  function nucleo(A) {
    const { forma, pivos } = escalonar(A);
    const n = A[0].length, livres = [];
    for (let j = 0; j < n; j++) if (!pivos.includes(j)) livres.push(j);
    return livres.map(livre => {
      const x = new Array(n).fill(0);
      x[livre] = 1;
      pivos.forEach((c, i) => { x[c] = limpar(-forma[i][livre]); });
      return x;
    });
  }
  // Base do espaço coluna: as colunas de A nas posições pivô.
  function imagem(A) {
    const { pivos } = escalonar(A);
    const C = colunas(A);
    return pivos.map(j => C[j].slice());
  }
  // Base do espaço linha: as linhas não nulas da forma reduzida.
  const espacoLinha = A => escalonar(A).forma.filter(l => l.some(v => v !== 0));

  // Sistema Ax = b. tipo: 'unica', 'infinitas' ou 'nenhuma'.
  // Nas infinitas, solucao é uma solução particular (livres = 0) e base gera as soluções homogêneas.
  function resolver(A, b) {
    validar(A);
    if (b.length !== A.length) throw new Error('O vetor b precisa ter ' + A.length + ' coordenadas.');
    const n = A[0].length;
    const aumentada = A.map((l, i) => l.concat([b[i]]));
    const { forma, pivos } = escalonar(aumentada, { colunas: n });
    const inconsistente = forma.some(l => l.slice(0, n).every(v => v === 0) && l[n] !== 0);
    const postoA = pivos.length;
    if (inconsistente) return { tipo: 'nenhuma', postoA, postoAumentada: postoA + 1, forma };
    const x = new Array(n).fill(0);
    pivos.forEach((c, i) => { x[c] = limpar(forma[i][n]); });
    if (postoA === n) return { tipo: 'unica', solucao: x, postoA, postoAumentada: postoA, forma };
    return { tipo: 'infinitas', solucao: x, base: nucleo(A), postoA, postoAumentada: postoA, forma };
  }

  // Vetores linearmente independentes quando o posto da matriz de colunas é igual ao número de vetores.
  function independentes(vetores) {
    if (!vetores.length) return true;
    return posto(deColunas(vetores)) === vetores.length;
  }
  // Dimensão do espaço gerado.
  const dimensaoGerada = vetores => (vetores.length ? posto(deColunas(vetores)) : 0);
  // Coordenadas de v na base dada (resolve [b₁ … bₙ] c = v).
  function coordenadas(v, base) {
    const r = resolver(deColunas(base), v);
    if (r.tipo === 'nenhuma') throw new Error('O vetor não está no espaço gerado pela base.');
    if (r.tipo === 'infinitas') throw new Error('Os vetores dados não formam uma base: são linearmente dependentes.');
    return r.solucao;
  }

  // Gram-Schmidt: base ortonormal do espaço gerado (vetores dependentes são descartados).
  function gramSchmidt(vetores) {
    const base = [];
    const escalaTotal = Math.max(1, ...vetores.map(norma));
    for (const v of vetores) {
      let w = v.slice();
      for (const e of base) w = sub(w, escala(e, produto(w, e)));
      const n = norma(w);
      if (n > 1e-10 * escalaTotal) base.push(escala(w, 1 / n));
    }
    return base;
  }

  // ---------- Autovalores ----------
  // Matriz 2×2: raízes de λ² − tr(A) λ + det(A) = 0, possivelmente complexas.
  function autovalores2(A) {
    const t = traco(A), d = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    const disc = t * t - 4 * d;
    if (disc >= 0) {
      const r = Math.sqrt(disc);
      return [{ re: (t + r) / 2, im: 0 }, { re: (t - r) / 2, im: 0 }];
    }
    const r = Math.sqrt(-disc) / 2;
    return [{ re: t / 2, im: r }, { re: t / 2, im: -r }];
  }
  // Autovetor unitário de uma matriz 2×2 para um autovalor real λ.
  function autovetor2(A, lambda) {
    const a = A[0][0] - lambda, b = A[0][1], c = A[1][0], d = A[1][1] - lambda;
    const tol = 1e-10 * Math.max(1, Math.abs(A[0][0]), Math.abs(A[0][1]), Math.abs(A[1][0]), Math.abs(A[1][1]));
    let v;
    if (Math.hypot(a, b) > tol) v = [-b, a];
    else if (Math.hypot(c, d) > tol) v = [-d, c];
    else v = [1, 0]; // A − λI = 0: todo vetor é autovetor
    return unidade(v);
  }
  // Matriz simétrica n×n: método de Jacobi. Autovalores em ordem decrescente e autovetores unitários.
  function autoSimetrica(A, opcoes = {}) {
    validar(A);
    const n = A.length;
    if (A[0].length !== n) throw new Error('Use uma matriz quadrada.');
    const tol = tolerancia(A);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++)
      if (Math.abs(A[i][j] - A[j][i]) > 1e3 * tol) throw new Error('A matriz precisa ser simétrica.');
    const S = copia(A), V = identidade(n), maxIter = opcoes.iteracoes || 100;
    for (let iter = 0; iter < maxIter; iter++) {
      let fora = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) fora += S[i][j] * S[i][j];
      if (Math.sqrt(fora) <= tol) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(S[p][q]) <= tol * 1e-3) continue;
        const theta = (S[q][q] - S[p][p]) / (2 * S[p][q]);
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) {
          const skp = S[k][p], skq = S[k][q];
          S[k][p] = c * skp - s * skq; S[k][q] = s * skp + c * skq;
        }
        for (let k = 0; k < n; k++) {
          const spk = S[p][k], sqk = S[q][k];
          S[p][k] = c * spk - s * sqk; S[q][k] = s * spk + c * sqk;
        }
        for (let k = 0; k < n; k++) {
          const vkp = V[k][p], vkq = V[k][q];
          V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq;
        }
      }
    }
    const pares = S.map((l, i) => ({ valor: l[i], vetor: V.map(linha => linha[i]) }));
    pares.sort((a, b) => b.valor - a.valor);
    return { valores: pares.map(p => p.valor), vetores: pares.map(p => p.vetor) };
  }

  // ---------- Transformações ----------
  const rotacao2 = theta => [[Math.cos(theta), -Math.sin(theta)], [Math.sin(theta), Math.cos(theta)]];
  // Reflexão na reta pela origem que faz ângulo theta com o eixo x (theta = 0: eixo x; π/2: eixo y).
  function reflexao2(theta) {
    const c = Math.cos(2 * theta), s = Math.sin(2 * theta);
    return [[c, s], [s, -c]];
  }
  const cisalhamento2 = (kx, ky = 0) => [[1, kx], [ky, 1]];
  const dilatacao2 = (kx, ky = kx) => [[kx, 0], [0, ky]];
  // Projeção ortogonal sobre a reta gerada por u.
  function projecao2(u) {
    const [a, b] = unidade(u);
    return [[a * a, a * b], [a * b, b * b]];
  }
  // Rotação em torno do eixo 'x', 'y' ou 'z' (regra da mão direita).
  function rotacao3(eixo, theta) {
    const c = Math.cos(theta), s = Math.sin(theta);
    if (eixo === 'x') return [[1, 0, 0], [0, c, -s], [0, s, c]];
    if (eixo === 'y') return [[c, 0, s], [0, 1, 0], [-s, 0, c]];
    if (eixo === 'z') return [[c, -s, 0], [s, c, 0], [0, 0, 1]];
    throw new Error('Use o eixo x, y ou z.');
  }
  // Rotação de ângulo theta em torno de um eixo qualquer (fórmula de Rodrigues).
  function rotacaoEixo(eixo, theta) {
    const [x, y, z] = unidade(eixo), c = Math.cos(theta), s = Math.sin(theta), t = 1 - c;
    return [
      [t * x * x + c, t * x * y - s * z, t * x * z + s * y],
      [t * x * y + s * z, t * y * y + c, t * y * z - s * x],
      [t * x * z - s * y, t * y * z + s * x, t * z * z + c]
    ];
  }
  // Aplica M a um ponto ou a uma lista de pontos.
  const aplicar = (M, p) => (Array.isArray(p[0]) ? p.map(q => multiplicar(M, q)) : multiplicar(M, p));

  // ---------- Formatação ----------
  const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 4, useGrouping: false });
  const numeroTexto = (v, casas) => {
    if (!Number.isFinite(v)) return '—';
    const f = casas == null ? formato : new Intl.NumberFormat('pt-BR', { maximumFractionDigits: casas, useGrouping: false });
    return f.format(Math.abs(v) < 1e-10 ? 0 : v).replace('-', '−');
  };
  const vetorTexto = (v, casas) => '(' + v.map(x => numeroTexto(x, casas)).join('; ') + ')';
  const matrizTexto = (A, casas) => A.map(l => l.map(x => numeroTexto(x, casas)).join('  ')).join('\n');
  // LaTeX: \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} (vírgula decimal protegida com {,}).
  function latex(A, casas, ambiente = 'pmatrix') {
    const linhas = Array.isArray(A[0]) ? A : A.map(v => [v]);
    const num = v => numeroTexto(v, casas).replace('−', '-').replace(',', '{,}');
    return '\\begin{' + ambiente + '}' + linhas.map(l => l.map(num).join(' & ')).join(' \\\\ ') + '\\end{' + ambiente + '}';
  }

  // ---------- Desenho no plano da AulaGraph ----------
  // Cada função devolve um objeto { tipo: 'desenho' } para plano.adicionar(). Valores podem ser funções.
  const valor = v => (typeof v === 'function' ? v() : v);
  function seta(ctx, T, de, ate, opcoes) {
    const x0 = T.px(de[0]), y0 = T.py(de[1]), x1 = T.px(ate[0]), y1 = T.py(ate[1]);
    const L = Math.hypot(x1 - x0, y1 - y0);
    if (!Number.isFinite(L)) return;
    const cor = valor(opcoes.cor) || '#6239a2', ponta = Math.min(valor(opcoes.ponta) || 11, L * 0.45);
    ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = valor(opcoes.espessura) || 2.6; ctx.lineCap = 'round';
    if (L < 1e-6) { ctx.beginPath(); ctx.arc(x0, y0, 3.5, 0, 2 * Math.PI); ctx.fill(); return; }
    const ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - ux * ponta * 0.8, y1 - uy * ponta * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - ux * ponta - uy * ponta * 0.45, y1 - uy * ponta + ux * ponta * 0.45);
    ctx.lineTo(x1 - ux * ponta + uy * ponta * 0.45, y1 - uy * ponta - ux * ponta * 0.45);
    ctx.closePath(); ctx.fill();
    const rotulo = valor(opcoes.rotulo);
    if (rotulo) {
      const escuro = raiz.document?.documentElement.getAttribute('data-tema') === 'escuro';
      ctx.font = 'italic 600 15px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tx = x1 + ux * 12 - uy * 10, ty = y1 + uy * 12 + ux * 10;
      ctx.lineWidth = 3; ctx.strokeStyle = escuro ? '#18212f' : '#fff'; ctx.strokeText(rotulo, tx, ty);
      ctx.fillText(rotulo, tx, ty);
    }
  }
  const desenho = {
    // Seta de 'origem' até origem + v.
    vetor(origem, v, opcoes = {}) {
      return { tipo: 'desenho', cor: valor(opcoes.cor) || '#6239a2', desenhar(ctx, T) {
        const o = valor(origem), w = valor(v);
        seta(ctx, T, o, soma(o, w), opcoes);
      } };
    },
    // Imagem da grade inteira por M (linhas x = k e y = k levadas por M) e, opcionalmente, de e₁ e e₂.
    malha(M, opcoes = {}) {
      return { tipo: 'desenho', cor: valor(opcoes.cor) || '#2561ac', desenhar(ctx, T) {
        const A = valor(M), vx = T.vista.x, vy = T.vista.y;
        // Alcance da grade no domínio: o bastante para cobrir a janela depois de aplicar M.
        let alcance = Math.ceil(Math.max(...vx.map(Math.abs), ...vy.map(Math.abs)));
        try { const B = inversa(A); alcance = Math.ceil(alcance * Math.max(1, Math.hypot(...B.flat()))); }
        catch (e) { /* M singular: a imagem é uma reta ou um ponto */ }
        alcance = Math.min(alcance, valor(opcoes.limite) || 60);
        const passo = valor(opcoes.passo) || 1;
        ctx.strokeStyle = valor(opcoes.cor) || '#2561ac';
        ctx.globalAlpha = valor(opcoes.opacidade) ?? 0.45; ctx.lineWidth = valor(opcoes.espessura) || 1.2;
        ctx.beginPath();
        for (let k = -alcance; k <= alcance; k += passo) {
          for (const [p, q] of [[[k, -alcance], [k, alcance]], [[-alcance, k], [alcance, k]]]) {
            const a = multiplicar(A, p), b = multiplicar(A, q);
            ctx.moveTo(T.px(a[0]), T.py(a[1])); ctx.lineTo(T.px(b[0]), T.py(b[1]));
          }
        }
        ctx.stroke(); ctx.globalAlpha = 1;
        if (valor(opcoes.base) !== false) {
          seta(ctx, T, [0, 0], [A[0][0], A[1][0]], { cor: valor(opcoes.corE1) || '#b45021', rotulo: 'T(e₁)' });
          seta(ctx, T, [0, 0], [A[0][1], A[1][1]], { cor: valor(opcoes.corE2) || '#15786b', rotulo: 'T(e₂)' });
        }
      } };
    },
    // Paralelogramo gerado por u e v a partir de 'origem'; a área é |det(u, v)|.
    paralelogramo(u, v, opcoes = {}) {
      return { tipo: 'desenho', cor: valor(opcoes.cor) || '#6239a2', desenhar(ctx, T) {
        const a = valor(u), b = valor(v), o = valor(opcoes.origem) || [0, 0];
        const pts = [o, soma(o, a), soma(soma(o, a), b), soma(o, b)];
        ctx.beginPath();
        pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](T.px(p[0]), T.py(p[1])));
        ctx.closePath();
        ctx.fillStyle = valor(opcoes.cor) || '#6239a2';
        ctx.globalAlpha = valor(opcoes.opacidade) ?? 0.18; ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 1.2; ctx.setLineDash?.([5, 4]); ctx.stroke();
      } };
    },
    // Polígono (lista de pontos) e sua imagem por M, para comparar figura e transformação.
    poligono(pontos, opcoes = {}) {
      return { tipo: 'desenho', cor: valor(opcoes.cor) || '#6239a2', desenhar(ctx, T) {
        const pts = valor(pontos), M = valor(opcoes.matriz);
        const finais = M ? aplicar(M, pts) : pts;
        ctx.beginPath();
        finais.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](T.px(p[0]), T.py(p[1])));
        if (valor(opcoes.fechado) !== false) ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = valor(opcoes.cor) || '#6239a2';
        if (valor(opcoes.preencher) !== false) { ctx.globalAlpha = valor(opcoes.opacidade) ?? 0.2; ctx.fill(); ctx.globalAlpha = 1; }
        ctx.lineWidth = valor(opcoes.espessura) || 2; ctx.stroke();
      } };
    }
  };

  return {
    // leitura
    lerNumero, lerVetor, lerMatriz,
    // vetores
    soma, sub, escala, produto, norma, cruz, unidade, angulo, projecao, combinacao,
    // matrizes
    identidade, transposta, deColunas, colunas, somaMatrizes, escalaMatriz, multiplicar, potencia, composicao,
    traco, escalonar, posto, det, inversa, nucleo, imagem, espacoLinha, resolver,
    independentes, dimensaoGerada, coordenadas, gramSchmidt,
    // autovalores
    autovalores2, autovetor2, autoSimetrica,
    // transformações
    rotacao2, reflexao2, cisalhamento2, dilatacao2, projecao2, rotacao3, rotacaoEixo, aplicar,
    // formatação e desenho
    numeroTexto, vetorTexto, matrizTexto, latex, desenho
  };
});

/* Laboratório de álgebra linear: usa AulaGraph.algebraLinear sobre o plano da AulaGraph. */
(function () {
  'use strict';
  const AL = AulaGraph.algebraLinear;
  const $ = id => document.getElementById(id);
  const n = (v, c = 3) => AL.numeroTexto(v, c);
  const CORES = { malha: '#2561ac', v: '#6239a2', imagem: '#15786b', auto: '#b7396d' };
  const EXEMPLOS = {
    cis: [[1, 1], [0, 1]],
    rot: AL.rotacao2(Math.PI / 4),
    ref: AL.reflexao2(Math.PI / 4),
    dil: AL.dilatacao2(2, 0.5),
    sim: [[2, 1], [1, 2]],
    proj: AL.projecao2([1, 1])
  };
  const campos = ['m11', 'm12', 'm21', 'm22'].map($);
  let M = EXEMPLOS.cis, v = [-2, 1];

  const plano = AulaGraph.plano.criar($('plano'), { x: [-4, 4], y: [-3, 3] });
  plano.adicionar(AL.desenho.malha(() => M, { cor: CORES.malha }));
  plano.adicionar(AL.desenho.paralelogramo(() => [M[0][0], M[1][0]], () => [M[0][1], M[1][1]], { cor: CORES.malha }));
  // Retas geradas pelos autovetores (quando os autovalores são reais).
  plano.adicionar({ tipo: 'desenho', cor: CORES.auto, desenhar(ctx, T) {
    if (!$('autovetores').checked) return;
    const lambdas = AL.autovalores2(M);
    if (lambdas[0].im !== 0) return;
    ctx.strokeStyle = CORES.auto; ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
    const vistos = [];
    for (const { re } of lambdas) {
      const u = AL.autovetor2(M, re);
      if (vistos.some(w => Math.abs(Math.abs(AL.produto(w, u)) - 1) < 1e-9)) continue;
      vistos.push(u);
      const L = 100;
      ctx.beginPath(); ctx.moveTo(T.px(-L * u[0]), T.py(-L * u[1])); ctx.lineTo(T.px(L * u[0]), T.py(L * u[1])); ctx.stroke();
    }
  } });
  plano.adicionar(AL.desenho.vetor([0, 0], () => v, { cor: CORES.v, rotulo: 'v' }));
  plano.adicionar(AL.desenho.vetor([0, 0], () => AL.multiplicar(M, v), { cor: CORES.imagem, rotulo: 'Mv' }));
  plano.adicionar({ tipo: 'ponto', x: () => v[0], y: () => v[1], cor: CORES.v, arrastavel: true,
    aoMover(x, y) { v = [x, y]; atualizarTexto(); } });

  function preencher(A) {
    campos.forEach((c, i) => { c.value = n(A[i >> 1][i & 1], 4); });
  }
  function lerCampos() {
    const valores = campos.map(c => AL.lerNumero(c.value));
    return [[valores[0], valores[1]], [valores[2], valores[3]]];
  }
  function atualizarTexto() {
    const d = AL.det(M), r = AL.posto(M), lambdas = AL.autovalores2(M);
    const linhas = [
      'det(M) = ' + n(d) + ' → a área do quadrado unitário é multiplicada por ' + n(Math.abs(d)) + (d < 0 ? ' (inverte a orientação)' : ''),
      'posto(M) = ' + r + (r < 2 ? ' · M não é invertível; a imagem do plano é ' + (r === 1 ? 'uma reta' : 'a origem') : ''),
      lambdas[0].im === 0
        ? 'Autovalores: λ₁ = ' + n(lambdas[0].re) + ', λ₂ = ' + n(lambdas[1].re)
        : 'Autovalores complexos: ' + n(lambdas[0].re) + ' ± ' + n(Math.abs(lambdas[0].im)) + 'i (não há retas invariantes)',
      'v = ' + AL.vetorTexto(v, 2) + ' · Mv = ' + AL.vetorTexto(AL.multiplicar(M, v), 2)
    ];
    $('dados-transformacao').value = linhas.join('\n');
  }
  function aplicarCampos() {
    try {
      M = lerCampos();
      $('erro-transformacao').textContent = '';
      atualizarTexto();
      plano.desenhar();
    } catch (e) { $('erro-transformacao').textContent = e.message; }
  }
  campos.forEach(c => c.addEventListener('input', aplicarCampos));
  $('exemplo').addEventListener('change', () => { preencher(EXEMPLOS[$('exemplo').value]); aplicarCampos(); });
  $('autovetores').addEventListener('change', () => plano.desenhar());
  preencher(M);
  aplicarCampos();

  // ---------- Sistema ----------
  function resolverSistema() {
    try {
      const aumentada = AL.lerMatriz($('aumentada').value);
      const colunas = aumentada[0].length;
      if (colunas < 2) throw new Error('Inclua ao menos uma coluna de A e a coluna b.');
      const A = aumentada.map(l => l.slice(0, -1)), b = aumentada.map(l => l[l.length - 1]);
      const r = AL.resolver(A, b);
      const nomes = A[0].map((_, j) => 'x' + '₁₂₃₄₅₆₇₈₉'[j] );
      const saida = ['Forma escalonada reduzida de [A | b]:', AL.matrizTexto(r.forma, 3), '',
        'posto(A) = ' + r.postoA + ' · posto([A | b]) = ' + r.postoAumentada];
      if (r.tipo === 'nenhuma') saida.push('Sistema impossível: há uma linha 0 = c com c ≠ 0.');
      else if (r.tipo === 'unica') saida.push('Solução única: ' + nomes.map((x, j) => x + ' = ' + n(r.solucao[j])).join(', '));
      else {
        saida.push('Infinitas soluções (' + r.base.length + ' variável(is) livre(s)).');
        saida.push('x = ' + AL.vetorTexto(r.solucao, 3) + r.base.map((w, k) => ' + t' + '₁₂₃₄₅₆₇₈₉'[k] + AL.vetorTexto(w, 3)).join(''));
      }
      $('dados-sistema').textContent = saida.join('\n');
      $('erro-sistema').textContent = '';
    } catch (e) {
      $('dados-sistema').textContent = '';
      $('erro-sistema').textContent = e.message;
    }
  }
  $('resolver').addEventListener('click', resolverSistema);
  resolverSistema();
})();

/* Interação da atividade Soma de Riemann na versão AulaGraph. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const graph = AulaGraph;
  const format = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 5 });
  const cores = { f: '#54318f', superior: '#b25423', inferior: '#187568' };
  const exibir = n => format.format(Math.abs(n) < 1e-12 ? 0 : n);
  const constante = campo => graph.expr.compilar($(campo).value, [])();
  const valor = campo => $(campo).valueAsNumber;
  const nRange = $('rangeN');
  const nCampo = $('n');
  const canvas = $('grafico-riemann');
  let estado;
  let particao;
  let historico = [];

  const plano = graph.plano.criar(canvas);
  plano.adicionar({
    tipo: 'riemann', cor: cores.superior, opacidade: .17, corNegativa: cores.superior,
    dados: () => particao?.superior, visivel: () => Boolean(particao) && $('tipo').value !== 'inf'
  });
  plano.adicionar({
    tipo: 'riemann', cor: cores.inferior, opacidade: .32, corNegativa: cores.inferior,
    dados: () => particao?.inferior, visivel: () => Boolean(particao) && $('tipo').value !== 'sup'
  });
  plano.adicionar({ tipo: 'funcao', f: x => estado.f(x), cor: cores.f, espessura: 2.5, visivel: () => Boolean(estado) });

  function ajustarVista() {
    if (!estado || !particao) return;
    const { a, b } = estado;
    const menor = Math.min(0, ...particao.inferior.pecas.map(p => p.y0));
    const maior = Math.max(0, ...particao.superior.pecas.map(p => p.y0));
    const dx = (b - a) * .1;
    const dy = maior === menor ? .5 : .18 * (maior - menor);
    plano.vista([a - dx, b + dx], [menor - dy, maior + dy]);
  }

  function renderTabela() {
    const tabela = $('somas-corpo');
    tabela.replaceChildren();
    for (const dados of historico) {
      const linha = document.createElement('tr');
      const celulas = [dados.n, exibir(dados.inferior.soma), exibir(estado.integral), exibir(dados.superior.soma)];
      for (const [i, texto] of celulas.entries()) {
        const celula = document.createElement(i === 0 ? 'th' : 'td');
        if (!i) celula.scope = 'row';
        celula.textContent = texto;
        linha.append(celula);
      }
      tabela.append(linha);
    }
  }

  function atualizar(n, guardar, calcular = () => graph.riemann.somas(estado.f, estado.a, estado.b, n)) {
    particao = { n, ...calcular() };
    nCampo.value = n;
    nRange.max = Math.max(Number(nRange.max), n);
    nRange.value = n;
    $('valorN').value = String(n);
    const modo = $('tipo').value;
    const valores = [];
    if (modo !== 'sup') valores.push('Inferior ≈ ' + exibir(particao.inferior.soma));
    if (modo !== 'inf') valores.push('Superior ≈ ' + exibir(particao.superior.soma));
    $('act-result').value = valores.join(' · ');
    $('largura-riemann').textContent = 'Δx = ' + exibir(particao.dx);
    if (guardar) {
      historico = [{ n, ...particao }, ...historico.filter(row => row.n !== n)].slice(0, 3);
      renderTabela();
    }
    plano.desenhar();
  }

  function aplicar() {
    try {
      const texto = $('funcao').value.trim();
      const a = constante('xmin');
      const b = constante('xmax');
      const n = valor('n');
      const mudou = !estado || estado.texto !== texto || estado.a !== a || estado.b !== b;
      const f = mudou ? graph.expr.compilar(texto, ['x']) : estado.f;
      const proxima = !mudou && particao.n === n ? particao : graph.riemann.somas(f, a, b, n);
      const I = mudou ? graph.riemann.integral(f, a, b, graph.atividade2d.integrate) : estado.integral;
      if (mudou) historico = [];
      estado = { texto, a, b, f, integral: I };
      $('act-error').textContent = '';
      atualizar(n, true, () => proxima);
      if (mudou) ajustarVista();
    } catch (error) {
      $('act-error').textContent = error.message;
    }
  }

  function atualizarControles(guardar) {
    if (!estado) return;
    try {
      const n = Number(nRange.value);
      if (particao?.n === n) atualizar(n, guardar, () => particao);
      else atualizar(n, guardar);
      $('act-error').textContent = '';
    } catch (error) {
      $('act-error').textContent = error.message;
    }
  }

  $('act-controls').addEventListener('submit', event => { event.preventDefault(); aplicar(); });
  for (const id of ['funcao', 'xmin', 'xmax', 'n']) $(id).addEventListener('change', aplicar);
  nRange.addEventListener('input', () => atualizarControles(false));
  nRange.addEventListener('change', () => atualizarControles(true));
  $('tipo').addEventListener('change', () => {
    if (particao) atualizar(Number(nRange.value), false, () => particao);
  });
  $('restaurar-vista').addEventListener('click', ajustarVista);
  canvas.addEventListener('keydown', event => {
    if (event.key === '+' || event.key === '=') plano.zoom(1.25);
    else if (event.key === '-') plano.zoom(.8);
    else if (event.key === '0') ajustarVista();
    else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      const { x, y } = plano.vista();
      const dx = ((event.key === 'ArrowRight') - (event.key === 'ArrowLeft')) * (x[1] - x[0]) / 12;
      const dy = ((event.key === 'ArrowUp') - (event.key === 'ArrowDown')) * (y[1] - y[0]) / 12;
      plano.vista(x.map(v => v + dx), y.map(v => v + dy));
    } else return;
    event.preventDefault();
  });
  aplicar();
})();

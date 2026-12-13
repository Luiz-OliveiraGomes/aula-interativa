/* Os dois painéis da atividade Integração dupla por Soma de Riemann. */
(function () {
  'use strict';

  const graph = AulaGraph;
  const $ = id => document.getElementById(id);
  const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 6 });
  const fmt = x => formato.format(Math.abs(x) < 1e-12 ? 0 : x);
  const inferior = 'menor-vertice';
  const superior = 'maior-vertice';
  const constantes = id => graph.expr.compilar($(id).value, [])();

  function dadosEntrada(fixo) {
    return fixo ? { texto: '4-x^2/16-y^2/16', x: [0, 4], y: [0, 4] } : {
      texto: $('funcao').value.trim(),
      x: [constantes('xmin'), constantes('xmax')],
      y: [constantes('ymin'), constantes('ymax')]
    };
  }

  function criarCena(host, entrada, f, particao) {
    const { x, y } = entrada;
    const alturas = [0, ...particao.celulas.flatMap(c => Object.values(c.alturas))];
    const minZ = Math.min(...alturas), maxZ = Math.max(...alturas);
    const tamanho = Math.max(x[1] - x[0], y[1] - y[0], maxZ - minZ);
    const alvo = [x[0] + (x[1] - x[0]) / 2, y[0] + (y[1] - y[0]) / 2, (minZ + maxZ) / 2];
    const pertoDaOrigem = Math.abs(alvo[0]) <= tamanho && Math.abs(alvo[1]) <= tamanho;
    const cena = graph.espaco.superficie(host, THREE, null, {
      x, y, alvo, distancia: tamanho * 2.35, tamanhoEixos: tamanho * .9,
      eixos: pertoDaOrigem, azimute: -1.03,
      rotulo: host.dataset.rotulo,
      criarRenderer: () => createLocalRenderer({ antialias: true, aulaGraph: true })
    });
    try {
      cena.adicionarParametrica((px, py) => [px, py, f(px, py)], x, y, {
        n: 24, malha: false, cor: 0xb384d8, opacidade: .33
      });
      return cena;
    } catch (error) {
      cena.destruir();
      throw error;
    }
  }

  function renderTabela(linhas, integral) {
    const corpo = $('somas-3d-corpo');
    corpo.replaceChildren();
    for (const registro of linhas) {
      const linha = document.createElement('tr');
      const valores = [registro.n, registro.m, fmt(registro.somas[inferior]), fmt(integral), fmt(registro.somas[superior])];
      valores.forEach((valor, index) => {
        const celula = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) celula.scope = 'row';
        celula.textContent = valor;
        linha.append(celula);
      });
      corpo.append(linha);
    }
  }

  function ligar(id, fixo) {
    const form = $('riemann3d-form-' + id);
    const host = $('riemann3d-cena-' + id);
    const nCampo = $('n' + id), mCampo = $('m' + id);
    const tipo = $('tipo' + id);
    const erro = $('act-error-' + id);
    const saida = $('riemann3d-soma-' + id);
    const tamanhoCelula = $('riemann3d-celula-' + id);
    let current;
    let cena;
    let prismas;
    let particao;
    let girando = false;
    let historico = [];

    function exibir(dados, target) {
      const regra = tipo.value;
      const group = target.adicionarPrismasRiemann(dados, regra, { cor: regra === inferior ? 0x187e78 : 0xad5529 });
      const titulo = regra === inferior ? 'Soma inferior' : 'Soma superior';
      saida.value = titulo + ' ≈ ' + fmt(dados.somas[regra]);
      tamanhoCelula.textContent = 'Δx = ' + fmt(dados.dx) + ' · Δy = ' + fmt(dados.dy);
      return group;
    }

    function atualizar(aplicar) {
      let candidata;
      try {
        const entrada = aplicar ? dadosEntrada(fixo) : current?.entrada;
        if (!entrada) return;
        const chave = JSON.stringify(entrada);
        const mudou = !current || current.chave !== chave;
        const n = nCampo.valueAsNumber, m = mCampo.valueAsNumber;
        const f = mudou ? graph.expr.compilar(entrada.texto, ['x', 'y']) : current.f;
        const resultado = !mudou && particao.n === n && particao.m === m ? particao
          : graph.espaco.particaoRiemann3d(f, entrada.x, entrada.y, { n, m });
        const integral = mudou && !fixo
          ? graph.riemann.integralDupla(f, entrada.x, entrada.y, graph.atividade2d.integrate)
          : current?.integral;
        if (mudou) candidata = criarCena(host, entrada, f, resultado);
        const novosPrismas = exibir(resultado, candidata ?? cena);
        if (candidata) {
          cena?.destruir();
          cena = candidata;
          cena.rotacao(girando);
        } else if (prismas) cena.remover(prismas);
        prismas = novosPrismas;
        current = { entrada, chave, f, integral };
        particao = resultado;
        if (aplicar && !fixo) {
          if (mudou) historico = [];
          historico = [{ n, m, somas: resultado.somas }, ...historico.filter(row => row.n !== n || row.m !== m)].slice(0, 3);
          renderTabela(historico, integral);
        }
        erro.textContent = '';
      } catch (error) {
        candidata?.destruir();
        if (cena) host.aulaZoom = cena.zoom;
        erro.textContent = error.message;
      }
    }

    form.addEventListener('submit', event => { event.preventDefault(); atualizar(true); });
    tipo.addEventListener('change', () => atualizar(false));
    for (const [campo, output] of [[nCampo, $('valorN' + id)], [mCampo, $('valorM' + id)]]) {
      campo.addEventListener('input', () => { output.value = campo.value; atualizar(false); });
    }
    $('riemann3d-reset-' + id).addEventListener('click', () => cena?.restaurar());
    const orbit = $('riemann3d-orbit-' + id);
    orbit.addEventListener('click', () => {
      girando = !girando;
      orbit.setAttribute('aria-pressed', String(girando));
      orbit.textContent = girando ? 'Pausar rotação' : 'Girar automaticamente';
      cena?.rotacao(girando);
    });
    atualizar(true);
  }

  ligar('1', true);
  ligar('2', false);
})();

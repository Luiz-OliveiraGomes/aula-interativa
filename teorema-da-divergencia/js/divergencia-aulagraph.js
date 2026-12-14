/* Teorema da Divergência com o referencial 3D da AulaGraph.
 * Substitui, só nesta página, o desenho em SVG de /_previa/quadricas/graficos-3d.js.
 * Mantém os controles da página (campo, raio, exibição, plano xy, restaurar vista), o editor P, Q, R
 * e os mesmos textos de resultado. A versão anterior continua em index-original.html. */
(function () {
  'use strict';
  const G = window.AulaGraph;
  const painel = document.querySelector('[data-grafico-nivel="divergencia"]');
  if (!painel || !G || !G.espaco || !window.THREE) return;
  const E = G.expr;
  const fmt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 3 });
  const campos = {
    saida: { f: ([x, y, z]) => [x, y, z], div: 3, fluxo: '4πR³' },
    entrada: { f: ([x, y, z]) => [-x, -y, -z], div: -3, fluxo: '−4πR³' },
    uniforme: { f: () => [1, 0, 0], div: 0, fluxo: '0' },
    rotacao: { f: ([x, y]) => [-y, x, 0], div: 0, fluxo: '0' }
  };
  const $ = s => painel.querySelector(s);
  const saida = $('output'), modelo = $('[data-modelo]'), raioR = $('[data-valor]'), modo = $('[data-modo]'), plano = $('[data-plano]');

  // Editor P, Q, R, como na versão anterior.
  let personalizada = null;
  const editor = document.createElement('form');
  editor.className = 'nivel-controles';
  const entradas = ['P(x,y,z)', 'Q(x,y,z)', 'R(x,y,z)'].map((nome, i) => {
    const label = document.createElement('label'), input = document.createElement('input');
    label.textContent = nome;
    input.type = 'text'; input.required = true; input.spellcheck = false; input.placeholder = 'xyz'[i];
    label.append(input); editor.append(label);
    return input;
  });
  const aplicar = document.createElement('button');
  aplicar.type = 'submit'; aplicar.className = 'btn btn-default'; aplicar.textContent = 'Aplicar expressão';
  const erro = document.createElement('p');
  erro.setAttribute('role', 'status');
  editor.append(aplicar);
  (painel.querySelector('.nivel-lado') || painel).prepend(editor, erro);
  editor.addEventListener('submit', ev => {
    ev.preventDefault();
    try {
      personalizada = entradas.map(input => E.compilar(input.value, ['x', 'y', 'z']));
      erro.textContent = 'Em uso: ' + entradas.map(input => input.value).join(', ');
    } catch (e) {
      erro.textContent = 'Expressão inválida: ' + (e && e.message || e);
      return;
    }
    desenhar();
  });
  modelo.addEventListener('change', () => { personalizada = null; erro.textContent = 'Exemplo predefinido em uso.'; desenhar(); });

  // O SVG antigo dá lugar ao gráfico AulaGraph; o raio vai até 3, então a cena tem tamanho fixo.
  const svg = painel.querySelector('svg');
  const host = document.createElement('div');
  host.className = 'aulagraph-divergencia';
  host.style.cssText = 'width:100%;height:min(460px,70vh);border-radius:10px;overflow:hidden;background:#fff';
  host.setAttribute('aria-label', svg.getAttribute('aria-label') || 'Esfera fechada e vetores do campo na fronteira');
  host.setAttribute('aria-describedby', 'instrucoes-3d');
  svg.replaceWith(host);

  const L = 3.6, alcancePiso = 6.5;
  const api = G.espaco.superficie(host, window.THREE, null, {
    x: [-L, L], y: [-L, L], alvo: [0, 0, 0], tamanhoEixos: L, distancia: L * 3.5,
    pisoCobre: [[-alcancePiso, alcancePiso], [-alcancePiso, alcancePiso]],
    rotulo: 'Esfera fechada e vetores do campo na fronteira',
    criarRenderer: () => window.createLocalRenderer({ antialias: true, aulaGraph: true })
  });
  const canvas = host.querySelector('canvas');
  if (canvas) { canvas.tabIndex = 0; canvas.setAttribute('aria-describedby', 'instrucoes-3d'); }
  const piso = api.cena.getObjectByName('piso');
  $('[data-reset]').addEventListener('click', () => api.restaurar());
  $('[data-menos]').addEventListener('click', () => api.zoom(.8));
  $('[data-mais]').addEventListener('click', () => api.zoom(1.25));
  const tela = $('[data-tela-cheia]');
  const emTelaCheia = () => document.fullscreenElement === painel;
  tela.addEventListener('click', () => {
    if (emTelaCheia()) document.exitFullscreen?.();
    else painel.requestFullscreen?.();
  });
  document.addEventListener('fullscreenchange', () => {
    const ativa = emTelaCheia();
    tela.textContent = ativa ? 'Sair da tela cheia' : 'Tela cheia';
    tela.setAttribute('aria-pressed', String(ativa));
    painel.style.background = ativa ? '#fff' : '';
    painel.style.overflow = ativa ? 'auto' : '';
    host.style.height = ativa ? '78vh' : 'min(460px,70vh)';
  });
  plano.addEventListener('change', () => { if (piso) api.mostrar(piso, plano.checked); });

  // Direções da versão anterior (eixos e diagonais no equador) e mais oito a 45° de latitude.
  const d = 1 / Math.sqrt(2), h = 1 / Math.sqrt(3);
  const direcoes = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
    [d, d, 0], [-d, d, 0], [d, -d, 0], [-d, -d, 0]];
  for (const sz of [1, -1]) for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) direcoes.push([sx * h, sy * h, sz * h]);

  let objetos = [];
  function desenhar() {
    objetos.forEach(o => api.remover(o));
    objetos = [];
    const k = Number(raioR.value);
    const campo = personalizada ? { f: p => personalizada.map(f => f(...p)) } : campos[modelo.value];
    const exibicao = { malha: { opacidade: .2, malha: true }, 'sem-malha': { opacidade: .45, malha: false }, macico: { opacidade: 1, malha: true } }[modo.value];
    objetos.push(api.adicionarParametrica(
      (u, v) => [k * Math.cos(u) * Math.sin(v), k * Math.sin(u) * Math.sin(v), k * Math.cos(v)],
      [0, 2 * Math.PI], [0, Math.PI],
      { n: 32, cor: 0x8e60bd, opacidade: exibicao.opacidade, malha: exibicao.malha, linhasMalha: 12, corMalha: 0x6b3fa0 }));
    const comprimento = .55 + .12 * k;
    for (const dir of direcoes) {
      const p = dir.map(n => n * k);
      let v;
      try { v = campo.f(p); } catch (e) { continue; }
      const mag = Math.hypot(...v);
      if (Number.isFinite(mag) && mag > 0) objetos.push(api.adicionarSeta(p, v.map(n => n * comprimento / mag), 0x087e70, .035));
    }
    const vol = 4 * Math.PI * k ** 3 / 3;
    if (personalizada) {
      let fluxo = 0, valido = true;
      const n = 20, m = 40;
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
        const u = -1 + 2 * (i + .5) / n, a = 2 * Math.PI * (j + .5) / m, r = Math.sqrt(1 - u * u);
        const normal = [r * Math.cos(a), r * Math.sin(a), u];
        let v;
        try { v = campo.f(normal.map(x => k * x)); } catch (e) { valido = false; continue; }
        if (!v.every(Number.isFinite)) valido = false;
        fluxo += v.reduce((acc, x, b) => acc + x * normal[b], 0);
      }
      saida.textContent = valido ? 'Fluxo exterior estimado na esfera: ' + fmt.format(fluxo * 4 * Math.PI * k * k / (n * m)) + '.'
        : 'O campo não é finito em parte da amostra da esfera.';
    } else {
      saida.textContent = 'R = ' + fmt.format(k) + ' · Volume ≈ ' + fmt.format(vol) + ' · Divergência = ' + campo.div +
        ' · Fluxo líquido = ' + campo.fluxo + ' ≈ ' + fmt.format(campo.div * vol) + '.';
    }
    if (piso) piso.visible = plano.checked;
    api.atualizar();
  }
  raioR.addEventListener('input', desenhar);
  modo.addEventListener('change', desenhar);
  desenhar();
})();

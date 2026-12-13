/* Superfície paramétrica desenhada na AulaGraph.
 * Mantém os campos, botões, o cálculo da área e as funções globais da página original
 * (processPage, cilindro, mobius, toro); só o desenho passa para o referencial 3D da AulaGraph.
 * O arquivo original continua em js/super-parametrica.js. */
(function () {
  'use strict';
  const G = window.AulaGraph;
  const host = document.getElementById('canvas-container');
  const $ = id => document.getElementById(id);
  const COR = { superficie: 0xe19c24, uFixo: 0x0077c1, vFixo: 0x7a4875, ru: 0x800517, rv: 0x1f2937, normal: 0xe4287c };
  let api = null, chaveCena = '', superficieObj = null, linhas = [], triedro = [];
  let f, dxu, dyu, dzu, dxv, dyv, dzv, uMin, uMax, vMin, vMax, uFixed, vFixed, tamanho = 10;
  let modo = 'original';

  host.style.minHeight = host.style.minHeight || '500px';
  host.style.position = 'relative';

  // Mesmo seletor de exibição da página original, agora aplicado à malha da AulaGraph.
  const barra = document.createElement('div');
  barra.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:8px 0;font-size:14px';
  const rotulo = document.createElement('label');
  rotulo.style.margin = '0';
  const seletor = document.createElement('select');
  for (const [valor, texto] of [['original', 'Original'], ['malha', 'Malha'], ['sem-malha', 'Sem malha (translúcida)'], ['macico', 'Maciço (opaco)']]) {
    const o = document.createElement('option'); o.value = valor; o.textContent = texto; seletor.append(o);
  }
  rotulo.append('Exibição da superfície ', seletor);
  barra.append(rotulo);
  host.before(barra);
  seletor.addEventListener('change', () => { modo = seletor.value; desenharSuperficie(); });

  const numero = texto => Number(nerdamer(texto).evaluate().valueOf());
  const ponto = (u, v) => [f.x(u, v), f.y(u, v), f.z(u, v)];

  function ler() {
    const x = $('xFuncText').value, y = $('yFuncText').value, z = $('zFuncText').value;
    uMin = numero($('uMin').value); uMax = numero($('uMax').value);
    vMin = numero($('vMin').value); vMax = numero($('vMax').value);
    if (![uMin, uMax, vMin, vMax].every(Number.isFinite) || !(uMax > uMin) || !(vMax > vMin)) {
      throw new Error('Use intervalos numéricos crescentes para u e v.');
    }
    uFixed = (uMin + uMax) / 2; vFixed = (vMin + vMax) / 2;
    const fn = t => nerdamer(t).buildFunction(['u', 'v']);
    const d = (t, s) => nerdamer.diff(t, s).buildFunction(['u', 'v']);
    f = { x: fn(x), y: fn(y), z: fn(z) };
    dxu = d(x, 'u'); dyu = d(y, 'u'); dzu = d(z, 'u');
    dxv = d(x, 'v'); dyv = d(y, 'v'); dzv = d(z, 'v');
  }

  // Enquadra a cena pela caixa da superfície; recria o referencial só quando a escala muda.
  function prepararCena() {
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) {
      const p = ponto(uMin + (uMax - uMin) * i / 24, vMin + (vMax - vMin) * j / 24);
      if (!p.every(Number.isFinite)) continue;
      p.forEach((c, k) => { lo[k] = Math.min(lo[k], c); hi[k] = Math.max(hi[k], c); });
    }
    if (!lo.every(Number.isFinite)) throw new Error('A superfície não tem pontos válidos nesses intervalos.');
    const centro = lo.map((a, k) => (a + hi[k]) / 2);
    tamanho = Math.max(1, ...hi.map((b, k) => (b - lo[k]) / 2)) * 1.15;
    const chave = [tamanho.toPrecision(3), ...centro.map(c => c.toPrecision(3))].join();
    if (api && chave === chaveCena) return;
    api?.destruir();
    superficieObj = null; linhas = []; triedro = [];
    api = G.espaco.superficie(host, window.THREE, null, {
      x: [centro[0] - tamanho, centro[0] + tamanho], y: [centro[1] - tamanho, centro[1] + tamanho],
      alvo: centro, distancia: tamanho * 3.4, tamanhoEixos: tamanho * .82,
      pisoCobre: (() => {
        // Piso bem maior que a sombra da superfície: a borda esmaece, então o miolo útil fica folgado.
        const r = Math.max((hi[0] - lo[0]) / 2, (hi[1] - lo[1]) / 2, .8 * tamanho) * 1.8;
        return [[centro[0] - r, centro[0] + r], [centro[1] - r, centro[1] + r]];
      })(),
      rotulo: 'Superfície paramétrica',
      criarRenderer: () => window.createLocalRenderer({ antialias: true, aulaGraph: true })
    });
    chaveCena = chave;
  }

  function desenharSuperficie() {
    if (!api) return;
    if (superficieObj) api.remover(superficieObj);
    const estilo = {
      original: { opacidade: .92, malha: true, linhasMalha: 16 },
      malha: { opacidade: .06, malha: true, linhasMalha: 24, opacidadeMalha: .7 },
      'sem-malha': { opacidade: .48, malha: false },
      macico: { opacidade: 1, malha: false }
    }[modo];
    superficieObj = api.adicionarParametrica(ponto, [uMin, uMax], [vMin, vMax], { n: 64, cor: COR.superficie, ...estilo });
  }

  function contantUV() {
    linhas.forEach(o => api.remover(o)); linhas = [];
    if (!$('showLines').checked) return;
    linhas.push(api.adicionarCurva(t => ponto(uFixed, t), [vMin, vMax], { cor: COR.uFixo, n: 160 }));
    linhas.push(api.adicionarCurva(t => ponto(t, vFixed), [uMin, uMax], { cor: COR.vFixo, n: 220 }));
  }

  function triedroFrenet(t) {
    triedro.forEach(o => api.remover(o)); triedro = [];
    if (!$('showFrenet').checked) return;
    const u = uMin + t * (uMax - uMin), p = ponto(u, vFixed);
    const ru = [dxu(u, vFixed), dyu(u, vFixed), dzu(u, vFixed)];
    const rv = [dxv(u, vFixed), dyv(u, vFixed), dzv(u, vFixed)];
    const n = [ru[1] * rv[2] - ru[2] * rv[1], ru[2] * rv[0] - ru[0] * rv[2], ru[0] * rv[1] - ru[1] * rv[0]];
    const L = tamanho * .3;
    for (const [v, cor] of [[ru, COR.ru], [rv, COR.rv], [n, COR.normal]]) {
      const m = Math.hypot(...v);
      if (m && p.every(Number.isFinite)) triedro.push(api.adicionarSeta(p, v.map(c => c * L / m), cor));
    }
    triedro.push(api.adicionarPonto(p, { cor: COR.normal, raio: tamanho * .02 }));
  }

  function norm(v) { return Math.hypot(v[0], v[1], v[2]); }
  function boole2D(g, a, b, c, d) {
    const du = (b - a) / 4, dv = (d - c) / 4;
    const w = [7, 32, 12, 32, 7];
    let s = 0;
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) s += w[i] * w[j] * g(a + i * du, c + j * dv);
    return s * (2 / 45) * du * (2 / 45) * dv;
  }
  function calculateArea() {
    const dA = (u, v) => norm([dyu(u, v) * dzv(u, v) - dyv(u, v) * dzu(u, v),
      dxv(u, v) * dzu(u, v) - dxu(u, v) * dzv(u, v),
      dxu(u, v) * dyv(u, v) - dxv(u, v) * dyu(u, v)]);
    const np = 25, du = (uMax - uMin) / np, dv = (vMax - vMin) / np;
    let at = 0;
    for (let i = 0; i < np; i++) for (let j = 0; j < np; j++) {
      at += boole2D(dA, uMin + i * du, uMin + (i + 1) * du, vMin + j * dv, vMin + (j + 1) * dv);
    }
    $('area').textContent = '`A=' + at.toPrecision(10) + '`';
    if (window.MathJax?.Hub) MathJax.Hub.Queue(['Typeset', MathJax.Hub, $('area')]);
  }

  let aviso = null;
  function mostrarErro(mensagem) {
    if (!aviso) {
      aviso = document.createElement('p');
      aviso.className = 'act-error'; aviso.setAttribute('role', 'alert');
      aviso.style.cssText = 'color:#b42318;font-weight:600;margin:8px 0';
      document.querySelector('.surface-form')?.append(aviso);
    }
    aviso.textContent = mensagem;
  }

  function processPage() {
    try {
      ler();
      prepararCena();
      desenharSuperficie();
      contantUV();
      triedroFrenet($('uPos').value / 100);
      calculateArea();
      mostrarErro('');
    } catch (e) {
      mostrarErro(e.message && !/undefined|is not/.test(e.message) ? e.message : 'Não consegui ler as funções. Use u e v, por exemplo 5*cos(u).');
    }
  }

  function preset(x, y, z, u0, u1, v0, v1) {
    $('xFuncText').value = x; $('yFuncText').value = y; $('zFuncText').value = z;
    $('uMin').value = u0; $('uMax').value = u1; $('vMin').value = v0; $('vMax').value = v1;
    processPage();
    api?.restaurar();
  }
  window.processPage = processPage;
  window.cilindro = () => preset('5*cos(u)', '5*sin(u)', 'v', '0', '2*pi', '0', '10');
  window.mobius = () => preset('(10+v*cos(1/2*u))*cos(u)', '(10+v*cos(1/2*u))*sin(u)', 'v*sin(1/2*u)', '0', '2*pi', '-5', '5');
  window.toro = () => preset('(10+2*cos(v))*cos(u)', '(10+2*cos(v))*sin(u)', '2*sin(v)', '0', '2*pi', '-pi', 'pi');
  window.resetCamera = () => api?.restaurar();

  $('uPos').addEventListener('input', e => triedroFrenet(e.target.value / 100));
  $('showLines').addEventListener('change', contantUV);
  $('showFrenet').addEventListener('change', () => {
    const on = $('showFrenet').checked;
    $('uPos').style.display = on ? '' : 'none';
    $('uOfuPos').style.display = on ? '' : 'none';
    triedroFrenet($('uPos').value / 100);
  });

  processPage();
})();

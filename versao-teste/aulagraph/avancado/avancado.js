/* Construções de Fase 4 usando a mesma cena da AulaGraph. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const space = AulaGraph.espaco;
  const format = value => value.toLocaleString('pt-BR', { maximumFractionDigits: 3 });
  const tuple = p => '(' + p.map(format).join('; ') + ')';
  const modes = ['quadrica', 'implicita', 'revolucao', 'riemann'];
  const shapes = {
    ellipsoid: { name: 'Elipsoide', coeffs: [.58, 1, 1.45, 0, 0, 0, 0, 0, 0, -1], formula: '0,58x² + y² + 1,45z² = 1' },
    cone: { name: 'Cone duplo', coeffs: [1, 1, -.73, 0, 0, 0, 0, 0, 0, 0], formula: 'x² + y² = 0,73z²' },
    paraboloid: { name: 'Paraboloide elíptico', coeffs: [.75, 1, 0, 0, 0, 0, 0, 0, -1.15, 0], formula: '0,75x² + y² = 1,15z' },
    hyperboloid: { name: 'Hiperboloide de uma folha', coeffs: [1, 1.25, -.58, 0, 0, 0, 0, 0, 0, -.57], formula: 'x² + 1,25y² − 0,58z² = 0,57' }
  };
  const pointColor = 0xa12447;
  let scene;
  let mode;
  let cutObjects = [];
  let activeShape;
  let auto = false;

  function instantiate(span, distance) {
    return space.superficie($('canvas-container'), THREE, null, {
      x: [-span, span], y: [-span, span], distancia: distance ?? 3.45 * span,
      tamanhoEixos: span * .89, azimute: -Math.PI / 3.65,
      criarRenderer: () => createLocalRenderer({ antialias: true, aulaGraph: true })
    });
  }

  function range(value) {
    return { x: [-value, value], y: [-value, value], z: [-value, value] };
  }

  function readPoint(p, info) {
    $('scene-data').value = 'P ' + tuple(p) + (info ? ' · ' + info : '');
  }

  function addPoint(target, support, guess, info) {
    const { posicao } = target.pontoNaSuperficie(support, guess, {
      rotulo: 'P', raio: .105, cor: pointColor, aoMover: p => readPoint(p, info)
    });
    return posicao;
  }

  function showSection() {
    if (mode !== 'quadrica') return;
    cutObjects.forEach(object => scene.remover(object));
    cutObjects = [];
    const show = $('section-toggle').checked;
    const offset = $('section-offset').valueAsNumber;
    $('section-value').value = format(offset);
    $('section-controls').hidden = !show;
    $('cut-key').hidden = !show;
    if (!show) return;
    const control = $('section-type');
    const cone = $('quad').value === 'cone';
    const generatrix = control.querySelector('[value="generatrix"]');
    generatrix.hidden = generatrix.disabled = !cone;
    if (!cone && control.value === 'generatrix') control.value = 'inclined';
    const type = control.value;
    const origin = type === 'vertical' ? [0, offset, 0] : [0, 0, offset];
    const slope = type === 'generatrix' ? 1 / Math.sqrt(.73) : type === 'inclined' ? 1.72 : 0;
    const u = [1, 0, slope];
    const v = type === 'vertical' ? [0, 0, 1] : [0, 1, 0];
    const side = slope ? 1.16 : 1.58;
    const domain = { u: [-side, side], v: [-1.58, 1.58] };
    const plane = scene.adicionarPlano(origin, u, v, {
      ...domain, cor: 0x4478aa, opacidade: .24, malha: false, nu: 1, nv: 1
    });
    const clipped = (x, y, z) => Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) <= 1.61
      ? activeShape(x, y, z) : NaN;
    const section = scene.adicionarSecao(clipped, origin, u, v, { ...domain, cor: 0xa9400a, sobrepor: true });
    cutObjects.push(plane, section);
  }

  function render() {
    const nextMode = $('example').value;
    let candidate;
    let report;
    try {
      if (nextMode === 'quadrica') {
        const shape = shapes[$('quad').value];
        const scalar = space.quadrica(shape.coeffs);
        candidate = instantiate(1.7);
        const support = candidate.adicionarQuadrica(shape.coeffs, { ...range(1.61), n: 33, opacidade: .78 });
        const point = addPoint(candidate, support, [.8, -.72, .42], shape.formula);
        report = { title: shape.name, point, info: shape.formula, scalar };
      } else if (nextMode === 'implicita') {
        const span = $('bounds').valueAsNumber;
        const level = $('level').valueAsNumber;
        if (!(span >= .5 && span <= 8) || !Number.isFinite(level)) throw new Error('Informe nível e limites válidos.');
        const scalar = AulaGraph.expr.compilar($('implicit-f').value, ['x', 'y', 'z']);
        candidate = instantiate(span);
        const support = candidate.adicionarImplicita(scalar, { ...range(span), n: 35, nivel: level });
        const point = addPoint(candidate, support, [.69 * span, -.56 * span, .21 * span], 'Nível ' + format(level));
        report = { title: 'Superfície de nível', point, info: 'Nível ' + format(level) };
      } else if (nextMode === 'revolucao') {
        const constant = text => AulaGraph.expr.compilar(text, [])();
        const a = constant($('start').value), b = constant($('end').value);
        if (!(Number.isFinite(a) && Number.isFinite(b) && b > a)) throw new Error('Informe limites de integração finitos e crescentes.');
        const outer = AulaGraph.expr.compilar($('outer').value, ['x']);
        const innerText = $('inner').value.trim();
        const limits = Array.from({ length: 65 }, (_, i) => Math.abs(outer(a + (b - a) * i / 64)));
        const span = Math.max(1, Math.abs(a), Math.abs(b), ...limits);
        if (!Number.isFinite(span) || span > 1000) throw new Error('Informe um perfil finito dentro da faixa de desenho.');
        candidate = instantiate(span * 1.12);
        const { grupo, volume } = candidate.adicionarRevolucao(outer, [a, b], {
          interno: innerText || undefined, n: 36, giros: 36, cor: 0x127e89
        });
        candidate.adicionarCurva(x => [x, 0, outer(x)], [a, b], { cor: 0xda934c });
        const point = addPoint(candidate, grupo, [(a + b) / 2, -span, .54 * span], 'Volume ≈ ' + format(volume));
        report = { title: 'Sólido em torno do eixo x', point, info: 'Volume ≈ ' + format(volume) };
      } else {
        candidate = instantiate(1.35, 5.1);
        const n = Number($('divisions').value);
        const f = AulaGraph.expr.compilar($('riemann-f').value, ['x', 'y']);
        const { soma } = candidate.adicionarRiemann(f, [-1, 1], [-1, 1], { n, regra: $('rule').value });
        candidate.adicionarParametrica((x, y) => [x, y, f(x, y)], [-1, 1], [-1, 1],
          { n: 22, cor: 0xe2b660, opacidade: .30, malha: false });
        report = { title: 'Soma de Riemann 3D', info: n ** 2 + ' células · Soma com sinal ≈ ' + format(soma) };
      }
    } catch (error) {
      candidate?.destruir();
      $('error').textContent = error.message;
      if (mode) $('example').value = mode;
      if (scene) $('canvas-container').aulaZoom = scene.zoom;
      return;
    }

    scene?.destruir();
    scene = candidate;
    mode = nextMode;
    cutObjects = [];
    activeShape = report.scalar;
    for (const name of modes) $(name + '-controls').hidden = name !== mode;
    $('cut-key').hidden = true;
    $('graph-title').textContent = report.title;
    $('graph-tip').textContent = report.point
      ? 'Arraste P sobre a superfície. Arraste ao redor para girar.'
      : 'Arraste para girar. Use a roda para aproximar.';
    $('error').textContent = '';
    if (report.point) readPoint(report.point, report.info);
    else $('scene-data').value = report.info;
    if (mode === 'quadrica') showSection();
    scene.rotacao(auto);
  }

  $('example').addEventListener('change', render);
  $('quad').addEventListener('change', render);
  for (const id of ['section-toggle', 'section-type', 'section-offset']) $(id).addEventListener('input', showSection);
  for (const id of modes.slice(1)) $(id + '-controls').addEventListener('submit', e => { e.preventDefault(); render(); });
  $('divisions').addEventListener('input', () => { $('divisions-value').value = $('divisions').value; });
  $('divisions').addEventListener('change', render);
  $('rule').addEventListener('change', render);
  $('reset').addEventListener('click', () => scene?.restaurar());
  $('orbit').addEventListener('click', () => {
    auto = !auto;
    $('orbit').textContent = auto ? 'Pausar rotação' : 'Girar automaticamente';
    $('orbit').setAttribute('aria-pressed', String(auto));
    scene?.rotacao(auto);
  });
  render();
})();

/* Exemplos do espaço 3D. A construção da cena fica em espaco.js. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const canvasHost = $('canvas-container');
  const format = value => value.toLocaleString('pt-BR', { maximumFractionDigits: 3 });
  const tuple = coords => '(' + coords.map(format).join('; ') + ')';
  const createRenderer = () => createLocalRenderer({ antialias: true, aulaGraph: true });
  const configs = {
    surface: { x: [-2, 2], y: [-2, 2], n: 34, curvasNivel: true, quantosNiveis: 8 },
    sphere: { x: [-1.25, 1.25], y: [-1.25, 1.25], distancia: 4.7, tamanhoEixos: 1.45 },
    helix: { x: [-1.25, 1.25], y: [-1.25, 1.25], distancia: 5.4, tamanhoEixos: 1.55 }
  };
  let scene;
  let mode;
  let f;
  let companion;
  let pointObjects = [];
  let orbit = false;

  function updatePoint() {
    if (!scene || mode !== 'surface') return;
    const x = $('point-x').valueAsNumber;
    const y = $('point-y').valueAsNumber;
    const z = f(x, y);
    $('point-x-value').value = format(x);
    $('point-y-value').value = format(y);
    pointObjects.forEach(object => scene.remover(object));
    pointObjects = [];
    if (!Number.isFinite(z)) {
      $('scene-data').value = 'P está fora do domínio da superfície.';
      return;
    }
    pointObjects.push(scene.adicionarPonto([x, y, z], { raio: .065, cor: 0x172a40 }));
    const gradient = AulaGraph.curvasNivel.gradiente(f, x, y);
    const point = 'P ' + tuple([x, y, z]);
    if (!gradient.every(Number.isFinite)) {
      $('scene-data').value = point + ' · Gradiente indefinido em P.';
      return;
    }
    $('scene-data').value = point + ' · ∇f ' + tuple(gradient);
    if ($('gradient').checked) pointObjects.push(scene.adicionarGradiente(x, y));
    if ($('plane').checked) {
      pointObjects.push(scene.adicionarPlano([x, y, z], [1, 0, gradient[0]], [0, 1, gradient[1]],
        { u: [-.7, .7], v: [-.7, .7], cor: 0x4c8bd3, opacidade: .39, nu: 5, nv: 5 }));
    }
  }

  function buildScene() {
    const nextMode = $('example').value;
    const nextF = nextMode === 'surface'
      ? AulaGraph.expr.compilar($('formula').value, ['x', 'y']) : null;
    const replacement = AulaEspaco.superficie(canvasHost, THREE, nextF, { ...configs[nextMode], criarRenderer: createRenderer });
    scene?.destruir();
    scene = replacement;
    mode = nextMode;
    f = nextF;
    pointObjects = [];
    companion = null;

    $('surface-form').hidden = mode !== 'surface';
    $('object-controls').hidden = mode === 'surface';
    $('height-key').hidden = mode === 'helix';
    if (mode === 'sphere') {
      $('graph-title').textContent = 'Esfera e equador';
      $('companion-name').textContent = 'Mostrar o equador';
      $('example-details').textContent = '(cos u sen v, sen u sen v, cos v), com u de 0 a 2π e v de 0 a π.';
      $('scene-data').value = 'Esfera de raio 1 · curva do equador em z = 0';
      scene.adicionarParametrica(['cos(u) sen(v)', 'sen(u) sen(v)', 'cos(v)'], [0, 2 * Math.PI], [0, Math.PI], { nu: 38, nv: 22, malha: false });
      companion = scene.adicionarCurva(['cos(t)', 'sen(t)', '0'], [0, 2 * Math.PI], { cor: 0x942860 });
    } else if (mode === 'helix') {
      $('graph-title').textContent = 'Hélice, vetor e plano';
      $('companion-name').textContent = 'Mostrar o plano z = 0';
      $('example-details').textContent = 'r(t) = (cos t, sen t, t/π), com t de −π a π.';
      $('scene-data').value = 'P (1; 0; 0) · vetor tangente proporcional a (0; 1; 1/π)';
      companion = scene.adicionarPlano([0, 0, 0], [1, 0, 0], [0, 1, 0], { cor: 0x59a1b6 });
      scene.adicionarCurva(['cos(t)', 'sen(t)', 't/pi'], [-Math.PI, Math.PI], { cor: 0x9e2368 });
      scene.adicionarPonto([1, 0, 0], { cor: 0x172a40 });
      scene.adicionarVetor([1, 0, 0], [0, .72, .72 / Math.PI], 0x9f381c);
    } else {
      $('graph-title').textContent = 'Superfície e gradiente';
      scene.mostrar(scene.projecao, $('contours').checked);
      updatePoint();
    }
    if (companion) scene.mostrar(companion, $('companion').checked);
    scene.rotacao(orbit);
  }

  function apply() {
    try {
      buildScene();
      $('error').textContent = '';
    } catch (error) {
      $('error').textContent = error.message;
      if (mode) $('example').value = mode;
    }
  }

  $('surface-form').addEventListener('submit', event => { event.preventDefault(); apply(); });
  $('example').addEventListener('change', apply);
  $('contours').addEventListener('change', () => scene?.mostrar(scene.projecao, $('contours').checked));
  $('companion').addEventListener('change', () => { if (companion) scene.mostrar(companion, $('companion').checked); });
  for (const id of ['point-x', 'point-y', 'gradient', 'plane']) $(id).addEventListener('input', updatePoint);
  $('reset').addEventListener('click', () => scene?.restaurar());
  $('orbit').addEventListener('click', () => {
    orbit = !orbit;
    $('orbit').setAttribute('aria-pressed', String(orbit));
    $('orbit').textContent = orbit ? 'Pausar rotação' : 'Girar automaticamente';
    scene?.rotacao(orbit);
  });
  apply();
})();

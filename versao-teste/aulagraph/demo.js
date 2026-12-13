(function () {
  'use strict';
  const { expr, painel, controles } = window.AulaGraph;
  const el = id => document.getElementById(id);
  const canvas = el('graph');
  const ctx = canvas.getContext('2d');
  const container = el('canvas-container');
  const scene = painel.criar();
  const format = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
  let zoom = 1;
  let point = 1;
  let pointer = null;
  let graphs = [];
  let objectOrder = null;

  const slider = controles.slider(el('sliders'), 'Parâmetro a', {
    min: -2, max: 2, passo: 0.1, valor: 1,
    aoMudar(value) {
      const first = scene.lista()[0];
      if (first) scene.alterar(first.id, { parametros: { ...first.parametros, a: value } });
    }
  });

  const animation = controles.animacao(time => {
    point = 2.6 * Math.sin(time * 1.4) / zoom;
    draw();
  });

  function model(objects) {
    graphs = [];
    const failures = [];
    for (const object of objects) {
      if (!object.visivel || object.tipo !== 'funcao') continue;
      try {
        const tree = expr.ler(object.expr);
        const variables = ['x', 'a'];
        const f = expr.compilar(tree, variables);
        const d = expr.derivar(tree, 'x');
        graphs.push({
          object, fn: x => f(x, object.parametros.a ?? 1),
          tex: expr.paraLatex(tree), derivative: expr.paraLatex(d)
        });
      } catch (error) {
        failures.push((object.rotulo || 'Função') + ' — ' + error.message);
      }
    }
    el('error').textContent = failures.join(' ');
    controles.rotuloLatex(el('formula'), graphs.length ? 'f(x) = ' + graphs[0].tex : '\\text{Sem função visível}');
    controles.rotuloLatex(el('derivative'), graphs.length ? "f'(x) = " + graphs[0].derivative : '');
    draw();
  }

  function ui(objects) {
    slider.definir(objects[0]?.parametros.a ?? 1, false);
    const order = objects.map(object => object.id).join(',');
    if (objectOrder === order) {
      for (const object of objects) {
        const input = el('formula-' + object.id);
        if (document.activeElement !== input) input.value = object.expr;
        el('visible-' + object.id).checked = object.visivel;
        el('cor-' + object.id).value = object.cor;
      }
      return;
    }
    objectOrder = order;
    const focus = document.activeElement?.id;
    const rows = objects.map((object, index) => {
      const row = document.createElement('div');
      row.className = 'object';
      const label = document.createElement('label');
      label.textContent = object.rotulo || 'Função ' + (index + 1);
      const input = document.createElement('input');
      input.id = 'formula-' + object.id;
      input.maxLength = 200;
      input.value = object.expr;
      input.addEventListener('change', () => scene.alterar(object.id, { expr: input.value }));
      label.append(input);
      const tools = document.createElement('div');
      tools.className = 'controls';
      const visibility = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = object.visivel;
      check.id = 'visible-' + object.id;
      check.addEventListener('change', () => scene.alterar(object.id, { visivel: check.checked }));
      visibility.append(check, ' Visível');
      const colorLabel = document.createElement('label');
      colorLabel.textContent = 'Cor ';
      const color = document.createElement('input');
      color.type = 'color';
      color.id = 'cor-' + object.id;
      color.value = object.cor;
      color.addEventListener('change', () => scene.alterar(object.id, { cor: color.value }));
      colorLabel.append(color);
      function action(name, fn) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = name;
        b.addEventListener('click', fn);
        return b;
      }
      const up = action('Subir', () => scene.mover(object.id, index - 1));
      up.disabled = index === 0;
      const down = action('Descer', () => scene.mover(object.id, index + 1));
      down.disabled = index === objects.length - 1;
      tools.append(visibility, colorLabel, up, down, action('Remover', () => scene.remover(object.id)));
      row.append(label, tools);
      return row;
    });
    el('objects').replaceChildren(...rows);
    el(focus)?.focus({ preventScroll: true });
  }

  function draw() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    const pixelsW = Math.round(w * dpr);
    const pixelsH = Math.round(h * dpr);
    if (canvas.width !== pixelsW || canvas.height !== pixelsH) {
      canvas.width = pixelsW;
      canvas.height = pixelsH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const unit = Math.min(w, h) / 8 * zoom;
    const xAt = px => (px - w / 2) / unit;
    const px = x => w / 2 + x * unit;
    const py = y => h / 2 - y * unit;
    const grid = 2 ** Math.round(Math.log2(48 / unit));
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#dce8ed';
    ctx.beginPath();
    for (let x = Math.ceil(-w / (2 * unit * grid)) * grid; px(x) < w; x += grid) {
      ctx.moveTo(px(x), 0); ctx.lineTo(px(x), h);
    }
    for (let y = Math.floor(h / (2 * unit * grid)) * grid; py(y) < h; y -= grid) {
      ctx.moveTo(0, py(y)); ctx.lineTo(w, py(y));
    }
    ctx.stroke();
    ctx.strokeStyle = '#778c9a';
    ctx.beginPath();
    ctx.moveTo(0, py(0)); ctx.lineTo(w, py(0));
    ctx.moveTo(px(0), 0); ctx.lineTo(px(0), h);
    ctx.stroke();
    for (const { object, fn } of graphs) {
      ctx.strokeStyle = object.cor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let prior = null;
      for (let i = 0; i <= w; i += 2) {
        const y = py(fn(xAt(i)));
        if (!Number.isFinite(y) || Math.abs(y) > 4 * h) { prior = null; continue; }
        if (prior === null || Math.abs(y - prior) > h / 2) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
        prior = y;
      }
      ctx.stroke();
    }
    const first = graphs[0];
    const y = first ? first.fn(point) : NaN;
    if (Number.isFinite(y)) {
      ctx.fillStyle = first.object.cor;
      ctx.beginPath();
      ctx.arc(px(point), py(y), 6, 0, Math.PI * 2);
      ctx.fill();
    }
    el('readout').textContent = Number.isFinite(y) ? 'x = ' + format.format(point) + ' · y = ' + format.format(y) : 'Ponto fora do domínio.';
  }

  function zoomBy(factor) {
    if (!Number.isFinite(factor) || factor <= 0) return;
    zoom = Math.max(0.25, Math.min(8, zoom * factor));
    draw();
  }
  container.aulaZoom = zoomBy;
  canvas.aulaZoom = zoomBy;
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    zoomBy(Math.exp(-event.deltaY * 0.001));
  }, { passive: false });
  function stop() {
    animation.parar();
    el('animate').textContent = 'Animar ponto';
    el('animate').setAttribute('aria-pressed', 'false');
  }
  function position(event) {
    const rect = canvas.getBoundingClientRect();
    point = (event.clientX - rect.left - rect.width / 2) / (Math.min(rect.width, rect.height) / 8 * zoom);
    draw();
  }
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointer !== null) return;
    stop();
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    position(event);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) position(event);
  });
  canvas.addEventListener('lostpointercapture', () => { pointer = null; });
  el('animate').addEventListener('click', () => {
    if (animation.ativa) { stop(); return; }
    animation.iniciar();
    el('animate').textContent = 'Pausar animação';
    el('animate').setAttribute('aria-pressed', 'true');
  });
  el('share').addEventListener('click', () => {
    const link = new URL(location.href);
    link.hash = scene.paraHash();
    el('share-label').hidden = false;
    el('share-url').value = link.href;
    el('share-url').select();
  });
  el('add').addEventListener('click', () => {
    if (scene.lista().length >= 100) { el('error').textContent = 'A cena atingiu o limite de objetos.'; return; }
    const id = scene.adicionar({ tipo: 'funcao', expr: 'sin(x)', parametros: { a: 1 } });
    el('formula-' + id)?.focus();
  });
  if (!scene.deHash(location.hash)) {
    scene.adicionar({ tipo: 'funcao', expr: 'a x^2', rotulo: 'Parábola', parametros: { a: 1 } });
    scene.adicionar({ tipo: 'funcao', expr: 'sin(x)', rotulo: 'Seno', visivel: false });
  }
  scene.aoMudar(model);
  scene.aoMudar(ui);
  window.addEventListener('hashchange', () => {
    if (location.hash && !scene.deHash(location.hash)) {
      el('error').textContent = 'O link da cena é inválido.';
    }
  });
  ui(scene.lista());
  model(scene.lista());
  new ResizeObserver(draw).observe(canvas);
  window.dispatchEvent(new CustomEvent('aula:graph-ready', { detail: { tipo: '2d' } }));
})();

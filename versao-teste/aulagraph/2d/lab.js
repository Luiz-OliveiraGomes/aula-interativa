/* Exemplos de uso dos módulos 2D na prévia da AulaGraph. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const format = (n, digits = 3) => n.toLocaleString('pt-BR', { maximumFractionDigits: digits });
  const vista = { x: [-3.4, 3.4], y: [-2.5, 2.5] };

  const plane = AulaPlano.criar($('plano'), { x: [-3, 3], y: [-2.3, 4.2] });
  const f = 'a x^2';
  const fAt = x => plane.parametro('a') * x * x;
  let xP = 1.4;
  let divisions = 8;
  plane.controle($('params'), 'a', { min: 0.15, max: 2, passo: 0.05, valor: 0.7, aoMudar: updatePlane });
  AulaGraph.controles.slider($('params'), 'Divisões', {
    min: 2, max: 24, passo: 1, valor: divisions, aoMudar(value) { divisions = value; updatePlane(); }
  });
  plane.adicionar({ tipo: 'riemann', f, a: 0, b: 2, n: () => divisions, regra: () => $('regra').value, cor: '#8b5bd0' });
  plane.adicionar({ tipo: 'funcao', f, cor: '#6240ad' });
  plane.adicionar({ tipo: 'parametrica', x: '1.7 cos(t)', y: '0.8 sen(t) - 1', t: [0, 2 * Math.PI], cor: '#166c66', visivel: () => $('elipse').checked });
  plane.adicionar({ tipo: 'tangente', f, x0: () => xP, cor: '#9a4611' });
  plane.adicionar({
    tipo: 'ponto', x: () => xP, y: () => fAt(xP), arrastavel: true, rotulo: 'P', cor: '#9a4611',
    prender(x) { return [x, fAt(x)]; },
    aoMover(x) { xP = x; updatePlane(); }
  });
  $('regra').addEventListener('change', updatePlane);
  $('elipse').addEventListener('change', plane.desenhar);
  updatePlane();
  function updatePlane() {
    const riemann = AulaPlano.somaRiemann(fAt, 0, 2, divisions, $('regra').value);
    $('plano-dados').value = 'P (' + format(xP) + '; ' + format(fAt(xP)) + ') · Soma ≈ ' + format(riemann.soma, 5);
    plane.desenhar();
  }

  const contour = $('nivel');
  const ctx = contour.getContext('2d');
  const coords = AulaPlano.transformacao(vista, contour.width, contour.height);
  const functions = {
    radial: (x, y) => x * x + y * y,
    sela: (x, y) => x * x - y * y
  };
  let selected = [1.2, 0.9];
  function drawContour() {
    const type = $('nivel-f').value;
    const g = functions[type];
    const levels = AulaCurvasNivel.calcular(g, { ...vista, n: 72, niveis: type === 'radial' ? [0.5, 1, 2, 3, 4, 6, 8] : [-6, -3, -1, 0, 1, 3, 6] });
    ctx.clearRect(0, 0, contour.width, contour.height);
    ctx.strokeStyle = '#d9e0eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(coords.px(0), 0); ctx.lineTo(coords.px(0), contour.height);
    ctx.moveTo(0, coords.py(0)); ctx.lineTo(contour.width, coords.py(0));
    ctx.stroke();
    AulaCurvasNivel.desenhar(ctx, coords, levels);
    const [x, y] = selected;
    const grad = AulaCurvasNivel.gradiente(g, x, y);
    const from = [coords.px(x), coords.py(y)];
    const direction = [grad[0] * coords.escalaX, -grad[1] * coords.escalaY];
    const angle = Math.atan2(direction[1], direction[0]);
    const length = Math.min(52, Math.hypot(...direction) * 0.22);
    const end = [from[0] + length * Math.cos(angle), from[1] + length * Math.sin(angle)];
    ctx.strokeStyle = '#182338'; ctx.lineWidth = 2.5;
    if (length > 0.5) {
      ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(...end);
      for (const offset of [-0.5, 0.5]) {
        ctx.moveTo(...end);
        ctx.lineTo(end[0] - 9 * Math.cos(angle + offset), end[1] - 9 * Math.sin(angle + offset));
      }
      ctx.stroke();
    }
    ctx.fillStyle = '#182338';
    ctx.beginPath(); ctx.arc(...from, 4.5, 0, 2 * Math.PI); ctx.fill();
    $('nivel-dados').value = 'Gradiente em (' + selected.map(v => format(v)).join('; ') + '): (' + grad.map(v => format(v)).join('; ') + ')';
  }
  contour.addEventListener('click', event => {
    const box = contour.getBoundingClientRect();
    selected = [coords.x((event.clientX - box.left) * contour.width / box.width), coords.y((event.clientY - box.top) * contour.height / box.height)];
    drawContour();
  });
  $('nivel-f').addEventListener('change', drawContour);
  drawContour();

  let flow;
  let flowing = false;
  function updateField() {
    flow?.parar();
    const rotation = $('campo-f').value === 'rotacao';
    const canvas = $('campo');
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    flow = AulaCampo.criar(canvas, { ...vista, P: rotation ? '-y' : 'x', Q: rotation ? 'x' : 'y', particulas: 420 });
    flow.desenharSetas();
    if (flowing) flow.iniciar();
    $('campo-dados').value = 'Divergência = ' + format(AulaCampo.divergente(flow.campo, 0, 0))
      + ' · Rotacional = ' + format(AulaCampo.rotacional(flow.campo, 0, 0));
  }
  $('campo-f').addEventListener('change', updateField);
  $('campo-play').addEventListener('click', () => {
    flowing = !flowing;
    if (flowing) flow.iniciar(); else flow.parar();
    $('campo-play').textContent = flowing ? 'Pausar partículas' : 'Animar partículas';
  });
  updateField();

  let bar;
  let heat;
  let heating = false;
  function resetHeat(profile) {
    heat?.desligar();
    bar = AulaCalor.criar({ contorno: $('contorno').value, n: 100 });
    bar.definir(profile);
    heating = false;
    heat = AulaCalor.ligarCanvas($('calor'), bar, {
      animar: false, passosPorQuadro: 45,
      aoDesenhar(model) {
        $('calor-dados').value = 'Tempo ' + format(model.tempo(), 2) + ' s · Calor total ' + format(model.energia(), 4);
      }
    });
    $('calor-play').textContent = 'Iniciar';
  }
  const initial = x => Math.max(0, 1 - Math.abs(x - 0.4) / 0.19);
  $('contorno').addEventListener('change', () => {
    const previous = bar.u.slice();
    resetHeat(x => previous[Math.round(x * (previous.length - 1))]);
  });
  $('calor-reset').addEventListener('click', () => resetHeat(() => 0));
  $('calor-play').addEventListener('click', () => {
    heating = !heating;
    if (heating) heat.iniciar(); else heat.parar();
    $('calor-play').textContent = heating ? 'Pausar' : 'Continuar';
  });
  resetHeat(initial);
})();

'use strict';

const assert = require('node:assert/strict');
const plano = require('../js/aula-graph/plano.js');
const nivel = require('../js/aula-graph/curvas-nivel.js');
const campo = require('../js/aula-graph/campo-vetorial.js');
const calor = require('../js/aula-graph/calor-1d.js');

function near(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `esperava ${expected}, recebeu ${actual}`);
}

const t = plano.transformacao({ x: [-3, 5], y: [-2, 4] }, 800, 600);
near(t.x(t.px(1.25)), 1.25);
near(t.y(t.py(-1.1)), -1.1);
near(plano.derivadaNumerica(x => x * x, 2), 4);

for (const rule of ['esquerda', 'direita', 'meio', 'trapezio']) {
  const exact = 1 / 3;
  const coarse = plano.somaRiemann(x => x * x, 0, 1, 10, rule).soma;
  const fine = plano.somaRiemann(x => x * x, 0, 1, 1000, rule).soma;
  assert.ok(Math.abs(fine - exact) < Math.abs(coarse - exact));
  near(fine, exact, 0.00051);
}
assert.throws(() => plano.somaRiemann(x => x, 0, 1, 0, 'meio'));
const pole = 0.031;
const regions = plano.amostrar(x => 1 / (x - pole), -2, 2, 300, 12);
assert.ok(regions.length >= 2);
assert.ok(regions.every(part => part.every(p => p[0] < pole) || part.every(p => p[0] > pole)));
const root = plano.amostrar(Math.sqrt, -1, 1, 300, 3);
assert.ok(root.flat().every(([x, value]) => x >= 0 && Number.isFinite(value)));

const scalar = (x, y) => x * x + y * y;
const contour = nivel.calcular(scalar, { x: [-2, 2], y: [-2, 2], n: 80, niveis: [1] })[0];
assert.ok(contour.segmentos.length > 100);
contour.segmentos.flat().forEach(([x, y]) => near(Math.hypot(x, y), 1, 0.001));
assert.deepEqual(nivel.calcular(() => 3, { x: [-2, 2], y: [-2, 2] }), []);
assert.deepEqual(nivel.calcular(() => NaN, { x: [-2, 2], y: [-2, 2] }), []);
nivel.gradiente(scalar, 0.6, 0.8).forEach((component, i) => near(component, [1.2, 1.6][i]));

const rotation = campo.campoDe('-y', 'x');
const steps = 240;
const track = campo.linhaDeFluxo(rotation, [1, 0], 2 * Math.PI / steps, steps);
assert.equal(track.length, steps + 1);
near(track[60][0], 0, 1e-7);
near(track[60][1], 1, 1e-7);
near(track.at(-1)[0], 1, 1e-7);
near(track.at(-1)[1], 0, 1e-7);
near(campo.divergente(rotation, 1, -2), 0);
near(campo.rotacional(rotation, 1, -2), 2);
assert.equal(campo.linhaDeFluxo(() => [0, Infinity], [0, 0], 1, 2).length, 1);

const fixed = calor.criar({ n: 100, alfa: 0.06, contorno: 'dirichlet' });
fixed.definir(x => Math.sin(Math.PI * x));
fixed.avancar(0.5);
near(fixed.u[50], Math.exp(-0.06 * Math.PI ** 2 * fixed.tempo()), 0.0001);
fixed.pintar(0, 1);
assert.equal(fixed.u[0], 0);
assert.equal(fixed.u.at(-1), 0);
const insulated = calor.criar({ n: 60, alfa: 0.06, contorno: 'neumann' });
insulated.definir(x => 1 + Math.cos(Math.PI * x) / 2);
const heat = insulated.energia();
insulated.avancar(1);
near(insulated.energia(), heat, 1e-12);
assert.throws(() => calor.criar({ r: 0.51 }));

const events = {};
const labels = [];
const ctx = new Proxy({
  measureText: () => ({ width: 20 }),
  fillText: name => labels.push(name)
}, { get: (target, key) => target[key] ?? (() => {}) });
const fakeCanvas = {
  getContext: () => ctx,
  getBoundingClientRect: () => ({ width: 500, height: 500, left: 0, top: 0 }),
  addEventListener(name, fn) { events[name] = fn; }
};
const scene = plano.criar(fakeCanvas, { x: [-2, 3], y: [-2, 3] });
const p = scene.adicionar({ tipo: 'ponto', x: 0, y: 0, rotulo: 'P', arrastavel: true, prender: x => [x, x * x] });
scene.adicionar({ tipo: 'funcao', f: 'x^2', tracejado: true });
scene.desenhar();
assert.ok(labels.includes('P'));
assert.ok(scene.objetos.every(object => !object.erro));
events.pointerdown({ clientX: 200, clientY: 300, button: 0, pointerId: 1 });
events.pointermove({ clientX: 300, clientY: 240, pointerId: 1 });
events.pointerup({ pointerId: 1 });
near(p.x, 1);
near(p.y, 1);
scene.zoom(2);
near(scene.vista().x[1] - scene.vista().x[0], 2.5);

console.log('AulaGraph 2D: plano, quatro regras de Riemann, assíntota, contorno, gradiente, RK4 e calor validados.');

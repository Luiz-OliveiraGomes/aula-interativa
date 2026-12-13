'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { somas, integral } = require('../js/aula-graph/riemann-model.js');
const { compilar } = require('../js/aula-graph/expr.js');
const root = path.resolve(__dirname, '..');
const browser = vm.createContext({ AulaGraph: {} });
vm.runInContext(fs.readFileSync(path.join(root, 'js/aula-graph/atividade-2d.js'), 'utf8'), browser);
const simpson = browser.AulaGraph.atividade2d.integrate;
const near = (actual, expected, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `esperava ${expected}, recebeu ${actual}`);

const sine = somas(compilar('sen(x)', ['x']), 0, 2, 2);
near(sine.inferior.soma, Math.sin(1));
near(sine.superior.soma, Math.sin(1) + 1);
near(sine.superior.pecas[1].y0, 1);
near(integral(Math.sin, 0, 2, simpson), 1 - Math.cos(2));

const quadratic = x => x * x;
const coarse = somas(quadratic, 0, 1, 2);
const fine = somas(quadratic, 0, 1, 120);
near(coarse.inferior.soma, .125);
near(coarse.superior.soma, .625);
assert.ok(coarse.inferior.soma < fine.inferior.soma && fine.inferior.soma < 1 / 3);
assert.ok(coarse.superior.soma > fine.superior.soma && fine.superior.soma > 1 / 3);
near(integral(quadratic, 0, 1, simpson), 1 / 3);

const cusp = somas(x => Math.abs(x - .1234), 0, 1, 1);
near(cusp.inferior.soma, 0);
near(cusp.superior.soma, .8766);
const negative = somas(x => -x, 0, 2, 2);
near(negative.inferior.soma, -3);
near(negative.superior.soma, -1);
near(integral(x => -x, 0, 2, simpson), -2);
near(integral(x => Math.sin(64 * Math.PI * x) ** 2, 0, 1, simpson), .5);
assert.throws(() => somas(Math.sqrt, -1, 1, 2), /finitos/);
assert.throws(() => somas(x => x, 1, 0, 2), /limites/);
assert.throws(() => somas(x => x, 0, 1, 2.5), /inteiro/);
assert.throws(() => integral(x => 1 / (x - .121), 0, 1, simpson), /estabilizou|finitos/);

console.log('Soma de Riemann: extremos internos, convergência, sinal, integral e entradas inválidas verificados.');

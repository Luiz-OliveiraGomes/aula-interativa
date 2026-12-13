'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const folder = path.join(__dirname, '../js/aula-graph');
const expr = require(path.join(folder, 'expr.js'));
const painel = require(path.join(folder, 'painel-objetos.js'));
const controls = require(path.join(folder, 'controles.js'));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, actual + ' ≠ ' + expected);

for (const [source, value] of [['-x^2', -4], ['2^3^2', 512], ['3(x+1)(x-1)', 9], ['2x', 4], ['sen(π/2)+tg(0)+0,5', 1.5]]) {
  close(expr.compilar(source)(2), value);
}
for (const [source, x, value] of [['x^3', 2, 12], ['sin(x)', 1, Math.cos(1)],
  ['x^2 sin(x)', 1.3, 2 * 1.3 * Math.sin(1.3) + 1.69 * Math.cos(1.3)],
  ['e^(2x)', 0.5, 2 * Math.E], ['ln(x)/x', 2, (1 - Math.log(2)) / 4],
  ['sqrt(1+x^2)', 1, 1 / Math.SQRT2], ['atan(x)', 1, 0.5], ['x^x', 2, 4 * (Math.log(2) + 1)],
  ['tan(x)', 0.3, 1 / Math.cos(0.3) ** 2]]) {
  close(expr.compilar(expr.derivar(expr.ler(source), 'x'))(x), value);
}
assert.equal(expr.paraLatex(expr.ler('sin(x)/x')), '\\frac{\\sin\\left(x\\right)}{x}');
assert.equal(expr.compilar('log(100)')(), 2);
assert.equal(expr.compile('log(e)', [], 'quiz').fn(), 1);
assert.equal(expr.compile('√ 2', [], 'quiz').fn(), Math.SQRT2);
assert.throws(() => expr.compile('2x', ['x'], 'integrais'));
for (const bad of ['constructor(1)', 'toString', 'x.y', '1..2', '2 3', '(x', 'alert(1)', 'x=4']) {
  assert.throws(() => expr.compilar(bad));
}
const code = fs.readFileSync(path.join(folder, 'expr.js'), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
assert.doesNotMatch(code, /\beval\s*\(|new\s+Function\b/);

const scene = painel.criar();
let changes = 0;
const unsubscribe = scene.aoMudar(() => changes++);
const a = scene.adicionar({ tipo: 'funcao', expr: 'sen(x)', rotulo: 'função seno', parametros: { a: 1 } });
const b = scene.adicionar({ tipo: 'funcao', expr: 'x²' });
scene.mover(b, 0);
scene.alterar(a, { visivel: false });
assert.equal(changes, 4);
unsubscribe();
const copy = painel.criar();
assert.ok(copy.deHash(scene.paraHash()));
assert.deepEqual(copy.lista(), scene.lista());
assert.equal(copy.deHash('#g=invalid'), false);
assert.deepEqual(copy.lista(), scene.lista());
assert.throws(() => scene.alterar(a, { cor: 'url(exemplo)' }));
scene.remover(b);
assert.equal(changes, 4);

const frames = new Map();
let count = 0;
const fake = {
  requestAnimationFrame(action) { frames.set(++count, action); return count; },
  cancelAnimationFrame(id) { frames.delete(id); }
};
const calls = [];
const animation = controls.animacao((t, dt) => calls.push([t, dt]), fake);
function frame(time) {
  const entry = frames.entries().next().value;
  frames.delete(entry[0]);
  entry[1](time);
}
animation.iniciar();
animation.iniciar();
assert.equal(frames.size, 1);
frame(100);
frame(120);
frame(1200);
assert.deepEqual(calls, [[0, 0], [0.02, 0.02], [0.07, 0.05]]);
animation.parar();
assert.equal(frames.size, 0);
animation.iniciar();
frame(1800);
assert.deepEqual(calls.at(-1), [0.07, 0]);
animation.parar();

const ctx = vm.createContext({ TextEncoder, TextDecoder, btoa, atob, AulaGraph: { anterior: true } });
for (const file of ['expr.js', 'painel-objetos.js', 'controles.js']) {
  vm.runInContext(fs.readFileSync(path.join(folder, file), 'utf8'), ctx, { filename: file });
}
assert.equal(ctx.AulaGraph.anterior, true);
assert.equal(ctx.AulaGraph.expr.compilar('2x')(4), 8);
assert.equal(typeof ctx.AulaGraph.painel.criar, 'function');
assert.equal(typeof ctx.AulaGraph.controles.rotuloLatex, 'function');
console.log('AulaGraph: expressões, derivadas, LaTeX, painel, links, animação e carregamento UMD verificados.');

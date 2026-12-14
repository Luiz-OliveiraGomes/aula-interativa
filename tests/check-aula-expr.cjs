'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { compile } = require('../js/aula-graph/expr-polar.js');

const run = text => compile(text, []).fn();
assert.equal(run('2^3^2'), 512);
assert.equal(run('-2^2'), -4);
assert.equal(run('(-2)^2'), 4);
assert.equal(run('2^-2'), 0.25);
assert.equal(run('1+2*3'), 7);
assert.equal(run('8/4/2'), 1);
assert.equal(run('0,5 + raiz(4)/2'), 1.5);
assert.equal(run('2π'), 2 * Math.PI);
assert.equal(run('3(2+1)(4-2)'), 18);
assert.equal(run('√(9) + 2³ + 3²'), 20);
assert.equal(run('1e-3'), 0.001);
assert.equal(run('ln(e)+log(e)'), 2);
assert.equal(run('pow(2,3) + min(1,2,3) + round(2,5)'), 12);
assert.equal(run('atan2(0,-1)'), Math.PI);
assert.throws(() => run('pow(2)'), /2 argumentos/);
assert.equal(compile('a*sen(t)+u-v+theta_1', ['a', 't', 'u', 'v', 'theta_1']).fn(2, Math.PI/2, 4, 3, 1), 4);
assert.equal(compile('sin(t)cos(t)', ['t']).fn(0), 0);
assert.equal(compile('sqrt(x^2)/2').tex, '\\frac{\\sqrt{{x}^{2}}}{2}');
assert.ok(Number.isNaN(compile('sqrt(x)').fn(-1)));
for (const invalid of ['', '1.2.3', '2 3', 'x=', 'sin x', 'cos(', 'x.y', '1,2,3',
  'sqrt(2, 3)', 'alert(1)', 'constructor(1)', '1e999', '((((2)', '2' + '^2'.repeat(45)]) {
  assert.throws(() => compile(invalid), Error, invalid);
}
assert.throws(() => compile('t', ['x']), /desconhecido/);
assert.throws(() => compile('x', ['x', 'X']), /reservado/);
const web = { AulaGraph: { existing: true } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../js/aula-graph/expr-polar.js'), 'utf8'), web);
assert.equal(web.AulaGraph.existing, true);
assert.equal(web.AulaGraph.exprPolar.compile('u^2', ['u']).fn(4), 16);
console.log('AulaGraph.expr: precedência, funções, sintaxe, entradas inválidas e UMD verificados.');

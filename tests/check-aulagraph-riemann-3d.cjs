'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const THREE = require('../js/three/three.min.js');
const espaco = require('../js/aula-graph/espaco.js');
const { compilar } = require('../js/aula-graph/expr.js');
const { integralDupla } = require('../js/aula-graph/riemann-model.js');

const contexto = vm.createContext({ AulaGraph: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/aula-graph/atividade-2d.js'), 'utf8'), contexto);
const integrar = contexto.AulaGraph.atividade2d.integrate;
const inferior = 'menor-vertice';
const superior = 'maior-vertice';
function perto(valor, esperado, tolerancia = 1e-8) {
  assert.ok(Math.abs(valor - esperado) <= tolerancia, `esperava ${esperado}, recebeu ${valor}`);
}

const f = compilar('1-x^2/16-y^2/16', ['x', 'y']);
const base = [0, 1.5];
const grossa = espaco.particaoRiemann3d(f, base, base, { n: 1, m: 1 });
perto(grossa.somas[inferior], 1.6171875);
perto(grossa.somas[superior], 2.25);
const exata = integralDupla(f, base, base, integrar);
perto(exata, 2.0390625);
const fina = espaco.particaoRiemann3d(f, base, base, { n: 10, m: 8 });
assert.equal(fina.celulas.length, 80);
perto(fina.dx, .15);
perto(fina.dy, .1875);
assert.ok(grossa.somas[inferior] < fina.somas[inferior] && fina.somas[inferior] < exata);
assert.ok(grossa.somas[superior] > fina.somas[superior] && fina.somas[superior] > exata);

const fixo = espaco.particaoRiemann3d('4-x^2/16-y^2/16', [0, 4], [0, 4], { n: 1, m: 1 });
perto(fixo.somas[inferior], 32);
perto(fixo.somas[superior], 64);
const opostos = espaco.particaoRiemann3d('x-y', [0, 2], [0, 3], { n: 1, m: 1 });
perto(opostos.somas[inferior], -18);
perto(opostos.somas[superior], 12);
const grupo = espaco.prismasRiemann3d(THREE, opostos, inferior);
assert.equal(grupo.children.length, 1);
const prisma = grupo.children[0];
perto(prisma.position.x, 1);
perto(prisma.position.y, 1.5);
perto(prisma.position.z, -1.5);
assert.equal(prisma.geometry.parameters.depth, 3);

perto(integralDupla((x, y) => x * y, [1, 3], [-2, 1], integrar), -6);
assert.throws(() => espaco.particaoRiemann3d('raiz(x)+y', [-1, 1], [0, 1]), /valor inválido/);
assert.throws(() => espaco.particaoRiemann3d(f, [1, 0], base), /crescente/);
assert.throws(() => espaco.particaoRiemann3d(f, base, base, { n: 1, m: 2.5 }), /divisões/);
assert.throws(() => integralDupla((x, y) => 1 / (x - .3121) + y, [0, 1], [0, 1], integrar), /estabilizou|finitos/);

// Fluxo das duas cenas e do histórico, com renderizador substituído por um objeto síncrono.
const campos = new Map();
function elemento(id) {
  if (!campos.has(id)) {
    campos.set(id, {
      value: '', dataset: {}, eventos: {}, children: [],
      get valueAsNumber() { return Number(this.value); },
      addEventListener(nome, callback) { this.eventos[nome] = callback; },
      setAttribute() {},
      append(celula) { this.children.push(celula); },
      replaceChildren() { this.children = []; }
    });
  }
  return campos.get(id);
}
for (const [id, valor] of Object.entries({
  n1:'1', m1:'1', n2:'1', m2:'1', tipo1:inferior, tipo2:inferior,
  funcao:'1-x^2/16-y^2/16', xmin:'0', xmax:'1.5', ymin:'0', ymax:'1.5'
})) elemento(id).value = valor;
const cenas = [];
contexto.AulaGraph.expr = { compilar };
contexto.AulaGraph.riemann = { integralDupla };
contexto.AulaGraph.espaco = {
  ...espaco,
  superficie() {
    const cena = {
      adicionarParametrica() {},
      adicionarPrismasRiemann(particao, regra) { this.ultimo = { particao, regra }; return this.ultimo; },
      remover() {}, rotacao() {}, destruir() {}
    };
    cenas.push(cena);
    return cena;
  }
};
contexto.THREE = THREE;
contexto.document = { getElementById: elemento, createElement() { return elemento(Symbol()); } };
vm.runInContext(fs.readFileSync(path.join(__dirname, '../riemann-3d/atividade-aulagraph.js'), 'utf8'), contexto);
assert.equal(cenas.length, 2);
const linhas = () => elemento('somas-3d-corpo').children.map(linha => linha.children.slice(0, 2).map(celula => celula.textContent));
const submeter = () => elemento('riemann3d-form-2').eventos.submit({ preventDefault() {} });
assert.deepEqual(linhas(), [[1, 1]]);
elemento('n1').value = '7';
elemento('n1').eventos.input();
assert.equal(cenas[0].ultimo.particao.n, 7);
assert.equal(cenas[1].ultimo.particao.n, 1);
elemento('n2').value = '4'; elemento('m2').value = '2'; submeter();
elemento('n2').value = '8'; elemento('m2').value = '3'; submeter();
assert.deepEqual(linhas(), [[8, 3], [4, 2], [1, 1]]);
elemento('tipo2').value = superior;
elemento('tipo2').eventos.change();
assert.equal(cenas[1].ultimo.regra, superior);
assert.deepEqual(linhas(), [[8, 3], [4, 2], [1, 1]]);
elemento('funcao').value = 'x-y'; submeter();
assert.deepEqual(linhas(), [[8, 3]]);
assert.equal(cenas.length, 3);

console.log('Riemann 3D: exemplos originais, partições independentes, comparação dos quatro vértices, integral dupla e prismas abaixo de z = 0 verificados.');

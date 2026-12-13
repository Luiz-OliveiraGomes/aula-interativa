'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const THREE = require('../js/three/three.min.js');
const space = require('../js/aula-graph/espaco.js');

function near(value, expected, tolerance = 1e-6) {
  assert.ok(Math.abs(value - expected) <= tolerance, `esperava ${expected}, recebeu ${value}`);
}

assert.match(THREE.REVISION, /^88/);
const saddle = space.malhaGrafico((x, y) => x * x - y * y, [-1, 1], [-1, 1], 10);
assert.equal(saddle.posicoes.length, 121 * 3);
assert.equal(saddle.indices.length, 600);
assert.equal(saddle.cores.length, saddle.posicoes.length);
near(saddle.zmin, -1);
near(saddle.zmax, 1);
assert.notDeepEqual(space.mapaDeCor(0), space.mapaDeCor(1));

const halfSphere = space.malhaGrafico((x, y) => Math.sqrt(1 - x * x - y * y), [-1, 1], [-1, 1], 20);
assert(halfSphere.indices.length > 0 && halfSphere.indices.length < 2400);
assert(halfSphere.indices.every(i => {
  const x = halfSphere.posicoes[3 * i];
  const y = halfSphere.posicoes[3 * i + 1];
  return x * x + y * y <= 1.000001;
}));
assert(halfSphere.posicoes.every(Number.isFinite));
assert.deepEqual(space.malhaGrafico(() => NaN, [-1, 1], [-1, 1], 2).indices, []);
assert.throws(() => space.malhaGrafico(() => 0, [1, -1], [-1, 1]));
assert.throws(() => space.malhaGrafico(() => 0, [-1, 1], [-1, 1], 255));

const sphere = space.malhaParametrica((u, v) => [
  Math.cos(u) * Math.sin(v), Math.sin(u) * Math.sin(v), Math.cos(v)
], [0, 2 * Math.PI], [0, Math.PI], 24, 12);
for (let i = 0; i < sphere.posicoes.length; i += 3) {
  near(Math.hypot(...sphere.posicoes.slice(i, i + 3)), 1);
}

const mesh = space.paraThree(THREE, saddle);
assert(mesh.children[0] instanceof THREE.Mesh);
assert(mesh.children[1] instanceof THREE.LineSegments);
assert.equal(mesh.children[0].geometry.attributes.position.count, 121);
assert(mesh.children[0].geometry.attributes.normal.array.every(Number.isFinite));
assert(mesh.children[0].geometry.attributes.color.array.every(Number.isFinite));
assert.equal(space.paraThree(THREE, saddle, { cor: 0, opacidade: 0, malha: false }).children[0].material.opacity, 0);

const proj = space.curvasProjetadas(THREE, (x, y) => x * x + y * y, [-1, 1], [-1, 1], -2, 5);
assert(proj instanceof THREE.LineSegments);
assert(proj.geometry.attributes.position.count > 20);
for (let i = 0; i < proj.geometry.attributes.position.count; i++) {
  near(proj.geometry.attributes.position.getZ(i), -2);
}

const helix = space.curva(THREE, ['cos(t)', 'sen(t)', 't/pi'], [-Math.PI, Math.PI], { n: 40 });
const helixAttr = helix.geometry.attributes.position;
assert(helix instanceof THREE.LineSegments);
assert.equal(helixAttr.count, 80);
near(helixAttr.getX(0), -1);
near(helixAttr.getZ(0), -1);
near(helixAttr.getZ(79), 1);
const broken = space.curva(THREE, ['t', 'raiz(t^2-0.04)', '0'], [-1, 1], { n: 80 });
const brokenAttr = broken.geometry.attributes.position;
assert(brokenAttr.count > 0 && brokenAttr.count < 160);
for (let i = 0; i < brokenAttr.count; i += 2) assert(brokenAttr.getX(i) * brokenAttr.getX(i + 1) > 0);

const plane = space.plano(THREE, [1, 2, 3], [1, 0, 1], [0, 1, 2], { nu: 4, nv: 4 });
const planeAttr = plane.children[0].geometry.attributes.position;
for (let i = 0; i < planeAttr.count; i++) near(planeAttr.getZ(i), 3 + (planeAttr.getX(i) - 1) + 2 * (planeAttr.getY(i) - 2));
assert.throws(() => space.plano(THREE, [0, 0, 0], [1, 2, 3], [2, 4, 6]), /independentes/);
assert(space.vetor(THREE, [0, 0, 0], [1, 2, 2]) instanceof THREE.ArrowHelper);
assert.equal(space.vetor(THREE, [0, 0, 0], [0, 0, 0]).visible, false);
assert.deepEqual(space.marcador(THREE, [1, 2, 3]).position.toArray(), [1, 2, 3]);

const referencial = space.referencial(THREE, null, 3, [0, 0, 0]);
const piso = referencial.grupo.getObjectByName('piso');
assert(piso instanceof THREE.LineSegments, 'o piso deve ter somente linhas');
assert.equal(piso.material.transparent, false, 'o piso deve ser desenhado antes das superfícies');
assert(piso.renderOrder < 0);
assert.equal(piso.material.depthWrite, false);
assert.equal(piso.material.depthTest, true);
const verticesDoPiso = piso.geometry.attributes.position;
const coresDoPiso = piso.geometry.attributes.color;
assert(verticesDoPiso.count > 0);
assert.equal(coresDoPiso.count, verticesDoPiso.count);
assert(coresDoPiso.array.some(c => c !== coresDoPiso.array[0]), 'as linhas suavizam nas bordas');
for (let i = 0; i < verticesDoPiso.count; i++) near(verticesDoPiso.getZ(i), 0);
const pisoAmplo = space.referencial(THREE, null, 2, [0, 0, 0], {
  pisoCobre: [[-100, 100], [-100, 100]]
}).grupo.getObjectByName('piso');
pisoAmplo.geometry.computeBoundingBox();
assert(pisoAmplo.geometry.boundingBox.max.x > 100);
assert(pisoAmplo.geometry.attributes.position.count < 1000, 'a grade mantém espaçamento legível');
assert.equal(space.referencial(THREE, null, 3, [0, 0, 0], { piso: false }).grupo.getObjectByName('piso'), undefined);

const root = path.resolve(__dirname, '..');
const context = vm.createContext({ THREE, console });
for (const script of ['expr.js', 'curvas-nivel.js', 'espaco.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'js', 'aula-graph', script), 'utf8'), context, { filename: script });
}
assert.equal(context.AulaGraph.espaco, context.AulaEspaco);
assert.equal(vm.runInContext("AulaEspaco.curva(THREE, ['t', 't^2', '0'], [0, 1], { n: 8 }).geometry.attributes.position.count", context), 16);

console.log('AulaGraph 3D: superfícies, NaN, esfera unitária, projeções, curva, plano e vetores verificados no Three.js r88 sem WebGL.');

'use strict';

const assert = require('node:assert/strict');
const THREE = require('../js/three/three.min.js');
const espaco = require('../js/aula-graph/espaco.js');
const limites = { x: [-1.65, 1.65], y: [-1.65, 1.65], z: [-1.65, 1.65] };

function near(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `esperava ${expected}, recebeu ${actual}`);
}

function points(mesh) {
  const vertices = [];
  for (let i = 0; i < mesh.posicoes.length; i += 3) vertices.push([mesh.posicoes[i], mesh.posicoes[i + 1], mesh.posicoes[i + 2]]);
  return vertices;
}

function verifyClosed(mesh, euler) {
  assert.ok(mesh.indices.length > 100);
  const edges = new Map();
  const faces = new Set();
  const used = new Set(mesh.indices);
  for (let i = 0; i < mesh.indices.length; i += 3) {
    const a = mesh.indices[i], b = mesh.indices[i + 1], c = mesh.indices[i + 2];
    const face = [a, b, c].sort((p, q) => p - q).join(':');
    assert.ok(!faces.has(face));
    faces.add(face);
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      assert.notEqual(u, v);
      const edge = [u, v].sort((p, q) => p - q).join(':');
      edges.set(edge, (edges.get(edge) ?? 0) + 1);
    }
  }
  assert.ok([...edges.values()].every(degree => degree === 2), 'A superfície fechada não pode ter fendas nas faces dos cubos');
  assert.equal(used.size - edges.size + faces.size, euler);
}

const sphere = espaco.malhaImplicita('x^2+y^2+z^2', { ...limites, n: 31, nivel: 1 });
verifyClosed(sphere, 2);
for (const p of points(sphere)) near(Math.hypot(...p), 1, 0.002);
const sphereVertices = points(sphere).map(p => new THREE.Vector3(...p));
for (let i = 0; i < sphere.indices.length; i += 3) {
  const [a, b, c] = sphere.indices.slice(i, i + 3).map(j => sphereVertices[j]);
  const normal = b.clone().sub(a).cross(c.clone().sub(a));
  assert.ok(normal.dot(a) > 0, 'Cada face da esfera deve apontar para fora');
}
const torusF = (x, y, z) => (Math.hypot(x, y) - 1) ** 2 + z * z - .35 ** 2;
const torus = espaco.malhaImplicita(torusF, { ...limites, n: 37 });
verifyClosed(torus, 0);
for (const p of points(torus)) near(torusF(...p), 0, 0.003);

const clipped = espaco.malhaImplicita((x, y, z) => x < 0 ? NaN : x * x + y * y + z * z - 1, { ...limites, n: 30 });
assert.ok(clipped.indices.length > 100);
assert.ok(points(clipped).every(([x]) => x >= 0));
assert.equal(espaco.malhaImplicita(() => 2, { ...limites, n: 8 }).indices.length, 0);
const exactGrid = espaco.malhaImplicita('z', { ...limites, n: 12 });
assert.equal(exactGrid.indices.length, 12 * 12 * 6);
assert.ok(points(exactGrid).every(p => Math.abs(p[2]) < 1e-6));

const ellipsoid = espaco.quadrica([1, 4, 9, 0, 0, 0, 0, 0, 0, -1]);
near(ellipsoid(0, .5, 0), 0);
near(espaco.quadrica([0, 0, 0, 2, 3, 4, 1, 1, 1, -6])(1, 1, 1), 6);
const section = espaco.secaoImplicita(THREE, ellipsoid, [0, 0, .2], [1, 0, 0], [0, 1, 0]);
const coords = section.geometry.attributes.position;
assert.ok(coords.count > 50);
for (let i = 0; i < coords.count; i++) {
  near(coords.getZ(i), .2, 2e-8);
  near(ellipsoid(coords.getX(i), coords.getY(i), coords.getZ(i)), 0, 0.004);
}

const washer = espaco.solidoRevolucao(THREE, '2', [-1, 2], { interno: '1' });
near(washer.volume, 9 * Math.PI);
assert.equal(washer.grupo.children.length, 4);
const disk = espaco.solidoRevolucao(THREE, 'raiz(x)', [0, 2], { eixo: 'x' });
near(disk.volume, 2 * Math.PI);
assert.equal(disk.grupo.children.length, 2);
const cylinder = espaco.solidoRevolucao(THREE, '1+0z', [-1, 1], { eixo: 'z' });
near(cylinder.volume, 2 * Math.PI);
assert.throws(() => espaco.solidoRevolucao(THREE, '0.1', [0, 1], { interno: '2' }), /raios/);

const f = 'x^2+y^2';
const coarse = espaco.riemann3d(THREE, f, [0, 1], [0, 1], { n: 4 });
const fine = espaco.riemann3d(THREE, f, [0, 1], [0, 1], { n: 18 });
assert.ok(Math.abs(fine.soma - 2 / 3) < Math.abs(coarse.soma - 2 / 3));
assert.equal(fine.grupo.children.length, 324);
assert.ok(espaco.riemann3d(THREE, f, [0, 1], [0, 1], { n: 4, regra: 'canto-inferior' }).soma < 2 / 3);
assert.ok(espaco.riemann3d(THREE, f, [0, 1], [0, 1], { n: 4, regra: 'canto-superior' }).soma > 2 / 3);
near(espaco.riemann3d(THREE, 'x', [-1, 1], [-1, 1], { n: 8 }).soma, 0);

const model = espaco.paraThree(THREE, sphere, { malha: false });
model.updateMatrixWorld(true);
const ray = new THREE.Raycaster(new THREE.Vector3(0, 0, 4), new THREE.Vector3(0, 0, -1));
const hit = espaco.projetarRaio(THREE, ray, model);
near(hit.x, 0);
near(hit.y, 0);
near(hit.z, 1, .005);
const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -.5);
near(espaco.projetarRaio(THREE, ray, null, plane).z, .5);
model.visible = false;
assert.equal(espaco.projetarRaio(THREE, ray, model), null);

console.log('AulaGraph avançado: malhas fechadas, esfera, toro, NaN, cônica, discos e anéis, Riemann e raycasting verificados.');

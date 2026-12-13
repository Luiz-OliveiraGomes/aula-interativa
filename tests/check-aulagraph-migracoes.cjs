'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const THREE = require('../js/three/three.min.js');
const espaco = require('../js/aula-graph/espaco.js');
const base = path.resolve(__dirname, '..');
const graph = {
  expr: require('../js/aula-graph/expr.js'),
  espaco,
  curvasNivel: require('../js/aula-graph/curvas-nivel.js'),
  campoVetorial: require('../js/aula-graph/campo-vetorial.js'),
  riemann: require('../js/aula-graph/riemann-model.js')
};
const window = { AulaGraph: graph };
const context = vm.createContext({ window, AulaGraph: graph, AulaCoordinates: require('../js/coordinate-model.js'), document: { addEventListener() {} } });
for (const file of ['atividade-2d', 'migracoes', 'migracoes-algebra', 'migracoes-geometria', 'migracoes-calculo']) {
  vm.runInContext(fs.readFileSync(path.join(base, 'js/aula-graph', file + '.js'), 'utf8'), context, { filename: file });
}

const catalog = graph.migracao.atividades;
const tested = [];
const finite = (p, message) => assert.ok(p.every(Number.isFinite), message);
for (const [slug, activity] of Object.entries(catalog)) {
  let shapes = 0;
  const scene = {
    mostrar() {},
    adicionarSecao(...args) { return espaco.secaoImplicita(THREE, ...args); }
  };
  const draw = {
    cena: scene, put: x => x,
    curva2(x, y, t) { finite([x(t[0]), y(t[0])], slug); shapes++; },
    funcao2(f) { assert.equal(typeof f(0.217), 'number'); shapes++; },
    segmento2(a, b) { finite([...a, ...b], slug); shapes++; },
    linhas2(data) { assert.ok(data.every(l => l.every(p => p.every(Number.isFinite))), slug); shapes++; },
    vetor2(a, b) { finite([...a, ...b], slug); shapes++; },
    campo2(F) { finite(F(0.37, 0.41), slug); shapes++; },
    niveis2(f, niveis) { assert.equal(typeof f(0.37, 0.41), 'number'); assert.ok(niveis.length, slug); shapes++; },
    ponto2(p) { finite(p, slug); shapes++; },
    curva3(f, t, cor, options) { assert.ok(espaco.curva(THREE, f, t, { cor, ...options }).geometry.attributes.position.count > 0, slug); shapes++; },
    param(f, u, v, o) { assert.ok(espaco.malhaParametrica(f, u, v, o?.n ?? 12, o?.n ?? 12).indices.length, slug); shapes++; },
    superficie(f, x, y, o) { this.param((a, b) => [a, b, f(a, b)], x, y, o); },
    implicita(f, u, o) { const mesh = espaco.malhaImplicita(f, { x: u, y: u, z: u, n: 24, ...o }); assert.ok(mesh.indices.length, slug); shapes++; return mesh; },
    vetor3(a, b, cor) { espaco.vetor(THREE, a, b.map((v, i) => v - a[i]), cor); shapes++; },
    ponto3(p, o) { espaco.marcador(THREE, p, o); shapes++; },
    plano(o, u, v, opt) { espaco.plano(THREE, o, u, v, opt); shapes++; }
  };

  const fields = Object.fromEntries(activity.campos.map(c => [c.id, { value: c.value ?? c.opcoes[0][0] }]));
  const sample = () => Object.fromEntries(Object.entries(fields).map(([id, field]) => [id, field.value]));
  const defaults = sample();
  function verify() {
    const values = sample();
    const result = activity.desenhar(draw, values);
    assert.equal(typeof result, 'string', slug);
    assert.ok(result.length > 7, slug);
    if (activity.dimensao !== 'nenhuma') assert.ok(shapes > 0, slug);
  }
  verify();
  for (const field of activity.campos.filter(c => c.tipo === 'select')) {
    for (const [value] of field.opcoes.slice(1)) {
      Object.entries(defaults).forEach(([id, valor]) => { fields[id].value = valor; });
      fields[field.id].value = value;
      activity.aoEditar?.(field.id, fields);
      verify();
    }
  }
  const page = fs.readFileSync(path.join(base, slug, 'index.html'), 'utf8');
  assert.ok(page.includes('data-aula-migracao="' + slug + '"'), slug);
  assert.ok(!/src="[^"]*(?:deployggb|geogebra-local)/i.test(page), slug);
  tested.push(slug);
}
assert.equal(tested.length, 24);
for (const slug of ['integral-dupla', 'integral-tripla']) {
  const page = fs.readFileSync(path.join(base, slug, 'index.html'), 'utf8');
  assert.ok(/multiple-integrals-aulagraph\.js/.test(page));
  assert.ok(!/src="[^"]*(?:deployggb|geogebra-local)/i.test(page));
}
console.log(tested.length + ' atividades verificadas com entradas padrão, opções dos seletores e geometria Three.js sem WebGL.');

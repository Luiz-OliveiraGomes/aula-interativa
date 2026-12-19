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
  riemann: require('../js/aula-graph/riemann-model.js'),
  algebraLinear: require('../js/aula-graph/algebra-linear.js')
};
const window = { AulaGraph: graph, THREE };
const context = vm.createContext({ window, AulaGraph: graph, AulaCoordinates: require('../js/coordinate-model.js'), document: { addEventListener() {} } });
for (const file of ['atividade-2d', 'migracoes', 'migracoes-algebra', 'migracoes-geometria', 'migracoes-calculo']) {
  vm.runInContext(fs.readFileSync(path.join(base, 'js/aula-graph', file + '.js'), 'utf8'), context, { filename: file });
}

const catalog = graph.migracao.atividades;
const matriz = catalog.LILD;
const dependente = matriz.desenhar(null, { matriz: '1; 0; 1\n0; 1; 1\n1; 1; 2' });
assert.match(dependente, /Linearmente dependentes.*1 variável livre/);
assert.match(dependente, /Colunas com pivô: 1, 2/);
assert.match(dependente, /\[1; 0; 1\]\n\[0; 1; 1\]\n\[0; 0; 0\]/);
assert.match(dependente, /λ ≈ \(-1; -1; 1\)/);
const retangular = matriz.desenhar(null, { matriz: '1; 0\n0; 1\n1; 1' });
assert.match(retangular, /Linearmente independentes/);
assert.match(retangular, /Posto de A: 2 de 2 colunas/);
assert.doesNotMatch(retangular, /solução não nula/);
const desenhoPlano = { ponto2() {}, vetor2() {} };
const tripla = catalog['independencia-linear'].desenhar(desenhoPlano, { u: '1; 0', v: '0; 1', w: '1; 1' });
assert.match(tripla, /Vetores L\.D\..*dimensão do espaço gerado = 2/);
assert.match(tripla, /determinante abaixo considera apenas u e v/);
assert.match(tripla, /det\(u, v\) = 1/);

const tested = [];
const finite = (p, message) => assert.ok(p.every(Number.isFinite), message);
for (const [slug, activity] of Object.entries(catalog)) {
  let shapes = 0;
  const scene = {
    mostrar() {},
    atualizar() {},
    cena: { add(grupo) {
      assert.equal(grupo.children.length, 2, slug);
      grupo.children.forEach(mesh => {
        finite(mesh.geometry.attributes.position.array, slug);
        assert.equal(mesh.material.depthTest, false, slug);
      });
      shapes++;
    } },
    adicionarSecao(...args) { return espaco.secaoImplicita(THREE, ...args); }
  };
  const draw = {
    cena: scene, put: x => x,
    aoAnimar(fn) { fn(.1); },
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
  // migracoes-algebra.js usa o módulo de álgebra linear: ele precisa vir antes na página.
  const modulo = page.indexOf('/algebra-linear.js'), algebra = page.indexOf('/migracoes-algebra.js');
  assert.ok(algebra < 0 || (modulo >= 0 && modulo < algebra), slug + ': carregue algebra-linear.js antes de migracoes-algebra.js');
  tested.push(slug);
}
assert.equal(tested.length, 24);
for (const slug of ['integral-dupla', 'integral-tripla']) {
  const page = fs.readFileSync(path.join(base, slug, 'index.html'), 'utf8');
  assert.ok(/multiple-integrals-aulagraph\.js/.test(page));
  assert.ok(!/src="[^"]*(?:deployggb|geogebra-local)/i.test(page));
}
console.log(tested.length + ' atividades verificadas com entradas padrão, opções dos seletores e geometria Three.js sem WebGL.');

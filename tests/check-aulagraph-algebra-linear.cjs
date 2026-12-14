'use strict';

const assert = require('node:assert/strict');
const AL = require('../js/aula-graph/algebra-linear.js');

function near(actual, expected, tolerance = 1e-9) {
  if (Array.isArray(expected)) {
    assert.equal(actual.length, expected.length);
    expected.forEach((e, i) => near(actual[i], e, tolerance));
    return;
  }
  assert.ok(Math.abs(actual - expected) <= tolerance, `esperava ${expected}, recebeu ${actual}`);
}

// Leitura
assert.deepEqual(AL.lerMatriz('1; 2\n3; 4'), [[1, 2], [3, 4]]);
assert.deepEqual(AL.lerVetor('(1,5; −2)', 2), [1.5, -2]);
assert.throws(() => AL.lerMatriz('1; 2\n3'), /mesmo número/);
assert.throws(() => AL.lerVetor('1; 2', 3), /3 coordenadas/);

// Vetores
near(AL.produto([1, 2, 3], [4, 5, 6]), 32);
assert.deepEqual(AL.cruz([1, 0, 0], [0, 1, 0]), [0, 0, 1]);
near(AL.angulo([1, 0], [0, 2]), Math.PI / 2);
near(AL.projecao([2, 3], [1, 0]), [2, 0]);
near(AL.combinacao([2, -1], [[1, 0], [1, 1]]), [1, -1]);
assert.throws(() => AL.unidade([0, 0]));

// Produto, determinante e inversa
const A = [[2, 1], [5, 3]];
near(AL.det(A), 1);
near(AL.inversa(A).flat(), [3, -1, -5, 2]);
near(AL.multiplicar(A, AL.inversa(A)).flat(), [1, 0, 0, 1]);
near(AL.det([[0, 1, 2], [1, 0, 3], [4, -3, 8]]), -2);
near(AL.det([[1, 2], [2, 4]]), 0);
assert.throws(() => AL.inversa([[1, 2], [2, 4]]), /não é invertível/);
assert.throws(() => AL.det([[1, 2, 3]]), /quadradas/);
near(AL.multiplicar([[1, 2], [3, 4]], [1, 1]), [3, 7]);
near(AL.potencia([[1, 1], [0, 1]], 5).flat(), [1, 5, 0, 1]);

// Escalonamento, posto, núcleo e imagem
const B = [[1, 2, 3], [2, 4, 6], [1, 0, 1]];
const e = AL.escalonar(B);
assert.equal(e.posto, 2);
assert.deepEqual(e.pivos, [0, 1]);
near(e.forma.flat(), [1, 0, 1, 0, 1, 1, 0, 0, 0]);
const N = AL.nucleo(B);
assert.equal(N.length, 1);
near(AL.multiplicar(B, N[0]), [0, 0, 0]);
assert.equal(AL.imagem(B).length, 2);
assert.equal(AL.posto([[1, 2, 3], [0, 1, 1], [0, 0, 1]]), 3);
// Entradas pequenas e grandes: a tolerância é relativa.
assert.equal(AL.posto([[1e-12, 0], [0, 1e-12]]), 2);
assert.equal(AL.posto([[1e8, 2e8], [1, 2]]), 1);

// Sistemas
const unica = AL.resolver([[1, 2], [3, 4]], [5, 6]);
assert.equal(unica.tipo, 'unica');
near(unica.solucao, [-4, 4.5]);
const infinitas = AL.resolver([[1, 1, 1], [2, 2, 2]], [3, 6]);
assert.equal(infinitas.tipo, 'infinitas');
near(AL.multiplicar([[1, 1, 1]], infinitas.solucao), [3]);
assert.equal(infinitas.base.length, 2);
assert.equal(AL.resolver([[1, 1], [1, 1]], [1, 2]).tipo, 'nenhuma');

// Independência, coordenadas e Gram-Schmidt
assert.equal(AL.independentes([[1, 0], [1, 2]]), true);
assert.equal(AL.independentes([[1, 2], [2, 4]]), false);
assert.equal(AL.dimensaoGerada([[1, 0, 0], [0, 1, 0], [1, 1, 0]]), 2);
near(AL.coordenadas([3, 2], [[1, 0], [1, 1]]), [1, 2]);
const Q = AL.gramSchmidt([[1, 1, 0], [1, 0, 1], [2, 1, 1]]);
assert.equal(Q.length, 2);
near(AL.produto(Q[0], Q[1]), 0);
Q.forEach(q => near(AL.norma(q), 1));

// Autovalores
const reais = AL.autovalores2([[2, 1], [1, 2]]);
near(reais.map(z => z.re), [3, 1]);
const v3 = AL.autovetor2([[2, 1], [1, 2]], 3);
near(AL.multiplicar([[2, 1], [1, 2]], v3), AL.escala(v3, 3));
const complexos = AL.autovalores2(AL.rotacao2(Math.PI / 2));
near([complexos[0].re, Math.abs(complexos[0].im)], [0, 1]);
const S = [[4, 1, 2], [1, 3, 0], [2, 0, 5]];
const { valores, vetores } = AL.autoSimetrica(S);
near(valores.reduce((s, v) => s + v, 0), AL.traco(S), 1e-9);
near(valores.reduce((s, v) => s * v, 1), AL.det(S), 1e-8);
vetores.forEach((v, i) => near(AL.multiplicar(S, v), AL.escala(v, valores[i]), 1e-8));
assert.ok(valores[0] >= valores[1] && valores[1] >= valores[2]);
assert.throws(() => AL.autoSimetrica([[1, 2], [0, 1]]), /simétrica/);

// Transformações
near(AL.multiplicar(AL.rotacao2(Math.PI / 2), [1, 0]), [0, 1]);
near(AL.multiplicar(AL.reflexao2(0), [2, 3]), [2, -3]);
near(AL.multiplicar(AL.reflexao2(Math.PI / 2), [2, 3]), [-2, 3]);
near(AL.multiplicar(AL.cisalhamento2(1), [1, 1]), [2, 1]);
near(AL.multiplicar(AL.projecao2([1, 1]), [2, 0]), [1, 1]);
near(AL.multiplicar(AL.rotacao3('z', Math.PI / 2), [1, 0, 0]), [0, 1, 0]);
near(AL.multiplicar(AL.rotacao3('x', Math.PI / 2), [0, 1, 0]), [0, 0, 1]);
near(AL.multiplicar(AL.rotacao3('y', Math.PI / 2), [0, 0, 1]), [1, 0, 0]);
near(AL.rotacaoEixo([0, 0, 2], 0.7).flat(), AL.rotacao3('z', 0.7).flat());
// Composição: primeiro gira 90°, depois reflete no eixo x.
near(AL.multiplicar(AL.composicao(AL.rotacao2(Math.PI / 2), AL.reflexao2(0)), [1, 0]), [0, -1]);
near(AL.aplicar(AL.dilatacao2(2), [[1, 0], [0, 1]]).flat(), [2, 0, 0, 2]);

// Formatação
assert.equal(AL.vetorTexto([1.5, -2]), '(1,5; −2)');
assert.equal(AL.latex([[1, 0.5], [0, -1]]), '\\begin{pmatrix}1 & 0{,}5 \\\\ 0 & -1\\end{pmatrix}');

// Objetos de desenho chamam o contexto sem erros.
const chamadas = [];
const ctx = new Proxy({}, {
  get(alvo, nome) { if (nome in alvo) return alvo[nome]; return (...args) => chamadas.push(nome); },
  set(alvo, nome, valor) { alvo[nome] = valor; return true; }
});
const T = { px: x => 100 + 20 * x, py: y => 100 - 20 * y, vista: { x: [-5, 5], y: [-5, 5] }, W: 200, H: 200 };
for (const obj of [
  AL.desenho.vetor([0, 0], () => [1, 2], { rotulo: 'v' }),
  AL.desenho.malha([[1, 1], [0, 1]]),
  AL.desenho.malha([[1, 2], [2, 4]]),
  AL.desenho.paralelogramo([1, 0], [0, 1]),
  AL.desenho.poligono([[0, 0], [1, 0], [0, 1]], { matriz: AL.rotacao2(1) })
]) {
  assert.equal(obj.tipo, 'desenho');
  obj.desenhar(ctx, T);
}
assert.ok(chamadas.includes('stroke') && chamadas.includes('fill'));

console.log('álgebra linear: ok');

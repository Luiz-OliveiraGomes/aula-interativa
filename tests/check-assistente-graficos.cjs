const assert = require('node:assert/strict');
const { validar, preparar3d } = require('../js/assistente-graficos.js');
const { executarFerramenta } = require('../js/assistente.js');

const regiao = {
  tipo: '2d',
  titulo: 'Região entre y = x² e y = 2x',
  vista: { x: [-1, 3], y: [-1, 5] },
  camadas: [
    { tipo: 'funcao', expr: 'x^2', rotulo: 'y = x^2' },
    { tipo: 'funcao', expr: '2*x', rotulo: 'y = 2x' },
    { tipo: 'area', f: '2*x', g: 'x^2', a: 0, b: 2 },
    { tipo: 'ponto', x: 2, y: 4, rotulo: '(2, 4)' }
  ]
};
const paraboloide = {
  tipo: '3d', titulo: 'Paraboloide',
  camadas: [{ tipo: 'superficie', expr: 'x^2+y^2', x: [-2, 2], y: [-2, 2] }]
};
const receita = (...camadas) => ({ tipo: '2d', camadas });

assert.deepEqual(validar(regiao), regiao);
assert.deepEqual(validar(JSON.parse(JSON.stringify(validar(regiao)))), regiao);
assert.doesNotThrow(() => validar(receita(
  { tipo: 'tangente', f: 'x^2', x0: 1 },
  { tipo: 'parametrica', x: 'cos(t)', y: 'sin(t)', t: [0, 6.28] },
  { tipo: 'polar', r: '1+cos(t)', t: [0, 6.28] },
  { tipo: 'segmento', de: [0, 0], ate: [2, 4] },
  { tipo: 'texto', em: [2, 4], texto: 'Interseção' },
  { tipo: 'campo', x: '-y', y: 'x' },
  { tipo: 'niveis', expr: 'x^2+y^2', niveis: [1, 2, 4] },
  { tipo: 'area', f: 'x', a: 0, b: 1 }
)));
const superficie = preparar3d(validar(paraboloide));
assert.deepEqual(superficie.limites, [[-2, 2], [-2, 2], [0, 8]]);
assert.ok(superficie.camadas[0].malha.indices.length);
assert.doesNotThrow(() => preparar3d(validar({
  ...paraboloide, camadas: [
    ...paraboloide.camadas,
    { tipo: 'curva', x: 'cos(t)', y: 'sin(t)', z: 't', t: [0, 6.28] },
    { tipo: 'ponto', x: 0, y: 0, z: 0 },
    { tipo: 'vetor', origem: [0, 0, 0], componentes: [1, 2, 3] }
  ]
})));

assert.throws(() => validar({ ...regiao, camadas: new Array(9).fill(regiao.camadas[0]) }), /8 camadas/);
assert.throws(() => validar(receita({ tipo: 'funcao', expr: 'x+'.repeat(101) + '1' })), /200/);
for (const x of [NaN, Infinity, -Infinity, '2', 1e7]) {
  assert.throws(() => validar(receita({ tipo: 'ponto', x, y: 0 })), /números finitos/);
}
assert.throws(() => validar({ ...regiao, vista: { x: [3, -1] } }), /intervalo crescente/);
assert.throws(() => validar(receita({ tipo: 'area', f: 'x', a: 1, b: 0 })), /intervalo crescente/);
assert.throws(() => validar({ ...regiao, tipo: 'video' }), /2d ou 3d/);
assert.throws(() => validar(receita({ tipo: 'superficie', expr: 'x' })), /desconhecido/);
assert.throws(() => validar(receita({ tipo: 'tangente', f: '1/x', x0: 0 })), /Camada 1/);
assert.throws(() => validar(receita({ tipo: 'funcao', expr: 'y' })), /Variável desconhecida/);
for (const expr of ['constructor', 'alert(1)', '__proto__', 'x; alert(1)', 'Infinity']) {
  assert.throws(() => validar(receita({ tipo: 'funcao', expr })), /Camada 1/);
}
assert.throws(() => validar(JSON.parse('{"tipo":"2d","camadas":[{"tipo":"funcao","expr":"x","__proto__":{}}]}')), /campos previstos/);
assert.throws(() => preparar3d(validar({
  ...paraboloide, camadas: [{ ...paraboloide.camadas[0], expr: 'sqrt(-1)' }]
})), /região finita/);

(async () => {
  const validas = [];
  const extras = { grafico: r => validas.push(r) };
  const resposta = await executarFerramenta('desenhar_grafico', JSON.stringify(regiao), extras);
  assert.deepEqual(validas, [regiao]);
  assert.deepEqual(Object.keys(resposta), ['resumo']);
  assert.match(resposta.resumo, /Região em \[0, 2\]/);
  const erro = await executarFerramenta('desenhar_grafico', JSON.stringify(receita({ tipo: 'funcao', expr: 'alert(1)' })), extras);
  assert.match(erro.erro, /Camada 1/);
  assert.equal(validas.length, 1);
  console.log('assistente gráficos: ok');
})().catch(erro => { console.error(erro); process.exitCode = 1; });

// Confere que toda atividade (e o quiz) carrega o tema claro/escuro completo, dentro do <head>:
// o script que aplica data-tema antes de pintar, tema-escuro.css, tema.css e tema.js.
// Motivo: em 14/12/2026 uma regravação em massa das páginas tirou o tema de 36 delas sem ninguém notar.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const raiz = path.join(__dirname, '..');
const paginas = fs.readdirSync(raiz, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
  .map((d) => path.join(raiz, d.name, 'index.html'))
  .filter((f) => fs.existsSync(f))
  .filter((f) => /class="[^"]*\b(activity-page|quiz-page)\b/.test(fs.readFileSync(f, 'utf8')));

const exigidos = [
  ['script que aplica o tema', /localStorage\.getItem\("aula-tema"\)[\s\S]*setAttribute\("data-tema"/],
  ['tema-escuro.css', /<link[^>]+href="\/css\/tema-escuro\.css(\?[^"]*)?"/],
  ['tema.css', /<link[^>]+href="\/css\/tema\.css(\?[^"]*)?"/],
  ['tema.js', /<script[^>]+src="\/js\/tema\.js(\?[^"]*)?"/],
];

assert.ok(paginas.length >= 50, `esperava ao menos 50 atividades, achei ${paginas.length}`);
const problemas = [];
for (const f of paginas) {
  const html = fs.readFileSync(f, 'utf8');
  const fim = html.indexOf('</head>');
  const head = fim >= 0 ? html.slice(0, fim) : '';
  const nome = path.relative(raiz, f);
  if (!head) { problemas.push(`${nome}: sem </head>`); continue; }
  for (const [rotulo, re] of exigidos) if (!re.test(head)) problemas.push(`${nome}: falta ${rotulo} no <head>`);
}
for (const arq of ['css/tema-escuro.css', 'css/tema.css', 'js/tema.js']) {
  assert.ok(fs.existsSync(path.join(raiz, arq)), `arquivo ausente: ${arq}`);
}
assert.deepEqual(problemas, [], 'Páginas sem o tema completo:\n' + problemas.join('\n'));
console.log(`Tema claro/escuro: ${paginas.length} páginas com script, tema-escuro.css, tema.css e tema.js.`);

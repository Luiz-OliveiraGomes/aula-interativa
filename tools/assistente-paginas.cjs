// Mantém o Aula Assistente nas páginas de uma cópia do site.
// Uso: node tools/assistente-paginas.cjs <raiz do site> <versão do css> <versão do js>
//   1. Em todas as páginas .html/.php que já carregam o assistente, troca o ?v= de
//      /css/assistente.css e /js/assistente.js (para o navegador não usar a versão em cache).
//   2. Nas páginas de atividade (com act-legend-note ou class="...activity-page") que ainda
//      não o têm, insere o CSS antes de </head> e o script antes de </body>, com
//      data-atividade = nome da pasta. Outras páginas usam data-atividade="site" e
//      são incluídas à mão (veja docs/assistente.md, "O site inteiro").
// Ignora arquivos originais, configurações locais e pastas de dependências ou dados privados.
const fs = require('fs');
const path = require('path');
const [raiz, CSS_V, JS_V] = process.argv.slice(2);
if (!raiz || !/^[\w-]+$/.test(CSS_V || '') || !/^[\w-]+$/.test(JS_V || '')) {
  console.error('Uso: node tools/assistente-paginas.cjs <raiz> <versão do css> <versão do js>');
  process.exit(1);
}
const IGNORAR = new Set(['vendor', 'node_modules', '.git', '.claude', 'dados', 'enviados', 'config.local.php']);
const resumo = { atualizadas: 0, inseridas: [], ignoradas: [] };

function percorrer(dir, funcao) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORAR.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) percorrer(p, funcao);
    else if (/\.(html|php)$/.test(e.name) && !/original/.test(e.name)) funcao(p);
  }
}

// 1. Versões
percorrer(raiz, (arq) => {
  const h = fs.readFileSync(arq, 'utf8');
  if (!h.includes('/js/assistente.js') && !h.includes('/css/assistente.css')) return;
  const novo = h.replace(/\/css\/assistente\.css\?v=[\w-]+/g, '/css/assistente.css?v=' + CSS_V)
    .replace(/\/js\/assistente\.js\?v=[\w-]+/g, '/js/assistente.js?v=' + JS_V);
  if (novo !== h) { fs.writeFileSync(arq, novo); resumo.atualizadas++; }
});

// 2. Atividades sem o assistente
for (const nome of fs.readdirSync(raiz)) {
  if (IGNORAR.has(nome)) continue;
  const arq = path.join(raiz, nome, 'index.html');
  if (!fs.existsSync(arq)) continue;
  let h = fs.readFileSync(arq, 'utf8');
  if (!/act-legend-note|class="[^"]*activity-page/.test(h) || h.includes('/js/assistente.js')) continue;
  const nHead = h.split('</head>').length - 1;
  const nBody = h.split('</body>').length - 1;
  if (nHead !== 1 || nBody !== 1) { resumo.ignoradas.push(`${nome} (head=${nHead}, body=${nBody})`); continue; }
  const attr = nome.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  h = h.replace('</head>', `<link rel="stylesheet" href="/css/assistente.css?v=${CSS_V}">\n</head>`)
    .replace('</body>', `<script src="/js/assistente.js?v=${JS_V}" data-atividade="${attr}" data-modo="flutuante" defer></script>\n</body>`);
  fs.writeFileSync(arq, h);
  resumo.inseridas.push(nome);
}
console.log(`versões atualizadas em ${resumo.atualizadas} páginas; inserido em: ${resumo.inseridas.join(', ') || 'nenhuma'}; ignoradas: ${resumo.ignoradas.join('; ') || 'nenhuma'}`);

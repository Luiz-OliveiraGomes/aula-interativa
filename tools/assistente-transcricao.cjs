// Converte transcrições em Markdown (assistente/materiais/fontes/<pasta>/*.md) em materiais do
// assistente (assistente/materiais/<id>.json).
// Uso: node tools/assistente-transcricao.cjs [pasta das fontes]   (padrão: assistente/materiais/fontes/c3)
//
// Formato de cada .md:
//   ---
//   id: c3-lista-unidade-2
//   titulo: Lista da Unidade 2 de Cálculo III, resolvida
//   disciplina: Cálculo III
//   origem: ...
//   selo: lista resolvida, transcrição não revisada
//   ---
//   (texto livre antes do primeiro item é ignorado)
//   ## c3-lu2-6-1 | exercicio | Título do item
//   Páginas: 1-2
//   Enunciado:
//   ... (várias linhas)
//   Resolução:
//   ... (várias linhas)
//   Palavras: termos extras para a busca
//
// Sem "Enunciado:", o enunciado é o próprio título e todo o corpo vira a resolução.
// Tipos: explicacao, exercicio, dica. O LaTeX fica como no Markdown (\( \), \[ \]).
'use strict';
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(__dirname, '..');
const pasta = path.resolve(process.argv[2] || path.join(raiz, 'assistente', 'materiais', 'fontes', 'c3'));
const destino = path.join(raiz, 'assistente', 'materiais');
const TIPOS = new Set(['explicacao', 'exercicio', 'dica']);

function converter(texto, arquivo) {
  texto = texto.replace(/\r/g, '');
  const m = /^---\n([\s\S]*?)\n---\n/.exec(texto);
  if (!m) throw new Error(`${arquivo}: falta o cabeçalho entre ---`);
  const meta = {};
  for (const linha of m[1].split('\n')) {
    const p = /^(\w+):\s*(.*)$/.exec(linha);
    if (p) meta[p[1]] = p[2].trim();
  }
  for (const campo of ['id', 'titulo', 'origem']) if (!meta[campo]) throw new Error(`${arquivo}: falta "${campo}" no cabeçalho`);
  if (!/^[a-z0-9-]+$/.test(meta.id)) throw new Error(`${arquivo}: id inválido`);
  const corpo = texto.slice(m[0].length);
  const blocos = corpo.split(/^## /m).slice(1);
  const itens = blocos.map((bloco) => {
    const [cab, ...linhas] = bloco.split('\n');
    const partes = cab.split('|').map((s) => s.trim());
    if (partes.length < 3) throw new Error(`${arquivo}: cabeçalho de item sem "id | tipo | título": ${cab}`);
    const [id, tipo, ...resto] = partes;
    const titulo = resto.join(' | ');
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`${arquivo}: id de item inválido: ${id}`);
    if (!TIPOS.has(tipo)) throw new Error(`${arquivo}: tipo inválido em ${id}: ${tipo}`);
    const secoes = { paginas: [], enunciado: [], resolucao: [], palavras: [] };
    let atual = 'resolucao', temEnunciado = false;
    for (const linha of linhas) {
      const s = /^(Páginas|Enunciado|Resolução|Palavras):\s*(.*)$/.exec(linha);
      if (s) {
        atual = { 'Páginas': 'paginas', 'Enunciado': 'enunciado', 'Resolução': 'resolucao', 'Palavras': 'palavras' }[s[1]];
        if (atual === 'enunciado') temEnunciado = true;
        if (s[2]) secoes[atual].push(s[2]);
        continue;
      }
      secoes[atual].push(linha);
    }
    const junta = (l) => l.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    const item = {
      id, tipo, assunto: meta.assunto || meta.titulo, titulo,
      enunciado: temEnunciado ? junta(secoes.enunciado) : titulo,
      resolucao: junta(secoes.resolucao),
      palavras: junta(secoes.palavras),
      revisado: false,
    };
    const paginas = junta(secoes.paginas);
    if (paginas) item.paginas = paginas;
    if (!item.resolucao) throw new Error(`${arquivo}: item ${id} sem resolução`);
    // LaTeX equilibrado ajuda a pegar erros de transcrição.
    const t = item.enunciado + item.resolucao;
    if ((t.match(/\\\(/g) || []).length !== (t.match(/\\\)/g) || []).length) throw new Error(`${arquivo}: \\( \\) desequilibrado em ${id}`);
    if ((t.match(/\\\[/g) || []).length !== (t.match(/\\\]/g) || []).length) throw new Error(`${arquivo}: \\[ \\] desequilibrado em ${id}`);
    return item;
  });
  if (!itens.length) throw new Error(`${arquivo}: nenhum item (## id | tipo | título)`);
  const saida = { id: meta.id, titulo: meta.titulo, disciplina: meta.disciplina || '', origem: meta.origem,
    selo: meta.selo || 'transcrição não revisada', aviso: meta.aviso || 'Transcrição para o assistente. Revisar antes de marcar como revisado.', itens };
  if (meta.url) saida.url = meta.url;
  return saida;
}

const ids = new Set();
let total = 0;
for (const nome of fs.readdirSync(pasta).filter((n) => n.endsWith('.md')).sort()) {
  const material = converter(fs.readFileSync(path.join(pasta, nome), 'utf8'), nome);
  for (const item of material.itens) {
    if (ids.has(item.id)) throw new Error(`${nome}: id repetido ${item.id}`);
    ids.add(item.id);
  }
  fs.writeFileSync(path.join(destino, material.id + '.json'), JSON.stringify(material, null, 2) + '\n');
  total += material.itens.length;
  console.log(`${nome} -> ${material.id}.json (${material.itens.length} itens)`);
}
console.log(`${total} itens no total`);

// A conversa do Aula Assistente do professor continua entre as páginas do painel (js/assistente.js):
// o que é guardado na aba, sem imagens, com limite de tamanho e só para o mesmo login.
'use strict';
const assert = require('assert');
const A = require('../js/assistente.js');

const imagem = 'data:image/jpeg;base64,' + 'A'.repeat(5000);
const conversa = {
  historico: [
    { role: 'user', content: [{ type: 'text', text: 'Como crio uma turma?' }, { type: 'image_url', image_url: { url: imagem } }] },
    { role: 'assistant', content: 'Abra Turmas e progresso dos alunos e use Criar turma.' },
  ],
  registros: [
    { papel: 'aluno', texto: 'Como crio uma turma?', imagens: [imagem] },
    { papel: 'assistente', resposta: { dados: { mensagem: { content: 'Abra Turmas…' }, fontes: [] }, notas: [], receitas: [] }, fontes: {} },
  ],
  aberto: true,
  rascunho: 'e depois?',
};

// Marca do login: muda com o token da sessão e não guarda o token em si.
const csrf = 'f3a9c1d2e4b5a6978877665544332211';
const marca = A.marcaDaSessao(csrf);
assert.strictEqual(typeof marca, 'string');
assert.ok(marca.length >= 6 && !marca.includes(csrf) && !csrf.includes(marca), 'a marca não revela o token');
assert.notStrictEqual(A.marcaDaSessao(csrf + 'x'), marca, 'outro login, outra marca');
assert.strictEqual(A.marcaDaSessao(csrf), marca, 'mesmo login, mesma marca');

// O que vai para a aba: sem as imagens anexadas (pesam e não precisam voltar).
const guardado = A.conversaParaGuardar(conversa, marca, 200000);
const texto = JSON.stringify(guardado);
assert.ok(!texto.includes('base64'), 'imagens anexadas ficam de fora');
assert.strictEqual(guardado.historico[0].content, 'Como crio uma turma? (1 imagem anexada)');
assert.deepStrictEqual(guardado.registros[0].imagens, []);
assert.strictEqual(guardado.registros[0].texto, 'Como crio uma turma? (1 imagem anexada)');
assert.strictEqual(guardado.aberto, true);
assert.strictEqual(guardado.rascunho, 'e depois?');
assert.strictEqual(conversa.registros[0].imagens.length, 1, 'a conversa na tela não perde as imagens');

// Volta igual, só para o mesmo login.
const lido = A.conversaGuardada(texto, marca);
assert.ok(lido, 'conversa guardada volta');
assert.strictEqual(lido.historico[1].content, 'Abra Turmas e progresso dos alunos e use Criar turma.');
assert.strictEqual(lido.registros.length, 2);
assert.strictEqual(A.conversaGuardada(texto, A.marcaDaSessao('outro-login')), null, 'outro professor não vê a conversa');
assert.strictEqual(A.conversaGuardada('{quebrado', marca), null, 'dado corrompido é ignorado');
assert.strictEqual(A.conversaGuardada(null, marca), null);
assert.strictEqual(A.conversaGuardada(JSON.stringify({ versao: 1, marca, historico: 'x', registros: [] }), marca), null, 'formato errado é ignorado');

// Limite de tamanho: as perguntas mais antigas saem primeiro, inteiras (pergunta e resposta juntas).
const longa = { historico: [], registros: [], aberto: false, rascunho: '' };
for (let i = 0; i < 30; i++) {
  longa.historico.push({ role: 'user', content: 'pergunta ' + i },
    { role: 'assistant', content: null, tool_calls: [{ id: 'c' + i, function: { name: 'buscar_acervo', arguments: '{}' } }] },
    { role: 'tool', tool_call_id: 'c' + i, content: 'x'.repeat(400) },
    { role: 'assistant', content: 'resposta ' + i });
  longa.registros.push({ papel: 'aluno', texto: 'pergunta ' + i, imagens: [] },
    { papel: 'assistente', resposta: { dados: { mensagem: { content: 'resposta ' + i } }, notas: [], receitas: [] }, fontes: {} });
}
const curta = A.conversaParaGuardar(longa, marca, 8000);
assert.ok(JSON.stringify(curta).length <= 8000, 'cabe no limite');
assert.strictEqual(curta.historico[0].role, 'user', 'começa numa pergunta');
assert.strictEqual(curta.registros[0].papel, 'aluno');
assert.strictEqual(curta.historico[curta.historico.length - 1].content, 'resposta 29', 'a última resposta fica');
assert.strictEqual(curta.registros[0].texto, curta.historico[0].content, 'tela e histórico começam na mesma pergunta');
const chamadas = new Set(curta.historico.filter(m => m.tool_calls).flatMap(m => m.tool_calls.map(c => c.id)));
assert.ok(curta.historico.filter(m => m.role === 'tool').every(m => chamadas.has(m.tool_call_id)), 'nenhuma resposta de ferramenta fica sem a chamada');

console.log('assistente-conversa: ok');

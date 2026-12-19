// Partes puras da "✦ Arte do Aula Assistente" (js/professor-arte.js): amostra do PDF inteiro e cores de fundo.
// O desenho no canvas é conferido no navegador; aqui não há rede nem chamada ao modelo.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const arte = await import(path.join(__dirname, '..', 'js', 'professor-arte.js').replace(/\\/g, '/').replace(/^([A-Za-z]):/, 'file:///$1:'));
  let ok = 0;
  const confere = (cond, nome) => { assert.ok(cond, nome); ok++; };

  // Texto curto: vai inteiro, com as marcas de página.
  const curto = arte.amostraDoPdf([{ numero: 1, texto: 'Integrais  triplas' }, { numero: 2, texto: '' }, { numero: 3, texto: 'Jacobiano\n esférico' }]);
  confere(curto === '[p. 1] Integrais triplas\n[p. 3] Jacobiano esférico', 'texto curto vai inteiro, sem páginas vazias');

  // PDF longo: todas as páginas aparecem, dentro do limite.
  const paginas = Array.from({ length: 120 }, (_, i) => ({ numero: i + 1, texto: `Assunto da página ${i + 1}. ` + 'x'.repeat(2000) }));
  const longa = arte.amostraDoPdf(paginas, 24000);
  confere(longa.length <= 24000, 'amostra respeita o limite de 24 mil caracteres');
  confere(longa.includes('[p. 1] Assunto da página 1.') && longa.includes('[p. 60] Assunto da página 60.') && longa.includes('[p. 120] Assunto da página 120.'),
    'começo, meio e fim do PDF entram na amostra');

  // Páginas curtas ficam inteiras e a sobra vai para as longas.
  const misto = arte.amostraDoPdf([{ numero: 1, texto: 'Sumário curto' }, { numero: 2, texto: 'a'.repeat(5000) }, { numero: 3, texto: 'b'.repeat(5000) }], 1000);
  confere(misto.includes('[p. 1] Sumário curto') && misto.length <= 1000 && misto.length > 900, 'página curta inteira; a sobra é repartida');
  confere(arte.amostraDoPdf([]) === '' && arte.amostraDoPdf([{ numero: 1, texto: '   ' }]) === '', 'PDF sem texto dá amostra vazia');

  // Cores: o texto branco precisa de contraste.
  confere(arte.corParaFundo('#2a0f3d') === '#2a0f3d', 'cor escura fica como está');
  const clara = arte.corParaFundo('#f0e68c');
  confere(arte.luminancia(clara) <= 0.09 && /^#[0-9a-f]{6}$/.test(clara), 'cor clara é escurecida até o texto branco ficar legível');
  confere(arte.corParaFundo('red') === '#2a0f3d' && arte.corParaFundo(undefined) === '#2a0f3d', 'cor inválida vira o roxo do site');

  // Cor escolhida pelo professor: o degradê sai dela, escuro o bastante para o texto branco.
  const verde = arte.coresDaCor('#22c55e');
  confere(verde.length === 2 && verde.every(c => /^#[0-9a-f]{6}$/.test(c) && arte.luminancia(c) <= 0.09), 'degradê a partir da cor do professor, legível');
  confere(arte.luminancia(verde[0]) < arte.luminancia(verde[1]), 'degradê vai do tom mais escuro ao mais claro da mesma cor');
  const [, g1] = arte.coresDaCor('#22c55e').map(c => parseInt(c.slice(1), 16));
  confere(((g1 >> 8) & 255) > ((g1 >> 16) & 255) && ((g1 >> 8) & 255) > (g1 & 255), 'o verde continua verde depois de escurecer');
  confere(JSON.stringify(arte.coresDaCor('roxo')) === JSON.stringify(arte.coresDaCor('#8117cb')), 'cor inválida vira o roxo do site');

  // A lista de motivos do navegador é a mesma do servidor.
  const php = fs.readFileSync(path.join(__dirname, '..', 'professor', 'sugerir.php'), 'utf8');
  const bloco = php.match(/const PROF_ARTE_MOTIVOS = \[([\s\S]*?)\];/)[1];
  const doServidor = [...bloco.matchAll(/'([a-z_]+)' =>/g)].map(m => m[1]);
  confere(JSON.stringify(doServidor) === JSON.stringify(arte.MOTIVOS), 'motivos do navegador iguais aos do servidor');
  const limite = Number(php.match(/const PROF_ARTE_TEXTO = (\d+)/)[1]);
  confere(limite === arte.LIMITE_TEXTO, 'limite de texto igual ao do servidor');

  // Cada motivo tem um desenho.
  const js = fs.readFileSync(path.join(__dirname, '..', 'js', 'professor-arte.js'), 'utf8');
  confere(arte.MOTIVOS.every(m => new RegExp(`\\n  ${m}\\(g, r, x, y, w, h\\)`).test(js)), 'todo motivo da lista tem função de desenho');

  console.log(`arte: ${ok} ok, 0 falhas`);
})().catch(e => { console.error('FALHOU:', e.message); process.exit(1); });

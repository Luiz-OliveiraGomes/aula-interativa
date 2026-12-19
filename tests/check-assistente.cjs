// Ferramentas de conta e formatação do painel do assistente (js/assistente.js).
'use strict';
const assert = require('assert');
const { existsSync } = require('node:fs');
const { join } = require('node:path');
const caminhos = ['expr.js', 'migracao/expr.js', 'fase2/expr.js'];
const expr = caminhos
  .map(caminho => join(__dirname, '../js/aula-graph', caminho))
  .filter(caminho => existsSync(caminho))
  .map(caminho => require(caminho))
  .find(api => ['ler', 'derivar', 'compilar', 'paraTexto'].every(nome => typeof api[nome] === 'function'));
assert.ok(expr, 'Uma cópia válida do interpretador da AulaGraph está disponível');
globalThis.AulaGraph = { expr };
const A = require('../js/assistente.js');

(async () => {
  let r = await A.executarFerramenta('derivar', JSON.stringify({ expressao: 'x^3 - 3x' }));
  assert.ok(!r.erro, r.erro);
  const d = AulaGraph.expr.compilar(AulaGraph.expr.ler(r.derivada), ['x']);
  assert.ok(Math.abs(d(2) - 9) < 1e-12, 'derivada de x^3 - 3x em 2 vale 9: ' + r.derivada);

  r = await A.executarFerramenta('derivar', { expressao: 'sen(x^2)' });
  const d2 = AulaGraph.expr.compilar(AulaGraph.expr.ler(r.derivada), ['x']);
  assert.ok(Math.abs(d2(1.3) - Math.cos(1.69) * 2.6) < 1e-12, 'regra da cadeia: ' + r.derivada);

  r = await A.executarFerramenta('avaliar', { expressao: 'sqrt(x)', x: 4.1 });
  assert.ok(Math.abs(r.valor - Math.sqrt(4.1)) < 1e-10);
  r = await A.executarFerramenta('avaliar', { expressao: 'ln(x)', x: -1 });
  assert.strictEqual(r.valor, null);
  assert.ok(r.observacao);

  r = await A.executarFerramenta('avaliar', { expressao: 'x^', x: 1 });
  assert.ok(r.erro, 'expressão incompleta vira erro, não exceção');
  r = await A.executarFerramenta('apagar_tudo', {});
  assert.ok(/desconhecida/.test(r.erro), 'ferramenta desconhecida é recusada');
  r = await A.executarFerramenta('derivar', '{quebrado');
  assert.ok(r.erro);

  // Séries: harmônica alternada (Leibniz), condicional; soma -> ln 2.
  r = await A.executarFerramenta('analisar_serie', { termo: '(-1)^(n+1)/n' });
  assert.ok(!r.erro, r.erro);
  assert.strictEqual(r.sinais_alternam, true);
  assert.strictEqual(r.modulo_decresce_a_partir_de_n, 1);
  const ultH = r.somas_parciais[r.somas_parciais.length - 1];
  assert.ok(Math.abs(ultH.soma_parcial - Math.LN2) < 1e-3, 'soma perto de ln 2: ' + ultH.soma_parcial);
  assert.ok(ultH.soma_dos_modulos > 8, 'soma dos módulos cresce (harmônica)');
  assert.ok(r.erro_maximo_da_ultima_soma > 0 && r.erro_maximo_da_ultima_soma < 1e-3);
  // Fatorial: (-1)^n 2^n/n!, soma e^-2 - 1; razão 2/(n+1) -> 0.
  r = await A.executarFerramenta('analisar_serie', { termo: '(-1)^n * 2^n/n!' });
  assert.ok(!r.erro, r.erro);
  assert.ok(/n!/.test(r.termo), 'fatorial volta legível: ' + r.termo);
  assert.ok(Math.abs(r.somas_parciais[r.somas_parciais.length - 1].soma_parcial - (Math.exp(-2) - 1)) < 1e-6);
  assert.ok(r.razao_dos_modulos[0].razao < 0.2, 'razão pequena: ' + JSON.stringify(r.razao_dos_modulos));
  assert.ok(r.calculado_ate_n <= 170 && /fatorial/.test(r.motivo_do_fim));
  // (2n)! com parênteses, índice k e início 0.
  r = await A.executarFerramenta('analisar_serie', { termo: '(-1)^k/(2k)!', inicio: 0 });
  assert.ok(!r.erro, r.erro);
  assert.ok(Math.abs(r.somas_parciais[r.somas_parciais.length - 1].soma_parcial - Math.cos(1)) < 1e-9, 'soma = cos 1');
  assert.strictEqual(r.primeiros_termos[0].a_n, 1);
  // 2n! é 2·n!, não (2n)!.
  r = await A.executarFerramenta('analisar_serie', { termo: '1/(2n!)', inicio: 1 });
  assert.strictEqual(r.primeiros_termos[2].a_n, +(1 / 12).toPrecision(6));
  // Erros claros.
  r = await A.executarFerramenta('analisar_serie', { termo: '1/n' , inicio: 0 });
  assert.ok(/não está definido em n = 0/.test(r.erro), r.erro);
  r = await A.executarFerramenta('analisar_serie', { termo: 'x/n' });
  assert.ok(/desconhecida/.test(r.erro), r.erro);
  // Termo que não tende a zero: sinais alternam, mas não decresce.
  r = await A.executarFerramenta('analisar_serie', { termo: '(-1)^n * n/(n+1)' });
  assert.strictEqual(r.modulo_decresce_a_partir_de_n, null);
  assert.ok(r.modulo_do_termo[r.modulo_do_termo.length - 1].valor > 0.99);

  let buscou = null;
  r = await A.executarFerramenta('buscar_acervo', { consulta: 'tangente' }, { buscar: (q) => { buscou = q; return Promise.resolve({ trechos: [1] }); } });
  assert.strictEqual(buscou, 'tangente');
  assert.deepStrictEqual(r, { trechos: [1] });

  // Formatação: escapa HTML, liga só citações conhecidas e mantém LaTeX.
  const html = A.formatar('Veja [reta-tangente] e [inventado].\n\n- um **dois**\n- <b>três</b>\n\n\\(f\'(a)\\)', ['reta-tangente']);
  assert.ok(html.includes('data-fonte="reta-tangente"') && !html.includes('[reta-tangente]'), 'citação única some do texto');
  const duas = A.formatar('A [pagina] e B [reta-normal] e de novo [pagina].', ['pagina', 'reta-normal']);
  assert.ok(/A<sup><a[^>]*>1<\/a><\/sup> e B<sup><a[^>]*>2<\/a><\/sup>/.test(duas), 'citações numeradas pela ordem: ' + duas);
  assert.ok(html.includes('[inventado]') && !html.includes('data-fonte="inventado"'));
  assert.ok(html.includes('<ul><li>um <strong>dois</strong></li><li>&lt;b&gt;três&lt;/b&gt;</li></ul>'));
  assert.ok(html.includes("\\(f&#39;(a)\\)"));
  assert.ok(!/<script/i.test(A.formatar('<script>alert(1)</script>', [])));
  assert.ok(A.formatar('*Observação: nota.*', []).includes('<em>Observação: nota.</em>'));
  // Fórmulas: intactas, mesmo com * e quebras de linha; $ $ vira \( \); dinheiro não.
  const f1 = A.formatar('Veja \\(a*b*c\\) e\n\\[\n\\sum_{n=1}^{\\infty} \\frac{1}{n^2}\n\\]', []);
  assert.ok(f1.includes('\\(a*b*c\\)') && !f1.includes('<em>'), 'asterisco dentro da fórmula');
  assert.ok(f1.includes('\\[ \\sum_{n=1}^{\\infty} \\frac{1}{n^2} \\]'), 'fórmula em bloco numa linha só: ' + f1);
  assert.ok(A.formatar('Se $x^2 < 1$ então $$\\ln 2$$.', []).includes('\\(x^2 &lt; 1\\)'));
  assert.ok(A.formatar('Se $x^2 < 1$ então $$\\ln 2$$.', []).includes('\\[\\ln 2.\\]'));
  assert.ok(!A.formatar('Custa R$ 10 e R$ 20.', []).includes('\\('), 'dinheiro não vira fórmula');
  // Links: só caminhos do próprio site.
  assert.ok(A.formatar('Veja [Derivada](/calc1-derivada/).', []).includes('<a href="/calc1-derivada/" class="assistente-link">Derivada</a>'));
  for (const ruim of ['[x](https://mal.example/)', '[x](//mal.example/)', '[x](javascript:alert(1))']) {
    assert.ok(!/<a href/.test(A.formatar(ruim, [])), 'link recusado: ' + ruim);
  }
  // Aspas já chegam escapadas: ficam dentro do href como &quot; e não criam atributos.
  assert.ok(!/"onmouseover=/.test(A.formatar('[x](/a"onmouseover="b)', [])));
  assert.ok(A.formatar('\\(a*b*c\\) e 2*3*4', []).indexOf('<em>') < 0, 'asteriscos de produto não viram itálico');

  // Estado da página: rótulos, placeholder como valor em uso, matriz em textarea, painel excluído.
  const campo = (props) => ramo('INPUT', props);
  function ramo(tagName, props) {
    return Object.assign({ tagName, type: 'text', value: '', placeholder: '', labels: [], getAttribute: () => null,
      closest: () => null, getClientRects: () => [{}] }, props);
  }
  const painel = { contains: (el) => el.doPainel === true };
  const rotulo = (texto) => ({ querySelector: () => null, cloneNode: () => ({ querySelectorAll: () => [], textContent: texto, ownerDocument: null }) });
  const etiquetaCorte = { ...rotulo('Posição do corte:'), querySelector: () => ({ tagName: 'OUTPUT' }) };
  const grupo = { getAttribute: () => 'Tipo da região' };
  const conteudo = { querySelectorAll: () => [
    campo({ labels: [rotulo('f(x) =')], placeholder: 'x^2' }),
    campo({ tagName: 'TEXTAREA', type: 'textarea', labels: [rotulo('Matriz')], value: '1; 2\n 0; 1 ' }),
    campo({ type: 'range', labels: [rotulo('a')], value: '3' }),
    campo({ type: 'range', labels: [etiquetaCorte], value: '50' }),
    ramo('OUTPUT', { ...rotulo('y = 1'), closest: (q) => q === 'label' ? etiquetaCorte : null }),
    ramo('BUTTON', { ...rotulo('Tipo II · dx dy'), type: 'button', getAttribute: (q) => q === 'aria-pressed' ? 'true' : null,
      closest: (q) => q.includes('tablist') ? grupo : null }),
    campo({ value: 'antigo', disabled: true, labels: [rotulo('Valor desativado')] }),
    campo({ value: 'valor de outro modo', getClientRects: () => [], labels: [rotulo('Oculto pelo estilo')] }),
    campo({ type: 'checkbox', labels: [rotulo('Mostrar normal')], checked: true }),
    campo({ tagName: 'TEXTAREA', type: 'textarea', value: 'pergunta', doPainel: true, labels: [rotulo('Sua pergunta')] })
  ] };
  const esperado = [
    { rotulo: 'Tipo da região', valor: 'Tipo II · dx dy' },
    { rotulo: 'f(x) =', valor: 'x^2' },
    { rotulo: 'Matriz', valor: 'linha 1: 1; 2 | linha 2: 0; 1' },
    { rotulo: 'a', valor: '3' },
    { rotulo: 'Posição do corte', valor: 'y = 1' },
    { rotulo: 'Mostrar normal', valor: 'marcado' }
  ];
  assert.deepStrictEqual(A.estadoDaPagina({ querySelector: s => s === 'main' ? conteudo : null }, painel), esperado);
  assert.deepStrictEqual(A.estadoDaPagina({ querySelector: s => s === 'body.activity-page > .container' ? conteudo : null }, painel), esperado);

  console.log('assistente: ok');
})().catch((e) => { console.error(e); process.exit(1); });

/* Aula Assistente: assistente de estudo (protótipo).
 * Painel de perguntas ligado a /assistente/api.php. O servidor guarda a chave, busca no acervo
 * da atividade e chama o modelo. Quando o modelo pede uma ferramenta de conta, este arquivo a
 * executa com o interpretador da AulaGraph e devolve o resultado ao modelo.
 * Uso: <script src="/js/assistente.js" data-atividade="calc1-derivada" defer></script>
 */
(function (raiz, fabrica) {
  var m = fabrica(raiz);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else raiz.AulaAssistente = m;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (raiz) {
  'use strict';
  var MAX_RODADAS = 5;

  // Versões antigas da AulaGraph expõem só expr.compile; o assistente precisa da API completa.
  function apiCompleta(e) { return !!(e && e.ler && e.derivar && e.compilar && e.paraTexto); }
  function expr() {
    var e = [raiz.AulaExpr, raiz.AulaGraph && raiz.AulaGraph.expr].filter(apiCompleta)[0];
    if (!e) throw new Error('O interpretador de expressões da AulaGraph não foi carregado.');
    return e;
  }

  function numeroTexto(v) {
    if (!isFinite(v)) return String(v);
    return String(+v.toPrecision(10));
  }

  // O interpretador da AulaGraph é carregado sob demanda nas páginas que não o têm
  // (página inicial, materiais...).
  // As cópias do site guardam o interpretador completo em lugares diferentes; tenta em ordem.
  var CAMINHOS_EXPR = ['/js/aula-graph/expr.js', '/js/aula-graph/migracao/expr.js', '/js/aula-graph/fase2/expr.js'];
  var carregandoExpr = null;
  function temExpr() { return apiCompleta(raiz.AulaExpr) || apiCompleta(raiz.AulaGraph && raiz.AulaGraph.expr); }
  function garantirExpr() {
    if (temExpr()) return Promise.resolve();
    var doc = raiz.document;
    if (!doc || !doc.head) return Promise.resolve(); // expr() dará o erro claro
    if (!carregandoExpr) {
      carregandoExpr = CAMINHOS_EXPR.reduce(function (anterior, caminho) {
        return anterior.then(function () {
          if (temExpr()) return;
          return new Promise(function (ok) {
            var s = doc.createElement('script');
            s.src = caminho;
            s.onload = s.onerror = function () { ok(); };
            doc.head.appendChild(s);
          });
        });
      }, Promise.resolve()).then(function () { if (!temExpr()) carregandoExpr = null; });
    }
    return carregandoExpr;
  }

  // ---------- Séries ----------

  function fatorial(k) {
    if (!(k >= 0) || Math.abs(k - Math.round(k)) > 1e-9) return NaN;
    if (k > 170) return Infinity;
    var r = 1;
    for (var i = 2; i <= Math.round(k); i++) r *= i;
    return r;
  }

  // Troca cada fatorial (n!, 3!, (2n+1)!) por uma variável auxiliar, que o interpretador não tem.
  // Aceita k como índice quando não houver n.
  function prepararTermo(texto) {
    var s = String(texto || '').trim();
    if (!s) throw new Error('Informe o termo geral a_n.');
    if (s.length > 200) throw new Error('Termo longo demais.');
    if (!/(^|[^a-z])n([^a-z]|$)/i.test(s) && /(^|[^a-z])k([^a-z]|$)/i.test(s)) s = s.replace(/(^|[^a-z])k(?=[^a-z]|$)/gi, '$1n');
    var dentro = [], i;
    while ((i = s.indexOf('!')) >= 0) {
      var ini = i - 1;
      if (s[ini] === ')') {
        for (var nivel = 0; ini >= 0; ini--) {
          if (s[ini] === ')') nivel++;
          else if (s[ini] === '(' && --nivel === 0) break;
        }
        if (ini < 0) throw new Error('Confira os parênteses do fatorial.');
      } else {
        var classe = /[0-9]/.test(s[ini]) ? /[0-9]/ : /[a-z]/i;
        while (ini >= 0 && classe.test(s[ini])) ini--;
        ini++;
        if (ini >= i) throw new Error('Escreva o fatorial como n! ou (expressão)!.');
      }
      dentro.push(s.slice(ini, i));
      s = s.slice(0, ini) + ' fatorialaux' + (dentro.length - 1) + ' ' + s.slice(i + 1);
    }
    return { texto: s, fatoriais: dentro };
  }

  function analisarSerie(args) {
    var E = expr();
    var inicio = args.inicio === undefined || args.inicio === null || args.inicio === '' ? 1 : Number(args.inicio);
    if (!Number.isInteger(inicio) || inicio < 0 || inicio > 1000) throw new Error('O índice inicial precisa ser um inteiro entre 0 e 1000.');
    var prep = prepararTermo(args.termo);
    var nomes = prep.fatoriais.map(function (d, k) { return 'fatorialaux' + k; });
    var arvore = E.ler(prep.texto);
    var f = E.compilar(arvore, ['n'].concat(nomes));
    var internos = prep.fatoriais.map(function (d) { return E.compilar(d, ['n']); });
    var legivel = E.paraTexto(arvore).replace(/fatorialaux(\d+)/g, function (t, k) {
      var d = prep.fatoriais[+k];
      return /^[a-z0-9]+$/i.test(d) ? d + '!' : '(' + d.replace(/^\(|\)$/g, '') + ')!';
    });
    var termos = [], motivoFim = 'limite de 2000 termos';
    for (var n = inicio; n < inicio + 2000; n++) {
      var extras = internos.map(function (g) { return fatorial(g(n)); });
      if (extras.some(function (v) { return !isFinite(v); })) { motivoFim = 'fatorial grande demais para calcular'; break; }
      var v = f.apply(null, [n].concat(extras));
      if (!isFinite(v)) {
        if (termos.length) { motivoFim = 'o termo saiu do alcance numérico'; break; }
        throw new Error('O termo não está definido em n = ' + n + '. Confira o índice inicial.');
      }
      termos.push({ n: n, a: v });
    }
    if (termos.length < 5) throw new Error('Não consegui calcular termos suficientes.');
    var r6 = function (v) { return +v.toPrecision(6); };
    var ultimo = termos[termos.length - 1];
    var pontos = [10, 100, 1000].filter(function (k) { return k < termos.length; }).concat([termos.length]);
    // Sinais alternam? (sem termos nulos, nos 200 primeiros)
    var alternam = termos.slice(0, 200).every(function (t, k, l) { return t.a !== 0 && (k === 0 || Math.sign(t.a) !== Math.sign(l[k - 1].a)); });
    // |a_n| decresce a partir de qual n?
    var desde = null;
    for (var j = termos.length - 2; j >= 0; j--) {
      if (Math.abs(termos[j + 1].a) <= Math.abs(termos[j].a) * (1 + 1e-12)) desde = termos[j].n;
      else break;
    }
    var somas = [], s = 0, sa = 0;
    termos.forEach(function (t, k) {
      s += t.a; sa += Math.abs(t.a);
      if (pontos.indexOf(k + 1) >= 0) somas.push({ ate_n: t.n, soma_parcial: +s.toPrecision(10), soma_dos_modulos: +sa.toPrecision(10) });
    });
    var razoes = pontos.filter(function (k) { return k < termos.length && termos[k - 1].a !== 0; })
      .map(function (k) { return { n: termos[k - 1].n, razao: r6(Math.abs(termos[k].a / termos[k - 1].a)) }; });
    if (termos.length > 1 && ultimo.a !== 0 && termos[termos.length - 2].a !== 0) {
      razoes.push({ n: termos[termos.length - 2].n, razao: r6(Math.abs(ultimo.a / termos[termos.length - 2].a)) });
    }
    var resultado = {
      termo: legivel, inicio: inicio, calculado_ate_n: ultimo.n, motivo_do_fim: motivoFim,
      primeiros_termos: termos.slice(0, 6).map(function (t) { return { n: t.n, a_n: r6(t.a) }; }),
      sinais_alternam: alternam,
      modulo_do_termo: pontos.map(function (k) { return { n: termos[k - 1].n, valor: r6(Math.abs(termos[k - 1].a)) }; }),
      modulo_decresce_a_partir_de_n: desde,
      razao_dos_modulos: razoes,
      somas_parciais: somas,
      observacao: 'Evidência numérica com ' + termos.length + ' termos: confere a conclusão, mas não a prova.'
    };
    // Pelo teste de Leibniz, o erro da última soma parcial é no máximo o próximo termo.
    var proximos = internos.map(function (g) { return fatorial(g(ultimo.n + 1)); });
    var proximo = proximos.every(isFinite) ? f.apply(null, [ultimo.n + 1].concat(proximos)) : NaN;
    if (alternam && desde !== null && isFinite(proximo)) resultado.erro_maximo_da_ultima_soma = r6(Math.abs(proximo));
    return resultado;
  }

  // Ferramentas de conta. Devolvem um objeto que vira JSON na conversa.
  var ferramentas = {
    analisar_serie: analisarSerie,
    derivar: function (args) {
      var E = expr();
      var arvore = E.ler(String(args.expressao || ''));
      var d = E.derivar(arvore, 'x');
      return { expressao: E.paraTexto(arvore), derivada: E.paraTexto(d), latex: E.paraLatex(d) };
    },
    desenhar_grafico: function (args, extras) {
      return garantirGraficos().then(function (graficos) {
        var receita = graficos.validar(args);
        return garantirRenderizador(receita).then(function () {
          if (receita.tipo === '3d') graficos.preparar3d(receita);
          if (extras && extras.grafico) extras.grafico(receita);
          return { resumo: graficos.resumir(receita) };
        });
      });
    },
    avaliar: function (args) {
      var E = expr();
      var x = Number(args.x);
      if (!isFinite(x)) throw new Error('x precisa ser um número.');
      var arvore = E.ler(String(args.expressao || ''));
      var v = E.compilar(arvore, ['x'])(x);
      return { expressao: E.paraTexto(arvore), x: x, valor: isFinite(v) ? +v.toPrecision(12) : null,
        observacao: isFinite(v) ? undefined : 'A expressão não está definida neste ponto.' };
    }
  };

  function executarFerramenta(nome, argumentosJson, extras) {
    var args;
    try { args = typeof argumentosJson === 'string' ? JSON.parse(argumentosJson || '{}') : (argumentosJson || {}); }
    catch (e) { return Promise.resolve({ erro: 'Argumentos inválidos.' }); }
    if (nome === 'buscar_acervo') {
      if (!extras || !extras.buscar) return Promise.resolve({ erro: 'Busca indisponível.' });
      return extras.buscar(String(args.consulta || '')).catch(function (e) { return { erro: e.message }; });
    }
    if (!Object.prototype.hasOwnProperty.call(ferramentas, nome)) return Promise.resolve({ erro: 'Ferramenta desconhecida: ' + nome });
    var preparar = nome === 'desenhar_grafico' ? Promise.resolve() : garantirExpr();
    return preparar.then(function () { return ferramentas[nome](args, extras); })
      .catch(function (e) { return { erro: e.message }; });
  }

  // Os gráficos e o renderizador 3D só são baixados quando uma receita precisa deles.
  var scriptsGraficos = new Map();
  function carregarScript(caminho, pronto) {
    if (pronto()) return Promise.resolve();
    if (!scriptsGraficos.has(caminho)) {
      var carregando = new Promise(function (ok, falha) {
        var doc = raiz.document;
        var existente = Array.from(doc.scripts).find(function (s) {
          return s.src && new URL(s.src).pathname === caminho.split('?')[0];
        });
        function verificar() {
          if (pronto()) ok();
          else falha(new Error('Não foi possível carregar a AulaGraph.'));
        }
        // O script pode estar sendo carregado pela atividade, antes de DOMContentLoaded.
        if (existente && doc.readyState === 'loading') {
          doc.addEventListener('DOMContentLoaded', function () {
            if (pronto()) ok();
            else inserir();
          }, { once: true });
        } else inserir();
        function inserir() {
          var s = doc.createElement('script');
          s.src = caminho;
          s.onload = verificar;
          s.onerror = verificar;
          doc.head.appendChild(s);
        }
      }).catch(function (e) { scriptsGraficos.delete(caminho); throw e; });
      scriptsGraficos.set(caminho, carregando);
    }
    return scriptsGraficos.get(caminho);
  }

  function garantirGraficos() {
    if (typeof module === 'object' && module.exports) return Promise.resolve(require('./assistente-graficos.js'));
    return garantirExpr().then(function () {
      expr(); // Dá o erro do interpretador antes de tentar iniciar o módulo.
      return carregarScript('/js/assistente-graficos.js?v=20261215-caixa', function () { return raiz.AulaAssistenteGraficos; });
    }).then(function () { return raiz.AulaAssistenteGraficos; });
  }

  function garantirRenderizador(receita) {
    if (!raiz.document) return Promise.resolve();
    function modulo(nome, chave) {
      return carregarScript('/js/aula-graph/' + nome + '.js', function () { return raiz.AulaGraph && raiz.AulaGraph[chave]; });
    }
    if (receita.tipo === '2d') {
      return Promise.all([
        carregarScript('/js/aula-graph/plano.js?v=20261214g', function () { return raiz.AulaGraph?.plano?.descartavel; }),
        receita.camadas.some(function (c) { return c.tipo === 'niveis'; }) && modulo('curvas-nivel', 'curvasNivel')
      ]);
    }
    return Promise.all([
      modulo('espaco', 'espaco'),
      carregarScript('/js/three/three.min.js', function () { return raiz.THREE; }).then(function () {
        return carregarScript('/js/canvas-renderer.js', function () { return raiz.createLocalRenderer; });
      })
    ]);
  }

  // MathJax 2 local, carregado só nas páginas que ainda não o têm (página inicial, materiais...).
  // skipStartupTypeset: só as respostas do assistente são tipografadas, não o resto da página.
  var carregandoMathJax = null;
  function mathJaxPronto(MJ) {
    return MJ && (MJ.typesetPromise || (MJ.isReady && MJ.Hub && MJ.Hub.Queue));
  }
  function garantirMathJax(doc) {
    var MJ = raiz.MathJax;
    if (mathJaxPronto(MJ)) return Promise.resolve(MJ);
    if (carregandoMathJax) return carregandoMathJax;
    // A página já carrega o próprio MathJax (ou não há documento): espera por ele.
    if (!doc || !doc.head || doc.querySelector('script[src*="MathJax.js"]')) return garantirMathJaxEsperando();
    carregandoMathJax = new Promise(function (ok) {
      raiz.MathJax = {
        skipStartupTypeset: true, showMathMenu: false, messageStyle: 'none',
        tex2jax: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], processEscapes: true },
        CommonHTML: { linebreaks: { automatic: true } },
        AuthorInit: function () { raiz.MathJax.Hub.Register.StartupHook('End', function () { ok(raiz.MathJax); }); }
      };
      var s = doc.createElement('script');
      s.src = '/vendor/mathjax/MathJax.js?config=TeX-AMS_CHTML';
      s.async = true;
      s.onerror = function () { ok(null); };
      doc.head.appendChild(s);
    });
    return carregandoMathJax;
  }
  function garantirMathJaxEsperando() {
    carregandoMathJax = new Promise(function (ok) {
      var t0 = Date.now();
      (function esperar() {
        var m = raiz.MathJax;
        if (mathJaxPronto(m)) ok(m);
        else if (Date.now() - t0 > 15000) ok(null);
        else setTimeout(esperar, 200);
      })();
    });
    return carregandoMathJax;
  }

  // ---------- Texto da resposta ----------

  function escapar(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Ids citados na resposta, na ordem em que aparecem pela primeira vez.
  function ordemDasCitacoes(texto, ids) {
    var conhecidos = new Set(ids || []), ordem = [];
    String(texto || '').replace(/\[([^\]\s]{2,60})\]/g, function (todo, id) {
      if (conhecidos.has(id) && ordem.indexOf(id) < 0) ordem.push(id);
      return todo;
    });
    return ordem;
  }

  // Markdown mínimo: parágrafos, listas, negrito, itálico e citações [id], que viram um número
  // pequeno ligado à fonte. As fórmulas \( \) ficam intactas para o MathJax.
  // Separa as fórmulas antes do Markdown, para que *, _ e quebras de linha não as estraguem.
  // Aceita \( \), \[ \], $$ $$ e $ $ (este só quando não parece dinheiro, como R$ 10).
  function separarFormulas(texto) {
    var formulas = [];
    var guardar = function (abre, tex, fecha) {
      formulas.push(abre + tex.replace(/\s*\n\s*/g, ' ') + fecha);
      return '\u0000F' + (formulas.length - 1) + '\u0000';
    };
    texto = String(texto || '').replace(/\r/g, '')
      // Pontuação logo após uma fórmula em destaque entra nela, em vez de abrir a linha seguinte.
      .replace(/\\\[([\s\S]+?)\\\]([.,;:](?!\d))?/g, function (t, tex, p) { return guardar('\\[', tex + (p || ''), '\\]'); })
      .replace(/\$\$([\s\S]+?)\$\$([.,;:](?!\d))?/g, function (t, tex, p) { return guardar('\\[', tex + (p || ''), '\\]'); })
      .replace(/\\\(([\s\S]+?)\\\)/g, function (t, tex) { return guardar('\\(', tex, '\\)'); })
      .replace(/(^|[^\\$\w])\$(?![\s\d])([^$\n]+?)\$(?![\w$])/g, function (t, antes, tex) { return antes + guardar('\\(', tex, '\\)'); });
    return { texto: texto, formulas: formulas };
  }

  function formatar(texto, ids) {
    var conhecidos = new Set(ids || []);
    var ordem = ordemDasCitacoes(texto, ids);
    var separado = separarFormulas(texto);
    var devolver = function (html) {
      return html.replace(/\u0000F(\d+)\u0000/g, function (t, i) { return escapar(separado.formulas[+i]); });
    };
    var blocos = separado.texto.split(/\n{2,}/);
    return devolver(blocos.map(function (bloco) {
      var linhas = bloco.split('\n');
      var lista = linhas.every(function (l) { return /^\s*([-*]|\d+[.)])\s+/.test(l); });
      var inline = function (l) {
        var h = escapar(l).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
          .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s.,;:)!?]|$)/g, '$1<em>$2</em>')
          // Links em Markdown só para páginas do próprio site (caminhos que começam com uma barra).
          .replace(/\[([^\]]{1,120})\]\((\/(?!\/)[^\s()<>"']{0,200})\)/g, '<a href="$2" class="assistente-link">$1</a>');
        // Espaço antes da citação some junto com ela; se houver uma fonte só, não precisa de número.
        return h.replace(/\s?\[([^\]\s]{2,60})\]/g, function (todo, id) {
          if (!conhecidos.has(id)) return todo;
          var n = ordem.indexOf(id) + 1;
          return ordem.length > 1 ? '<sup><a href="#assistente-fonte-' + id + '" class="assistente-cita" data-fonte="' + id + '">' + n + '</a></sup>'
            : '<span class="assistente-cita-oculta" data-fonte="' + id + '"></span>';
        });
      };
      if (lista) {
        var ordenada = /^\s*\d/.test(linhas[0]);
        return '<' + (ordenada ? 'ol' : 'ul') + '>' + linhas.map(function (l) {
          return '<li>' + inline(l.replace(/^\s*([-*]|\d+[.)])\s+/, '')) + '</li>';
        }).join('') + '</' + (ordenada ? 'ol' : 'ul') + '>';
      }
      var titulo = /^#{1,4}\s+/.test(linhas[0]);
      if (titulo) linhas[0] = linhas[0].replace(/^#{1,4}\s+/, '');
      var html = linhas.map(inline).join('<br>');
      return titulo ? '<p><strong>' + html + '</strong></p>' : '<p>' + html + '</p>';
    }).join(''));
  }

  // ---------- Estado da atividade ----------

  // Texto de um rótulo sem a cópia visual do MathJax: fica só o código TeX de cada fórmula.
  function textoSemMathJax(no) {
    var copia = no.cloneNode(true);
    copia.querySelectorAll('.MathJax_Preview, .MathJax, .MathJax_CHTML, .MJX_Assistive_MathML, input, select, textarea, output').forEach(function (e) { e.remove(); });
    copia.querySelectorAll('script[type^="math/tex"]').forEach(function (s) {
      s.replaceWith(copia.ownerDocument.createTextNode(s.textContent));
    });
    return copia.textContent.replace(/\s+/g, ' ').trim();
  }

  function rotuloDe(el) {
    var label = el.labels && el.labels.length ? el.labels[0] : el.closest('label');
    if (label) return textoSemMathJax(label).replace(/:\s*$/, '');
    if (el.tagName === 'OUTPUT') {
      var anterior = el.previousElementSibling;
      return el.getAttribute('aria-label') || (anterior && anterior.tagName === 'SPAN' ? textoSemMathJax(anterior) : 'Resultado mostrado');
    }
    return (el.getAttribute('aria-label') || el.id || '').trim();
  }

  function estadoDaPagina(doc, painel) {
    var ativos = [];
    var campos = [];
    var atividade = doc.querySelector('main') || doc.querySelector('body.activity-page > .container');
    if (!atividade) return [];
    atividade.querySelectorAll('input, select, textarea, output, button[aria-pressed="true"], [role="tab"][aria-selected="true"]').forEach(function (el) {
      if ((painel && painel.contains(el)) || el.disabled || el.closest('[hidden], [aria-hidden="true"]') || !el.getClientRects().length) return;
      if (el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true') {
        var grupo = el.closest('[role="group"], [role="tablist"]');
        var nomeGrupo = grupo && grupo.getAttribute('aria-label');
        var nomeAtivo = textoSemMathJax(el) || el.getAttribute('aria-label');
        if (nomeAtivo) ativos.push({ rotulo: (nomeGrupo || 'Controle ativo').slice(0, 80), valor: nomeAtivo.slice(0, 200) });
        return;
      }
      if (['hidden', 'button', 'submit', 'file', 'password'].includes(el.type)) return;
      var rotulo = rotuloDe(el);
      var valor;
      if (el.tagName === 'SELECT') valor = el.selectedOptions[0] ? el.selectedOptions[0].textContent.trim() : el.value;
      else if (el.type === 'checkbox' || el.type === 'radio') valor = el.checked ? 'marcado' : 'desmarcado';
      else if (el.type === 'range') {
        var etiqueta = el.labels && el.labels[0];
        if (etiqueta && etiqueta.querySelector('output')) return; // A leitura do próprio controle substitui seu valor interno.
        valor = el.getAttribute('aria-valuetext') || el.value;
      }
      // Nas atividades, um campo vazio mostra o valor em uso como placeholder.
      // Em caixas de texto (matrizes, listas), cada linha vira um trecho separado por " | ".
      // Com mais de uma linha, cada uma é numerada, para o modelo não confundir linhas com colunas.
      else if (el.tagName === 'TEXTAREA') {
        var linhas = (el.value || el.placeholder || '').trim().split(/\s*\n\s*/).filter(Boolean);
        valor = (linhas.length > 1 ? linhas.map(function (l, i) { return 'linha ' + (i + 1) + ': ' + l; }) : linhas).join(' | ').replace(/[ \t]+/g, ' ');
      }
      else valor = (el.tagName === 'OUTPUT' ? textoSemMathJax(el) : (el.value || el.placeholder || '')).replace(/\s+/g, ' ').trim();
      if (rotulo && valor !== '') campos.push({ rotulo: rotulo.slice(0, 80), valor: valor.slice(0, 200) });
    });
    return ativos.concat(campos).slice(0, 20);
  }

  // ---------- Painel ----------

  var PEDIR_CONVERSA = 'aula-assistente:pedir-conversa';

  // Transfere a conversa só entre as duas abas, sem pôr o conteúdo na URL ou no armazenamento.
  function enviarParaAba(url, capturar) {
    var origem = raiz.location.origin;
    var aba = raiz.open(url, '_blank');
    if (!aba) return false;
    var tempo = raiz.setTimeout(limpar, 20000);
    function limpar() {
      raiz.clearTimeout(tempo);
      raiz.removeEventListener('message', aoPedir);
    }
    function aoPedir(ev) {
      if (ev.origin !== origem || ev.source !== aba || ev.data !== PEDIR_CONVERSA || !ev.ports[0]) return;
      limpar();
      var porta = ev.ports[0];
      porta.postMessage({ carregando: true });
      capturar().then(function (dados) {
        porta.postMessage({ conversa: dados });
      }, function () {
        porta.postMessage({ erro: true });
      }).finally(function () { porta.close(); });
    }
    raiz.addEventListener('message', aoPedir);
    return true;
  }

  function receberDaAba() {
    var origem = raiz.location.origin;
    var anterior = raiz.opener;
    if (!anterior || raiz.location.hash !== '#conversa') return Promise.resolve(null);
    raiz.opener = null;
    raiz.history.replaceState(null, '', raiz.location.pathname + raiz.location.search);
    return new Promise(function (resolver) {
      var canal = new MessageChannel();
      var tempo = raiz.setTimeout(concluir, 8000);
      function concluir(dados) {
        raiz.clearTimeout(tempo);
        canal.port1.close();
        resolver(dados);
      }
      canal.port1.onmessage = function (ev) {
        if (ev.data.carregando) {
          raiz.clearTimeout(tempo);
          tempo = raiz.setTimeout(concluir, 300000);
          return;
        }
        concluir(ev.data.conversa);
      };
      anterior.postMessage(PEDIR_CONVERSA, origem, [canal.port2]);
    });
  }

  function ligarDitado(doc, painel, campo, t, enviarPergunta) {
    var Reconhecimento = raiz.SpeechRecognition || raiz.webkitSpeechRecognition;
    if (!Reconhecimento || raiz.isSecureContext === false) {
      return { encerrar: function () {}, atualizar: function () {}, ativo: function () { return false; }, enviar: function () { return false; } };
    }

    var microfone = doc.createElement('button');
    microfone.type = 'button';
    microfone.className = 'assistente-microfone';
    microfone.innerHTML =
      '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
      '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3"/></svg>';
    var status = doc.createElement('p');
    status.className = 'assistente-ditado-status';
    status.setAttribute('role', 'status');
    var form = painel.querySelector('.assistente-form');
    form.before(status);
    form.querySelector('.assistente-enviar').before(microfone);

    var controles = doc.createElement('div');
    controles.className = 'assistente-ditado';
    controles.hidden = true;
    controles.setAttribute('role', 'group');
    controles.innerHTML =
      '<button type="button" class="assistente-ditado-cancelar">' +
        '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M6 18 18 6"/></svg></button>' +
      '<span class="assistente-ditado-onda" aria-hidden="true">' + '<i></i>'.repeat(30) + '</span>' +
      '<button type="button" class="assistente-ditado-parar">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg></button>';
    microfone.before(controles);
    var descartar = controles.querySelector('.assistente-ditado-cancelar');
    var pararBotao = controles.querySelector('.assistente-ditado-parar');
    var anexarBotao = form.querySelector('.assistente-anexar');

    var sessao = null;
    function exibirDitado(ativo) {
      controles.hidden = !ativo;
      campo.hidden = ativo;
      microfone.hidden = ativo;
      anexarBotao.hidden = ativo;
      form.toggleAttribute('data-ditando', ativo);
    }

    function atualizarRotulos() {
      microfone.setAttribute('aria-label', t('Ditar pergunta em português', 'Dictar pregunta en español'));
      microfone.title = t('Ditar pergunta. O reconhecimento usa o serviço de voz do navegador.',
        'Dictar pregunta. El reconocimiento usa el servicio de voz del navegador.');
      controles.setAttribute('aria-label', t('Controles do ditado', 'Controles del dictado'));
      descartar.title = t('Descartar ditado', 'Descartar dictado');
      descartar.setAttribute('aria-label', descartar.title);
      pararBotao.title = t('Parar e revisar o texto', 'Detener y revisar el texto');
      pararBotao.setAttribute('aria-label', pararBotao.title);
    }

    function finalizar(guardar, mensagem) {
      var atual = sessao;
      if (!atual) return;
      sessao = null;
      raiz.clearTimeout(atual.reinicio);
      raiz.clearTimeout(atual.esperaFinal);
      exibirDitado(false);
      controles.removeAttribute('data-som');
      pararBotao.disabled = false;
      try { atual.reconhecimento?.abort(); } catch (e) { /* O navegador já encerrou a captação. */ }
      if (guardar && atual.fala) {
        var espaco = campo.value && !/\s$/.test(campo.value) ? ' ' : '';
        campo.value = (campo.value + espaco + atual.fala).slice(0, campo.maxLength);
        campo.dispatchEvent(new Event('input'));
      }
      status.textContent = mensagem;
    }

    function concluir() {
      var temFala = Boolean(sessao.fala);
      var enviar = sessao.acao === 'enviar';
      finalizar(true, temFala ? t('Revise o texto e envie a pergunta.', 'Revisa el texto y envía la pregunta.')
        : t('Nenhuma fala detectada.', 'No se detectó voz.'));
      if (enviar && temFala) enviarPergunta();
      else campo.focus();
    }

    function parar(acao) {
      var atual = sessao;
      if (!atual || atual.acao) return;
      atual.acao = acao;
      pararBotao.disabled = true;
      controles.removeAttribute('data-som');
      if (!atual.reconhecimento) { concluir(); return; }
      status.textContent = t('Finalizando ditado…', 'Terminando el dictado…');
      atual.esperaFinal = raiz.setTimeout(function () {
        finalizar(true, t('Revise o texto captado até aqui.', 'Revisa el texto captado hasta aquí.'));
        campo.focus();
      }, 3500);
      try { atual.reconhecimento.stop(); } catch (e) {
        finalizar(true, t('Revise o texto captado até aqui.', 'Revisa el texto captado hasta aquí.'));
        campo.focus();
      }
    }

    function ouvir(atual) {
      if (sessao !== atual) return;
      try {
        var reconhecimento = new Reconhecimento();
        atual.reconhecimento = reconhecimento;
        reconhecimento.lang = t('pt-BR', 'es-MX');
        reconhecimento.continuous = true;
        reconhecimento.interimResults = false;
        function ativo() { return sessao === atual && atual.reconhecimento === reconhecimento; }
        reconhecimento.onstart = function () {
          if (ativo() && !atual.acao) status.textContent = t('Ditado ativo', 'Dictado activo');
        };
        reconhecimento.onsoundstart = function () {
          if (ativo() && !atual.acao) controles.setAttribute('data-som', '');
        };
        reconhecimento.onsoundend = function () { if (ativo()) controles.removeAttribute('data-som'); };
        reconhecimento.onresult = function (evento) {
          if (!ativo()) return;
          for (var i = evento.resultIndex; i < evento.results.length; i++) {
            var resultado = evento.results[i];
            if (!resultado.isFinal) continue;
            var trecho = resultado[0].transcript.trim();
            if (trecho) atual.fala = [atual.fala, trecho].filter(Boolean).join(' ').slice(0, campo.maxLength);
          }
        };
        reconhecimento.onerror = function (evento) {
          if (!ativo() || evento.error === 'no-speech') return;
          var mensagens = {
            'not-allowed': t('Autorize o microfone nas configurações do navegador para ditar.', 'Autoriza el micrófono en la configuración del navegador para dictar.'),
            'service-not-allowed': t('O navegador bloqueou o serviço de reconhecimento de voz.', 'El navegador bloqueó el servicio de reconocimiento de voz.'),
            'audio-capture': t('Confira se há um microfone disponível.', 'Comprueba si hay un micrófono disponible.'),
            network: t('O serviço de voz do navegador está indisponível. Você pode digitar a pergunta.', 'El servicio de voz del navegador no está disponible. Puedes escribir la pregunta.'),
            aborted: t('Ditado interrompido.', 'Dictado interrumpido.')
          };
          finalizar(true, Object.hasOwn(mensagens, evento.error) ? mensagens[evento.error]
            : t('Não foi possível transcrever. Você pode digitar a pergunta.', 'No se pudo transcribir. Puedes escribir la pregunta.'));
          campo.focus();
        };
        reconhecimento.onend = function () {
          if (!ativo()) return;
          atual.reconhecimento = null;
          controles.removeAttribute('data-som');
          if (atual.acao) concluir();
          else {
            // O navegador pode encerrar o reconhecimento por silêncio. Só o usuário encerra a sessão do ditado.
            atual.reinicio = raiz.setTimeout(function () { ouvir(atual); }, 300);
          }
        };
        reconhecimento.start();
      } catch (e) {
        finalizar(true, t('Não foi possível iniciar o microfone. Você pode digitar a pergunta.', 'No se pudo iniciar el micrófono. Puedes escribir la pregunta.'));
        campo.focus();
      }
    }

    function cancelar() {
      finalizar(false, t('Ditado descartado.', 'Dictado descartado.'));
      microfone.focus();
    }

    function encerrar() {
      finalizar(true, '');
      status.textContent = '';
    }

    microfone.addEventListener('click', function () {
      if (sessao) return;
      sessao = { fala: '', acao: '', reconhecimento: null };
      exibirDitado(true);
      status.textContent = t('Aguardando o microfone…', 'Esperando el micrófono…');
      descartar.focus();
      ouvir(sessao);
    });
    descartar.addEventListener('click', cancelar);
    pararBotao.addEventListener('click', function () { parar('revisar'); });
    form.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape' || !sessao) return;
      ev.stopPropagation();
      ev.preventDefault();
      cancelar();
    });
    raiz.addEventListener('pagehide', encerrar);
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) encerrar(); });
    atualizarRotulos();
    return {
      atualizar: atualizarRotulos,
      encerrar: encerrar,
      ativo: function () { return Boolean(sessao); },
      enviar: function () {
        if (!sessao) return false;
        parar('enviar');
        return true;
      }
    };
  }

  function criarPainel(opcoes) {
    var doc = opcoes.documento || document;
    var atividade = opcoes.atividade;
    var professor = atividade === 'painel-professor';
    var sugestoesUrl = '/professor/sugestoes.php';
    var sugestaoDaAtividade = atividade !== 'site' && !professor
      && /(?:^|;\s*)aula_prof_logado=1(?:;|$)/.test(doc.cookie);
    var chaveIdioma = 'aula-assistente:idioma:' + (professor ? 'professor' : 'publico');
    var idioma = 'pt';
    try { if (raiz.localStorage.getItem(chaveIdioma) === 'es') idioma = 'es'; } catch (e) { /* Português por padrão. */ }
    function t(pt, es) { return idioma === 'es' ? es : pt; }
    var api = professor ? '/professor/assistente.php' : (opcoes.api || '/assistente/api.php');
    var geral = atividade === 'site'; // fora das atividades: guia do site
    var historico = [];
    var registros = [];
    var destroemGraficos = [];
    var receitasSalvas = [];
    var chaveGraficos = 'aula-assistente:graficos:' + raiz.location.pathname + ':' + atividade;
    var pedido = null;
    var envio = Promise.resolve();
    var tituloPagina = professor ? 'Painel do professor'
      : String(opcoes.tituloPagina || doc.title || '').replace(/\s*[·|].*$/, '').slice(0, 120);
    var estadoCapturado = [];
    var tituloTag = opcoes.emPagina ? 'h1' : 'h2';
    // Professor: a conversa segue do painel para Turmas e Uso do site (veja conversaParaGuardar).
    var guardaConversa = professor;
    var chaveConversa = 'aula-assistente:conversa:professor';
    var marcaConversa = marcaDaSessao(opcoes.csrf);
    var abertoGuardado = false;
    var saindo = false;

    var painel = doc.createElement('section');
    painel.className = 'assistente' + (geral ? ' assistente-geral' : '') + (professor ? ' assistente-professor' : '')
      + (opcoes.emPagina ? ' assistente-em-pagina' : '');
    painel.setAttribute('aria-labelledby', 'assistente-titulo');
    painel.innerHTML =
      '<div class="assistente-cabecalho">' +
        '<' + tituloTag + ' id="assistente-titulo">Aula Assistente</' + tituloTag + '>' +
        '<div class="assistente-acoes">' +
          '<select class="assistente-idioma" aria-label="Idioma" title="Idioma"><option value="pt" lang="pt-BR">Português</option><option value="es" lang="es">Español</option></select>' +
          (opcoes.emPagina ? '<a class="assistente-voltar" href="' + escapar(opcoes.voltar || '/') + '">' +
            (professor ? 'Voltar ao painel' : (geral ? 'Voltar ao site' : 'Voltar à atividade')) + '</a>' :
            '<button type="button" class="assistente-nova-aba" title="Abrir o chat em uma nova aba">Abrir em nova aba</button>') +
          '<button type="button" class="assistente-limpar" title="Começar uma conversa nova">Nova conversa</button>' +
          (opcoes.aoFechar ? '<button type="button" class="assistente-fechar" aria-label="Fechar o Aula Assistente" title="Fechar">×</button>' : '') +
        '</div>' +
      '</div>' +
      (professor || sugestaoDaAtividade ? '<p class="assistente-acao-sugestao"><a href="' + sugestoesUrl + '?nova=1"></a></p>' : '') +
      (opcoes.emPagina && !geral ? '<p class="assistente-contexto">' + escapar(tituloPagina) + '</p>' : '') +
      '<p class="assistente-aviso"></p>' +
      (opcoes.emPagina ? '' : '<p class="assistente-aviso-aba" role="status" hidden><span></span> <a class="assistente-link" target="_blank" rel="noopener"></a></p>') +
      '<div class="assistente-conversa" aria-live="polite"' + (opcoes.emPagina ? ' tabindex="0" aria-label="Conversa"' : '') + '></div>' +
      '<div class="assistente-sugestoes"></div>' +
      '<div class="assistente-anexos" aria-live="polite"></div>' +
      '<p class="assistente-envio-status" role="status"></p>' +
      '<form class="assistente-form">' +
        '<label for="assistente-pergunta" class="assistente-oculto">Sua pergunta</label>' +
        '<button type="button" class="assistente-anexar">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
          '<path d="M12 5v14M5 12h14"/></svg></button>' +
        '<input type="file" class="assistente-arquivo" accept="image/png,image/jpeg,image/webp" multiple hidden>' +
        '<textarea id="assistente-pergunta" rows="1" maxlength="2000"></textarea>' +
        '<button type="submit" class="assistente-enviar">' +
          '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<path class="assistente-icone-enviar" d="M12 19V5m-5 5 5-5 5 5"/>' +
          '<rect class="assistente-icone-parar" x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/></svg></button>' +
      '</form>';

    var conversa = painel.querySelector('.assistente-conversa');
    var avisoAba = painel.querySelector('.assistente-aviso-aba');
    var campo = painel.querySelector('textarea');
    var botao = painel.querySelector('.assistente-enviar');
    var sugestoes = painel.querySelector('.assistente-sugestoes');
    var caixaAnexos = painel.querySelector('.assistente-anexos');
    var arquivo = painel.querySelector('.assistente-arquivo');
    var botaoAnexar = painel.querySelector('.assistente-anexar');
    var seletorIdioma = painel.querySelector('.assistente-idioma');
    var statusEnvio = painel.querySelector('.assistente-envio-status');
    var sugerir = painel.querySelector('.assistente-acao-sugestao a');
    var anexos = []; // data URLs JPEG já reduzidos
    var ditado = ligarDitado(doc, painel, campo, t, function () { perguntar(campo.value); });
    var encerrarDitado = ditado.encerrar;
    var microfone = painel.querySelector('.assistente-microfone');
    if (sugerir) sugerir.addEventListener('click', function () {
      encerrarDitado();
      var pagina = sugestaoDaAtividade ? '/' + encodeURIComponent(atividade) + '/' : '';
      var estado = pagina ? (opcoes.emPagina ? estadoCapturado : estadoDaPagina(doc, painel)) : [];
      var ultimo = registros.findLast(function (registro) { return registro.papel === 'aluno'; });
      try {
        raiz.sessionStorage.setItem('aula-assistente:sugestao-contexto',
          JSON.stringify({ pedido: campo.value.trim() || ultimo?.texto || '', pagina: pagina, estado: estado, capturado: Date.now() }));
      } catch (e) { /* O formulário permite informar a página e o pedido. */ }
    });

    function ajustarCampo() {
      if (!campo.getClientRects().length) return;
      campo.style.height = '';
      if (campo.scrollHeight > campo.clientHeight) campo.style.height = campo.scrollHeight + 'px';
    }
    campo.addEventListener('input', ajustarCampo);
    campo.addEventListener('focus', ajustarCampo);

    function atualizarBotaoEnvio() {
      botao.title = pedido ? t('Parar resposta', 'Detener respuesta') : t('Enviar pergunta', 'Enviar pregunta');
      botao.setAttribute('aria-label', botao.title);
      botao.toggleAttribute('data-interromper', Boolean(pedido));
    }

    function atualizarIdioma() {
      painel.lang = t('pt-BR', 'es-419');
      seletorIdioma.value = idioma;
      var novaAba = painel.querySelector('.assistente-nova-aba');
      var voltar = painel.querySelector('.assistente-voltar');
      var fechar = painel.querySelector('.assistente-fechar');
      var limpar = painel.querySelector('.assistente-limpar');
      if (novaAba) {
        novaAba.textContent = t('Abrir em nova aba', 'Abrir en otra pestaña');
        novaAba.title = t('Abrir o chat em uma nova aba', 'Abrir el chat en otra pestaña');
      }
      if (voltar) voltar.textContent = professor ? t('Voltar ao painel', 'Volver al panel')
        : (geral ? t('Voltar ao site', 'Volver al sitio') : t('Voltar à atividade', 'Volver a la actividad'));
      var contexto = painel.querySelector('.assistente-contexto');
      if (contexto && professor) contexto.textContent = t('Painel do professor', 'Panel docente');
      if (fechar) {
        fechar.title = t('Fechar', 'Cerrar');
        fechar.setAttribute('aria-label', t('Fechar o Aula Assistente', 'Cerrar Aula Assistente'));
      }
      limpar.textContent = t('Nova conversa', 'Nueva conversación');
      limpar.title = t('Começar uma conversa nova', 'Iniciar una conversación nueva');
      if (sugerir) sugerir.textContent = t('Sugerir mudança no site', 'Sugerir un cambio en el sitio');
      painel.querySelector('.assistente-aviso').textContent = professor
        ? t('Perguntas e imagens anexadas podem ser enviadas a um serviço de IA. Mantenha senhas, códigos de turma e dados de alunos fora da conversa.',
          'Las preguntas y las imágenes adjuntas pueden enviarse a un servicio de IA. Evita compartir contraseñas, códigos de clase y datos de estudiantes.')
        : t('As respostas usam o conteúdo do site e podem conter erros. As perguntas e imagens anexadas são enviadas a um serviço de IA externo. Evite compartilhar dados pessoais.',
          'Las respuestas usan el contenido del sitio y pueden contener errores. Las preguntas y las imágenes adjuntas se envían a un servicio de IA externo. Evita compartir datos personales.');
      if (avisoAba) {
        avisoAba.querySelector('span').textContent = t('Seu navegador bloqueou a nova aba.', 'Tu navegador bloqueó la nueva pestaña.');
        avisoAba.querySelector('a').textContent = t('Abrir o chat', 'Abrir el chat');
      }
      if (opcoes.emPagina) conversa.setAttribute('aria-label', t('Conversa', 'Conversación'));
      painel.querySelector('label[for="assistente-pergunta"]').textContent = t('Sua pergunta', 'Tu pregunta');
      campo.placeholder = t('Digite sua pergunta', 'Escribe tu pregunta');
      botaoAnexar.setAttribute('aria-label', t('Anexar imagem', 'Adjuntar imagen'));
      botaoAnexar.title = t('Anexar imagem ou colar com Ctrl+V', 'Adjuntar imagen o pegar con Ctrl+V');
      atualizarBotaoEnvio();
      ditado.atualizar();
      mostrarSugestoes();
      mostrarAnexos();
      ajustarCampo();
    }

    seletorIdioma.addEventListener('change', function () {
      encerrarDitado();
      statusEnvio.textContent = '';
      idioma = seletorIdioma.value === 'es' ? 'es' : 'pt';
      try { raiz.localStorage.setItem(chaveIdioma, idioma); } catch (e) { /* Preferência desta conversa. */ }
      atualizarIdioma();
    });

    function mostrarAnexos() {
      caixaAnexos.innerHTML = '';
      anexos.forEach(function (url, i) {
        var item = doc.createElement('span');
        item.className = 'assistente-anexo';
        var img = doc.createElement('img');
        img.src = url;
        img.alt = t('Imagem anexada ', 'Imagen adjunta ') + (i + 1);
        var tirar = doc.createElement('button');
        tirar.type = 'button';
        tirar.textContent = '×';
        tirar.setAttribute('aria-label', t('Remover imagem ', 'Quitar imagen ') + (i + 1));
        tirar.addEventListener('click', function () { anexos.splice(i, 1); mostrarAnexos(); });
        item.appendChild(img);
        item.appendChild(tirar);
        caixaAnexos.appendChild(item);
      });
    }

    /** Reduz e anexa as imagens (do botão de anexar ou coladas com Ctrl+V), respeitando o limite. */
    var reduzindo = 0; // imagens ainda sendo reduzidas: contam no limite (colagens seguidas não passam de MAX_ANEXOS)
    function anexarArquivos(lista) {
      var vagas = Math.max(0, MAX_ANEXOS - anexos.length - reduzindo);
      if (lista.length > vagas) bolha('erro', '<p>' + t('Anexe no máximo ' + MAX_ANEXOS + ' imagens por pergunta.',
        'Adjunta como máximo ' + MAX_ANEXOS + ' imágenes por pregunta.') + '</p>');
      var aceitas = lista.slice(0, vagas);
      if (!aceitas.length) return;
      reduzindo += aceitas.length;
      botao.disabled = true;
      aceitas.reduce(function (fila, f) {
        return fila.then(function () { return reduzirImagem(f, doc, t); }).then(function (url) {
          anexos.push(url);
          mostrarAnexos();
        }, function (e) { bolha('erro', '<p>' + escapar(e.message) + '</p>'); }).finally(function () {
          reduzindo--;
          if (!reduzindo && !pedido) botao.disabled = false;
        });
      }, Promise.resolve());
    }

    botaoAnexar.addEventListener('click', function () { if (!pedido && !ditado.ativo()) arquivo.click(); });
    arquivo.addEventListener('change', function () {
      var lista = Array.prototype.slice.call(arquivo.files || []);
      arquivo.value = '';
      if (!pedido && !ditado.ativo()) anexarArquivos(lista);
    });

    // Ctrl+V com uma captura de tela (ou imagem copiada) anexa a imagem, como no botão de anexar.
    // Texto colado segue normal; se a área de transferência tiver texto e imagem, os dois entram.
    painel.addEventListener('paste', function (ev) {
      if (pedido || ditado.ativo()) return;
      var dados = ev.clipboardData;
      if (!dados || !dados.items) return;
      var imagens = Array.prototype.slice.call(dados.items)
        .filter(function (item) { return item.kind === 'file' && /^image\/(png|jpeg|webp)$/.test(item.type); })
        .map(function (item) { return item.getAsFile(); })
        .filter(Boolean);
      if (!imagens.length) return;
      if (!dados.getData('text/plain')) ev.preventDefault();
      anexarArquivos(imagens);
      campo.focus();
    });

    function mostrarSugestoes() {
      sugestoes.textContent = '';
      var textos = opcoes.sugestoes || [];
      if (idioma === 'es' && textos.length) {
        textos = professor ? ['¿Cómo cambio la portada?', '¿Cómo creo una clase?', '¿Dónde veo las estadísticas?']
          : (geral ? ['¿Qué puedo estudiar aquí?', '¿Dónde están los materiales?', '¿Cómo funcionan los ejercicios?']
            : ['¿Cómo uso esta actividad?', 'Dame un ejemplo', 'Ayúdame con un ejercicio']);
      }
      textos.forEach(function (s) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.textContent = s;
        b.addEventListener('click', function () { perguntar(s); });
        sugestoes.appendChild(b);
      });
    }
    atualizarIdioma();

    function bolha(papel, html) {
      var div = doc.createElement('div');
      div.className = 'assistente-msg assistente-' + papel;
      div.innerHTML = html;
      conversa.appendChild(div);
      conversa.scrollTop = conversa.scrollHeight;
      return div;
    }

    function tipografar(el) {
      garantirMathJax(doc).then(function (MJ) {
        if (!MJ || !el.isConnected) return;
        if (MJ.typesetPromise) {
          MJ.typesetPromise([el]).catch(function () {});
          return;
        }
        // No MathJax 2, processe um passo da resolução por vez.
        var partes = [];
        Array.prototype.forEach.call(el.children, function (bloco) {
          if (bloco.matches('ol,ul')) partes.push.apply(partes, bloco.children);
          else partes.push(bloco);
        });
        partes.forEach(function (parte) {
          if (/\\(?:\(|\[)/.test(parte.textContent)) MJ.Hub.Queue(['Typeset', MJ.Hub, parte]);
        });
      });
    }

    function postar(corpo, sinal) {
      var headers = { 'Content-Type': 'application/json', 'X-Aula-Idioma': idioma };
      if (professor) headers['X-CSRF-Token'] = opcoes.csrf;
      return fetch(api, {
        method: 'POST',
        headers: headers,
        signal: sinal,
        body: JSON.stringify(Object.assign({ atividade: atividade, titulo_pagina: tituloPagina, idioma: idioma }, corpo))
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (dados) {
          if (!r.ok || dados.erro) throw new Error(dados.erro || t('O Aula Assistente não respondeu (erro ',
            'Aula Assistente no respondió (error ') + r.status + ').');
          return dados;
        });
      });
    }

    function buscar(consulta, atual) {
      return postar({ acao: 'buscar', consulta: consulta }, atual.sinal).then(function (d) {
        atual.sinal.throwIfAborted();
        d.fontes.forEach(function (f) { atual.fontes[f.id] = f; });
        return { trechos: d.trechos };
      });
    }

    function descreverFerramenta(nome, args, resultado) {
      try { args = JSON.parse(args || '{}'); } catch (e) { args = {}; }
      if (resultado && resultado.erro) return idioma === 'es' ? 'No se pudo ejecutar la herramienta ' + nome + '.'
        : 'Ferramenta ' + nome + ': ' + resultado.erro;
      if (nome === 'derivar') return t('Conferido com a AulaGraph', 'Verificado con AulaGraph') + ': d/dx [' + resultado.expressao + '] = ' + resultado.derivada;
      if (nome === 'avaliar') return t('Conferido com a AulaGraph', 'Verificado con AulaGraph') + ': ' + resultado.expressao
        + t(' em x = ', ' en x = ') + numeroTexto(resultado.x) + ' vale ' + (resultado.valor === null ? t('indefinido', 'no definido') : numeroTexto(resultado.valor));
      if (nome === 'buscar_acervo') return t('Busca nos materiais', 'Búsqueda en los materiales') + ': "' + (args.consulta || '')
        + '" (' + ((resultado && resultado.trechos) || []).length + t(' trechos)', ' fragmentos)');
      if (nome === 'analisar_serie') {
        var ult = resultado.somas_parciais[resultado.somas_parciais.length - 1];
        return t('Série de a_n = ', 'Serie de a_n = ') + resultado.termo + t(', conferida com ', ', verificada con ')
          + (resultado.calculado_ate_n - resultado.inicio + 1) + t(' termos: soma parcial ≈ ', ' términos: suma parcial ≈ ')
          + numeroTexto(ult.soma_parcial) + t(', soma dos módulos ≈ ', ', suma de valores absolutos ≈ ') + numeroTexto(ult.soma_dos_modulos);
      }
      return nome;
    }

    function guardarGraficos(receitas) {
      if (professor) return;
      receitasSalvas = receitasSalvas.concat(receitas).slice(-12);
      try {
        if (receitasSalvas.length) raiz.sessionStorage.setItem(chaveGraficos, JSON.stringify(receitasSalvas));
        else raiz.sessionStorage.removeItem(chaveGraficos);
      } catch (e) { /* A conversa continua disponível em memória. */ }
    }

    function mostrarGraficos(local, receitas) {
      if (!receitas || !receitas.length) return;
      var alvo = doc.createElement('div');
      alvo.className = 'assistente-graficos';
      var meta = local.querySelector('.assistente-meta');
      local.insertBefore(alvo, meta);
      receitas.forEach(function (receita) {
        var caixa = doc.createElement('div');
        alvo.append(caixa);
        garantirGraficos().then(function (graficos) {
          var validada = graficos.validar(receita);
          return garantirRenderizador(validada).then(function () {
            if (!conversa.contains(caixa)) return;
            var pertoDoFim = conversa.scrollHeight - conversa.clientHeight - conversa.scrollTop < 40;
            destroemGraficos.push(graficos.montar(caixa, validada, false, idioma));
            if (pertoDoFim) conversa.scrollTop = conversa.scrollHeight;
          });
        }).catch(function () {
          caixa.textContent = t('Não foi possível exibir este gráfico.', 'No se pudo mostrar este gráfico.');
        });
      });
    }

    function restaurarGraficos() {
      if (professor) return;
      try {
        var salvas = JSON.parse(raiz.sessionStorage.getItem(chaveGraficos) || '[]');
        if (Array.isArray(salvas) && salvas.length) {
          receitasSalvas = salvas.slice(-12);
          registros.push({ papel: 'graficos', receitas: receitasSalvas });
          mostrarGraficos(bolha('assistente', ''), receitasSalvas);
        }
      } catch (e) { /* O histórico da aba pode estar indisponível. */ }
    }

    function rodada(n, notas, receitas, atual) {
      return postar({ acao: 'conversar', mensagens: atual.mensagens,
        estado: (geral || professor) ? [] : (opcoes.emPagina ? estadoCapturado : estadoDaPagina(doc, painel)) }, atual.sinal).then(function (d) {
        atual.sinal.throwIfAborted();
        d.fontes.forEach(function (f) { atual.fontes[f.id] = f; });
        var msg = d.mensagem;
        atual.mensagens.push(msg);
        if (msg.tool_calls && msg.tool_calls.length && n < MAX_RODADAS) {
          return Promise.all(msg.tool_calls.map(function (c) {
            var receita;
            return executarFerramenta(c.function.name, c.function.arguments, {
              buscar: function (consulta) { return buscar(consulta, atual); },
              grafico: function (validada) { receita = validada; }
            }).then(function (res) { return { receita: receita, resultado: res }; });
          })).then(function (resultados) {
            atual.sinal.throwIfAborted();
            resultados.forEach(function (r, i) {
              var chamada = msg.tool_calls[i];
              if (r.receita) receitas.push(r.receita);
              else notas.push(descreverFerramenta(chamada.function.name, chamada.function.arguments, r.resultado));
              atual.mensagens.push({ role: 'tool', tool_call_id: chamada.id, content: JSON.stringify(r.resultado) });
            });
            return rodada(n + 1, notas, receitas, atual);
          });
        }
        if (msg.tool_calls && msg.tool_calls.length && !msg.content) {
          msg.content = receitas.length ? t('Veja os gráficos abaixo.', 'Consulta los gráficos a continuación.')
            : t('Não consegui concluir a resposta. Tente reformular a pergunta.', 'No pude completar la respuesta. Intenta reformular la pregunta.');
        }
        return { dados: d, notas: notas, receitas: receitas };
      });
    }

    function mostrarResposta(r, fontesPorId) {
      var d = r.dados;
      var fontes = Object.keys(fontesPorId).map(function (k) { return fontesPorId[k]; });
      var ids = fontes.map(function (f) { return f.id; });
      var html = formatar(d.mensagem.content, ids);
      // Só uma linha discreta: as fontes citadas (numeradas como no texto) e as contas conferidas.
      var citadas = ordemDasCitacoes(d.mensagem.content, ids).map(function (id) { return fontesPorId[id]; });
      var meta = [];
      function rotuloDaFonte(f) {
        var selo = f.tipo === 'pagina' ? '' : ' (' + (f.revisado ? t('revisado pelo professor', 'revisado por el docente')
          : (idioma === 'es' ? 'ejemplo sin revisar' : (f.selo || 'exemplo não revisado'))) + ')';
        var titulo = /^\/(?!\/)[^\s"'<>]*$/.test(f.url || '')
          ? '<a href="' + escapar(f.url) + '" target="_blank" rel="noopener">' + escapar(f.titulo) + '</a>' : escapar(f.titulo);
        return titulo + escapar(selo);
      }
      if (citadas.length) {
        meta.push(t('Fonte: ', 'Fuente: ') + citadas.map(function (f, i) {
          return '<span id="assistente-fonte-' + escapar(f.id) + '">' + (citadas.length > 1 ? (i + 1) + '. ' : '') + rotuloDaFonte(f) + '</span>';
        }).join('; '));
      } else {
        var urlAtividade = '/' + atividade + '/';
        var material = fontes.find(function (f) { return f.material && f.url === urlAtividade; });
        if (material) meta.push(t('Material relacionado: ', 'Material relacionado: ') + rotuloDaFonte(material));
      }
      if (r.notas.length) {
        meta.push('<details class="assistente-notas"><summary>' + t('contas conferidas', 'cálculos verificados') + ' (' + r.notas.length + ')</summary><ul>' +
          r.notas.map(function (t) { return '<li>' + escapar(t) + '</li>'; }).join('') + '</ul></details>');
      }
      if (d.modo === 'sem-modelo') meta.push(t('Modo de demonstração.', 'Modo de demostración.'));
      if (meta.length) html += '<div class="assistente-meta">' + meta.join(' · ') + '</div>';
      var resposta = bolha('assistente', html);
      tipografar(resposta);
      mostrarGraficos(resposta, r.receitas);
    }

    function mostrarAluno(texto, imagens) {
      return bolha('aluno', '<p>' + escapar(texto) + '</p>' + (imagens.length ? '<div class="assistente-miniaturas">' +
        imagens.map(function (u, i) { return '<img src="' + escapar(u) + '" alt="' + t('Imagem anexada ', 'Imagen adjunta ') + (i + 1) + '">'; }).join('') + '</div>' : ''));
    }

    function mostrarRegistros(lista) {
      lista.forEach(function (registro) {
        if (registro.papel === 'aluno') mostrarAluno(registro.texto, registro.imagens || []);
        if (registro.papel === 'assistente') mostrarResposta(registro.resposta, registro.fontes || {});
        if (registro.papel === 'erro') bolha('erro', '<p>' + escapar(registro.texto) + '</p>');
        if (registro.papel === 'graficos') mostrarGraficos(bolha('assistente', ''), registro.receitas);
      });
    }

    function salvarConversa() {
      if (!guardaConversa || saindo) return;
      if (!opcoes.emPagina) abertoGuardado = !painel.hidden;
      try {
        raiz.sessionStorage.setItem(chaveConversa, JSON.stringify(conversaParaGuardar({ historico: historico, registros: registros,
          aberto: abertoGuardado, rascunho: campo.value }, marcaConversa, 1500000)));
      } catch (e) { /* Aba sem espaço: a conversa continua só nesta página. */ }
    }

    function apagarConversa() {
      try { raiz.sessionStorage.removeItem(chaveConversa); } catch (e) { /* Nada guardado. */ }
    }

    function restaurarConversa() {
      if (!guardaConversa) return;
      var dados = null;
      try { dados = conversaGuardada(raiz.sessionStorage.getItem(chaveConversa), marcaConversa); } catch (e) { /* Sem acesso à aba. */ }
      if (!dados) { apagarConversa(); return; } // nada guardado, dado inválido ou conversa de outro login
      historico = dados.historico;
      registros = dados.registros;
      abertoGuardado = dados.aberto;
      mostrarRegistros(registros);
      if (dados.rascunho && !campo.value) { campo.value = dados.rascunho; ajustarCampo(); }
    }

    function perguntar(texto) {
      var rascunho = String(texto || '');
      texto = rascunho.trim();
      if ((!texto && !anexos.length) || pedido || reduzindo || ditado.ativo()) return;
      encerrarDitado();
      statusEnvio.textContent = '';
      if (!texto) texto = anexos.length > 1 ? t('Veja as imagens que anexei.', 'Mira las imágenes que adjunté.')
        : t('Veja a imagem que anexei.', 'Mira la imagen que adjunté.');
      pedido = new AbortController();
      var sinal = pedido.signal;
      var atual = { sinal: sinal, mensagens: historico.slice(), fontes: {} };
      atualizarBotaoEnvio();
      botaoAnexar.disabled = true;
      seletorIdioma.disabled = true;
      if (microfone) microfone.disabled = true;
      campo.readOnly = true;
      campo.value = '';
      ajustarCampo();
      var imagens = anexos;
      anexos = [];
      mostrarAnexos();
      var aluno = mostrarAluno(texto, imagens);
      var registroAluno = { papel: 'aluno', texto: texto, imagens: imagens };
      atual.mensagens.push({ role: 'user', content: imagens.length
        ? [{ type: 'text', text: texto }].concat(imagens.map(function (u) { return { type: 'image_url', image_url: { url: u } }; }))
        : texto });
      var espera = bolha('espera', '<p>Pensando…</p>');
      var receitas = [];
      var interrupcao = new Promise(function (resolver) {
        sinal.addEventListener('abort', function () { resolver(null); }, { once: true });
      });
      envio = Promise.race([interrupcao, rodada(0, [], receitas, atual)]).then(function (r) {
        if (!r) {
          aluno.remove();
          campo.value = rascunho;
          anexos = imagens;
          mostrarAnexos();
          statusEnvio.textContent = t('Resposta interrompida. Edite e envie quando quiser.',
            'Respuesta interrumpida. Edita y vuelve a enviar cuando quieras.');
          return;
        }
        historico = atual.mensagens;
        mostrarResposta(r, atual.fontes);
        registros.push(registroAluno, { papel: 'assistente', resposta: r, fontes: atual.fontes });
        if (receitas.length) guardarGraficos(receitas);
        salvarConversa();
      }, function (e) {
        var mensagem = e instanceof TypeError ? t('Não foi possível conectar ao Aula Assistente. Tente novamente.',
          'No fue posible conectarse a Aula Assistente. Inténtalo de nuevo.') : e.message;
        registros.push(registroAluno, { papel: 'erro', texto: mensagem });
        bolha('erro', '<p>' + escapar(mensagem) + '</p>');
        if (receitas.length) {
          registros.push({ papel: 'graficos', receitas: receitas });
          mostrarGraficos(bolha('assistente', ''), receitas);
          guardarGraficos(receitas);
        }
        salvarConversa();
      }).finally(function () {
        espera.remove();
        pedido = null;
        atualizarBotaoEnvio();
        botaoAnexar.disabled = false;
        seletorIdioma.disabled = false;
        if (microfone) microfone.disabled = false;
        campo.readOnly = false;
        ajustarCampo();
        campo.focus();
      });
    }

    painel.querySelector('form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (pedido) pedido.abort();
      else if (!ditado.enviar()) perguntar(campo.value);
    });
    campo.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); perguntar(campo.value); }
    });
    if (opcoes.aoFechar) painel.querySelector('.assistente-fechar').addEventListener('click', opcoes.aoFechar);
    painel.querySelector('.assistente-limpar').addEventListener('click', function () {
      if (pedido) return;
      encerrarDitado();
      statusEnvio.textContent = '';
      historico = [];
      registros = [];
      destroemGraficos.splice(0).forEach(function (destruir) { destruir(); });
      receitasSalvas = [];
      guardarGraficos([]);
      apagarConversa();
      conversa.innerHTML = '';
      campo.focus();
    });
    if (guardaConversa) {
      // Ao trocar de página (Turmas, Uso do site…), guarda também o que estava sendo digitado.
      raiz.addEventListener('pagehide', salvarConversa);
      // Sair da conta apaga a conversa: num computador compartilhado, o próximo professor não a vê.
      doc.addEventListener('submit', function (ev) {
        var f = ev.target;
        if (f && f.querySelector && f.querySelector('input[name="acao"][value="sair"]')) { saindo = true; apagarConversa(); }
      }, true);
    }

    if (opcoes.emPagina) {
      if (raiz.opener && raiz.location.hash === '#conversa') {
        painel.classList.add('assistente-transferindo');
        var controles = painel.querySelectorAll('button, textarea, select');
        controles.forEach(function (el) { el.disabled = true; });
        receberDaAba().then(function (dados) {
          if (!dados) {
            bolha('erro', '<p>' + t('Não foi possível carregar a conversa da outra aba. Você pode começar por aqui.',
              'No se pudo cargar la conversación de la otra pestaña. Puedes empezar aquí.') + '</p>');
            restaurarGraficos();
            return;
          }
          historico = dados.historico;
          registros = dados.registros;
          estadoCapturado = dados.estado;
          tituloPagina = dados.tituloPagina;
          mostrarRegistros(registros);
          salvarConversa();
          guardarGraficos(registros.flatMap(function (r) { return r.resposta?.receitas || r.receitas || []; }));
          campo.value = dados.rascunho;
          ajustarCampo();
          anexos = dados.anexos;
          mostrarAnexos();
        }).finally(function () {
          painel.classList.remove('assistente-transferindo');
          controles.forEach(function (el) { el.disabled = false; });
          campo.focus();
        });
      } else if (professor) restaurarConversa();
      else restaurarGraficos();
    } else {
      if (professor) restaurarConversa();
      else restaurarGraficos();
      painel.querySelector('.assistente-nova-aba').addEventListener('click', function () {
        encerrarDitado();
        var estado = (geral || professor) ? [] : estadoDaPagina(doc, painel);
        var destino = (professor ? '/professor/assistente.php' : '/assistente/chat.php?atividade=' + encodeURIComponent(atividade)) + '#conversa';
        var abriu = enviarParaAba(destino, function () {
          return envio.then(function () {
            return { historico: historico, registros: registros, estado: estado, tituloPagina: tituloPagina,
              rascunho: campo.value, anexos: anexos };
          });
        });
        if (!abriu) {
          avisoAba.hidden = false;
          avisoAba.querySelector('a').href = destino.split('#')[0];
        }
      });
    }

    return { elemento: painel, perguntar: perguntar, encerrarDitado: encerrarDitado,
      historico: function () { return historico; }, salvar: salvarConversa,
      estavaAberto: function () { return guardaConversa && abertoGuardado; } };
  }

  // ---------- Anexos ----------

  var MAX_ANEXOS = 3;
  var LADO_MAXIMO = 1600; // px; legível para fotos de resolução e leve para enviar

  // Lê uma imagem do aluno e a devolve como JPEG reduzido (data URL). Remove também os
  // metadados da foto (como localização), porque o canvas só copia os pixels.
  function reduzirImagem(arquivo, doc, t) {
    return new Promise(function (ok, falha) {
      if (!/^image\/(png|jpeg|webp)$/.test(arquivo.type)) return falha(new Error(t('Envie uma imagem PNG, JPEG ou WebP.', 'Envía una imagen PNG, JPEG o WebP.')));
      if (arquivo.size > 20 * 1024 * 1024) return falha(new Error(t('A imagem passa de 20 MB.', 'La imagen supera los 20 MB.')));
      var url = URL.createObjectURL(arquivo);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var escala = Math.min(1, LADO_MAXIMO / Math.max(img.naturalWidth, img.naturalHeight));
        var c = doc.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * escala));
        c.height = Math.max(1, Math.round(img.naturalHeight * escala));
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; // PNG transparente fica com fundo branco
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        var q = 0.85, saida = c.toDataURL('image/jpeg', q);
        while (saida.length > 1900000 && q > 0.4) { q -= 0.15; saida = c.toDataURL('image/jpeg', q); }
        if (saida.length > 1900000) return falha(new Error(t('Não consegui reduzir a imagem o bastante. Tente uma foto menor.',
          'No pude reducir lo suficiente la imagen. Intenta con una foto más pequeña.')));
        ok(saida);
      };
      img.onerror = function () { URL.revokeObjectURL(url); falha(new Error(t('Não consegui abrir esta imagem.', 'No pude abrir esta imagen.'))); };
      img.src = url;
    });
  }

  var SUGESTOES_SITE = ['Qual atividade me ajuda a estudar integrais?', 'O que o site tem de Álgebra Linear?', 'Por onde começo em Cálculo I?'];
  var SUGESTOES_PROFESSOR = ['Como publico um PDF?', 'Como troco a capa?', 'Como crio uma turma?'];
  var SUGESTOES_PADRAO = ['Como uso este gráfico?', 'Explique o que está na tela agora', 'Qual é a ideia principal desta atividade?'];

  // data-sugestoes traz uma lista JSON de textos.
  function lerSugestoes(atributo) {
    try { var v = JSON.parse(atributo || '[]'); return Array.isArray(v) ? v.filter(function (s) { return typeof s === 'string' && s; }) : []; }
    catch (e) { return []; }
  }

  function iniciar() {
    var script = document.currentScript || document.querySelector('script[data-atividade][src*="assistente.js"]');
    var atividade = script && script.getAttribute('data-atividade');
    if (!atividade) return;
    // Se o script for incluído duas vezes, só o primeiro monta o painel.
    if (raiz.__aulaAssistenteMontado) return;
    raiz.__aulaAssistenteMontado = true;
    // data-modo="flutuante": ícone no canto que abre o chat por cima da página.
    // Sem o atributo, o painel entra no fim da atividade.
    var modo = script.getAttribute('data-modo');
    var flutuante = modo === 'flutuante';
    var emPagina = modo === 'pagina';
    var montar = function () {
      var botao = null, p = null;
      // semFoco: reabertura automática ao chegar numa página do professor com o chat aberto antes.
      var abrir = function (sim, semFoco) {
        p.elemento.hidden = !sim;
        botao.setAttribute('aria-expanded', String(sim));
        botao.classList.toggle('aberto', sim);
        if (sim && semFoco) {
          var c = p.elemento.querySelector('.assistente-conversa');
          if (c) c.scrollTop = c.scrollHeight;
        } else if (sim) p.elemento.querySelector('textarea').focus();
        else { p.encerrarDitado(); botao.focus(); }
        p.salvar();
      };
      p = criarPainel({
        atividade: atividade,
        emPagina: emPagina,
        voltar: script.getAttribute('data-voltar'),
        tituloPagina: script.getAttribute('data-titulo-pagina'),
        api: script.getAttribute('data-api') || undefined,
        csrf: script.getAttribute('data-csrf'),
        sugestoes: script.hasAttribute('data-sugestoes') ? lerSugestoes(script.getAttribute('data-sugestoes'))
          : (atividade === 'painel-professor' ? SUGESTOES_PROFESSOR : (atividade === 'site' ? SUGESTOES_SITE : SUGESTOES_PADRAO)),
        aoFechar: flutuante ? function () { abrir(false); } : null
      });
      if (atividade === 'painel-professor') {
        var navProfessor = document.querySelector('.prof-links') || document.querySelector('#home-navigation');
        if (navProfessor && !navProfessor.querySelector('a[href="/professor/sugestoes.php"]')) {
          var listaSugestoes = document.createElement('a');
          listaSugestoes.href = '/professor/sugestoes.php';
          listaSugestoes.textContent = 'Sugestões para o site';
          navProfessor.appendChild(listaSugestoes);
        }
      }
      if (flutuante) {
        p.elemento.classList.add('assistente-flutuante');
        p.elemento.id = 'assistente-painel';
        p.elemento.hidden = true;
        botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'assistente-botao';
        botao.setAttribute('aria-controls', 'assistente-painel');
        botao.setAttribute('aria-expanded', 'false');
        botao.setAttribute('aria-label', 'Abrir o Aula Assistente');
        botao.title = atividade === 'painel-professor' ? 'Aula Assistente do Painel do professor' : 'Aula Assistente: tire dúvidas sobre esta atividade';
        // Estrelas (assistente) quando fechado; × quando aberto. O texto some em telas estreitas.
        botao.innerHTML =
          '<svg class="assistente-icone-abrir" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">' +
            '<path d="M10 2.5l1.9 5.6 5.6 1.9-5.6 1.9L10 17.5l-1.9-5.6L2.5 10l5.6-1.9z"/>' +
            '<path d="M18.5 13.5l.95 2.55 2.55.95-2.55.95-.95 2.55-.95-2.55L15 17l2.55-.95z" opacity=".85"/></svg>' +
          '<svg class="assistente-icone-fechar" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
            '<path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '<span class="assistente-botao-texto">Aula Assistente</span>';
        botao.addEventListener('click', function () { abrir(p.elemento.hidden); });
        document.addEventListener('keydown', function (ev) {
          if (ev.key === 'Escape' && !p.elemento.hidden) abrir(false);
        });
        document.body.appendChild(p.elemento);
        document.body.appendChild(botao);
        p.abrir = abrir;
        // No celular o chat cobre quase toda a tela: a conversa continua guardada, mas só abre com um toque.
        if (p.estavaAberto() && !(window.matchMedia && matchMedia('(max-width: 600px)').matches)) abrir(true, true);
        // Se a página tem os botões fixos de Ajuda e de tema no canto, o ícone fica na mesma
        // linha, à esquerda deles, com a mesma altura.
        var raizCss = document.documentElement.style;
        var grupoFixo = function () {
          var tema = document.querySelector('.tema-flutuante');
          var pai = tema && tema.parentElement;
          return pai && getComputedStyle(pai).position === 'fixed' ? pai : tema;
        };
        var posicionar = function () {
          var alvo = grupoFixo();
          var r = alvo && alvo.getBoundingClientRect();
          var W = document.documentElement.clientWidth, H = document.documentElement.clientHeight;
          if (r && r.height && r.top > H / 2) {
            raizCss.setProperty('--assistente-direita', Math.round(W - r.left + 10) + 'px');
            raizCss.setProperty('--assistente-base', Math.round(H - r.bottom) + 'px');
            raizCss.setProperty('--assistente-tamanho', Math.round(r.height) + 'px');
            raizCss.setProperty('--assistente-painel-direita', Math.round(W - r.right) + 'px');
          } else {
            ['--assistente-direita', '--assistente-base', '--assistente-tamanho', '--assistente-painel-direita'].forEach(function (v) { raizCss.removeProperty(v); });
          }
        };
        posicionar();
        window.addEventListener('resize', posicionar);
        window.addEventListener('load', posicionar);
        // O grupo pode mudar de largura (o botão de Ajuda abre e fecha).
        if (window.ResizeObserver && grupoFixo()) new ResizeObserver(posicionar).observe(grupoFixo());
      } else {
        var antes = document.querySelector('main .act-legend-note');
        if (antes) antes.parentNode.insertBefore(p.elemento, antes);
        else (document.querySelector('main') || document.body).appendChild(p.elemento);
      }
      publico.painel = p;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
    else montar();
  }

  // ---------- Conversa que acompanha o professor entre as páginas do painel ----------
  // O painel, Turmas e Uso do site são páginas diferentes: sem isto, a conversa sumia a cada clique.
  // Fica no sessionStorage (só esta aba; some ao fechar a aba, ao Sair ou ao Limpar) e só volta
  // para o mesmo login, reconhecido por uma marca tirada do token da sessão (o token não é guardado).

  function marcaDaSessao(token) {
    var s = String(token || '');
    var a = 0x811c9dc5, b = 0x01000193 ^ 0x5bd1e995;
    for (var i = 0; i < s.length; i++) {
      a = Math.imul(a ^ s.charCodeAt(i), 0x01000193) >>> 0;
      b = Math.imul(b ^ s.charCodeAt(i), 0x5bd1e995) >>> 0;
    }
    return ('0000000' + a.toString(16)).slice(-8) + ('0000000' + b.toString(16)).slice(-8);
  }

  function comAviso(texto, n) {
    return n ? texto + ' (' + n + (n > 1 ? ' imagens anexadas)' : ' imagem anexada)') : texto;
  }

  /** Cópia da conversa para guardar: sem imagens e com até `limite` caracteres (as perguntas mais antigas saem primeiro). */
  function conversaParaGuardar(c, marca, limite) {
    var historico = (c.historico || []).map(function (m) {
      if (!Array.isArray(m.content)) return m;
      var textos = m.content.filter(function (p) { return p && p.type === 'text'; }).map(function (p) { return p.text; });
      var imagens = m.content.filter(function (p) { return p && p.type === 'image_url'; }).length;
      return Object.assign({}, m, { content: comAviso(textos.join(' '), imagens) });
    });
    var registros = (c.registros || []).map(function (r) {
      if (r.papel !== 'aluno' || !r.imagens || !r.imagens.length) return r;
      return Object.assign({}, r, { texto: comAviso(r.texto, r.imagens.length), imagens: [] });
    });
    var saida = { versao: 1, marca: marca, historico: historico, registros: registros,
      aberto: !!c.aberto, rascunho: String(c.rascunho || '').slice(0, 4000) };
    function proxima(lista, teste) {
      for (var i = 1; i < lista.length; i++) if (teste(lista[i])) return i;
      return -1;
    }
    while (JSON.stringify(saida).length > limite) {
      var h = proxima(saida.historico, function (m) { return m.role === 'user'; });
      var r = proxima(saida.registros, function (x) { return x.papel === 'aluno'; });
      if (h < 0 && r < 0) { saida.historico = []; saida.registros = []; break; }
      if (h > 0) saida.historico = saida.historico.slice(h);
      if (r > 0) saida.registros = saida.registros.slice(r);
    }
    return saida;
  }

  /** Conversa guardada, se for do mesmo login e estiver no formato certo; senão, null. */
  function conversaGuardada(texto, marca) {
    try {
      var o = JSON.parse(texto);
      if (o && o.versao === 1 && o.marca === marca && Array.isArray(o.historico) && Array.isArray(o.registros)) return o;
    } catch (e) { /* Dado corrompido: começa uma conversa nova. */ }
    return null;
  }

  var publico = { ferramentas: ferramentas, executarFerramenta: executarFerramenta, formatar: formatar,
    estadoDaPagina: estadoDaPagina, criarPainel: criarPainel, painel: null,
    marcaDaSessao: marcaDaSessao, conversaParaGuardar: conversaParaGuardar, conversaGuardada: conversaGuardada };
  if (typeof document !== 'undefined') iniciar();
  return publico;
});

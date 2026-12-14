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
      return carregarScript('/js/assistente-graficos.js?v=20261214g', function () { return raiz.AulaAssistenteGraficos; });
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
    doc.querySelectorAll('main input, main select, main textarea, main output, main button[aria-pressed="true"], main [role="tab"][aria-selected="true"]').forEach(function (el) {
      if ((painel && painel.contains(el)) || el.disabled || el.closest('[hidden], [aria-hidden="true"]')) return;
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

  function criarPainel(opcoes) {
    var doc = opcoes.documento || document;
    var api = opcoes.api || '/assistente/api.php';
    var atividade = opcoes.atividade;
    var geral = atividade === 'site'; // fora das atividades: guia do site
    var historico = [];
    var registros = [];
    var destroemGraficos = [];
    var receitasSalvas = [];
    var chaveGraficos = 'aula-assistente:graficos:' + raiz.location.pathname + ':' + atividade;
    var ocupado = false;
    var envio = Promise.resolve();
    var tituloPagina = String(opcoes.tituloPagina || doc.title || '').replace(/\s*[·|].*$/, '').slice(0, 120);
    var estadoCapturado = [];
    var tituloTag = opcoes.emPagina ? 'h1' : 'h2';

    var painel = doc.createElement('section');
    painel.className = 'assistente' + (geral ? ' assistente-geral' : '') + (opcoes.emPagina ? ' assistente-em-pagina' : '');
    painel.setAttribute('aria-labelledby', 'assistente-titulo');
    painel.innerHTML =
      '<div class="assistente-cabecalho">' +
        '<' + tituloTag + ' id="assistente-titulo">Aula Assistente</' + tituloTag + '>' +
        '<div class="assistente-acoes">' +
          (opcoes.emPagina ? '<a class="assistente-voltar" href="' + escapar(opcoes.voltar || '/') + '">' + (geral ? 'Voltar ao site' : 'Voltar à atividade') + '</a>' :
            '<button type="button" class="assistente-nova-aba" title="Abrir o chat em uma nova aba">Abrir em nova aba</button>') +
          '<button type="button" class="assistente-limpar" title="Começar uma conversa nova">Nova conversa</button>' +
          (opcoes.aoFechar ? '<button type="button" class="assistente-fechar" aria-label="Fechar o Aula Assistente" title="Fechar">×</button>' : '') +
        '</div>' +
      '</div>' +
      (opcoes.emPagina && !geral ? '<p class="assistente-contexto">' + escapar(tituloPagina) + '</p>' : '') +
      '<p class="assistente-aviso">As respostas são geradas por um modelo de IA a partir do ' + (geral ? 'conteúdo do site' : 'material desta atividade') + ' e podem conter erros. ' +
        'As perguntas e imagens anexadas são enviadas a um serviço de IA externo: não inclua dados pessoais.</p>' +
      (opcoes.emPagina ? '' : '<p class="assistente-aviso-aba" role="status" hidden>Seu navegador bloqueou a nova aba. <a class="assistente-link" target="_blank" rel="noopener">Abrir o chat</a></p>') +
      '<div class="assistente-conversa" aria-live="polite"' + (opcoes.emPagina ? ' tabindex="0" aria-label="Conversa"' : '') + '></div>' +
      '<div class="assistente-sugestoes"></div>' +
      '<div class="assistente-anexos" aria-live="polite"></div>' +
      '<form class="assistente-form">' +
        '<label for="assistente-pergunta" class="assistente-oculto">Sua pergunta</label>' +
        '<button type="button" class="assistente-anexar" aria-label="Anexar imagem" title="Anexar foto ou imagem (até ' + MAX_ANEXOS + '). Também dá para colar uma captura de tela com Ctrl+V.">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"/></svg></button>' +
        '<input type="file" class="assistente-arquivo" accept="image/png,image/jpeg,image/webp" multiple hidden>' +
        '<textarea id="assistente-pergunta" rows="2" maxlength="2000" placeholder="' + (geral ? 'Pergunte sobre o site ou sobre matemática' : 'Pergunte sobre esta atividade ou sobre o que está na tela') + '"></textarea>' +
        '<button type="submit" class="assistente-enviar">Perguntar</button>' +
      '</form>';

    var conversa = painel.querySelector('.assistente-conversa');
    var avisoAba = painel.querySelector('.assistente-aviso-aba');
    var campo = painel.querySelector('textarea');
    var botao = painel.querySelector('.assistente-enviar');
    var sugestoes = painel.querySelector('.assistente-sugestoes');
    var caixaAnexos = painel.querySelector('.assistente-anexos');
    var arquivo = painel.querySelector('.assistente-arquivo');
    var anexos = []; // data URLs JPEG já reduzidos

    function mostrarAnexos() {
      caixaAnexos.innerHTML = '';
      anexos.forEach(function (url, i) {
        var item = doc.createElement('span');
        item.className = 'assistente-anexo';
        var img = doc.createElement('img');
        img.src = url;
        img.alt = 'Imagem anexada ' + (i + 1);
        var tirar = doc.createElement('button');
        tirar.type = 'button';
        tirar.textContent = '×';
        tirar.setAttribute('aria-label', 'Remover imagem ' + (i + 1));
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
      if (lista.length > vagas) bolha('erro', '<p>Anexe no máximo ' + MAX_ANEXOS + ' imagens por pergunta.</p>');
      var aceitas = lista.slice(0, vagas);
      reduzindo += aceitas.length;
      aceitas.reduce(function (fila, f) {
        return fila.then(function () { return reduzirImagem(f, doc); }).then(function (url) {
          reduzindo--;
          anexos.push(url);
          mostrarAnexos();
        }, function (e) { reduzindo--; bolha('erro', '<p>' + escapar(e.message) + '</p>'); });
      }, Promise.resolve());
    }

    painel.querySelector('.assistente-anexar').addEventListener('click', function () { if (!ocupado) arquivo.click(); });
    arquivo.addEventListener('change', function () {
      var lista = Array.prototype.slice.call(arquivo.files || []);
      arquivo.value = '';
      anexarArquivos(lista);
    });

    // Ctrl+V com uma captura de tela (ou imagem copiada) anexa a imagem, como no botão de anexar.
    // Texto colado segue normal; se a área de transferência tiver texto e imagem, os dois entram.
    painel.addEventListener('paste', function (ev) {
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

    (opcoes.sugestoes || []).forEach(function (s) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.textContent = s;
      b.addEventListener('click', function () { perguntar(s); });
      sugestoes.appendChild(b);
    });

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

    function postar(corpo) {
      return fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ atividade: atividade, titulo_pagina: tituloPagina }, corpo))
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (dados) {
          if (!r.ok || dados.erro) throw new Error(dados.erro || 'O Aula Assistente não respondeu (erro ' + r.status + ').');
          return dados;
        });
      });
    }

    function buscar(consulta) {
      return postar({ acao: 'buscar', consulta: consulta }).then(function (d) {
        d.fontes.forEach(function (f) { fontesDaRodada[f.id] = f; });
        return { trechos: d.trechos };
      });
    }

    var fontesDaRodada = {};

    function descreverFerramenta(nome, args, resultado) {
      try { args = JSON.parse(args || '{}'); } catch (e) { args = {}; }
      if (resultado && resultado.erro) return 'Ferramenta ' + nome + ': ' + resultado.erro;
      if (nome === 'derivar') return 'Conferido com a AulaGraph: d/dx [' + resultado.expressao + '] = ' + resultado.derivada;
      if (nome === 'avaliar') return 'Conferido com a AulaGraph: ' + resultado.expressao + ' em x = ' + numeroTexto(resultado.x) + ' vale ' +
        (resultado.valor === null ? 'indefinido' : numeroTexto(resultado.valor));
      if (nome === 'buscar_acervo') return 'Busca nos materiais: "' + (args.consulta || '') + '" (' + ((resultado && resultado.trechos) || []).length + ' trechos)';
      if (nome === 'analisar_serie') {
        var ult = resultado.somas_parciais[resultado.somas_parciais.length - 1];
        return 'Série de a_n = ' + resultado.termo + ', conferida com ' + (resultado.calculado_ate_n - resultado.inicio + 1) +
          ' termos: soma parcial ≈ ' + numeroTexto(ult.soma_parcial) + ', soma dos módulos ≈ ' + numeroTexto(ult.soma_dos_modulos);
      }
      return nome;
    }

    function guardarGraficos(receitas) {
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
            destroemGraficos.push(graficos.montar(caixa, validada));
            if (pertoDoFim) conversa.scrollTop = conversa.scrollHeight;
          });
        }).catch(function () {
          caixa.textContent = 'Não foi possível exibir este gráfico.';
        });
      });
    }

    function restaurarGraficos() {
      try {
        var salvas = JSON.parse(raiz.sessionStorage.getItem(chaveGraficos) || '[]');
        if (Array.isArray(salvas) && salvas.length) {
          receitasSalvas = salvas.slice(-12);
          registros.push({ papel: 'graficos', receitas: receitasSalvas });
          mostrarGraficos(bolha('assistente', ''), receitasSalvas);
        }
      } catch (e) { /* O histórico da aba pode estar indisponível. */ }
    }

    function rodada(n, notas, receitas) {
      return postar({ acao: 'conversar', mensagens: historico, estado: geral ? [] : (opcoes.emPagina ? estadoCapturado : estadoDaPagina(doc, painel)) }).then(function (d) {
        d.fontes.forEach(function (f) { fontesDaRodada[f.id] = f; });
        var msg = d.mensagem;
        historico.push(msg);
        if (msg.tool_calls && msg.tool_calls.length && n < MAX_RODADAS) {
          return Promise.all(msg.tool_calls.map(function (c) {
            var receita;
            return executarFerramenta(c.function.name, c.function.arguments, {
              buscar: buscar, grafico: function (validada) { receita = validada; }
            }).then(function (res) { return { receita: receita, resultado: res }; });
          })).then(function (resultados) {
            resultados.forEach(function (r, i) {
              var chamada = msg.tool_calls[i];
              if (r.receita) receitas.push(r.receita);
              else notas.push(descreverFerramenta(chamada.function.name, chamada.function.arguments, r.resultado));
              historico.push({ role: 'tool', tool_call_id: chamada.id, content: JSON.stringify(r.resultado) });
            });
            return rodada(n + 1, notas, receitas);
          });
        }
        if (msg.tool_calls && msg.tool_calls.length && !msg.content) {
          msg.content = receitas.length ? 'Veja os gráficos abaixo.' : 'Não consegui concluir a resposta. Tente reformular a pergunta.';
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
        var selo = f.tipo === 'pagina' ? '' : ' (' + (f.revisado ? 'revisado pelo professor' : (f.selo || 'exemplo não revisado')) + ')';
        var titulo = /^\/(?!\/)[^\s"'<>]*$/.test(f.url || '')
          ? '<a href="' + escapar(f.url) + '" target="_blank" rel="noopener">' + escapar(f.titulo) + '</a>' : escapar(f.titulo);
        return titulo + escapar(selo);
      }
      if (citadas.length) {
        meta.push('Fonte: ' + citadas.map(function (f, i) {
          return '<span id="assistente-fonte-' + escapar(f.id) + '">' + (citadas.length > 1 ? (i + 1) + '. ' : '') + rotuloDaFonte(f) + '</span>';
        }).join('; '));
      } else {
        var urlAtividade = '/' + atividade + '/';
        var material = fontes.find(function (f) { return f.material && f.url === urlAtividade; });
        if (material) meta.push('Material relacionado: ' + rotuloDaFonte(material));
      }
      if (r.notas.length) {
        meta.push('<details class="assistente-notas"><summary>contas conferidas (' + r.notas.length + ')</summary><ul>' +
          r.notas.map(function (t) { return '<li>' + escapar(t) + '</li>'; }).join('') + '</ul></details>');
      }
      if (d.modo === 'sem-modelo') meta.push('Modo de demonstração, sem modelo de IA.');
      if (meta.length) html += '<div class="assistente-meta">' + meta.join(' · ') + '</div>';
      var resposta = bolha('assistente', html);
      tipografar(resposta);
      mostrarGraficos(resposta, r.receitas);
    }

    function mostrarAluno(texto, imagens) {
      bolha('aluno', '<p>' + escapar(texto) + '</p>' + (imagens.length ? '<div class="assistente-miniaturas">' +
        imagens.map(function (u, i) { return '<img src="' + escapar(u) + '" alt="Imagem anexada ' + (i + 1) + '">'; }).join('') + '</div>' : ''));
    }

    function perguntar(texto) {
      texto = String(texto || '').trim();
      if ((!texto && !anexos.length) || ocupado) return;
      if (!texto) texto = anexos.length > 1 ? 'Veja as imagens que anexei.' : 'Veja a imagem que anexei.';
      ocupado = true;
      botao.disabled = true;
      campo.value = '';
      fontesDaRodada = {};
      var imagens = anexos;
      anexos = [];
      mostrarAnexos();
      mostrarAluno(texto, imagens);
      registros.push({ papel: 'aluno', texto: texto, imagens: imagens });
      var inicio = historico.length;
      historico.push({ role: 'user', content: imagens.length
        ? [{ type: 'text', text: texto }].concat(imagens.map(function (u) { return { type: 'image_url', image_url: { url: u } }; }))
        : texto });
      var espera = bolha('espera', '<p>Pensando…</p>');
      var receitas = [];
      envio = rodada(0, [], receitas).then(function (r) {
        mostrarResposta(r, fontesDaRodada);
        registros.push({ papel: 'assistente', resposta: r, fontes: fontesDaRodada });
        if (receitas.length) guardarGraficos(receitas);
      }, function (e) {
        // Desfaz a rodada inteira, inclusive pedidos de ferramenta sem resposta.
        historico.length = inicio;
        registros.push({ papel: 'erro', texto: e.message });
        bolha('erro', '<p>' + escapar(e.message) + '</p>');
        if (receitas.length) {
          registros.push({ papel: 'graficos', receitas: receitas });
          mostrarGraficos(bolha('assistente', ''), receitas);
          guardarGraficos(receitas);
        }
      }).then(function () {
        espera.remove();
        ocupado = false;
        botao.disabled = false;
        campo.focus();
      });
    }

    painel.querySelector('form').addEventListener('submit', function (ev) { ev.preventDefault(); perguntar(campo.value); });
    campo.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); perguntar(campo.value); }
    });
    if (opcoes.aoFechar) painel.querySelector('.assistente-fechar').addEventListener('click', opcoes.aoFechar);
    painel.querySelector('.assistente-limpar').addEventListener('click', function () {
      if (ocupado) return;
      historico = [];
      registros = [];
      destroemGraficos.splice(0).forEach(function (destruir) { destruir(); });
      receitasSalvas = [];
      guardarGraficos([]);
      conversa.innerHTML = '';
      campo.focus();
    });

    if (opcoes.emPagina) {
      if (raiz.opener && raiz.location.hash === '#conversa') {
        painel.classList.add('assistente-transferindo');
        var controles = painel.querySelectorAll('button, textarea');
        controles.forEach(function (el) { el.disabled = true; });
        receberDaAba().then(function (dados) {
          if (!dados) {
            bolha('erro', '<p>Não foi possível carregar a conversa da outra aba. Você pode começar por aqui.</p>');
            restaurarGraficos();
            return;
          }
          historico = dados.historico;
          registros = dados.registros;
          estadoCapturado = dados.estado;
          tituloPagina = dados.tituloPagina;
          registros.forEach(function (registro) {
            if (registro.papel === 'aluno') mostrarAluno(registro.texto, registro.imagens);
            if (registro.papel === 'assistente') mostrarResposta(registro.resposta, registro.fontes);
            if (registro.papel === 'erro') bolha('erro', '<p>' + escapar(registro.texto) + '</p>');
            if (registro.papel === 'graficos') mostrarGraficos(bolha('assistente', ''), registro.receitas);
          });
          guardarGraficos(registros.flatMap(function (r) { return r.resposta?.receitas || r.receitas || []; }));
          campo.value = dados.rascunho;
          anexos = dados.anexos;
          mostrarAnexos();
        }).finally(function () {
          painel.classList.remove('assistente-transferindo');
          controles.forEach(function (el) { el.disabled = false; });
          campo.focus();
        });
      } else restaurarGraficos();
    } else {
      restaurarGraficos();
      painel.querySelector('.assistente-nova-aba').addEventListener('click', function () {
        var estado = geral ? [] : estadoDaPagina(doc, painel);
        var destino = '/assistente/chat.php?atividade=' + encodeURIComponent(atividade) + '#conversa';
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

    return { elemento: painel, perguntar: perguntar, historico: function () { return historico; } };
  }

  // ---------- Anexos ----------

  var MAX_ANEXOS = 3;
  var LADO_MAXIMO = 1600; // px; legível para fotos de resolução e leve para enviar

  // Lê uma imagem do aluno e a devolve como JPEG reduzido (data URL). Remove também os
  // metadados da foto (como localização), porque o canvas só copia os pixels.
  function reduzirImagem(arquivo, doc) {
    return new Promise(function (ok, falha) {
      if (!/^image\/(png|jpeg|webp)$/.test(arquivo.type)) return falha(new Error('Envie uma imagem PNG, JPEG ou WebP.'));
      if (arquivo.size > 20 * 1024 * 1024) return falha(new Error('A imagem passa de 20 MB.'));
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
        if (saida.length > 1900000) return falha(new Error('Não consegui reduzir a imagem o bastante. Tente uma foto menor.'));
        ok(saida);
      };
      img.onerror = function () { URL.revokeObjectURL(url); falha(new Error('Não consegui abrir esta imagem.')); };
      img.src = url;
    });
  }

  var SUGESTOES_SITE = ['Qual atividade me ajuda a estudar integrais?', 'O que o site tem de Álgebra Linear?', 'Por onde começo em Cálculo I?'];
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
      var abrir = function (sim) {
        p.elemento.hidden = !sim;
        botao.setAttribute('aria-expanded', String(sim));
        botao.classList.toggle('aberto', sim);
        if (sim) p.elemento.querySelector('textarea').focus();
        else botao.focus();
      };
      p = criarPainel({
        atividade: atividade,
        emPagina: emPagina,
        voltar: script.getAttribute('data-voltar'),
        tituloPagina: script.getAttribute('data-titulo-pagina'),
        api: script.getAttribute('data-api') || undefined,
        sugestoes: script.hasAttribute('data-sugestoes') ? lerSugestoes(script.getAttribute('data-sugestoes')) : (atividade === 'site' ? SUGESTOES_SITE : SUGESTOES_PADRAO),
        aoFechar: flutuante ? function () { abrir(false); } : null
      });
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
        botao.title = 'Aula Assistente: tire dúvidas sobre esta atividade';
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

  var publico = { ferramentas: ferramentas, executarFerramenta: executarFerramenta, formatar: formatar,
    estadoDaPagina: estadoDaPagina, criarPainel: criarPainel, painel: null };
  if (typeof document !== 'undefined') iniciar();
  return publico;
});

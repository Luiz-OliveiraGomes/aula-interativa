/*
 * Aula Interativa: página de quiz (/quiz/?atividade=pasta).
 * Lê o banco em js/quiz-data.js. Nada é enviado ao servidor.
 */
(function () {
  'use strict';

  var ACTIVITIES = {
    'projecoes-de-superficies': ['Projeções de superfícies nos planos coordenados', 'calculo'],
    'curvas-de-nivel': ['Curvas de nível', 'calculo'],
    'superficies-de-nivel': ['Superfícies de nível', 'calculo'],
    'derivadas-parciais': ['Derivadas parciais', 'calculo'],
    'teorema-da-divergencia': ['Teorema da Divergência', 'calculo'],
    'superficies-quadricas': ['Superfícies quádricas', 'calculo'],
    'independencia-linear': ['Independência Linear', 'algebra'],
    'LILD': ['Dependência e Independência Linear em Rn', 'algebra'],
    'SomaDiretaR2': ['Soma Direta em R²', 'algebra'],
    'SomaDiretaR3': ['Soma Direta em R³', 'algebra'],
    'rotacao-de-vetores': ['Rotação de vetores', 'algebra'],
    'operadores-lineares': ['Operadores Lineares', 'algebra'],
    'transformacoes-lineares': ['Transformações lineares e não lineares', 'algebra'],
    'secoes-conicas': ['Seções Cônicas', 'algebra'],
    'IntersecaoPlano': ['Interseção de cone duplo com plano', 'algebra'],
    'intersecao-quadricas': ['Interseção de planos com quádricas', 'algebra'],
    'interseçao-hiperboloide2': ['Interseção com hiperboloide de duas folhas', 'algebra'],
    'curvasPlanas': ['Curvas planas em coordenadas polares', 'calculo'],
    'polares-3d': ['Curvas polares em 3D', 'calculo'],
    'cicloides': ['Ciclóides', 'calculo'],
    'riemann': ['Integração por Soma de Riemann', 'calculo'],
    'serie-geometrica': ['Séries Geométricas', 'calculo'],
    'serie-potencia': ['Série de Potência', 'calculo'],
    'funcoes-vetoriais': ['Funções Vetoriais', 'calculo'],
    'cinematica': ['Cinemática de partícula no R³', 'calculo'],
    'superficie-de-revolucao': ['Superfície de Revolução', 'calculo'],
    'limite-duas-var': ['Limite de Duas Variáveis', 'calculo'],
    'PlanoTangente': ['Plano Tangente', 'calculo'],
    'coordenadas-cilindricas': ['Coordenadas Cilíndricas', 'calculo'],
    'coordenadas-esfericas': ['Coordenadas Esféricas', 'calculo'],
    'projecao': ['Projeção de sólidos', 'calculo'],
    'riemann-3d': ['Integração dupla por Soma de Riemann', 'calculo'],
    'integral-dupla': ['Integrais duplas', 'calculo'],
    'integral-tripla': ['Integrais triplas', 'calculo'],
    'campo-vetorial': ['Campo vetorial', 'calculo'],
    'campo-eletrico': ['Campo elétrico de um dipolo', 'calculo'],
    'integral-linha': ['Integral de linha de campo escalar', 'calculo'],
    'super-parametrica': ['Superfícies Paramétricas', 'calculo'],
    'fluxo': ['Fluxo através de um plano', 'calculo'],
    'fluxo-parametrico': ['Fluxo em Superfícies Paramétricas', 'calculo'],
    'stokes': ['Teorema de Stokes', 'calculo'],
    'conchas-raup': ['Conchas de Raup', 'calculo'],
    'calc1-limites': ['Limites e continuidade', 'calc1'],
    'calc1-derivada': ['Derivada: da secante à tangente', 'calc1'],
    'calc1-taylor': ['Polinômios de Taylor', 'calc1'],
    'calc1-otimizacao': ['Otimização: caixa de volume fixo', 'calc1'],
    'calc1-area-entre-curvas': ['Área entre curvas e centroide', 'calc1'],
    'calc1-volume-revolucao': ['Volume de sólidos de revolução', 'calc1'],
    'calc1-comprimento-arco': ['Comprimento de arco', 'calc1'],
    'calc1-integrais-improprias': ['Integrais impróprias', 'calc1'],
    'edt-campo-direcoes': ['Campo de direções e EDOs de 1ª ordem', 'edt'],
    'edt-segunda-ordem': ['Oscilador de 2ª ordem', 'edt'],
    'edt-serie-solucao': ['Solução de EDO por séries', 'edt'],
    'edt-laplace': ['Transformada de Laplace', 'edt'],
    'edt-fourier': ['Séries de Fourier', 'edt'],
    'edt-equacao-calor': ['Equação do calor', 'edt']
  };

  // Questões das listas e provas (js/listas-data.js) que pertencem a uma atividade.
  function listQuestions(slug) {
    var data = window.AULA_LISTAS || { docs: [], questoes: [] }, docs = {};
    data.docs.forEach(function (d) { docs[d.id] = d; });
    return data.questoes.filter(function (q) { return q.atividade === slug; }).map(function (q) {
      var d = docs[q.doc] || { titulo: q.doc };
      return { id: 'l:' + q.id, text: q.enunciado || 'Exercício da lista (veja o enunciado no PDF).', options: [], answer: -1,
        num: q.estudo || !q.valor ? null : q.valor, tex: '', respHtml: q.resposta, steps: q.passos || [], estudo: !!q.estudo || !q.valor,
        source: d.titulo.replace(/ \(.*\)$/, '') + ', questão ' + q.num + (q.item ? q.item + ')' : '') + (q.pag ? ', pág. ' + q.pag : ''),
        link: '../listas/?doc=' + q.doc + '#' + q.id, figura: q.figura, figuraLegenda: q.figuraLegenda, origem: q.origem, obs: q.obs, fromList: true };
    });
  }

  // ---------- banco ----------
  function parse(src) {
    var data = {}, list = null, q = null;
    src.split('\n').forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      var tag = line.charAt(0), text = line.slice(1).trim();
      if (tag === '@') { list = data[text.normalize('NFC')] = []; q = null; return; }
      if (!list) return;
      if (tag === '?') { q = { text: text, options: [], answer: -1, num: null, tex: '', steps: [], source: '' }; list.push(q); }
      else if (!q) return;
      else if (tag === '-' || tag === '+') { if (tag === '+') q.answer = q.options.length; q.options.push(text); }
      else if (tag === '#') { var parts = text.split('||'); q.num = parts[0].trim(); q.tex = (parts[1] || parts[0]).trim(); }
      else if (tag === '>') q.steps.push(text);
      else if (tag === '&') q.source = text;
    });
    return data;
  }

  // ---------- avaliador numérico seguro (sem eval) ----------
  var AulaExpr = typeof module === 'object' && module.exports ? require('./aula-graph/expr.js') : window.AulaExpr;
  function evaluate(input) {
    var value = AulaExpr.compile(String(input), [], 'quiz').fn();
    if (!Number.isFinite(value)) throw new Error('O resultado precisa ser finito.');
    return value;
  }
  window.AulaQuizEvaluate = evaluate;

  // ---------- interface ----------
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function typeset(node) {
    var tries = 0;
    (function run() {
      if (window.MathJax && MathJax.Hub && MathJax.Hub.Queue) { MathJax.Hub.Queue(['Typeset', MathJax.Hub, node]); return; }
      if (++tries < 80) setTimeout(run, 200);
    })();
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------- rodadas sem repetição ----------
  var ROUND = 8, MAX_FIXED = 5;
  function hash(text) { var h = 2166136261; for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function storeKey(slug) { return 'aula-quiz-vistas:' + slug; }
  function loadSeen(slug) { try { var v = JSON.parse(localStorage.getItem(storeKey(slug)) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function saveSeen(slug, list) { try { localStorage.setItem(storeKey(slug), JSON.stringify(list)); } catch (e) { /* armazenamento indisponível: segue sem memória */ } }
  function markSeen(slug, id) { var seen = loadSeen(slug); if (seen.indexOf(id) < 0) { seen.push(id); saveSeen(slug, seen); } }

  function buildRound(slug, fixed, gens) {
    fixed.forEach(function (q) { if (!q.id) q.id = 'f:' + hash(q.text); });
    var seen = loadSeen(slug), restarted = false;
    var unseen = fixed.filter(function (q) { return seen.indexOf(q.id) < 0; });
    // ciclo das fixas completo: esta rodada vem só com questões geradas e o ciclo recomeça na próxima
    if (!unseen.length && fixed.length) { saveSeen(slug, []); restarted = true; unseen = gens.length ? [] : fixed.slice(); }
    var takeFixed = gens.length ? Math.min(MAX_FIXED, unseen.length) : Math.min(ROUND, unseen.length);
    var round = shuffle(unseen.slice()).slice(0, takeFixed);
    var order = shuffle(gens.map(function (_, i) { return i; })), gi = 0, guard = 0;
    while (round.length < ROUND && gens.length && guard++ < 50) {
      var g = gens[order[gi++ % order.length]];
      try {
        var made = g(mulberry(Math.floor(Math.random() * 2147483647)));
        // modelo: identifica o gerador (não a questão sorteada), para o professor ver que tipo de exercício a turma erra.
        var q = { text: made.text, options: made.options || [], answer: made.options ? made.answer : -1, num: made.num === undefined ? null : made.num, tex: made.tex || '', steps: made.steps || [], source: 'Gerada com números sorteados', generated: true, modelo: 'g:' + hash(String(g)) };
        if (round.some(function (r) { return r.text === q.text; })) continue;
        round.push(q);
      } catch (e) { /* gerador com falha: tenta o próximo */ }
    }
    // poucas questões novas: completa com fixas já vistas
    if (round.length < ROUND) shuffle(fixed.filter(function (q) { return round.indexOf(q) < 0; })).slice(0, ROUND - round.length).forEach(function (q) { round.push(q); });
    return { questions: shuffle(round), restarted: restarted, seenCount: Math.min(loadSeen(slug).length, fixed.length) };
  }
  window.AulaQuizRound = { build: buildRound, markSeen: markSeen, parse: parse };

  function slugFromUrl() {
    var p = new URLSearchParams(location.search).get('atividade') || '';
    return p.normalize('NFC');
  }

  function render() {
    var root = document.getElementById('quiz-root');
    var bank = parse(window.AULA_QUIZ_SOURCE || '');
    var slug = slugFromUrl();
    var info = ACTIVITIES[slug];
    if (info) {
      document.body.dataset.navSection = info[1];
      document.dispatchEvent(new Event('aula:navegacao'));
    }
    var fixed = (bank[slug] || []).concat(listQuestions(slug));
    var gens = (window.AULA_QUIZ_GENERATORS || {})[slug] || [];
    var round = buildRound(slug, fixed, gens);
    var questions = round.questions;
    root.replaceChildren();
    if (!info || !questions || !questions.length) {
      root.append(el('h1', 'quiz-title', 'Quiz não encontrado'));
      var p = el('p', 'quiz-lead', 'Escolha uma atividade no catálogo e use o botão "Fazer o quiz".');
      var a = el('a', 'quiz-btn', 'Ir para o catálogo'); a.href = '../index.php#atividades';
      root.append(p, a);
      return;
    }
    document.title = 'Quiz: ' + info[0] + ' · Aula Interativa';
    var back = el('a', 'quiz-back', '← Voltar à atividade');
    var version = new URLSearchParams(location.search).get('versao');
    back.href = (version === 'aulagraph' ? '/versao-teste/' : '/') + slug + '/'
      + (version === 'original' ? 'index-original.html' : '');
    var h1 = el('h1', 'quiz-title', 'Quiz: ' + info[0]);
    var fromBook = questions.some(function (q) { return /^Livro/.test(q.source); });
    var nGen = questions.filter(function (q) { return q.generated; }).length;
    var lead = el('p', 'quiz-lead', 'Rodada com ' + questions.length + ' questões: ' + (questions.length - nGen) + ' do banco fixo e ' + nGen + ' geradas com números sorteados. Responda, confira e abra a resolução passo a passo.');
    var bankInfo = el('p', 'quiz-bankinfo', 'Banco desta atividade: ' + fixed.length + ' questões fixas e ' + gens.length + ' modelos que criam questões novas a cada rodada. Você já viu ' + round.seenCount + ' de ' + fixed.length + ' questões fixas; as próximas rodadas priorizam as que faltam. O progresso fica só neste navegador.');
    root.append(back, h1, lead, bankInfo);
    if (round.restarted) root.append(el('p', 'quiz-book', 'Você já viu todas as questões fixas desta atividade. Esta rodada traz só questões geradas com números novos; na próxima, as fixas voltam desde o início.'));
    if (fromBook) {
      root.append(el('p', 'quiz-book', 'Inclui exercícios do livro "Cálculo III: Funções de Várias Variáveis", de David A. Z. Villanueva e Hector L. Carrion Salazar (UFRN). A fonte aparece em cada questão.'));
    }
    var score = el('div', 'quiz-score'); score.setAttribute('role', 'status');
    // Barra de progresso do placar: verde = acertos de primeira; lilás = as outras respondidas.
    var scoreText = el('span', 'quiz-score-texto'), bar = el('span', 'quiz-score-barra'), barOk = el('span', 'is-ok'), barDone = el('span', 'is-feito');
    bar.setAttribute('aria-hidden', 'true'); bar.append(barOk, barDone); score.append(scoreText, bar);
    var state = questions.map(function () { return null; });
    // Resultado da primeira conferência de cada questão: é o que conta na nota e no painel do professor.
    var primeira = questions.map(function () { return null; });
    var finished = el('div', 'quiz-finished'); finished.hidden = true;
    function updateScore() {
      var done = state.filter(function (s) { return s !== null; }).length;
      var right = state.filter(function (s) { return s === true; }).length, studied = state.filter(function (s) { return s === 'estudo'; }).length;
      var rightFirst = primeira.filter(function (s) { return s === true; }).length, later = right - rightFirst;
      barOk.style.width = (100 * rightFirst / questions.length) + '%';
      barDone.style.width = (100 * (done - rightFirst) / questions.length) + '%';
      scoreText.textContent = done === 0 ? 'Nenhuma questão respondida ainda.' : 'Respondidas: ' + done + ' de ' + questions.length + ' · Acertos de primeira: ' + rightFirst + (later > 0 ? ' · Acertou depois de tentar de novo: ' + later : '') + (studied ? ' · Estudadas (sem correção automática): ' + studied : '');
      if (done === questions.length && finished.hidden) {
        finished.hidden = false;
        try {
          var corrigidas = questions.length - studied;
          // Nota guardada só com login do aluno, na conta (js/aluno-progresso.js, docs/login-aluno.md).
          // Vale o acerto de primeira: tentar de novo até acertar não muda a nota.
          if (corrigidas > 0 && window.AulaAluno && window.AulaAluno.logado()) {
            window.AulaAluno.enviar({ tipo: 'nota', atividade: slug, nota: Math.round(100 * rightFirst / corrigidas) });
          }
        } catch (e) {}
        finished.replaceChildren(el('strong', '', 'Rodada concluída: ' + rightFirst + ' acerto' + (rightFirst === 1 ? '' : 's') + ' de primeira em ' + (questions.length - studied) + ' questões com correção automática' + (later > 0 ? ' (e mais ' + later + ' depois de tentar de novo)' : '') + (studied ? ' e ' + studied + ' estudadas' : '') + '.'), el('span', '', ' A próxima rodada traz outras questões.'));
        var again = el('button', 'quiz-btn', 'Nova rodada com outras questões'); again.type = 'button';
        again.addEventListener('click', function () { render(); window.scrollTo(0, 0); });
        finished.append(document.createElement('br'), again);
      }
    }
    var contadas = {};
    function umaLinha(t, max) { return String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max); }
    // Resposta certa em texto: a alternativa certa, ou a resposta numérica como a página a mostra.
    function textoCorreto(q) {
      if (q.options && q.options.length && q.answer >= 0) return q.options[q.answer];
      if (q.respHtml) return q.respHtml;
      if (q.tex) return '\\(' + q.tex + '\\)';
      return q.num === null || q.num === undefined ? '' : String(q.num);
    }
    function answered(qi, resposta) {
      var q = questions[qi];
      if (q.id) markSeen(slug, q.id);
      if (typeof state[qi] === 'boolean' && primeira[qi] === null) primeira[qi] = state[qi];
      // Contador somado para o painel do professor (api/uso.php): só a primeira conferência de cada questão
      // na rodada. As fixas e as da lista vão pelo identificador; as geradas, pelo modelo (g:…). Nada identifica o aluno.
      var qid = q.id || q.modelo;
      if (!qid || contadas[qi] || typeof state[qi] !== 'boolean') return;
      contadas[qi] = true;
      var evento = { tipo: 'quiz', atividade: slug, questao: String(qid).slice(0, 82), acertou: state[qi], texto: umaLinha(q.text, 160),
        // A resposta dada (valor digitado ou texto da alternativa) e a certa, para o professor ver o que a turma respondeu.
        resposta: umaLinha(resposta, 100), correta: umaLinha(textoCorreto(q), 100) };
      // Com login, a conta guarda se o aluno acertou a questão na primeira resposta (o servidor fica com a primeira).
      if (window.AulaAluno && window.AulaAluno.logado()) window.AulaAluno.enviar(evento);
      try {
        fetch('/api/uso.php', { method: 'POST', keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(evento) }).catch(function () {});
      } catch (e) {}
    }
    root.append(score);
    updateScore();

    var list = el('ol', 'quiz-list');
    questions.forEach(function (q, qi) {
      var li = el('li', 'quiz-card');
      var head = el('div', 'quiz-head');
      head.append(el('span', 'quiz-num', 'Questão ' + (qi + 1)));
      if (q.source) {
        var src = el(q.link ? 'a' : 'span', 'quiz-source' + (/^Livro/.test(q.source) ? ' is-book' : (q.generated ? ' is-gen' : (q.fromList ? ' is-list' : ''))), q.source);
        if (q.link) { src.href = q.link; src.title = 'Ver esta questão na lista completa'; }
        head.append(src);
      }
      var stmt = el('p', 'quiz-stmt', q.text);
      li.append(head, stmt);
      if (q.figura) {
        var fig = el('figure', 'quiz-figure'); var img = el('img'); img.src = q.figura; img.alt = q.figuraLegenda || 'Figura original do exercício'; img.loading = 'lazy';
        fig.append(img); if (q.figuraLegenda) fig.append(el('figcaption', '', q.figuraLegenda)); li.append(fig);
      }
      var feedback = el('p', 'quiz-feedback'); feedback.hidden = true; feedback.setAttribute('role', 'status');
      var check = el('button', 'quiz-btn', 'Conferir'); check.type = 'button';
      var group;
      if (q.estudo) {
        group = el('div', 'quiz-study');
        group.append(el('p', 'quiz-hint', 'Exercício de estudo: a resposta é uma expressão ou depende de interpretação, então não há correção automática. Resolva no papel e compare com a resolução.'));
        check.textContent = 'Marcar como estudada';
        check.addEventListener('click', function () {
          state[qi] = 'estudo'; answered(qi); updateScore();
          feedback.hidden = false; feedback.textContent = 'Marcada como estudada. Abra a resolução para comparar.';
        });
      } else if (q.num !== null) {
        group = el('div', 'quiz-numeric');
        var label = el('label', '', 'Sua resposta: ');
        var input = el('input'); input.type = 'text'; input.inputMode = 'text'; input.autocomplete = 'off'; input.spellcheck = false;
        input.placeholder = 'ex.: 8/3, 2pi, sqrt(3), ln(2)/6';
        input.setAttribute('aria-label', 'Resposta da questão ' + (qi + 1));
        label.append(input); group.append(label);
        group.append(el('small', 'quiz-hint', 'Aceita frações, pi, e, sqrt( ), ln( ), sen/sin, cos e potências com ^. Também vale o valor aproximado com 3 algarismos significativos.'));
        input.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check.click(); } });
        check.addEventListener('click', function () {
          feedback.hidden = false; feedback.classList.remove('is-right', 'is-wrong');
          var given;
          try { given = evaluate(input.value); } catch (e) { feedback.textContent = 'Não consegui ler essa expressão. Tente algo como 8/3, 2*pi ou sqrt(2).'; return; }
          var expected = evaluate(q.num);
          var ok = Math.abs(given - expected) <= Math.max(1e-6, 2e-3 * Math.abs(expected));
          state[qi] = ok; answered(qi, input.value); updateScore();
          feedback.classList.add(ok ? 'is-right' : 'is-wrong');
          feedback.innerHTML = ''; feedback.textContent = ok ? (q.respHtml ? 'Correto! Resposta: ' + q.respHtml.replace(/<[^>]+>/g, '') : 'Correto! Resposta: \\(' + q.tex + '\\).') : 'Errado. Você respondeu ≈ ' + String(Number(given.toPrecision(6))).replace('.', ',') + '. Tente de novo ou veja a resolução.';
          typeset(feedback);
        });
      } else {
        group = el('fieldset', 'quiz-options');
        group.append(el('legend', 'sr-only', 'Alternativas da questão ' + (qi + 1)));
        var order = shuffle(q.options.map(function (_, i) { return i; }));
        order.forEach(function (oi) {
          var lab = el('label', 'quiz-option');
          var radio = el('input'); radio.type = 'radio'; radio.name = 'q' + qi; radio.value = String(oi);
          lab.append(radio, el('span', '', q.options[oi]));
          group.append(lab);
        });
        check.addEventListener('click', function () {
          var chosen = group.querySelector('input:checked');
          feedback.hidden = false; feedback.classList.remove('is-right', 'is-wrong');
          if (!chosen) { feedback.textContent = 'Escolha uma alternativa antes de conferir.'; return; }
          var ok = Number(chosen.value) === q.answer;
          state[qi] = ok; answered(qi, q.options[Number(chosen.value)]); updateScore();
          feedback.classList.add(ok ? 'is-right' : 'is-wrong');
          feedback.textContent = ok ? 'Correto!' : 'Errado. Tente outra alternativa ou veja a resolução.';
        });
      }
      li.append(group, check, feedback);
      if (q.steps.length) {
        var det = el('details', 'quiz-solution');
        var sum = el('summary', '', 'Ver resolução');
        det.append(sum);
        var steps = el('ol', 'quiz-steps');
        q.steps.forEach(function (s) { steps.append(el('li', '', s)); });
        var ans = el('p', 'quiz-answer'); ans.innerHTML = 'Resposta: ' + (q.respHtml || (q.num !== null ? '\\(' + q.tex + '\\)' : q.options[q.answer]));
        det.append(steps, ans);
        if (q.fromList) {
          det.append(el('p', 'quiz-origin', q.origem === 'gabarito' ? 'A resposta confere com o gabarito do arquivo; passo a passo elaborado para a plataforma.' : q.origem === 'professor' ? 'Resolução do professor.' : 'Resolução elaborada para a plataforma.'));
          if (q.obs) { var ob = el('p', 'quiz-obs'); ob.innerHTML = '<strong>Observação:</strong> ' + q.obs; det.append(ob); }
        }
        li.append(det);
      }
      list.append(li);
    });
    root.append(list, finished);

    var actions = el('div', 'quiz-actions');
    var redo = el('button', 'quiz-btn quiz-btn-ghost', 'Nova rodada com outras questões'); redo.type = 'button';
    redo.addEventListener('click', function () { render(); window.scrollTo(0, 0); });
    var back2 = el('a', 'quiz-btn', 'Voltar à atividade'); back2.href = back.href;
    actions.append(redo, back2);
    root.append(actions);
    typeset(root);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();

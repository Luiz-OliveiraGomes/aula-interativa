// Banco de questões do editor do quiz da aula (professor/quizzes.php, 19/12/2026).
// Lista as questões dos outros quizzes do professor (dados em #quiz-banco-dados) e insere uma cópia
// no fim do editor pelo mesmo caminho do "colar texto" (window.AulaQuizEditor.importarTexto).
(function () {
  'use strict';
  var dadosEl = document.getElementById('quiz-banco-dados');
  var lista = document.getElementById('quiz-banco-lista');
  if (!dadosEl || !lista) return;
  var banco;
  try { banco = JSON.parse(dadosEl.textContent); } catch (e) { return; }
  if (!Array.isArray(banco)) return;
  var busca = document.getElementById('quiz-banco-busca');
  var ordem = document.getElementById('quiz-banco-ordem');
  var LETRAS = 'abcdefgh';
  var MAX = 60;
  banco.forEach(function (q, i) { q.pos = i; q.busca = normalizar([q.enunciado].concat(q.opcoes, q.origem).join(' ')); });

  function normalizar(t) {
    return String(t || '').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
  }
  function pontos(p) { return String(Math.round(Number(p || 1) * 100) / 100).replace('.', ','); }
  // Mesmo formato do "Escrever ou colar": enunciado, alternativas (com * na correta) e pontos.
  function comoTexto(q) {
    var enunciado = String(q.enunciado).replace(/\r/g, '').replace(/\n\s*\n+/g, '\n');
    var linhas = ['1) ' + enunciado];
    q.opcoes.forEach(function (o, j) {
      if (String(o).trim() === '') return;
      linhas.push((j === q.correta ? '*' : '') + LETRAS[j] + ') ' + String(o).replace(/\s+/g, ' ').trim());
    });
    linhas.push('pontos: ' + pontos(q.pontos));
    return linhas.join('\n');
  }
  function selo(q) {
    if (q.taxa === null || q.taxa === undefined || !q.responderam) return null;
    var p = Math.round(q.taxa * 100);
    var s = document.createElement('span');
    s.className = 'quiz-analise-nivel quiz-analise-' + (q.taxa < 0.4 ? 'dificil' : (q.taxa >= 0.8 ? 'facil' : 'media'));
    s.textContent = p + '% acertaram (' + q.responderam + ')';
    return s;
  }
  function desenhar() {
    var termos = normalizar(busca.value).split(' ').filter(Boolean);
    var itens = banco.filter(function (q) { return termos.every(function (t) { return q.busca.indexOf(t) >= 0; }); });
    if (ordem.value) {
      var semTaxa = ordem.value === 'dificeis' ? 2 : -1;
      itens.sort(function (a, b) {
        var ta = a.taxa === null ? semTaxa : a.taxa, tb = b.taxa === null ? semTaxa : b.taxa;
        return (ordem.value === 'dificeis' ? ta - tb : tb - ta) || a.pos - b.pos;
      });
    }
    lista.replaceChildren();
    if (!itens.length) {
      var vazio = document.createElement('li');
      vazio.className = 'quiz-banco-vazio';
      vazio.textContent = 'Nenhuma questão com essas palavras.';
      lista.append(vazio);
      return;
    }
    itens.slice(0, MAX).forEach(function (q) {
      var li = document.createElement('li');
      var corpo = document.createElement('div');
      corpo.className = 'quiz-banco-corpo';
      var enun = document.createElement('p');
      enun.className = 'quiz-banco-enunciado';
      enun.textContent = q.enunciado;
      var meta = document.createElement('p');
      meta.className = 'turma-sub';
      meta.textContent = q.opcoes.filter(function (o) { return String(o).trim(); }).length + ' alternativas · ' + pontos(q.pontos) + ' pt · de “' + (q.origem || 'sem título') + '”';
      var s = selo(q);
      if (s) { meta.append(' '); meta.append(s); }
      var certa = document.createElement('p');
      certa.className = 'quiz-banco-certa';
      certa.textContent = q.opcoes[q.correta] !== undefined ? 'Correta: ' + LETRAS[q.correta] + ') ' + q.opcoes[q.correta] : 'Sem alternativa correta marcada';
      corpo.append(enun, certa, meta);
      var botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'turma-btn turma-btn-pequeno';
      botao.textContent = q.inserida ? 'Inserir de novo' : 'Inserir';
      botao.addEventListener('click', function () {
        var editor = window.AulaQuizEditor;
        if (!editor || !editor.importarTexto(comoTexto(q))) { botao.textContent = 'Não deu para inserir'; return; }
        q.inserida = true;
        botao.textContent = 'Inserida ✓';
        var ultima = document.querySelector('#quiz-questoes > .quiz-aula-questao:last-child');
        if (ultima) ultima.classList.add('quiz-banco-recem');
        setTimeout(function () { botao.textContent = 'Inserir de novo'; if (ultima) ultima.classList.remove('quiz-banco-recem'); }, 2200);
      });
      li.append(corpo, botao);
      lista.append(li);
    });
    if (itens.length > MAX) {
      var mais = document.createElement('li');
      mais.className = 'quiz-banco-vazio';
      mais.textContent = 'Mostrando ' + MAX + ' de ' + itens.length + '. Use a busca para achar as outras.';
      lista.append(mais);
    }
    if (window.MathJax && MathJax.Hub) MathJax.Hub.Queue(['Typeset', MathJax.Hub, lista]);
  }
  var espera;
  busca.addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(desenhar, 150); });
  ordem.addEventListener('change', desenhar);
  var caixa = document.getElementById('quiz-banco');
  // Só monta a lista (e o MathJax) quando o professor abre o banco.
  var montado = false;
  caixa.addEventListener('toggle', function () { if (caixa.open && !montado) { montado = true; desenhar(); } });
})();

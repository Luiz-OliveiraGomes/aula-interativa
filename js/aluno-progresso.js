/*
 * Aula Interativa: progresso do aluno logado (api/progresso.php).
 * Só fala com o servidor quando há a marca aula_aluno_logado=1, gravada pela conta do aluno (aluno/lib.php).
 * Sem login, nada é pedido nem guardado.
 *   AulaAluno.estado()  → Promise com {nome, atividades: {pasta: {vezes, ultima}}, notas: {pasta: 0..100}, recentes, csrf} ou null
 *   AulaAluno.enviar(e) → manda {tipo: 'abertura'|'quiz'|'nota', atividade, …} com o token CSRF
 * Usado por js/activity-extras.js, js/quiz-page.js e js/progresso-inicio.js.
 */
(function () {
  'use strict';
  if (window.AulaAluno) return;
  var pedido = null;

  function logado() {
    return /(?:^|;\s*)aula_aluno_logado=1(?:;|$)/.test(document.cookie);
  }

  function estado() {
    if (!logado()) return Promise.resolve(null);
    if (!pedido) {
      pedido = fetch('/api/progresso.php', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (e) { return e && e.logado ? e : null; })
        .catch(function () { return null; });
    }
    return pedido;
  }

  function enviar(evento) {
    return estado().then(function (e) {
      if (!e || !e.csrf) return null;
      return fetch('/api/progresso.php', {
        method: 'POST', credentials: 'same-origin', keepalive: true,
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': e.csrf },
        body: JSON.stringify(evento)
      }).then(function (r) { return r.ok; }).catch(function () { return false; });
    });
  }

  window.AulaAluno = { logado: logado, estado: estado, enviar: enviar };
})();

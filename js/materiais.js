/* Aula Interativa: filtro por disciplina na página de materiais */
(function () {
  'use strict';
  var buttons = document.querySelectorAll('.mat-filter [data-filter]');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter;
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      // Consulta no clique: inclui os grupos inseridos depois por materiais-professor.js.
      document.querySelectorAll('#notas [data-disc]').forEach(function (t) {
        if (t.classList.contains('mat-card')) return; // os cartões seguem o grupo
        t.hidden = f !== 'all' && t.dataset.disc !== f;
      });
    });
  });
})();

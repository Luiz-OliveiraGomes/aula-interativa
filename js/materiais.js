/* Aula Interativa: filtro por disciplina na página de materiais */
(function () {
  'use strict';
  document.addEventListener('click', function (event) {
    const b = event.target.closest?.('.mat-filter [data-filter]');
    if (!b) return;
    const group = b.closest('.mat-filter');
    const section = group.closest('.mat-section');
    const filter = b.dataset.filter;
    group.querySelectorAll('[data-filter]').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    section.querySelectorAll('.mat-card').forEach(card => {
      const disc = card.dataset.disc || card.closest('.mat-grid')?.dataset.disc;
      card.toggleAttribute('data-filtro-oculto', filter !== 'all' && disc !== filter);
    });
    section.querySelectorAll('.mat-grid').forEach(grade => {
      const ocultar = !grade.querySelector('.mat-card:not([hidden]):not([data-filtro-oculto])');
      grade.toggleAttribute('data-filtro-oculto', ocultar);
      let anterior = grade.previousElementSibling;
      while (anterior?.matches('.mat-subtitle, .mat-tip')) {
        anterior.toggleAttribute('data-filtro-oculto', ocultar);
        if (anterior.classList.contains('mat-subtitle')) break;
        anterior = anterior.previousElementSibling;
      }
    });
  });
})();

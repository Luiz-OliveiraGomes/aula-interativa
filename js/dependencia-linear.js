(function () {
  'use strict';

  const form = document.querySelector('[data-aula-migracao] form');
  if (!form) return;

  form.addEventListener('click', event => {
    const example = event.target.closest('[data-matriz-exemplo], [data-vetores-exemplo]');
    if (!example) return;

    if (example.hasAttribute('data-matriz-exemplo')) {
      form.elements.matriz.value = example.dataset.matrizExemplo.split('|').join('\n');
    } else {
      const [u, v, w = ''] = example.dataset.vetoresExemplo.split('|');
      form.elements.u.value = u;
      form.elements.v.value = v;
      form.elements.w.value = w;
    }
    form.requestSubmit();
  });
}());

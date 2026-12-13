(function () {
  'use strict';

  const cabecalho = document.querySelector('.home-header');
  if (cabecalho) {
    window.addEventListener('pagereveal', event => {
      if (!event.viewTransition) return;
      cabecalho.setAttribute('data-aguarda-transicao', '');
      const animar = () => cabecalho.removeAttribute('data-aguarda-transicao');
      event.viewTransition.finished.then(animar, animar);
    });

    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      cabecalho.setAttribute('data-aguarda-transicao', '');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        cabecalho.removeAttribute('data-aguarda-transicao');
      }));
    });
  }

  if (!('IntersectionObserver' in window)) return;
  const preferencia = matchMedia('(prefers-reduced-motion: reduce)');
  const seletores = [
    'main > h1, main > section > h2, .activity-page h1',
    '.activity-card, .featured-card, .contact-copy > h2, .contact-form',
    '.sobre-hero > :is(h1, p), .sobre-numero, .sobre-linha > li, .pessoa, .sobre-bloco',
    '.mat-index, .mat-card, .mat-lead, .guide-topic > h2',
    '.lista-tabs, .lista-doc, .quiz-lead, .quiz-card',
    '.activity-page .learning-intro > :is(h2, p), .aula-extras > h2'
  ].join(', ');
  const registrados = new WeakSet();
  const observador = new IntersectionObserver(entradas => {
    let ordem = 0;
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      const elemento = entrada.target;
      observador.unobserve(elemento);
      if (preferencia.matches || elemento.contains(document.activeElement)) continue;
      elemento.style.setProperty('--aula-atraso', Math.min(ordem++, 4) * 42 + 'ms');
      elemento.classList.add('aula-aparece');
    }
  }, { threshold: 0.08 });

  function observar(elemento) {
    if (registrados.has(elemento)) return;
    registrados.add(elemento);
    observador.observe(elemento);
  }

  function encontrar(raiz) {
    if (raiz.matches?.(seletores)) observar(raiz);
    raiz.querySelectorAll(seletores).forEach(observar);
  }

  function iniciar() {
    encontrar(document);
    const dinamicos = document.querySelectorAll('#quiz-root, #listas-root, #featured-activities, #root');
    if (!dinamicos.length) return;
    const mudancas = new MutationObserver(registros => {
      for (const registro of registros) {
        for (const no of registro.addedNodes) {
          if (no instanceof HTMLElement) encontrar(no);
        }
      }
    });
    dinamicos.forEach(raiz => mudancas.observe(raiz, { childList: true, subtree: true }));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();
})();

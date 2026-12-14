(function () {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('home-navigation');
  if (!toggle || !navigation) return;

  // Login da área do professor, depois de "Contato" (só administradores por enquanto).
  if (!navigation.querySelector('a[data-nav-login]')) {
    const login = document.createElement('a');
    login.href = '/professor/';
    // Com alguém logado (marca aula_prof_logado, gravada pela área do professor), o link vira "Painel".
    login.textContent = /(?:^|;\s*)aula_prof_logado=1(?:;|$)/.test(document.cookie) ? 'Painel' : 'Login';
    login.dataset.navLogin = '';
    const contato = [...navigation.querySelectorAll(':scope > a')].find(a => a.textContent.trim() === 'Contato');
    if (contato) contato.after(login);
    else navigation.insertBefore(login, navigation.querySelector(':scope > a.button') || null);
  }

  toggle.addEventListener('click', function () {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navigation.classList.toggle('is-open', open);
  });
  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navigation.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
})();

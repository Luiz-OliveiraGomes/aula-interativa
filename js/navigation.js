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

  const groups = navigation.hasAttribute('data-menu-agrupado')
    ? [...navigation.querySelectorAll(':scope > details')]
    : [];

  function closeGroups(except) {
    groups.forEach(group => {
      if (group !== except) group.open = false;
    });
  }

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navigation.classList.toggle('is-open', open);
    if (!open) closeGroups();
  }

  toggle.addEventListener('click', function () {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  if (groups.length) {
    groups.forEach(group => {
      group.addEventListener('toggle', function () {
        if (group.open) closeGroups(group);
      });
    });
    document.addEventListener('click', function (event) {
      if (!navigation.contains(event.target)) closeGroups();
    });
    navigation.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      const current = groups.find(group => group.open && group.contains(event.target));
      if (current) {
        current.open = false;
        current.querySelector('summary').focus();
        event.preventDefault();
      } else if (navigation.classList.contains('is-open')) {
        setMenuOpen(false);
        toggle.focus();
        event.preventDefault();
      }
    });
  }

  const categoryHash = { calc1: '#calculo-1', calculo: '#calculo', edt: '#edt', algebra: '#algebra-linear' };
  const brand = navigation.closest('.home-header')?.querySelector('a.home-brand');

  function cleanPath(path) {
    return path.replace(/^\/versao-teste(?=\/|$)/, '').replace(/\/index\.(?:php|html)$/i, '').replace(/\/+$/, '') || '/';
  }

  function updateCurrent() {
    const path = cleanPath(location.pathname);
    const category = categoryHash[document.body.dataset.navSection];
    const comparableHash = hash => hash.replace(/^#lista-/, '#');
    const hash = comparableHash(location.hash);
    const links = [...navigation.querySelectorAll('a[href]')].map(link => ({
      link,
      url: new URL(link.href)
    })).filter(({ url }) => url.origin === location.origin);
    const current = category
      ? links.find(({ url }) => cleanPath(url.pathname) === '/' && comparableHash(url.hash) === category)?.link
      : links.find(({ url }) => cleanPath(url.pathname) === path && comparableHash(url.hash) === hash)?.link
        || (path !== '/' ? links.find(({ url }) => {
          const base = cleanPath(url.pathname);
          return !url.hash && base !== '/' && (path === base || path.startsWith(base + '/'));
        })?.link : undefined);
    navigation.querySelectorAll('a[aria-current]').forEach(link => link.removeAttribute('aria-current'));
    brand?.removeAttribute('aria-current');
    if (current) {
      current.setAttribute('aria-current', category || current.hash || cleanPath(current.pathname) !== path ? 'location' : 'page');
    } else if (path === '/' && (!hash || hash === '#myPage')) {
      brand?.setAttribute('aria-current', 'page');
    }
  }

  updateCurrent();
  document.addEventListener('DOMContentLoaded', updateCurrent, { once: true });
  document.addEventListener('aula:navegacao', updateCurrent);
  window.addEventListener('hashchange', updateCurrent);
  window.addEventListener('pageshow', updateCurrent);
})();

document.querySelectorAll('#home-navigation:not([data-menu-agrupado]) a').forEach(function (link) {
  if (link.textContent.trim() === 'Sobre') link.href = '/sobre-o-projeto/';
});

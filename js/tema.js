/* Aula Interativa: alternância entre modo claro e escuro.
   A escolha fica salva neste navegador (localStorage 'aula-tema'); sem escolha, segue o sistema.
   O atributo data-tema já é aplicado por um pequeno script no <head> de cada página, para não piscar. */
(function () {
  'use strict';
  var CHAVE = 'aula-tema', raiz = document.documentElement;
  var midia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function salvo() { try { var t = localStorage.getItem(CHAVE); return t === 'claro' || t === 'escuro' ? t : null; } catch (e) { return null; } }
  function sistema() { return midia && midia.matches ? 'escuro' : 'claro'; }
  function atual() { return raiz.getAttribute('data-tema') === 'escuro' ? 'escuro' : 'claro'; }

  function aplicar(tema, animar) {
    if (animar) { raiz.setAttribute('data-tema-transicao', ''); setTimeout(function () { raiz.removeAttribute('data-tema-transicao'); }, 350); }
    raiz.setAttribute('data-tema', tema);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
    meta.content = tema === 'escuro' ? '#1e1722' : '#351045';
    document.querySelectorAll('.tema-toggle').forEach(atualizarBotao);
    if (document.body) ajustarPagina();
    try { window.dispatchEvent(new CustomEvent('aula-tema', { detail: { tema: tema } })); } catch (e) {}
  }

  function atualizarBotao(b) {
    var escuro = atual() === 'escuro';
    b.setAttribute('aria-pressed', escuro ? 'true' : 'false');
    b.setAttribute('aria-label', escuro ? 'Mudar para o modo claro' : 'Mudar para o modo escuro');
    b.title = escuro ? 'Modo claro' : 'Modo escuro';
  }

  var ICONES = '<svg class="tema-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg>' +
    '<svg class="tema-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';

  function criarBotao() {
    if (document.querySelector('.tema-toggle')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tema-toggle'; b.innerHTML = ICONES;
    b.addEventListener('click', function () {
      var novo = atual() === 'escuro' ? 'claro' : 'escuro';
      try { localStorage.setItem(CHAVE, novo); } catch (e) {}
      aplicar(novo, true);
    });
    var cab = document.querySelector('.header-inner');
    var menu = cab && cab.querySelector('.menu-toggle');
    b.classList.add('tema-flutuante'); document.body.appendChild(b);


    atualizarBotao(b);
  }


  /* ---- Cores definidas dentro das próprias páginas (<style> e style="...") ----
     Mesma regra de tools/gerar-tema-escuro.py: fundos claros escurecem, textos escuros clareiam.
     Superfícies de gráfico e molduras de imagem ficam como estão. */
  var POUPAR = /jxg|canvas|ggb|geogebra|applet|webgl|three|euclidian|act-plot-area|image|img|thumb|figure|figura|picture|miniatura|home-header|home-footer|header-inner|menu-toggle|tema-toggle/i;
  var COR_RE = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/gi;
  function lerCor(c) {
    c = c.toLowerCase();
    if (c === 'white') return [255, 255, 255, 1];
    if (c === 'black') return [0, 0, 0, 1];
    if (c[0] === '#') {
      var h = c.slice(1); if (h.length === 3 || h.length === 4) h = h.split('').map(function (x) { return x + x; }).join('');
      if (h.length !== 6 && h.length !== 8) return null;
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
    }
    var m = c.match(/[\d.]+%?/g); if (!m || m.length < 3) return null;
    return [parseFloat(m[0]), parseFloat(m[1]), parseFloat(m[2]), m[3] !== undefined ? (m[3].slice(-1) === '%' ? parseFloat(m[3]) / 100 : parseFloat(m[3])) : 1];
  }
  function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    return [h, s, l];
  }
  function rgbDe(h, s, l) {
    function f(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
    if (!s) return [l * 255, l * 255, l * 255];
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255];
  }
  function mapear(c, papel) {
    var v = lerCor(c); if (!v || v[3] < 0.6) return null;
    var t = hsl(v[0], v[1], v[2]), h = t[0], s = t[1], l = t[2], l2, s2, croma = s * (1 - Math.abs(2 * l - 1));
    if (papel === 'texto') { if (l >= 0.55) return null; l2 = Math.max(0.66, 1 - l * 0.85); s2 = Math.min(s, 0.45); }
    else if (papel === 'fundo') { if (l < 0.6) return null; l2 = 0.09 + (1 - l) * 0.55; s2 = s * 0.55; if (croma < 0.09) { h = 280 / 360; s2 = 0.2; } }
    else { if (l >= 0.6) { l2 = 0.2 + (1 - l) * 0.5; s2 = s * 0.5; if (croma < 0.09) { h = 280 / 360; s2 = 0.15; } } else if (l < 0.3) { l2 = 0.42; s2 = s * 0.7; } else return null; }
    var o = rgbDe(h, s2, l2).map(function (x) { return Math.round(Math.max(0, Math.min(255, x))); });
    return v[3] >= 0.999 ? 'rgb(' + o.join(', ') + ')' : 'rgba(' + o.join(', ') + ', ' + v[3].toFixed(3) + ')';
  }
  function papelDe(prop) {
    if (prop === 'color' || prop === 'fill' || prop === 'caret-color' || prop === '-webkit-text-fill-color') return 'texto';
    if (prop.indexOf('background') === 0) return 'fundo';
    if (prop.indexOf('border') === 0 || prop.indexOf('outline') === 0) return 'borda';
    return null;
  }
  function converter(valor, papel) {
    if (/url\(/.test(valor)) return null;
    var mudou = false, novo = valor.replace(COR_RE, function (c) { var m = mapear(c, papel); if (m) { mudou = true; return m; } return c; });
    return mudou ? novo : null;
  }
  var PREFIXO = 'html[data-tema="escuro"]';
  function regrasEscuras(lista) {
    var out = [];
    Array.prototype.forEach.call(lista, function (r) {
      if (r.cssRules && r.media) { var dentro = regrasEscuras(r.cssRules); if (dentro) out.push('@media ' + r.media.mediaText + '{' + dentro + '}'); return; }
      if (!r.selectorText || !r.style || POUPAR.test(r.selectorText)) return;
      var decl = [];
      for (var i = 0; i < r.style.length; i++) {
        var prop = r.style[i], papel = papelDe(prop); if (!papel) continue;
        var novo = converter(r.style.getPropertyValue(prop), papel);
        if (novo) decl.push(prop + ':' + novo + (r.style.getPropertyPriority(prop) ? ' !important' : ''));
      }
      if (decl.length) out.push(r.selectorText.split(',').map(function (x) { x = x.trim(); return /^(html|:root)\b/.test(x) ? x.replace(/^(html|:root)/, PREFIXO) : PREFIXO + ' ' + x; }).join(',') + '{' + decl.join(';') + '}');
    });
    return out.join('\n');
  }
  function estilosDaPagina() {
    if (document.getElementById('tema-escuro-local')) return;
    var css = [];
    Array.prototype.forEach.call(document.querySelectorAll('style'), function (st) {
      if (st.id === 'tema-escuro-local' || /mjx|MathJax/i.test(st.id || '') || !st.sheet) return;
      try { css.push(regrasEscuras(st.sheet.cssRules)); } catch (e) {}
    });
    var txt = css.filter(Boolean).join('\n'); if (!txt) return;
    var el = document.createElement('style'); el.id = 'tema-escuro-local'; el.textContent = txt; document.head.appendChild(el);
  }
  var PROPS = ['color', 'background-color', 'background', 'background-image', 'border-color', 'border', 'border-top', 'border-bottom', 'border-left', 'border-right', 'outline-color', 'fill'];
  function estiloEmLinha(raizEl) {
    var escuro = atual() === 'escuro';
    var els = raizEl.querySelectorAll ? raizEl.querySelectorAll('[style]') : [];
    var lista = raizEl.hasAttribute && raizEl.hasAttribute('style') ? [raizEl].concat(Array.prototype.slice.call(els)) : els;
    Array.prototype.forEach.call(lista, function (el) {
      if (el.closest && el.closest('canvas,svg,.jxgbox,[class*="GeoGebra"],[class*="ggb"],.home-header,.home-footer,mjx-container')) return;
      if (escuro) {
        if (el.hasAttribute('data-tema-orig')) return;
        var orig = {}, mudou = false;
        PROPS.forEach(function (p) {
          var v = el.style.getPropertyValue(p); if (!v) return;
          var papel = papelDe(p), novo = papel && converter(v, papel);
          if (novo) { orig[p] = v; el.style.setProperty(p, novo, el.style.getPropertyPriority(p)); mudou = true; }
        });
        if (mudou) el.setAttribute('data-tema-orig', JSON.stringify(orig));
      } else if (el.hasAttribute('data-tema-orig')) {
        try { var o = JSON.parse(el.getAttribute('data-tema-orig')); Object.keys(o).forEach(function (p) { el.style.setProperty(p, o[p]); }); } catch (e) {}
        el.removeAttribute('data-tema-orig');
      }
    });
  }
  var observador = null;
  function ajustarPagina() {
    if (!document.body) return;
    estilosDaPagina();
    estiloEmLinha(document.body);
    if (!observador && window.MutationObserver) {
      var fila = [], agendado = false;
      observador = new MutationObserver(function (ms) {
        ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) fila.push(n); }); });
        if (fila.length && !agendado) { agendado = true; setTimeout(function () { agendado = false; var f = fila; fila = []; if (atual() === 'escuro') f.forEach(estiloEmLinha); }, 120); }
      });
      observador.observe(document.body, { childList: true, subtree: true });
    }
  }

  aplicar(salvo() || (raiz.getAttribute('data-tema') || sistema()), false);
  if (midia) {
    var ouvir = function () { if (!salvo()) aplicar(sistema(), true); };
    if (midia.addEventListener) midia.addEventListener('change', ouvir); else if (midia.addListener) midia.addListener(ouvir);
  }
  function iniciar() { criarBotao(); ajustarPagina(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();

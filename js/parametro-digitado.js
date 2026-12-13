/* Caixa para digitar o valor de um parâmetro ao lado de um controle deslizante.
   A caixa começa vazia e mostra o valor atual em cinza (placeholder); o aluno
   digita direto, sem apagar nada. Aceita vírgula decimal e pi (ex.: pi/2, 3pi/4). */
(function () {
  'use strict';

  function parse(texto) {
    var s = String(texto == null ? '' : texto).trim().toLowerCase()
      .replace(/π/g, 'pi').replace(/,/g, '.').replace(/\s+/g, '');
    if (!s) return NaN;
    var i = 0;
    function peek() { return s[i]; }
    function numero() {
      if (s.substr(i, 2) === 'pi') { i += 2; return Math.PI; }
      var m = /^\d*\.?\d+(e[+-]?\d+)?|^\d+\./.exec(s.slice(i));
      if (!m) throw new Error('número');
      i += m[0].length; return parseFloat(m[0]);
    }
    function primario() {
      if (peek() === '(') { i++; var v = soma(); if (peek() !== ')') throw new Error(')'); i++; return v; }
      return numero();
    }
    function potencia() {
      var b = primario();
      if (peek() === '^') { i++; return Math.pow(b, unario()); }
      return b;
    }
    function unario() {
      if (peek() === '-') { i++; return -unario(); }
      if (peek() === '+') { i++; return unario(); }
      return potencia();
    }
    function produto() {
      var v = unario();
      for (;;) {
        var c = peek();
        if (c === '*') { i++; v *= unario(); }
        else if (c === '/') { i++; v /= unario(); }
        else if (c === '(' || c === 'p' || (c && /[\d.]/.test(c))) { v *= potencia(); } // 2pi, 3(pi)
        else return v;
      }
    }
    function soma() {
      var v = produto();
      for (;;) {
        if (peek() === '+') { i++; v += produto(); }
        else if (peek() === '-') { i++; v -= produto(); }
        else return v;
      }
    }
    try {
      var r = soma();
      return (i === s.length && isFinite(r)) ? r : NaN;
    } catch (e) { return NaN; }
  }

  function formatar(v, casas) {
    return String(Number(Number(v).toFixed(casas == null ? 2 : casas)));
  }

  /* opcoes: caixa, slider, min(), max(), aplicar(valor), valorAtual(), casas */
  function ligar(o) {
    var caixa = o.caixa;
    function limitar(v) {
      var a = Number(o.min()), b = Number(o.max());
      if (isFinite(a) && isFinite(b) && a <= b) v = Math.max(a, Math.min(b, v));
      return v;
    }
    function mostrarAtual(v) {
      if (v == null || !isFinite(v)) return;
      caixa.placeholder = formatar(v, o.casas);
      if (document.activeElement !== caixa) caixa.value = '';
    }
    function aplicarTexto(normalizar) {
      var v = parse(caixa.value);
      if (isNaN(v)) { caixa.classList.toggle('parametro-invalido', caixa.value.trim() !== ''); return; }
      caixa.classList.remove('parametro-invalido');
      var lim = limitar(v);
      if (normalizar && lim !== v) caixa.value = formatar(lim, o.casas);
      o.aplicar(lim);
    }
    caixa.addEventListener('input', function () { aplicarTexto(false); });
    caixa.addEventListener('change', function () { aplicarTexto(true); });
    caixa.addEventListener('focus', function () { caixa.select(); });
    caixa.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); aplicarTexto(true); caixa.select(); }
    });
    if (o.slider) o.slider.addEventListener('input', function () {
      caixa.classList.remove('parametro-invalido');
      mostrarAtual(o.valorAtual());
    });
    var api = { atualizar: function () { mostrarAtual(o.valorAtual()); } };
    api.atualizar();
    return api;
  }

  /* Executa fn quando o applet do GeoGebra estiver pronto. */
  function quandoGeogebra(fn) {
    var tentativas = 0;
    (function verificar() {
      var g = document.ggb;
      if (g && typeof g.getValue === 'function' && typeof g.exists === 'function') {
        try { fn(g); return; } catch (e) { /* ainda carregando */ }
      }
      if (++tentativas < 120) setTimeout(verificar, 250);
    })();
  }

  var estilo = document.createElement('style');
  estilo.textContent = '.parametro-caixa{display:inline-flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap}' +
    '.parametro-caixa input{width:7.5em;text-align:right}' +
    '.parametro-caixa .parametro-dica{color:#80718b;font-size:12px}' +
    '.parametro-caixa input.parametro-invalido{outline:2px solid #d9534f;outline-offset:1px}';
  (document.head || document.documentElement).appendChild(estilo);

  window.AulaParametro = { parse: parse, formatar: formatar, ligar: ligar, quandoGeogebra: quandoGeogebra };
})();

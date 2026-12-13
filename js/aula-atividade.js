/* Aula Interativa: utilidades comuns às atividades 2D. */
(function (global) {
  'use strict';
  var A = {};
  A.$ = function (id) { return document.getElementById(id); };
  /* Lê um número digitado (aceita vírgula e pi). Campo vazio → valor do placeholder ou padrão. */
  A.num = function (id, def) {
    var el = A.$(id); if (!el) return def;
    var txt = el.value.trim() || el.placeholder || '';
    var v = window.AulaParametro ? AulaParametro.parse(txt) : parseFloat(txt.replace(',', '.'));
    return isFinite(v) ? v : def;
  };
  A.text = function (id) { var el = A.$(id); return el ? (el.value.trim() || el.placeholder || '') : ''; };
  A.setDefault = function (id, value) { var el = A.$(id); if (el) { el.value = ''; el.placeholder = String(value).replace(/(\d)\.(\d)/g, '$1,$2'); } };
  A.error = function (msg) { var e = A.$('act-error'); if (e) e.textContent = msg || ''; };
  A.typeset = function (node) {
    var tries = 0;
    (function go() {
      if (window.MathJax && MathJax.Hub && MathJax.Hub.Queue) MathJax.Hub.Queue(['Typeset', MathJax.Hub, node]);
      else if (++tries < 80) setTimeout(go, 150);
    })();
  };
  A.html = function (id, html) { var el = A.$(id); if (el && el.innerHTML !== html) { el.innerHTML = html; A.typeset(el); } };
  A.fmt = function (v, d) { return AulaExpr.fmt(v, d); };
  /* Liga um controle deslizante a uma caixa de texto (o valor atual aparece em cinza). */
  A.slider = function (rangeId, boxId, onChange, casas) {
    var r = A.$(rangeId), b = A.$(boxId);
    var api = AulaParametro.ligar({ caixa: b, slider: r, casas: casas == null ? 3 : casas,
      min: function () { return parseFloat(r.min); }, max: function () { return parseFloat(r.max); },
      valorAtual: function () { return parseFloat(r.value); },
      aplicar: function (v) { r.value = v; r.dataset.typed = v; onChange(v); } });
    r.addEventListener('input', function () { delete r.dataset.typed; onChange(parseFloat(r.value)); });
    api.value = function () { return r.dataset.typed != null ? parseFloat(r.dataset.typed) : parseFloat(r.value); };
    api.set = function (v) { r.value = v; delete r.dataset.typed; api.atualizar(); };
    return api;
  };
  /* Cria um gráfico dentro de um contêiner e registra o painel de tela cheia. */
  A.plots = function (defs, onReset) {
    var list = defs.map(function (d) { return new AulaPlot(A.$(d.id), d.opts); });
    AulaPlot.attachPanel(A.$('canvas-container'), list, onReset);
    return list;
  };
  /* Aplica o exemplo escolhido aos campos (vazios, com placeholder). */
  A.fillExample = function (map) { Object.keys(map).forEach(function (k) { A.setDefault(k, map[k]); }); };
  A.onEnter = function (ids, fn) {
    ids.forEach(function (id) { var el = A.$(id); if (el) { el.dataset.aulaEnterApplies = 'true'; el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); fn(); } }); } });
  };
  global.AulaAtv = A;
})(window);

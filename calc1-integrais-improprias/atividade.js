/* Integrais impróprias. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: '∫ de 1 a ∞ de 1/x² (converge: p = 2)', f: '1/x^2', tipo: 'inf', a: 1, b: '', exato: 1 },
    { nome: '∫ de 1 a ∞ de 1/x (diverge: p = 1)', f: '1/x', tipo: 'inf', a: 1, b: '', exato: Infinity },
    { nome: '∫ de 0 a ∞ de e^(−x) (converge)', f: 'exp(-x)', tipo: 'inf', a: 0, b: '', exato: 1 },
    { nome: '∫ de 2 a ∞ de 1/(x√(ln x)) (diverge, Avaliação Unid. III)', f: '1/(x*raiz(ln(x)))', tipo: 'inf', a: 2, b: '', exato: Infinity },
    { nome: '∫ de 0 a ∞ de 1/(1 + x²) (converge para π/2)', f: '1/(1+x^2)', tipo: 'inf', a: 0, b: '', exato: Math.PI / 2 },
    { nome: '∫ de 0 a 1 de 1/√x (converge: p = 1/2)', f: '1/raiz(x)', tipo: 'esq', a: 0, b: 1, exato: 2 },
    { nome: '∫ de 0 a 1 de ln x (converge para −1)', f: 'ln(x)', tipo: 'esq', a: 0, b: 1, exato: -1 },
    { nome: '∫ de 0 a 1 de 1/x² (diverge)', f: '1/x^2', tipo: 'esq', a: 0, b: 1, exato: Infinity },
    { nome: '∫ de 0 a 3 de 1/√(3 − x) (singular em b)', f: '1/raiz(3-x)', tipo: 'dir', a: 0, b: 3, exato: 2 * Math.sqrt(3) }
  ];
  var plot, sT, ex = EX[0], f;
  function partial(a, b) {
    // integra em escala logarítmica quando o intervalo é longo
    if (b - a <= 50) return AulaExpr.integrate(f, a, b, 1e-10);
    var s = AulaExpr.integrate(f, a, a + 1, 1e-10), lo = a + 1;
    while (lo < b) { var hi = Math.min(b, lo * 2 + 1); s += AulaExpr.integrate(f, lo, hi, 1e-10); lo = hi; }
    return s;
  }
  function tFromSlider(u, tipo, a, b) {
    if (tipo === 'inf') return a + Math.pow(10, u * 4) - 1 + 1e-9; // de a até a + 10^4
    var d = Math.pow(10, -1 - u * 6) * (b - a) * 10; // distância até a singularidade: de (b−a) até 10^−6
    d = Math.min(d, (b - a) * 0.999);
    return tipo === 'esq' ? a + d : b - d;
  }
  function render(fit) {
    var r = AulaExpr.tryCompile(A.text('f'), ['x']);
    if (r.error) { A.error('f: ' + r.error); return; }
    f = r.fn;
    var tipo = $('tipo').value, a = A.num('a', 0), b = A.num('b', 1);
    if (tipo !== 'inf' && !(b > a)) { A.error('Use a < b.'); return; }
    A.error('');
    $('b-label').hidden = tipo === 'inf';
    var tv = $('t').value.trim() ? A.num('t', NaN) : NaN;
    var t = isFinite(tv) ? tv : tFromSlider(parseFloat($('tr').value), tipo, a, b);
    var lo = tipo === 'esq' ? t : a, hi = tipo === 'esq' ? b : t, val = partial(lo, hi);
    $('t').placeholder = A.fmt(t, 6);
    plot.setLayers([
      { type: 'area', f: f, a: lo, b: hi, color: '#8117cb', alpha: 0.28, label: 'área até t' },
      { type: 'fn', f: f, color: '#8117cb', width: 2.4, label: 'y = f(x)' },
      { type: 'vline', x: t, color: '#e07a1f', dash: [5, 4], width: 1.6, text: 't = ' + A.fmt(t, 4) }
    ]);
    if (fit) {
      if (tipo === 'inf') { var yr = AulaPlot.fitY([f], a, a + 10); plot.setView({ xmin: a - 1, xmax: a + 12, ymin: Math.min(-0.2, yr.ymin), ymax: Math.min(yr.ymax, 6) }, true); }
      else { var yr2 = AulaPlot.fitY([f], a, b, { clip: 0.08 }); plot.setView({ xmin: a - (b - a) * 0.2, xmax: b + (b - a) * 0.2, ymin: Math.min(-0.3, yr2.ymin), ymax: Math.max(1, yr2.ymax) * 1.6 }, true); }
    }
    var rows = '<thead><tr><th>t</th><th>integral parcial</th></tr></thead><tbody>', seq = [];
    [0, 0.25, 0.5, 0.75, 1].forEach(function (u) {
      var tt = tFromSlider(u, tipo, a, b), v = tipo === 'esq' ? partial(tt, b) : partial(a, tt);
      seq.push(v); rows += '<tr><td>' + A.fmt(tt, 7) + '</td><td>' + A.fmt(v, 7) + '</td></tr>';
    });
    $('tab').innerHTML = rows + '</tbody>';
    var d1 = Math.abs(seq[4] - seq[3]), d0 = Math.abs(seq[3] - seq[2]);
    var conv = d1 <= 0.5 * d0 && d1 < 0.05 * Math.max(1, Math.abs(seq[4])); // diferenças caindo geometricamente
    var exato = A.text('f') === ex.f && tipo === ex.tipo ? ex.exato : null;
    $('act-result').textContent = (tipo === 'esq' ? '∫ de t a b' : '∫ de a a t') + ' ≈ ' + A.fmt(val, 6);
    $('act-meaning').textContent = (conv ? 'As diferenças entre integrais parciais sucessivas caem rapidamente (última: ' + A.fmt(d1, 3) + '): indicação de convergência.' : 'As integrais parciais continuam variando: indicação de divergência (ou de convergência muito lenta).') + (exato != null ? ' Resultado exato: ' + (isFinite(exato) ? 'converge para ' + A.fmt(exato, 6) : 'diverge') + '.' : '');
    A.html('act-formula', tipo === 'inf' ? '\\(\\int_{' + A.fmt(a, 4).replace(',', '{,}') + '}^{\\infty} f(x)\\,dx = \\lim_{t\\to\\infty}\\int_{' + A.fmt(a, 4).replace(',', '{,}') + '}^{t} f(x)\\,dx\\)'
      : tipo === 'esq' ? '\\(\\int_{a}^{b} f(x)\\,dx = \\lim_{t\\to a^+}\\int_{t}^{b} f(x)\\,dx\\)' : '\\(\\int_{a}^{b} f(x)\\,dx = \\lim_{t\\to b^-}\\int_{a}^{t} f(x)\\,dx\\)');
    $('act-description').textContent = 'f(x) = ' + A.text('f') + (tipo === 'inf' ? ', a = ' + A.fmt(a, 4) : ', a = ' + A.fmt(a, 4) + ', b = ' + A.fmt(b, 4)) + '.';
  }
  function choose(i) {
    ex = EX[i]; $('tipo').value = ex.tipo;
    A.fillExample({ f: ex.f, a: ex.a, b: ex.b === '' ? 10 : ex.b }); $('t').value = ''; $('tr').value = 0.35;
    render(true);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Área sob a curva até t' } }], function () { render(false); })[0];
    $('tr').addEventListener('input', function () { $('t').value = ''; render(false); });
    $('t').addEventListener('input', function () { render(false); });
    $('t').addEventListener('focus', function () { $('t').select(); });
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('tipo').addEventListener('change', function () { render(true); });
    $('apply').addEventListener('click', function () { render(true); });
    A.onEnter(['f', 'a', 'b', 't'], function () { render(true); });
    choose(0);
  });
})();

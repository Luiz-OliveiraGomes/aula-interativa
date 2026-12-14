/* Polinômios de Taylor. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: '(x + 1)^(1/4) em torno de 0 (prova Estrela)', f: '(x+1)^(1/4)', x0: 0, n: 2, xe: 0.5, view: [-1.5, 4, -0.5, 2] },
    { nome: '(x + 1)^(1/3) em torno de 0 (prova Hexágono)', f: '(x+1)^(1/3)', x0: 0, n: 2, xe: 0.5, view: [-2, 4, -1, 2] },
    { nome: 'e^x em torno de 0', f: 'exp(x)', x0: 0, n: 3, xe: 1, view: [-4, 3, -2, 10] },
    { nome: 'sen x em torno de 0', f: 'sen x', x0: 0, n: 5, xe: 3, view: [-8, 8, -3, 3] },
    { nome: 'cos x em torno de π/2', f: 'cos x', x0: 'pi/2', n: 3, xe: 0, view: [-3, 6, -3, 3] },
    { nome: 'ln(1 + x) em torno de 0 (raio 1)', f: 'ln(1+x)', x0: 0, n: 6, xe: 0.5, view: [-1.2, 2.5, -3, 2] },
    { nome: '1/(1 − x) em torno de 0 (série geométrica)', f: '1/(1-x)', x0: 0, n: 5, xe: 0.5, view: [-2, 1.5, -2, 8] },
    { nome: 'arctg x em torno de 0', f: 'arctg(x)', x0: 0, n: 7, xe: 0.8, view: [-2.5, 2.5, -2, 2] }
  ];
  var plot, sN, ex = EX[0];
  function poly(c, x0) { return function (x) { var s = 0, p = 1; for (var k = 0; k < c.length; k++) { s += c[k] * p; p *= (x - x0); } return s; }; }
  function sup(k) { return String(k).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
  function texNum(v) { return A.fmt(v, 6).replace(',', '{,}').replace('−', '-'); }
  function render(fit) {
    var r = AulaExpr.tryCompile(A.text('f'), ['x']);
    if (r.error) { A.error('f(x): ' + r.error); return; }
    var x0 = A.num('x0', 0), n = Math.max(0, Math.min(20, Math.round(sN.value()))), xe = A.num('xe', x0 + 0.5), c;
    try { c = AulaExpr.taylor(r.fn, x0, n); } catch (e) { A.error('Não foi possível expandir em x₀ = ' + A.fmt(x0, 4) + ': ' + e.message); return; }
    A.error('');
    var layers = [];
    if ($('showall').checked) for (var k = 0; k < n; k++) layers.push({ type: 'fn', f: poly(c.slice(0, k + 1), x0), color: '#d8c4ea', width: 1.4 });
    layers.push({ type: 'fn', f: r.fn, color: '#9b8aa8', width: 3.2, label: 'y = f(x)' });
    layers.push({ type: 'fn', f: poly(c, x0), color: '#8117cb', width: 2.2, label: 'P' + String(n).split('').map(function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }).join('') + '(x)' });
    var P = poly(c, x0), fx = r.fn(xe), px = P(xe);
    layers.push({ type: 'points', pts: [[x0, c[0]]], color: '#351045', labels: ['x₀'] });
    if (isFinite(fx)) layers.push({ type: 'segments', segs: [[xe, fx, xe, px]], color: '#e07a1f', width: 3 }, { type: 'points', pts: [[xe, fx], [xe, px]], color: '#e07a1f', r: 4 });
    plot.setLayers(layers);
    if (fit) plot.setView({ xmin: ex.view[0], xmax: ex.view[1], ymin: ex.view[2], ymax: ex.view[3] }, true);
    var terms = [];
    c.forEach(function (v, k) {
      if (Math.abs(v) < 1e-12) return;
      var base = k === 0 ? '' : (x0 === 0 ? 'x' : '(x ' + (x0 > 0 ? '−' : '+') + ' ' + A.fmt(Math.abs(x0), 4) + ')') + (k > 1 ? sup(k) : '');
      var coef = A.fmt(Math.abs(v), 6);
      terms.push((v < 0 ? (terms.length ? ' − ' : '−') : (terms.length ? ' + ' : '')) + (coef === '1' && k ? '' : coef + (k ? '·' : '')) + base);
    });
    $('act-result').textContent = 'P' + n + '(x) = ' + (terms.join('') || '0');
    $('act-meaning').textContent = 'Em x = ' + A.fmt(xe, 4) + ': f(x) = ' + A.fmt(fx, 8) + ', P' + n + '(x) = ' + A.fmt(px, 8) + ', erro |f − P' + n + '| = ' + A.fmt(Math.abs(fx - px), 4) + '. O segmento laranja mostra esse erro no gráfico.';
    A.html('act-formula', '\\(P_{' + n + '}(x) = \\sum_{k=0}^{' + n + '} \\frac{f^{(k)}(' + texNum(x0) + ')}{k!}(x - ' + texNum(x0) + ')^k\\)');
    $('act-description').textContent = 'Coeficientes f⁽ᵏ⁾(x₀)/k!: ' + c.slice(0, Math.min(c.length, 8)).map(function (v, k) { return 'k=' + k + ': ' + A.fmt(v, 6); }).join('; ') + (c.length > 8 ? '; …' : '');
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f, x0: ex.x0, xe: ex.xe }); sN.set(ex.n); render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Função e polinômio de Taylor' } }], function () { render(false); })[0];
    sN = A.slider('nr', 'n', function () { render(false); }, 0);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    $('showall').addEventListener('change', function () { render(false); });
    A.onEnter(['f', 'x0', 'xe'], function () { render(true); });
    choose(0);
  });
})();

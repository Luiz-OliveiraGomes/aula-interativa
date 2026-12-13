/* Área entre curvas e centroide. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$, I = function (h, a, b) { return AulaExpr.integrate(h, a, b, 1e-11); };
  var EX = [
    { nome: 'Avaliação Unid. III: 1 + sen x e 1 − cos x em [0, 3π/4]', f: '1 + sen(x)', g: '1 - cos(x)', a: '0', b: '3pi/4' },
    { nome: 'y = x² e y = x (entre os cruzamentos)', f: 'x', g: 'x^2', a: '0', b: '1' },
    { nome: 'y = √x e y = x²', f: 'raiz(x)', g: 'x^2', a: '0', b: '1' },
    { nome: 'y = x³ e y = x (duas regiões)', f: 'x^3', g: 'x', a: '-1', b: '1' },
    { nome: 'Sob y = x³ − x, em [−1, 2]', f: 'x^3 - x', g: '0', a: '-1', b: '2' },
    { nome: 'y = sen x e y = cos x em [0, π]', f: 'sen(x)', g: 'cos(x)', a: '0', b: 'pi' },
    { nome: 'y = 4 − x² e y = x + 2', f: '4 - x^2', g: 'x + 2', a: '-2', b: '1' }
  ];
  var plot, ex = EX[0], F, G;
  function read() {
    var rf = AulaExpr.tryCompile(A.text('f'), ['x']), rg = AulaExpr.tryCompile(A.text('g') || '0', ['x']);
    if (rf.error || rg.error) { A.error(rf.error ? 'f: ' + rf.error : 'g: ' + rg.error); return false; }
    F = rf.fn; G = rg.fn; A.error(''); return true;
  }
  function roots(a, b) {
    var d = function (x) { return F(x) - G(x); }, out = [], n = 2000, xp = a, dp = d(a);
    for (var i = 1; i <= n; i++) {
      var x = a + (b - a) * i / n, dx = d(x);
      if (isFinite(dp) && isFinite(dx) && dp * dx < 0) {
        var lo = xp, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (d(lo) * d(m) <= 0) hi = m; else lo = m; }
        out.push((lo + hi) / 2);
      } else if (dx === 0 && i < n) out.push(x);
      xp = x; dp = dx;
    }
    return out;
  }
  function render(fit) {
    if (!read()) return;
    var a = A.num('a', 0), b = A.num('b', 1);
    if (!(b > a)) { A.error('Use a < b.'); return; }
    var cuts = roots(a, b), pts = [a].concat(cuts, [b]), area = 0, signed = 0, mx = 0, my = 0;
    for (var i = 0; i + 1 < pts.length; i++) {
      var p = pts[i], q = pts[i + 1];
      if (q - p < 1e-12) continue;
      var up = F((p + q) / 2) >= G((p + q) / 2), top = up ? F : G, bot = up ? G : F;
      var s = I(function (x) { return F(x) - G(x); }, p, q);
      signed += s; area += Math.abs(s);
      mx += I(function (x) { return x * (top(x) - bot(x)); }, p, q);
      my += I(function (x) { return (top(x) * top(x) - bot(x) * bot(x)) / 2; }, p, q);
    }
    var layers = [
      { type: 'area', f: function (x) { return F(x) >= G(x) ? F(x) : G(x); }, g: function (x) { return F(x) >= G(x) ? G(x) : G(x); }, a: a, b: b, color: '#8117cb', alpha: 0.28, label: 'f ≥ g' },
      { type: 'area', f: function (x) { return G(x) > F(x) ? G(x) : NaN; }, g: function (x) { return G(x) > F(x) ? F(x) : NaN; }, a: a, b: b, color: '#e07a1f', alpha: 0.35, label: 'g > f' },
      { type: 'fn', f: F, color: '#8117cb', width: 2.4, label: 'y = f(x)' },
      { type: 'fn', f: G, color: '#1d8a6b', width: 2.4, label: 'y = g(x)' },
      { type: 'vline', x: a, color: '#c9b8d6', dash: [4, 4], width: 1.2 }, { type: 'vline', x: b, color: '#c9b8d6', dash: [4, 4], width: 1.2 }
    ];
    layers[0].f = function (x) { return F(x) >= G(x) ? F(x) : NaN; }; layers[0].g = function (x) { return F(x) >= G(x) ? G(x) : NaN; };
    if (cuts.length) layers.push({ type: 'points', pts: cuts.map(function (c) { return [c, F(c)]; }), color: '#351045', r: 4 });
    var xc = mx / area, yc = my / area;
    if ($('cent').checked && area > 0) layers.push({ type: 'points', pts: [[xc, yc]], color: '#a02040', r: 6, labels: ['centroide'] });
    plot.setLayers(layers);
    if (fit) { var span = b - a, yr = AulaPlot.fitY([F, G], a, b); plot.setView({ xmin: a - span * 0.25, xmax: b + span * 0.25, ymin: yr.ymin, ymax: yr.ymax }, true); }
    $('act-result').textContent = 'A ≈ ' + A.fmt(area, 6);
    $('act-meaning').textContent = 'Integral com sinal ∫(f − g)dx ≈ ' + A.fmt(signed, 6) + '. ' + (cuts.length ? 'Cruzamentos em x ≈ ' + cuts.map(function (c) { return A.fmt(c, 5); }).join('; ') + '. ' : 'As curvas não se cruzam dentro de (a, b). ') + ($('cent').checked && area > 0 ? 'Centroide ≈ (' + A.fmt(xc, 5) + '; ' + A.fmt(yc, 5) + ').' : '');
    A.html('act-formula', '\\(A = \\int_{' + A.text('a').replace('pi', '\\pi') + '}^{' + A.text('b').replace('pi', '\\pi') + '} \\left|\\,(' + A.text('f').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + ') - (' + (A.text('g') || '0').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + ')\\,\\right|\\,dx\\)');
    $('act-description').textContent = 'Intervalo [' + A.fmt(a, 5) + '; ' + A.fmt(b, 5) + '].';
  }
  function fitCross() {
    if (!read()) return;
    var v = plot.view, c = roots(v.xmin, v.xmax);
    if (c.length < 2) { A.error('Foram encontrados menos de dois cruzamentos na janela visível. Ajuste a vista ou digite a e b.'); return; }
    A.setDefault('a', A.fmt(c[0], 6).replace('−', '-')); A.setDefault('b', A.fmt(c[c.length - 1], 6).replace('−', '-'));
    $('a').placeholder = String(+c[0].toFixed(6)); $('b').placeholder = String(+c[c.length - 1].toFixed(6));
    render(true);
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f, g: ex.g }); $('a').value = ''; $('b').value = ''; $('a').placeholder = ex.a; $('b').placeholder = ex.b; render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Região entre as curvas' } }], function () { render(false); })[0];
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    $('cross').addEventListener('click', fitCross);
    $('cent').addEventListener('change', function () { render(false); });
    A.onEnter(['f', 'g', 'a', 'b'], function () { render(true); });
    choose(0);
  });
})();

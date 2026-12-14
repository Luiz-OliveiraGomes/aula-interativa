/* Comprimento de arco. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: 'y = x^(3/2) em [0, 4]', f: 'x^(3/2)', a: '0', b: '4', exato: '(80√10 − 8)/27 ≈ 9,0734' },
    { nome: 'y = x² em [0, 1]', f: 'x^2', a: '0', b: '1', exato: '√5/2 + ln(2 + √5)/4 ≈ 1,4789' },
    { nome: 'Catenária: y = cosh x em [0, 1]', f: 'cosh(x)', a: '0', b: '1', exato: 'senh 1 ≈ 1,1752' },
    { nome: 'y = ln(cos x) em [0, π/4]', f: 'ln(cos(x))', a: '0', b: 'pi/4', exato: 'ln(√2 + 1) ≈ 0,8814' },
    { nome: 'Semicircunferência: y = √(1 − x²)', f: 'raiz(1 - x^2)', a: '-1', b: '1', exato: 'π ≈ 3,1416 (integral imprópria nas pontas)' },
    { nome: 'y = sen x em [0, π]', f: 'sen(x)', a: '0', b: 'pi', exato: 'sem forma elementar ≈ 3,8202' }
  ];
  var plot, sN, ex = EX[0];
  function render(fit) {
    var r = AulaExpr.tryCompile(A.text('f'), ['x']);
    if (r.error) { A.error('f: ' + r.error); return; }
    var f = r.fn, a = A.num('a', 0), b = A.num('b', 1), n = Math.max(1, Math.round(sN.value()));
    if (!(b > a)) { A.error('Use a < b.'); return; }
    A.error('');
    var d = function (x) { try { return AulaExpr.taylor(f, x, 1)[1]; } catch (e) { return NaN; } };
    // substituição x = a + (b − a)(1 − cos θ)/2: suaviza singularidades do tipo 1/√ nas pontas (ex.: semicircunferência)
    var L = AulaExpr.integrate(function (th) {
      var x = a + (b - a) * (1 - Math.cos(th)) / 2, w = (b - a) / 2 * Math.sin(th);
      if (w === 0) return 0;
      var s = d(x), v = Math.sqrt(1 + s * s) * w;
      return isFinite(v) ? v : 0;
    }, 0, Math.PI, 1e-10);
    var pts = [], poly = 0;
    for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; pts.push([x, f(x)]); if (i) poly += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); }
    plot.setLayers([
      { type: 'fn', f: function (x) { return x >= a && x <= b ? f(x) : NaN; }, color: '#8117cb', width: 3, label: 'y = f(x)' },
      { type: 'fn', f: function (x) { return x < a || x > b ? f(x) : NaN; }, color: '#d8c4ea', width: 1.6 },
      { type: 'poly', pts: pts, color: '#e07a1f', width: 1.8, label: 'poligonal com ' + n + ' segmentos' },
      { type: 'points', pts: pts, color: '#e07a1f', r: 3 }
    ]);
    if (fit) { var span = b - a, yr = AulaPlot.fitY([f], a, b); plot.setView({ xmin: a - span * 0.15, xmax: b + span * 0.15, ymin: yr.ymin, ymax: yr.ymax }, true); plot.equal = false; }
    $('act-result').textContent = 'L ≈ ' + A.fmt(L, 6);
    $('act-meaning').textContent = 'Poligonal com ' + n + ' segmentos: ' + A.fmt(poly, 6) + ' (falta ' + A.fmt(L - poly, 4) + '). ' + (ex.exato && A.text('f') === ex.f ? 'Valor exato: ' + ex.exato + '.' : '');
    A.html('act-formula', '\\(L = \\int_{' + A.text('a').replace('pi', '\\pi') + '}^{' + A.text('b').replace('pi', '\\pi') + '} \\sqrt{1 + \\left(f\'(x)\\right)^2}\\,dx,\\quad f(x) = ' + A.text('f').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + '\\)');
    $('act-description').textContent = 'Integral calculada numericamente.';
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f }); $('a').value = ''; $('b').value = ''; $('a').placeholder = ex.a; $('b').placeholder = ex.b; sN.set(4); render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Curva e poligonal' } }], function () { render(false); })[0];
    sN = A.slider('nr', 'n', function () { render(false); }, 0);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    A.onEnter(['f', 'a', 'b'], function () { render(true); });
    choose(0);
  });
})();

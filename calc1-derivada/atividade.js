/* Derivada: secante, tangente, linearização e f'. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: 'Parábola: x²', f: 'x^2', a: 1, h: 1, view: [-3, 3, -1, 6] },
    { nome: 'Cúbica: x³ − 3x', f: 'x^3 - 3x', a: -0.5, h: 1, view: [-3, 3, -4, 4] },
    { nome: 'Seno: sen x', f: 'sen x', a: 1, h: 1, view: [-1, 7, -2, 2] },
    { nome: 'Exponencial: e^x', f: 'exp(x)', a: 0, h: 1, view: [-3, 2.5, -1, 6] },
    { nome: 'Raiz: √x (linearização em 4)', f: 'raiz(x)', a: 4, h: 2, view: [-0.5, 9, -0.5, 3.5] },
    { nome: 'Logaritmo: ln x', f: 'ln(x)', a: 1, h: 1, view: [-0.5, 5, -3, 2] },
    { nome: 'Não derivável: |x| em 0', f: 'abs(x)', a: 0, h: 1, view: [-3, 3, -1, 3] }
  ];
  var plot, sA, sH, ex = EX[0], f = null;
  function deriv(x) { try { var c = AulaExpr.taylor(f, x, 1); return c[1]; } catch (e) { return NaN; } }
  function render(fit) {
    var r = AulaExpr.tryCompile(A.text('f'), ['x']);
    if (r.error) { A.error('f(x): ' + r.error); return; }
    A.error(''); f = r.fn;
    var a = sA.value(), h = sH.value(), fa = f(a), fah = f(a + h), d = deriv(a);
    var sec = h !== 0 ? (fah - fa) / h : NaN;
    var layers = [];
    if ($('showd').checked) layers.push({ type: 'fn', f: deriv, color: '#1d8a6b', width: 1.8, dash: [6, 4], label: 'y = f′(x)' });
    layers.push({ type: 'fn', f: f, color: '#8117cb', width: 2.6, label: 'y = f(x)' });
    if (isFinite(sec)) layers.push({ type: 'fn', f: function (x) { return fa + sec * (x - a); }, color: '#e07a1f', width: 1.8, label: 'secante (inclinação ' + A.fmt(sec, 4) + ')' });
    if (isFinite(d)) layers.push({ type: 'fn', f: function (x) { return fa + d * (x - a); }, color: '#351045', width: 1.8, dash: [8, 5], label: 'tangente (inclinação ' + A.fmt(d, 4) + ')' });
    if ($('shown').checked && isFinite(d) && d !== 0) layers.push({ type: 'fn', f: function (x) { return fa - (x - a) / d; }, color: '#a02040', width: 1.4, dash: [3, 4], label: 'normal' });
    layers.push({ type: 'points', pts: [[a, fa], [a + h, fah]], color: '#e07a1f', labels: ['(a, f(a))', '(a+h, f(a+h))'] });
    plot.setLayers(layers);
    if (fit) plot.setView({ xmin: ex.view[0], xmax: ex.view[1], ymin: ex.view[2], ymax: ex.view[3] }, true);
    $('act-result').textContent = 'Secante: ' + A.fmt(sec, 6) + ' · f′(a) = ' + (isFinite(d) ? A.fmt(d, 6) : 'não existe');
    $('act-meaning').textContent = isFinite(d)
      ? 'Diferença entre a secante e a derivada: ' + A.fmt(Math.abs(sec - d), 4) + '. Ela tende a zero com h. Reta tangente (linearização): L(x) = ' + A.fmt(fa, 4) + ' + ' + A.fmt(d, 4) + '(x − ' + A.fmt(a, 4) + ').'
      : 'Em x = ' + A.fmt(a, 4) + ' a função não é derivável: os quocientes pela esquerda e pela direita têm limites diferentes (ou a função não está definida perto do ponto). Compare h positivo e negativo.';
    A.html('act-formula', '\\(\\dfrac{f(a+h) - f(a)}{h} = \\dfrac{' + A.fmt(fah, 4).replace(',', '{,}').replace('−', '-') + ' - (' + A.fmt(fa, 4).replace(',', '{,}').replace('−', '-') + ')}{' + A.fmt(h, 4).replace(',', '{,}').replace('−', '-') + '} = ' + A.fmt(sec, 5).replace(',', '{,}').replace('−', '-') + '\\)');
    $('act-description').textContent = 'f(x) = ' + A.text('f') + ', a = ' + A.fmt(a, 4) + ', h = ' + A.fmt(h, 4) + '.';
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f }); sA.set(ex.a); sH.set(ex.h); render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Secante e tangente' } }], function () { render(false); })[0];
    sA = A.slider('ar', 'a', function () { render(false); }, 4);
    sH = A.slider('hr', 'h', function () { render(false); }, 4);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    $('showd').addEventListener('change', function () { render(false); });
    $('shown').addEventListener('change', function () { render(false); });
    A.onEnter(['f'], function () { render(true); });
    choose(0);
  });
})();

/* Volume de sólidos de revolução em torno do eixo x. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$, PI = Math.PI;
  var EX = [
    { nome: 'Discos: R(x) = √x em [0, 4]', f: 'raiz(x)', g: '0', a: '0', b: '4' },
    { nome: 'Discos: R(x) = x² em [0, 2]', f: 'x^2', g: '0', a: '0', b: '2' },
    { nome: 'Esfera: R(x) = √(4 − x²) em [−2, 2]', f: 'raiz(4 - x^2)', g: '0', a: '-2', b: '2' },
    { nome: 'Cone: R(x) = x/2 em [0, 4]', f: 'x/2', g: '0', a: '0', b: '4' },
    { nome: 'Arruelas: entre y = x e y = x² em [0, 1]', f: 'x', g: 'x^2', a: '0', b: '1' },
    { nome: 'Arruelas: entre y = √x e y = x/2 em [0, 4]', f: 'raiz(x)', g: 'x/2', a: '0', b: '4' }
  ];
  var plot, sN, ex = EX[0];
  function render(fit) {
    var rf = AulaExpr.tryCompile(A.text('f'), ['x']), rg = AulaExpr.tryCompile(A.text('g') || '0', ['x']);
    if (rf.error || rg.error) { A.error(rf.error ? 'R: ' + rf.error : 'r: ' + rg.error); return; }
    var R = rf.fn, r = rg.fn, a = A.num('a', 0), b = A.num('b', 1), n = Math.max(1, Math.round(sN.value()));
    if (!(b > a)) { A.error('Use a < b.'); return; }
    A.error('');
    var V = PI * AulaExpr.integrate(function (x) { return R(x) * R(x) - r(x) * r(x); }, a, b, 1e-11);
    var dx = (b - a) / n, sum = 0, discs = [];
    for (var i = 0; i < n; i++) { var xm = a + (i + 0.5) * dx, Ro = Math.abs(R(xm)), ri = Math.abs(r(xm)); sum += PI * (Ro * Ro - ri * ri) * dx; discs.push([a + i * dx, a + (i + 1) * dx, Ro, ri]); }
    var bad = false; for (var k = 0; k <= 50; k++) { var x = a + (b - a) * k / 50; if (Math.abs(r(x)) > Math.abs(R(x)) + 1e-9) bad = true; }
    var layers = [
      { type: 'custom', draw: function (ctx, pl) {
        discs.forEach(function (d) {
          var x0 = pl.X(d[0]), x1 = pl.X(d[1]), yc = pl.Y(0), ry = Math.abs(pl.Y(d[2]) - yc), rx = Math.max(2, (x1 - x0) * 0.35);
          ctx.fillStyle = 'rgba(129,23,203,0.16)'; ctx.strokeStyle = 'rgba(93,19,148,0.55)'; ctx.lineWidth = 1;
          ctx.fillRect(x0, yc - ry, x1 - x0, 2 * ry); ctx.strokeRect(x0, yc - ry, x1 - x0, 2 * ry);
          ctx.beginPath(); ctx.ellipse(x1, yc, rx, ry, 0, 0, 2 * PI); ctx.fillStyle = 'rgba(129,23,203,0.22)'; ctx.fill(); ctx.stroke();
          if (d[3] > 0) { var rr = Math.abs(pl.Y(d[3]) - yc); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fillRect(x0, yc - rr, x1 - x0, 2 * rr); ctx.beginPath(); ctx.ellipse(x1, yc, rx * rr / Math.max(ry, 1), rr, 0, 0, 2 * PI); ctx.fill(); ctx.stroke(); }
        });
      } },
      { type: 'fn', f: function (x) { return x >= a && x <= b ? R(x) : NaN; }, color: '#8117cb', width: 2.6, label: 'raio externo R(x)' },
      { type: 'fn', f: function (x) { return x >= a && x <= b ? -R(x) : NaN; }, color: '#8117cb', width: 1.4, dash: [5, 4] },
      { type: 'fn', f: function (x) { return x >= a && x <= b ? r(x) : NaN; }, color: '#1d8a6b', width: 2.2, label: 'raio interno r(x)' },
      { type: 'fn', f: function (x) { return x >= a && x <= b ? -r(x) : NaN; }, color: '#1d8a6b', width: 1.2, dash: [5, 4] }
    ];
    plot.setLayers(layers);
    if (fit) { var yr = AulaPlot.fitY([R], a, b), m = Math.max(Math.abs(yr.ymin), Math.abs(yr.ymax)), span = b - a; plot.setView({ xmin: a - span * 0.2, xmax: b + span * 0.3, ymin: -m * 1.15, ymax: m * 1.15 }, true); }
    $('act-result').textContent = 'V = π∫(R² − r²)dx ≈ ' + A.fmt(V, 6) + ' (≈ ' + A.fmt(V / PI, 6) + 'π)';
    $('act-meaning').textContent = 'Soma de ' + n + ' ' + ((A.text('g') || '0') === '0' ? 'discos' : 'arruelas') + ': ' + A.fmt(sum, 6) + ' (diferença ' + A.fmt(Math.abs(sum - V), 4) + ').' + (bad ? ' Atenção: r(x) > R(x) em parte do intervalo; troque as funções.' : '');
    A.html('act-formula', '\\(V = \\pi\\int_{' + A.text('a') + '}^{' + A.text('b') + '}\\left[(' + A.text('f').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + ')^2 - (' + (A.text('g') || '0').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + ')^2\\right]dx\\)');
    $('act-description').textContent = 'Rotação em torno do eixo x.';
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f, g: ex.g }); $('a').value = ''; $('b').value = ''; $('a').placeholder = ex.a; $('b').placeholder = ex.b; sN.set(8); render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Sólido de revolução em perspectiva' } }], function () { render(false); })[0];
    sN = A.slider('nr', 'n', function () { render(false); }, 0);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    A.onEnter(['f', 'g', 'a', 'b'], function () { render(true); });
    choose(0);
  });
})();

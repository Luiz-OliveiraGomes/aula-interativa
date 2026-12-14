/* Séries de Fourier. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$, PI = Math.PI;
  var EX = [
    { nome: 'Onda quadrada: −1 em (−L, 0), 1 em (0, L)', f: function (x) { return x < 0 ? -1 : x > 0 ? 1 : 0; }, jumps: [0], tex: 'f(x) \\sim \\frac{4}{\\pi}\\sum_{m\\ \\text{ímpar}} \\frac{1}{m}\\operatorname{sen}\\frac{m\\pi x}{L}' },
    { nome: 'Dente de serra: f(x) = x', f: function (x) { return x; }, jumps: ['L'], tex: 'f(x) \\sim \\frac{2L}{\\pi}\\sum_{m=1}^{\\infty} \\frac{(-1)^{m+1}}{m}\\operatorname{sen}\\frac{m\\pi x}{L}' },
    { nome: 'Onda triangular: f(x) = |x|', f: function (x) { return Math.abs(x); }, jumps: [], tex: 'f(x) = \\frac{L}{2} - \\frac{4L}{\\pi^2}\\sum_{m\\ \\text{ímpar}} \\frac{1}{m^2}\\cos\\frac{m\\pi x}{L}' },
    { nome: 'Parábola: f(x) = x²', f: function (x) { return x * x; }, jumps: [], tex: 'f(x) = \\frac{L^2}{3} + \\frac{4L^2}{\\pi^2}\\sum_{m=1}^{\\infty} \\frac{(-1)^m}{m^2}\\cos\\frac{m\\pi x}{L}' },
    { nome: 'Meia onda: 0 em (−L, 0), x em (0, L)', f: function (x) { return x > 0 ? x : 0; }, jumps: ['L'], tex: '' },
    { nome: 'Digitar f(x)…', custom: true }
  ];
  var plot, plot2, sL, sN, ex = EX[0], coef = null, fbase = null, key = '';
  function compute(L, f, M) {
    var a = [], b = [], parts = 32;
    for (var m = 0; m <= M; m++) {
      var am = 0, bm = 0, k = m * PI / L;
      for (var i = 0; i < parts; i++) {
        var x0 = -L + 2 * L * i / parts, x1 = -L + 2 * L * (i + 1) / parts;
        am += AulaExpr.integrate(function (x) { return f(x) * Math.cos(k * x); }, x0, x1, 1e-10);
        if (m) bm += AulaExpr.integrate(function (x) { return f(x) * Math.sin(k * x); }, x0, x1, 1e-10);
      }
      a.push(am / L); b.push(bm / L);
    }
    return { a: a, b: b };
  }
  function S(x, N, L) { var s = coef.a[0] / 2; for (var m = 1; m <= N; m++) s += coef.a[m] * Math.cos(m * PI * x / L) + coef.b[m] * Math.sin(m * PI * x / L); return s; }
  function per(x, L) { var y = ((x + L) % (2 * L) + 2 * L) % (2 * L) - L; return y; }
  function render(fit) {
    var L = sL.value(), N = Math.max(1, Math.round(sN.value()));
    if (ex.custom) {
      var r = AulaExpr.tryCompile(A.text('fc') || '(x>0)*x', ['x']);
      if (r.error) { A.error('f(x): ' + r.error); return; }
      fbase = r.fn;
    } else fbase = ex.f;
    A.error('');
    var k = (ex.custom ? A.text('fc') : ex.nome) + '|' + L;
    if (k !== key) { coef = compute(L, fbase, 80); key = k; }
    var fper = function (x) { var y = per(x, L); return Math.abs(Math.abs(y) - L) < 1e-12 ? NaN : fbase(y); };
    var layers = [];
    if ($('showf').checked) layers.push({ type: 'fn', f: fper, color: '#9b8aa8', width: 2, dash: [7, 5], label: 'f (periódica)' });
    if ($('showlast').checked) layers.push({ type: 'fn', f: function (x) { return coef.a[N] * Math.cos(N * PI * x / L) + coef.b[N] * Math.sin(N * PI * x / L); }, color: '#e07a1f', width: 1.4, label: 'termo m = ' + N });
    layers.push({ type: 'fn', f: function (x) { return S(x, N, L); }, color: '#8117cb', width: 2.4, label: 'S_' + N + '(x)' });
    plot.setLayers(layers);
    var bars = [];
    for (var m = 0; m <= Math.max(N, 12) && m <= 80; m++) {
      var w = 0.35;
      if (Math.abs(coef.a[m]) > 1e-9) bars.push([m - w, m, 0, Math.abs(m ? coef.a[m] : coef.a[0] / 2)]);
      if (m && Math.abs(coef.b[m]) > 1e-9) bars.push([m, m + w, 0, Math.abs(coef.b[m])]);
    }
    var used = bars.filter(function (r) { return r[0] < N + 0.5; }), unused = bars.filter(function (r) { return r[0] >= N + 0.5; });
    plot2.setLayers([{ type: 'rects', rects: used, color: '#8117cb', alpha: 0.55, label: 'termos usados em S_N' }, { type: 'rects', rects: unused, color: '#c9b8d6', alpha: 0.5, label: 'termos seguintes' }]);
    if (fit) {
      var yr = AulaPlot.fitY([fper], -2 * L, 2 * L, { clip: 0 });
      plot.setView({ xmin: -2.2 * L, xmax: 2.2 * L, ymin: yr.ymin - 0.2 * (yr.ymax - yr.ymin), ymax: yr.ymax + 0.15 * (yr.ymax - yr.ymin) }, true);
      var mx = 0; bars.forEach(function (r) { mx = Math.max(mx, r[3]); });
      plot2.setView({ xmin: -0.8, xmax: Math.max(N, 12) + 1, ymin: -mx * 0.08, ymax: mx * 1.15 + 1e-9 }, true);
    }
    // texto
    var even = coef.b.every(function (v) { return Math.abs(v) < 1e-8; }), odd = coef.a.every(function (v) { return Math.abs(v) < 1e-8; });
    var list = [];
    for (var j = 1; j <= Math.min(5, 80); j++) list.push('a' + j + ' = ' + A.fmt(coef.a[j], 4) + ', b' + j + ' = ' + A.fmt(coef.b[j], 4));
    $('act-result').textContent = 'a₀/2 = ' + A.fmt(coef.a[0] / 2, 4) + (even ? ' · só cossenos (f par)' : odd ? ' · só senos (f ímpar)' : '');
    var msg = 'Primeiros coeficientes (numéricos): ' + list.join('; ') + '.';
    var jumps = ex.custom ? [] : ex.jumps.map(function (j) { return j === 'L' ? L : j; });
    if (jumps.length) {
      var j0 = jumps[0], left = fbase(j0 === L ? L - 1e-9 : j0 - 1e-9), right = j0 === L ? fbase(-L + 1e-9) : fbase(j0 + 1e-9), jump = Math.abs(right - left);
      var best = -Infinity, hi = Math.max(left, right), step = L / (N * 40);
      for (var x = j0 - L / 2; x <= j0 + L / 2; x += step) { var v = S(x, N, L); if (v > best) best = v; }
      msg += ' No salto em x = ' + A.fmt(j0, 3) + ', S_N vale a média ' + A.fmt((left + right) / 2, 4) + '.' + (best > hi ? ' Maior valor de S_N perto do salto: ' + A.fmt(best, 4) + ', ou seja, ' + A.fmt((best - hi) / jump * 100, 3) + '% do salto acima de f (Gibbs: com N grande, tende a cerca de 9%).' : ' Com N = ' + N + ' a soma ainda não ultrapassa f perto do salto; aumente N para ver o fenômeno de Gibbs.');
    } else if (ex.custom) msg += ' Para a sua função, observe os saltos de f, inclusive entre x = L e x = −L na extensão periódica: neles S_N converge para a média.';
    else msg += ' f é contínua e periódica: a convergência é uniforme e os coeficientes decaem como 1/m².';
    $('act-meaning').textContent = msg;
    A.html('act-formula', ex.tex ? '\\(' + ex.tex + '\\)' : '\\(f(x) \\sim \\frac{a_0}{2} + \\sum_{m=1}^{N}\\left(a_m\\cos\\frac{m\\pi x}{L} + b_m\\operatorname{sen}\\frac{m\\pi x}{L}\\right)\\)');
    $('act-description').textContent = 'L = ' + A.fmt(L, 3) + ' (período 2L = ' + A.fmt(2 * L, 3) + '), N = ' + N + ' termos.';
  }
  function choose(i) { ex = EX[i]; $('custom-box').hidden = !ex.custom; key = ''; render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    var ps = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Função e soma parcial' } }, { id: 'plot2', opts: { xlabel: 'm', ylabel: '', ariaLabel: 'Coeficientes', height: 220, ratio: 0.35, legendRight: true } }], function () { render(false); });
    plot = ps[0]; plot2 = ps[1];
    sL = A.slider('Lr', 'L', function () { render(true); }, 3); sL.set(PI);
    sN = A.slider('Nr', 'N', function () { render(false); }, 0); sN.set(5);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { key = ''; render(true); });
    $('showf').addEventListener('change', function () { render(false); });
    $('showlast').addEventListener('change', function () { render(false); });
    A.onEnter(['fc'], function () { key = ''; render(true); });
    choose(0);
  });
})();

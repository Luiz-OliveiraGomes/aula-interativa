/* Solução de EDO por séries de potências em torno de x0 = 0. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: 'Airy: y\u2032\u2032 − x y = 0 (Boyce 5.2)', P: '0', Q: '-x', a0: 1, a1: 0, N: 12, view: [-8, 4, -3, 4], info: 'Recorrência: (n+2)(n+1)a_{n+2} = a_{n−1}, com a₂ = 0. Converge para todo x.' },
    { nome: 'y\u2032\u2032 + y = 0 (cos x e sen x)', P: '0', Q: '1', a0: 1, a1: 0, N: 8, view: [-10, 10, -2.5, 2.5], info: 'Recorrência a_{n+2} = −a_n/((n+2)(n+1)): com a₀ = 1, a₁ = 0 obtemos a série de cos x.' },
    { nome: 'Hermite: y\u2032\u2032 − 2x y\u2032 + 2λ y = 0, λ = 3', P: '-2x', Q: '6', a0: 0, a1: 1, N: 8, view: [-3, 3, -15, 15], info: 'Para λ inteiro uma das soluções é um polinômio: aqui y = x − (2/3)x³.' },
    { nome: 'Legendre: (1 − x²)y\u2032\u2032 − 2x y\u2032 + α(α+1)y = 0, α = 0,5', P: '-2x/(1-x^2)', Q: '0.75/(1-x^2)', a0: 1, a1: 0, N: 20, view: [-1.6, 1.6, -1, 3], info: 'Singularidades em x = ±1: o raio de convergência garantido é 1.' },
    { nome: 'y\u2032\u2032 + x y\u2032 + y = 0', P: 'x', Q: '1', a0: 1, a1: 0, N: 10, view: [-4, 4, -1, 2], info: 'Com a₀ = 1, a₁ = 0 a série soma e^(−x²/2).' }
  ];
  var plot, sN, ex = EX[0];
  function render(fit) {
    var rP = AulaExpr.tryCompile(A.text('P') || '0', ['x']), rQ = AulaExpr.tryCompile(A.text('Q') || '0', ['x']);
    if (rP.error || rQ.error) { A.error((rP.error ? 'P: ' + rP.error : 'Q: ' + rQ.error)); return; }
    var N = Math.max(1, Math.round(sN.value())), M = 42, a0 = A.num('a0', ex.a0), a1 = A.num('a1', ex.a1), p, q;
    try { p = AulaExpr.taylor(rP.fn, 0, M); q = AulaExpr.taylor(rQ.fn, 0, M); }
    catch (e) { A.error('x = 0 não é ponto ordinário (' + e.message + ').'); return; }
    A.error('');
    var a = [a0, a1];
    for (var n = 0; n + 2 <= M; n++) {
      var s = 0;
      for (var k = 0; k <= n; k++) s += p[k] * (n - k + 1) * a[n - k + 1] + q[k] * a[n - k];
      a[n + 2] = -s / ((n + 2) * (n + 1));
    }
    var SN = function (x) { var v = 0, xp = 1; for (var i = 0; i <= N; i++) { v += a[i] * xp; xp *= x; } return v; };
    var P = rP.fn, Q = rQ.fn;
    function rk(x1) {
      var n = 1500, h = x1 / n, x = 0, y = a0, v = a1, pts = [[0, y]];
      var f = function (x, y, v) { return [v, -P(x) * v - Q(x) * y]; };
      for (var i = 0; i < n; i++) {
        var k1 = f(x, y, v), k2 = f(x + h / 2, y + h * k1[0] / 2, v + h * k1[1] / 2), k3 = f(x + h / 2, y + h * k2[0] / 2, v + h * k2[1] / 2), k4 = f(x + h, y + h * k3[0], v + h * k3[1]);
        y += h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6; v += h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6; x = (i + 1) * h;
        if (!isFinite(y) || Math.abs(y) > 1e6 || !isFinite(P(x)) || !isFinite(Q(x))) break;
        pts.push([x, y]);
      }
      return pts;
    }
    var vw = fit ? { xmin: ex.view[0], xmax: ex.view[1] } : plot.view;
    var ref = rk(vw.xmin).reverse().concat(rk(vw.xmax).slice(1));
    plot.setLayers([
      { type: 'poly', pts: ref, color: '#9b8aa8', width: 3.2, label: 'solução numérica (referência)' },
      { type: 'fn', f: SN, color: '#8117cb', width: 2.2, label: 'soma parcial S_' + N + '(x)' },
      { type: 'points', pts: [[0, a0]], color: '#8117cb' }
    ]);
    if (fit) plot.setView({ xmin: ex.view[0], xmax: ex.view[1], ymin: ex.view[2], ymax: ex.view[3] }, true);
    var rows = '<thead><tr><th>n</th><th>a_n</th><th>n</th><th>a_n</th></tr></thead><tbody>';
    var half = Math.ceil((N + 1) / 2);
    for (var i = 0; i < half; i++) {
      var j = i + half;
      rows += '<tr><td>' + i + '</td><td>' + A.fmt(a[i], 6) + '</td><td>' + (j <= N ? j : '') + '</td><td>' + (j <= N ? A.fmt(a[j], 6) : '') + '</td></tr>';
    }
    $('tab').innerHTML = '<caption class="sr-only">Coeficientes a_n</caption>' + rows + '</tbody>';
    var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = function (k) { return String(k).split('').map(function (d) { return SUP[+d]; }).join(''); };
    var termos = [];
    for (var t = 0; t <= N && termos.length < 6; t++) {
      if (Math.abs(a[t]) < 1e-12) continue;
      var mon = t === 0 ? '' : t === 1 ? 'x' : 'x' + sup(t), cabs = A.fmt(Math.abs(a[t]), 4);
      termos.push((a[t] < 0 ? (termos.length ? ' − ' : '−') : (termos.length ? ' + ' : '')) + (cabs === '1' && t ? '' : cabs) + mon);
    }
    $('act-result').textContent = 'S' + String(N).split('').map(function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }).join('') + '(x) = ' + (termos.join('') || '0') + (N > t ? ' + …' : '');
    $('act-meaning').textContent = ex.info || '';
    A.html('act-formula', '\\(y\'\' + (' + (A.text('P') || '0').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + ')\\,y\' + (' + (A.text('Q') || '0').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + ')\\,y = 0,\\quad y(0) = ' + A.fmt(a0, 4).replace(',', '{,}') + ',\\ y\'(0) = ' + A.fmt(a1, 4).replace(',', '{,}') + '\\)');
    $('act-description').textContent = 'Coeficientes calculados por recorrência; a soma parcial usa os termos até x^' + N + '.';
  }
  function choose(i) { ex = EX[i]; A.fillExample({ P: ex.P, Q: ex.Q, a0: ex.a0, a1: ex.a1 }); sN.set(ex.N); render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Solução em série' } }], function () { render(false); })[0];
    plot.onViewChange = function () { render(false); };
    sN = A.slider('Nr', 'N', function () { render(false); }, 0);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    A.onEnter(['P', 'Q', 'a0', 'a1'], function () { render(true); });
    choose(0);
  });
})();

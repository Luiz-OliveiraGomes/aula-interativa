/* Campo de direções e EDOs de 1ª ordem. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EXEMPLOS = [
    { nome: 'Queda com resistência do ar: v\u2032 = 9,8 − v/5 (Boyce 1.1)', f: '9.8 - y/5', t0: 0, y0: 0, T: 10, view: [0, 40, -5, 70], h: 1, info: 'v em m/s, m = 10 kg, γ = 2 kg/s. Velocidade limite v = 49 m/s.' },
    { nome: 'Ratos e corujas: p\u2032 = 0,5 p − 450 (Boyce 1.1)', f: '0.5*y - 450', t0: 0, y0: 850, T: 4, view: [0, 8, 700, 1100], h: 0.5, info: 'p em ratos, t em meses. Equilíbrio p = 900 (instável).' },
    { nome: 'Crescimento logístico: y\u2032 = r(1 − y/K)y', f: '0.8*(1 - y/5)*y', t0: 0, y0: 0.5, T: 8, view: [0, 10, -1, 7], h: 0.5, info: 'r = 0,8 e K = 5: equilíbrios 0 (instável) e 5 (estável).' },
    { nome: 'Linear não autônoma: y\u2032 = t − y', f: 't - y', t0: 0, y0: 1, T: 3, view: [-1, 5, -2, 5], h: 0.5, info: 'Solução exata do PVI y(0) = 1: y = t − 1 + 2e^(−t).' },
    { nome: 'Fator integrante: y\u2032 + y/2 = e^(t/3) (Boyce 2.1)', f: 'exp(t/3) - y/2', t0: 0, y0: 1, T: 4, view: [0, 6, -1, 6], h: 0.5, info: 'Linear: μ(t) = e^(t/2).' },
    { nome: 'Separável: y\u2032 = −t/y', f: '-t/y', t0: 0, y0: 2, T: 1.9, view: [-3, 3, -3, 3], h: 0.2, info: 'As soluções são semicircunferências t² + y² = C; não atravessam y = 0.' }
  ];
  var plot, f = null, sols = [], ex = EXEMPLOS[0], slider;

  function readF() {
    var r = AulaExpr.tryCompile(A.text('f'), ['t', 'y']);
    if (r.error) { A.error('f(t, y): ' + r.error); return null; }
    A.error(''); return r.fn;
  }
  function trace(t0, y0) {
    var v = plot.view, h = (v.xmax - v.xmin) / 600;
    var fwd = AulaPlot.rk4(f, t0, y0, v.xmax + (v.xmax - v.xmin), h);
    var back = AulaPlot.rk4(f, t0, y0, v.xmin - (v.xmax - v.xmin), h).reverse();
    return back.concat(fwd.slice(1));
  }
  function autonomous() {
    var pts = [-2, 0.37, 3.1, 7.7], ys = [-3.3, 0.7, 2.9, 11.4];
    for (var i = 0; i < ys.length; i++) { var a = f(pts[0], ys[i]); for (var j = 1; j < pts.length; j++) if (Math.abs(f(pts[j], ys[i]) - a) > 1e-9 * (1 + Math.abs(a))) return false; }
    return true;
  }
  function equilibria() {
    var v = plot.view, out = [], n = 2000, g = function (y) { return f(0, y); };
    var prev = v.ymin, gp = g(prev);
    for (var i = 1; i <= n; i++) {
      var y = v.ymin + (v.ymax - v.ymin) * i / n, gy = g(y);
      if (isFinite(gp) && isFinite(gy) && (gp === 0 || gp * gy < 0)) {
        var lo = prev, hi = y;
        for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; }
        var r = (lo + hi) / 2, d = Math.max(1e-6, (v.ymax - v.ymin) * 1e-4);
        var below = g(r - d), above = g(r + d);
        var tipo = below > 0 && above < 0 ? 'estável' : below < 0 && above > 0 ? 'instável' : 'semiestável';
        if (!out.length || Math.abs(out[out.length - 1].y - r) > d * 10) out.push({ y: r, tipo: tipo });
      }
      prev = y; gp = gy;
    }
    return out;
  }
  function euler(t0, y0, T, h) {
    var pts = [[t0, y0]], t = t0, y = y0, n = Math.round(Math.abs(T - t0) / h), s = (T - t0) / Math.max(1, n);
    for (var i = 0; i < n; i++) { y = y + s * f(t, y); t = t0 + (i + 1) * s; if (!isFinite(y)) break; pts.push([t, y]); }
    return pts;
  }
  function render() {
    if (!f) return;
    var layers = [{ type: 'field', f: f, color: '#9b8aa8' }];
    var eq = [], html = [];
    if (autonomous()) {
      eq = equilibria();
      eq.forEach(function (e) { layers.push({ type: 'hline', y: e.y, color: '#1d8a6b', dash: [7, 5], width: 1.8, text: 'y = ' + A.fmt(e.y, 3) + ' (' + e.tipo + ')' }); });
      html.push(eq.length ? 'Equação autônoma. Equilíbrios na janela: ' + eq.map(function (e) { return 'y = ' + A.fmt(e.y, 4) + ' (' + e.tipo + ')'; }).join('; ') + '.' : 'Equação autônoma, sem equilíbrios na janela.');
    } else html.push('A equação depende de t: não há equilíbrios constantes a procurar.');
    sols.forEach(function (s, i) { layers.push({ type: 'poly', pts: s.pts, color: '#8117cb', width: 2.2, label: i === 0 ? 'soluções (Runge-Kutta)' : null }); });
    var t0 = A.num('t0', 0), y0 = A.num('y0', 0);
    layers.push({ type: 'points', pts: [[t0, y0]], color: '#8117cb', labels: ['(t₀, y₀)'] });
    var result = '';
    if ($('euler').checked) {
      var h = slider.value(), T = A.num('T', t0 + 5);
      if (h > 0 && T !== t0) {
        var e = euler(t0, y0, T, h), ref = AulaPlot.rk4(f, t0, y0, T, Math.min(h / 50, 0.002));
        var yE = e[e.length - 1][1], yR = ref[ref.length - 1][1];
        layers.push({ type: 'poly', pts: e, color: '#e07a1f', width: 2, label: 'Euler, h = ' + A.fmt(h, 3) });
        layers.push({ type: 'points', pts: e, color: '#e07a1f', r: 3 });
        result = 'y(' + A.fmt(T, 3) + ') ≈ ' + A.fmt(yE, 5) + ' (Euler) · ' + A.fmt(yR, 6) + ' (Runge-Kutta)';
        html.push('Erro do método de Euler em t = ' + A.fmt(T, 3) + ': ' + A.fmt(Math.abs(yE - yR), 4) + ' (aproximação numérica). Com metade do passo, o erro cai aproximadamente pela metade.');
      }
    }
    if (!result) result = eq.length ? eq.map(function (e) { return 'y = ' + A.fmt(e.y, 4); }).join(' · ') : '—';
    plot.setLayers(layers);
    $('act-result').textContent = result;
    $('act-meaning').textContent = html.join(' ');
  }
  function addSolution(t, y) { if (!f || !isFinite(t) || !isFinite(y)) return; sols.push({ t0: t, y0: y, pts: trace(t, y) }); if (sols.length > 14) sols.shift(); render(); }
  function retrace() { sols = sols.map(function (s) { return { t0: s.t0, y0: s.y0, pts: trace(s.t0, s.y0) }; }); render(); }
  function apply(resetView) {
    f = readF(); if (!f) { plot.setLayers([]); return; }
    var v = { xmin: A.num('tmin', ex.view[0]), xmax: A.num('tmax', ex.view[1]), ymin: A.num('ymin', ex.view[2]), ymax: A.num('ymax', ex.view[3]) };
    if (!(v.xmax > v.xmin) || !(v.ymax > v.ymin)) { A.error('A janela precisa de mínimo menor que máximo.'); return; }
    if (resetView) plot.setView(v, true);
    sols = [];
    addSolution(A.num('t0', 0), A.num('y0', 0));
    A.html('act-formula', '\\(y\' = ' + (A.text('f')).replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ').replace(/(\d)\.(\d)/g, '$1{,}$2') + '\\)');
    $('act-description').textContent = ex.info || '';
  }
  function choose(i) {
    ex = EXEMPLOS[i] || ex;
    A.fillExample({ f: ex.f, t0: ex.t0, y0: ex.y0, T: ex.T, tmin: ex.view[0], tmax: ex.view[1], ymin: ex.view[2], ymax: ex.view[3] });
    slider.set(ex.h);
    apply(true);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EXEMPLOS.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 't', ylabel: 'y', ariaLabel: 'Campo de direções e soluções' } }], retrace)[0];
    plot.onClick = function (p) { addSolution(p[0], p[1]); };
    plot.onViewChange = retrace;
    slider = A.slider('hr', 'h', render, 3);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { apply(true); });
    $('add').addEventListener('click', function () { addSolution(A.num('t0', 0), A.num('y0', 0)); });
    $('clear').addEventListener('click', function () { sols = []; render(); });
    $('euler').addEventListener('change', render);
    $('T').addEventListener('change', render);
    A.onEnter(['f', 't0', 'y0', 'tmin', 'tmax', 'ymin', 'ymax', 'T'], function () { apply(true); });
    choose(0);
  });
})();

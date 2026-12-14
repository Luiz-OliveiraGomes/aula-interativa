/* Oscilador de 2ª ordem. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: 'Subamortecido: u\u2032\u2032 + 0,125u\u2032 + u = 0 (Boyce 3.7)', m: 1, g: 0.125, k: 1, F: 0, w: 0, u0: 2, v0: 0, T: 50 },
    { nome: 'Amortecimento crítico: u\u2032\u2032 + 2u\u2032 + u = 0', m: 1, g: 2, k: 1, F: 0, w: 0, u0: 2, v0: 0, T: 12 },
    { nome: 'Superamortecido: u\u2032\u2032 + 5u\u2032 + 4u = 0', m: 1, g: 5, k: 4, F: 0, w: 0, u0: 2, v0: 0, T: 12 },
    { nome: 'Batimentos: u\u2032\u2032 + u = 0,5 cos(0,8t) (Boyce 3.8)', m: 1, g: 0, k: 1, F: 0.5, w: 0.8, u0: 0, v0: 0, T: 80 },
    { nome: 'Ressonância pura: u\u2032\u2032 + u = 0,5 cos t', m: 1, g: 0, k: 1, F: 0.5, w: 1, u0: 0, v0: 0, T: 60 },
    { nome: 'Forçado e amortecido: u\u2032\u2032 + 0,125u\u2032 + u = 3 cos(ωt)', m: 1, g: 0.125, k: 1, F: 3, w: 0.3, u0: 2, v0: 0, T: 60 }
  ];
  var plot, plot2, S = {}, ex = EX[0];
  function get() {
    var p = { m: S.m.value(), g: S.g.value(), k: S.k.value(), F: S.F.value(), w: S.w.value(), u0: A.num('u0', ex.u0), v0: A.num('v0', ex.v0), T: A.num('T', ex.T) };
    if (!(p.m > 0) || !(p.k > 0) || p.g < 0) { A.error('Use m > 0, k > 0 e γ ≥ 0.'); return null; }
    if (!(p.T > 0)) { A.error('O tempo final deve ser positivo.'); return null; }
    A.error(''); return p;
  }
  function solve(p) {
    var f = function (t, u, v) { return [v, (p.F * Math.cos(p.w * t) - p.g * v - p.k * u) / p.m]; };
    var n = Math.min(20000, Math.max(800, Math.ceil(p.T * 60))), h = p.T / n, t = 0, u = p.u0, v = p.v0, pts = [[0, u]], ph = [[u, v]];
    for (var i = 0; i < n; i++) {
      var k1 = f(t, u, v), k2 = f(t + h / 2, u + h * k1[0] / 2, v + h * k1[1] / 2), k3 = f(t + h / 2, u + h * k2[0] / 2, v + h * k2[1] / 2), k4 = f(t + h, u + h * k3[0], v + h * k3[1]);
      u += h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6; v += h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6; t = (i + 1) * h;
      pts.push([t, u]); ph.push([u, v]);
    }
    return { pts: pts, ph: ph };
  }
  function tex(v) { return A.fmt(v, 4).replace('−', '-').replace(',', '{,}'); }
  function render(fit) {
    var p = get(); if (!p) return;
    var sol = solve(p), disc = p.g * p.g - 4 * p.k * p.m, w0 = Math.sqrt(p.k / p.m), lam = -p.g / (2 * p.m);
    var roots, tipo, forma;
    var tol = 1e-9 * Math.max(1, p.g * p.g);
    if (Math.abs(disc) <= tol) { roots = 'r = ' + A.fmt(lam, 4) + ' (raiz dupla)'; tipo = 'amortecimento crítico'; forma = 'u_h = (c_1 + c_2 t)\\,e^{' + tex(lam) + 't}'; }
    else if (disc > 0) { var r1 = (-p.g + Math.sqrt(disc)) / (2 * p.m), r2 = (-p.g - Math.sqrt(disc)) / (2 * p.m); roots = 'r₁ = ' + A.fmt(r1, 4) + ', r₂ = ' + A.fmt(r2, 4); tipo = 'superamortecido'; forma = 'u_h = c_1 e^{' + tex(r1) + 't} + c_2 e^{' + tex(r2) + 't}'; }
    else { var mu = Math.sqrt(-disc) / (2 * p.m); roots = 'r = ' + A.fmt(lam, 4) + ' ± ' + A.fmt(mu, 4) + 'i'; tipo = p.g === 0 ? 'sem amortecimento' : 'subamortecido (quase-frequência μ = ' + A.fmt(mu, 4) + ')'; forma = 'u_h = ' + (p.g === 0 ? '' : 'e^{' + tex(lam) + 't}') + '(c_1\\cos ' + tex(mu) + 't + c_2 \\sin ' + tex(mu) + 't)'; }
    var layers = [{ type: 'poly', pts: sol.pts, color: '#8117cb', width: 2.2, label: 'u(t)' }];
    var notes = ['Tipo: ' + tipo + '. Frequência natural ω₀ = √(k/m) = ' + A.fmt(w0, 4) + '.'];
    if (p.g > 0 && p.F === 0) {
      var Aenv = Math.hypot(p.u0, (p.v0 - lam * p.u0) / Math.max(1e-9, Math.sqrt(Math.max(0, -disc)) / (2 * p.m) || 1));
      if (disc < 0) {
        layers.push({ type: 'fn', f: function (t) { return t >= 0 ? Aenv * Math.exp(lam * t) : NaN; }, color: '#9b8aa8', dash: [6, 5], width: 1.4, label: 'envelope ±A e^(−γt/2m)' });
        layers.push({ type: 'fn', f: function (t) { return t >= 0 ? -Aenv * Math.exp(lam * t) : NaN; }, color: '#9b8aa8', dash: [6, 5], width: 1.4 });
      }
    }
    if (p.F > 0) {
      var D = Math.hypot(p.k - p.m * p.w * p.w, p.g * p.w);
      if (D > 1e-12) {
        var R = p.F / D, delta = Math.atan2(p.g * p.w, p.k - p.m * p.w * p.w);
        if (p.g > 0) layers.push({ type: 'fn', f: function (t) { return t >= 0 ? R * Math.cos(p.w * t - delta) : NaN; }, color: '#e07a1f', width: 1.6, dash: [4, 3], label: 'regime permanente U(t)' });
        notes.push('Amplitude do regime permanente: R = F₀/√((k − mω²)² + γ²ω²) = ' + A.fmt(R, 4) + (p.g === 0 ? ' (sem amortecimento a parte homogênea não decai).' : '.'));
        if (p.g === 0 && Math.abs(p.w - w0) > 1e-9 && Math.abs(p.w - w0) < 0.35 * w0) notes.push('ω próximo de ω₀: batimentos. A amplitude varia lentamente, como sen((ω₀ − ω)t/2), com período 4π/|ω₀ − ω| = ' + A.fmt(4 * Math.PI / Math.abs(w0 - p.w), 4) + '.');
      } else notes.push('Ressonância pura (γ = 0 e ω = ω₀): a amplitude cresce linearmente, u = (F₀/(2mω₀)) t sen(ω₀t) + parte homogênea.');
    }
    plot.setLayers(layers);
    if (fit) {
      var ys = sol.pts.map(function (q) { return q[1]; }), lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), pad = (hi - lo || 1) * 0.12;
      plot.setView({ xmin: -p.T * 0.03, xmax: p.T * 1.02, ymin: lo - pad, ymax: hi + pad }, true);
      var us = sol.ph.map(function (q) { return q[0]; }), vs = sol.ph.map(function (q) { return q[1]; });
      var ulo = Math.min.apply(null, us), uhi = Math.max.apply(null, us), vlo = Math.min.apply(null, vs), vhi = Math.max.apply(null, vs);
      plot2.setView({ xmin: ulo - (uhi - ulo || 1) * 0.12, xmax: uhi + (uhi - ulo || 1) * 0.12, ymin: vlo - (vhi - vlo || 1) * 0.12, ymax: vhi + (vhi - vlo || 1) * 0.12 }, true);
    }
    plot2.setLayers([{ type: 'poly', pts: sol.ph, color: '#1d8a6b', width: 1.8, label: 'trajetória (u, u′)' }, { type: 'points', pts: [sol.ph[0]], color: '#1d8a6b', labels: ['início'] }]);
    $('plot2').parentNode.hidden = !$('phase').checked;
    plot2._resize();
    A.html('act-formula', '\\(' + tex(p.m) + 'u\'\' + ' + tex(p.g) + 'u\' + ' + tex(p.k) + 'u = ' + (p.F ? tex(p.F) + '\\cos(' + tex(p.w) + 't)' : '0') + ',\\quad u(0) = ' + tex(p.u0) + ',\\ u\'(0) = ' + tex(p.v0) + '\\)');
    A.html('act-description', 'Equação característica: \\(' + tex(p.m) + 'r^2 + ' + tex(p.g) + 'r + ' + tex(p.k) + ' = 0\\), discriminante \\(\\gamma^2 - 4km = ' + tex(disc) + '\\). Solução homogênea: \\(' + forma + '\\).');
    $('act-result').textContent = roots;
    $('act-meaning').textContent = notes.join(' ');
  }
  function choose(i) {
    ex = EX[i];
    ['m', 'g', 'k', 'F', 'w'].forEach(function (key) { S[key].set(ex[key]); });
    A.fillExample({ u0: ex.u0, v0: ex.v0, T: ex.T });
    render(true);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    var ps = A.plots([{ id: 'plot', opts: { xlabel: 't', ylabel: 'u', ariaLabel: 'Deslocamento u(t)' } }, { id: 'plot2', opts: { xlabel: 'u', ylabel: 'u′', ariaLabel: 'Plano de fase', height: 320 } }], function () { render(false); });
    plot = ps[0]; plot2 = ps[1];
    ['m', 'g', 'k', 'F', 'w'].forEach(function (key) { S[key] = A.slider(key + 'r', key, function () { render(true); }, 4); });
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    $('phase').addEventListener('change', function () { render(false); });
    A.onEnter(['u0', 'v0', 'T'], function () { render(true); });
    choose(0);
  });
})();

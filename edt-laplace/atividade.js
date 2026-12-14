/* Transformada de Laplace: f(t) × F(s). */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  var K = [
    { id: 'um', nome: '1', ps: [], f: function () { return 1; }, F: function (s) { return 1 / s; }, s0: function () { return 0; }, tf: '1', tF: '\\frac{1}{s}', cond: 's > 0' },
    { id: 'exp', nome: 'e^(at)', ps: ['a'], f: function (t, p) { return Math.exp(p.a * t); }, F: function (s, p) { return 1 / (s - p.a); }, s0: function (p) { return p.a; }, tf: 'e^{at}', tF: '\\frac{1}{s-a}', cond: 's > a' },
    { id: 'pot', nome: 't^n', ps: ['n'], f: function (t, p) { return Math.pow(t, p.n); }, F: function (s, p) { return fact(p.n) / Math.pow(s, p.n + 1); }, s0: function () { return 0; }, tf: 't^{n}', tF: '\\frac{n!}{s^{n+1}}', cond: 's > 0' },
    { id: 'sen', nome: 'sen(bt)', ps: ['b'], f: function (t, p) { return Math.sin(p.b * t); }, F: function (s, p) { return p.b / (s * s + p.b * p.b); }, s0: function () { return 0; }, tf: '\\operatorname{sen}(bt)', tF: '\\frac{b}{s^2+b^2}', cond: 's > 0' },
    { id: 'cos', nome: 'cos(bt)', ps: ['b'], f: function (t, p) { return Math.cos(p.b * t); }, F: function (s, p) { return s / (s * s + p.b * p.b); }, s0: function () { return 0; }, tf: '\\cos(bt)', tF: '\\frac{s}{s^2+b^2}', cond: 's > 0' },
    { id: 'expsen', nome: 'e^(at) sen(bt)', ps: ['a', 'b'], f: function (t, p) { return Math.exp(p.a * t) * Math.sin(p.b * t); }, F: function (s, p) { return p.b / ((s - p.a) * (s - p.a) + p.b * p.b); }, s0: function (p) { return p.a; }, tf: 'e^{at}\\operatorname{sen}(bt)', tF: '\\frac{b}{(s-a)^2+b^2}', cond: 's > a' },
    { id: 'expcos', nome: 'e^(at) cos(bt)', ps: ['a', 'b'], f: function (t, p) { return Math.exp(p.a * t) * Math.cos(p.b * t); }, F: function (s, p) { return (s - p.a) / ((s - p.a) * (s - p.a) + p.b * p.b); }, s0: function (p) { return p.a; }, tf: 'e^{at}\\cos(bt)', tF: '\\frac{s-a}{(s-a)^2+b^2}', cond: 's > a' },
    { id: 'potexp', nome: 't^n e^(at)', ps: ['n', 'a'], f: function (t, p) { return Math.pow(t, p.n) * Math.exp(p.a * t); }, F: function (s, p) { return fact(p.n) / Math.pow(s - p.a, p.n + 1); }, s0: function (p) { return p.a; }, tf: 't^{n}e^{at}', tF: '\\frac{n!}{(s-a)^{n+1}}', cond: 's > a' },
    { id: 'degrau', nome: 'degrau u_c(t)', ps: ['c'], f: function (t, p) { return t >= p.c ? 1 : 0; }, F: function (s, p) { return Math.exp(-p.c * s) / s; }, s0: function () { return 0; }, tf: 'u_c(t)', tF: '\\frac{e^{-cs}}{s}', cond: 's > 0' },
    { id: 'degsen', nome: 'u_c(t) · sen(b(t − c))', ps: ['c', 'b'], f: function (t, p) { return t >= p.c ? Math.sin(p.b * (t - p.c)) : 0; }, F: function (s, p) { return Math.exp(-p.c * s) * p.b / (s * s + p.b * p.b); }, s0: function () { return 0; }, tf: 'u_c(t)\\operatorname{sen}(b(t-c))', tF: '\\frac{e^{-cs}\\,b}{s^2+b^2}', cond: 's > 0' },
    { id: 'custom', nome: 'Digitar f(t)…', ps: [] }
  ];
  var DEF = { a: 0.5, b: 2, n: 2, c: 1 };
  var S = {}, plotf, plotF, kind = K[3], custom = null, sS;
  function params() { return { a: S.a.value(), b: S.b.value(), n: Math.round(S.n.value()), c: S.c.value() }; }
  function numericF(f, s, s0) {
    // integra e^(−st) f(t) de 0 até T, onde o fator e^(−(s−s0)t) já é desprezível
    var T = Math.min(400, Math.max(20, 46 / Math.max(1e-3, s - s0))), g = function (t) { return Math.exp(-s * t) * f(t); };
    var parts = 40, tot = 0;
    for (var i = 0; i < parts; i++) tot += AulaExpr.integrate(g, T * i / parts, T * (i + 1) / parts, 1e-11);
    return tot;
  }
  function render(fit) {
    var p = params(), s = sS.value(), f, F, s0, tF;
    if (kind.id === 'custom') {
      var r = AulaExpr.tryCompile(A.text('fc') || 't*exp(-t)', ['t']);
      if (r.error) { A.error('f(t): ' + r.error); return; }
      A.error(''); custom = r.fn; f = function (t) { return custom(t); }; F = null; s0 = A.num('s0c', 0);
    } else {
      A.error(''); f = function (t) { return kind.f(t, p); }; F = function (x) { return kind.F(x, p); }; s0 = kind.s0(p);
    }
    var conv = s > s0 + 1e-9;
    var tmax = kind.id === 'degrau' || kind.id === 'degsen' ? Math.max(8, p.c + 6) : 8;
    var lf = [
      { type: 'area', f: function (t) { return t >= 0 ? Math.exp(-s * t) * f(t) : NaN; }, a: 0, b: 1e3, color: '#e07a1f', alpha: 0.3, label: 'área = ∫ e^(−st) f(t) dt' },
      { type: 'fn', f: function (t) { return t >= 0 ? Math.exp(-s * t) * f(t) : NaN; }, color: '#e07a1f', width: 1.8, label: 'e^(−st) f(t)' },
      { type: 'fn', f: function (t) { return t >= 0 ? f(t) : NaN; }, color: '#8117cb', width: 2.4, label: 'f(t)' }
    ];
    plotf.setLayers(lf);
    var sR = { min: Math.min(-1, s0 - 1), max: Math.max(8, s0 + 6) };
    var lF = [{ type: 'vline', x: s0, color: '#a02040', dash: [6, 4], width: 1.4, text: 'converge para s > ' + A.fmt(s0, 3) }];
    if (F) lF.push({ type: 'fn', f: function (x) { return x > s0 ? F(x) : NaN; }, color: '#1d8a6b', width: 2.4, label: 'F(s) (tabela)' });
    var val = null, num = null;
    if (conv) {
      num = numericF(f, s, s0); val = F ? F(s) : num;
      lF.push({ type: 'points', pts: [[s, val]], color: '#8117cb', labels: ['(s, F(s))'] });
    }
    plotF.setLayers(lF);
    if (fit) {
      var yr = AulaPlot.fitY([function (t) { return f(t); }], 0, tmax, { clip: 0.01 });
      plotf.setView({ xmin: -tmax * 0.05, xmax: tmax, ymin: yr.ymin, ymax: yr.ymax }, true);
      var probe = F || function (x) { return numericF(f, x, s0); };
      var pts = []; for (var i = 1; i <= (F ? 60 : 12); i++) { var x = s0 + (sR.max - s0) * i / (F ? 60 : 12); var y = probe(x); if (isFinite(y)) pts.push(y); }
      pts.sort(function (u, v) { return u - v; });
      var hi = pts.length ? pts[Math.floor(pts.length * 0.85)] : 1, lo = Math.min(0, pts[0] || 0);
      plotF.setView({ xmin: sR.min, xmax: sR.max, ymin: lo - (hi - lo) * 0.15 - 0.1, ymax: hi * 1.3 + 0.1 }, true);
    }
    if (kind.id === 'custom') {
      var pts2 = []; for (var j = 1; j <= 40; j++) { var xs = s0 + (sR.max - s0) * j / 40; pts2.push([xs, numericF(f, xs, s0)]); }
      plotF.layers.splice(1, 0, { type: 'poly', pts: pts2, color: '#1d8a6b', width: 2.2, label: 'F(s) ≈ (numérico)' }); plotF.draw();
      tF = '\\text{calculada numericamente}';
    } else tF = kind.tF;
    var tex = kind.id === 'custom' ? '' : '\\(\\mathcal{L}\\{' + kind.tf + '\\} = ' + tF + ',\\quad ' + kind.cond + '\\)';
    A.html('act-formula', tex || '\\(F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt\\)');
    var pr = kind.ps.map(function (k) { return k + ' = ' + A.fmt(p[k], 4); }).join(', ');
    $('act-description').textContent = pr ? 'Parâmetros: ' + pr + '.' : '';
    if (!conv) {
      $('act-result').textContent = 's = ' + A.fmt(s, 4) + ': a integral diverge';
      $('act-meaning').textContent = 'Para s ≤ ' + A.fmt(s0, 4) + ' o integrando e^(−st) f(t) não tende a zero rápido o suficiente e a área sob ele cresce sem limite. A transformada só existe para s > ' + A.fmt(s0, 4) + '.';
    } else {
      $('act-result').textContent = 'F(' + A.fmt(s, 4) + ') = ' + A.fmt(val, 6);
      $('act-meaning').textContent = (F ? 'Pela tabela. Integral numérica: ≈ ' + A.fmt(num, 6) + ' (diferença ' + A.fmt(Math.abs(num - val), 2) + ').' : 'Valor obtido por integração numérica.') + ' É a área (com sinal) sob e^(−st) f(t) no gráfico da esquerda.';
    }
  }
  function setKind(i) {
    kind = K[i];
    document.querySelectorAll('#params [data-p]').forEach(function (el) { el.hidden = kind.ps.indexOf(el.dataset.p) < 0; });
    $('custom-box').hidden = kind.id !== 'custom';
    var s0 = kind.id === 'custom' ? 0 : kind.s0(params());
    sS.set(Math.max(1, Math.round((s0 + 1.5) * 100) / 100));
    render(true);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('kind');
    K.forEach(function (k, i) { var o = document.createElement('option'); o.value = i; o.textContent = k.nome; sel.appendChild(o); });
    sel.value = 3;
    var ps = A.plots([{ id: 'plotf', opts: { xlabel: 't', ylabel: '', ariaLabel: 'f(t) e integrando', height: 330, ratio: 0.55 } }, { id: 'plotF', opts: { xlabel: 's', ylabel: 'F', ariaLabel: 'Transformada F(s)', height: 330, ratio: 0.55, legendRight: true } }], function () { render(false); });
    plotf = ps[0]; plotF = ps[1];
    ['a', 'b', 'n', 'c'].forEach(function (k) { S[k] = A.slider(k + 'r', k, function () { render(true); }, 3); S[k].set(DEF[k]); });
    sS = A.slider('sr', 's', function () { render(false); }, 3);
    sel.addEventListener('change', function () { setKind(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    A.onEnter(['fc', 's0c'], function () { render(true); });
    setKind(3);
  });
})();

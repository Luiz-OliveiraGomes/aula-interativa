/* Equação do calor em uma barra. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$, PI = Math.PI;
  var EX = [
    { nome: 'Uniforme: f(x) = 20, barra de 50 cm (Boyce 10.5)', fx: '20', L: 50, a2: 1, T1: 0, T2: 0, tmax: 2500 },
    { nome: 'Um único modo: f(x) = sen(πx/L)', fx: 'sen(pi*x/L)', L: 1, a2: 1, T1: 0, T2: 0, tmax: 0.3 },
    { nome: 'Dois modos: f(x) = sen(πx/L) + 0,5 sen(5πx/L)', fx: 'sen(pi*x/L) + 0.5*sen(5*pi*x/L)', L: 1, a2: 1, T1: 0, T2: 0, tmax: 0.3 },
    { nome: 'Triangular: pico no centro', fx: '(x<L/2)*2*x/L + (x>=L/2)*2*(L-x)/L', L: 1, a2: 1, T1: 0, T2: 0, tmax: 0.3 },
    { nome: 'Extremidades a 20 e 60 °C, f(x) = 25', fx: '25', L: 30, a2: 1, T1: 20, T2: 60, tmax: 900 },
    { nome: 'Digitar f(x)…', custom: true, fx: 'x*(L-x)/L', L: 1, a2: 1, T1: 0, T2: 0, tmax: 0.3 }
  ];
  var plot, sT, sN, ex = EX[0], key = '', coef = [], cur = {}, timer = null;
  function read() {
    var L = A.num('L', ex.L), a2 = A.num('a2', ex.a2), T1 = A.num('T1', ex.T1), T2 = A.num('T2', ex.T2);
    if (!(L > 0) || !(a2 > 0)) { A.error('Use L > 0 e α² > 0.'); return null; }
    var src = ex.custom ? (A.text('fc') || ex.fx) : ex.fx;
    var r = AulaExpr.tryCompile(src, ['x', 'L']);
    if (r.error) { A.error('f(x): ' + r.error); return null; }
    A.error('');
    return { L: L, a2: a2, T1: T1, T2: T2, f: function (x) { return r.fn(x, L); }, src: src };
  }
  function prepare(p) {
    var k = [p.L, p.a2, p.T1, p.T2, p.src].join('|');
    if (k === key) return;
    key = k; coef = [];
    var v = function (x) { return p.T1 + (p.T2 - p.T1) * x / p.L; };
    for (var n = 1; n <= 60; n++) {
      var s = 0, parts = 24;
      for (var i = 0; i < parts; i++) s += AulaExpr.integrate(function (x) { return (p.f(x) - v(x)) * Math.sin(n * PI * x / p.L); }, p.L * i / parts, p.L * (i + 1) / parts, 1e-10);
      coef.push(2 / p.L * s);
    }
  }
  function u(x, t, p, N) {
    var s = p.T1 + (p.T2 - p.T1) * x / p.L;
    for (var n = 1; n <= N; n++) s += coef[n - 1] * Math.exp(-n * n * PI * PI * p.a2 * t / (p.L * p.L)) * Math.sin(n * PI * x / p.L);
    return s;
  }
  function render(fit) {
    var p = read(); if (!p) return;
    prepare(p); cur = p;
    var N = Math.max(1, Math.round(sN.value())), t = Math.max(0, sT.value());
    var layers = [
      { type: 'fn', f: function (x) { return x >= 0 && x <= p.L ? p.f(x) : NaN; }, color: '#9b8aa8', dash: [7, 5], width: 1.8, label: 'u(x, 0) = f(x)' },
      { type: 'fn', f: function (x) { return x >= 0 && x <= p.L ? p.T1 + (p.T2 - p.T1) * x / p.L : NaN; }, color: '#1d8a6b', dash: [4, 4], width: 1.6, label: 'estado estacionário v(x)' }
    ];
    var tm = parseFloat($('tr').max);
    [0.02, 0.08, 0.25].forEach(function (frac) { var tt = tm * frac; if (tt < t) layers.push({ type: 'fn', f: function (x) { return x >= 0 && x <= p.L ? u(x, tt, p, N) : NaN; }, color: '#d8c4ea', width: 1.4 }); });
    layers.push({ type: 'fn', f: function (x) { return x >= 0 && x <= p.L ? u(x, t, p, N) : NaN; }, color: '#8117cb', width: 2.6, label: 'u(x, t), N = ' + N });
    plot.setLayers(layers);
    if (fit) {
      var yr = AulaPlot.fitY([p.f, function (x) { return p.T1 + (p.T2 - p.T1) * x / p.L; }], 0, p.L, { clip: 0 });
      plot.setView({ xmin: -p.L * 0.06, xmax: p.L * 1.06, ymin: yr.ymin, ymax: yr.ymax }, true);
    }
    var mid = u(p.L / 2, t, p, N), slow = PI * PI * p.a2 / (p.L * p.L);
    $('act-result').textContent = 'u(L/2, ' + A.fmt(t, 4) + ') ≈ ' + A.fmt(mid, 5);
    $('act-meaning').textContent = 'Primeiros coeficientes: c₁ = ' + A.fmt(coef[0], 4) + ', c₂ = ' + A.fmt(coef[1], 4) + ', c₃ = ' + A.fmt(coef[2], 4) + '. O modo n decai com e^(−n²π²α²t/L²): o primeiro tem constante de tempo L²/(π²α²) = ' + A.fmt(1 / slow, 4) + '. Valores numéricos (série truncada).';
    A.html('act-formula', '\\(\\alpha^2 u_{xx} = u_t,\\ 0 < x < ' + A.fmt(p.L, 4).replace(',', '{,}') + ';\\quad u(0, t) = ' + A.fmt(p.T1, 4).replace(',', '{,}') + ',\\ u(L, t) = ' + A.fmt(p.T2, 4).replace(',', '{,}') + ',\\ \\alpha^2 = ' + A.fmt(p.a2, 4).replace(',', '{,}') + '\\)');
    $('act-description').textContent = 'f(x) = ' + p.src;
  }
  function choose(i) {
    ex = EX[i]; stop();
    $('custom-box').hidden = !ex.custom;
    A.fillExample({ L: ex.L, a2: ex.a2, T1: ex.T1, T2: ex.T2 });
    $('tr').max = ex.tmax; $('tr').step = ex.tmax / 1000;
    sT.set(ex.tmax * 0.02); key = '';
    render(true);
  }
  function stop() { if (timer) { cancelAnimationFrame(timer); timer = null; $('play').textContent = 'Animar'; } }
  function play() {
    if (timer) { stop(); return; }
    $('play').textContent = 'Pausar';
    var tm = parseFloat($('tr').max), t = 0, last = performance.now();
    (function step(now) {
      t += (now - last) / 6000 * tm; last = now;
      if (t > tm) { stop(); return; }
      sT.set(t); render(false);
      timer = requestAnimationFrame(step);
    })(last);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'u', ariaLabel: 'Temperatura na barra' } }], function () { render(false); })[0];
    sT = A.slider('tr', 't', function () { render(false); }, 4);
    sN = A.slider('Nr', 'N', function () { render(false); }, 0); sN.set(30);
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { key = ''; render(true); });
    $('play').addEventListener('click', play);
    A.onEnter(['fc', 'L', 'a2', 'T1', 'T2'], function () { key = ''; render(true); });
    choose(0);
  });
})();

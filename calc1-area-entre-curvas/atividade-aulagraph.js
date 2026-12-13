/* Área entre curvas e centroide. */
(function () {
  'use strict';
  var A = AulaGraph.atividade2d, $ = A.$, I = function (h, a, b) { return A.integrate(h, a, b, 1e-11); };
  var EX = [
    { nome: 'Avaliação Unid. III: 1 + sen x e 1 − cos x em [0, 3π/4]', f: '1 + sen(x)', g: '1 - cos(x)', a: '0', b: '3pi/4' },
    { nome: 'y = x² e y = x (entre os cruzamentos)', f: 'x', g: 'x^2', a: '0', b: '1' },
    { nome: 'y = √x e y = x²', f: 'raiz(x)', g: 'x^2', a: '0', b: '1' },
    { nome: 'y = x³ e y = x (duas regiões)', f: 'x^3', g: 'x', a: '-1', b: '1' },
    { nome: 'Sob y = x³ − x, em [−1, 2]', f: 'x^3 - x', g: '0', a: '-1', b: '2' },
    { nome: 'y = sen x e y = cos x em [0, π]', f: 'sen(x)', g: 'cos(x)', a: '0', b: 'pi' },
    { nome: 'y = 4 − x² e y = x + 2', f: '4 - x^2', g: 'x + 2', a: '-2', b: '1' }
  ];
  var plot, ex = EX[0], F, G, tF, tG;
  function read() {
    var rf = A.tryCompile(A.text('f'), ['x']), rg = A.tryCompile(A.text('g') || '0', ['x']);
    if (rf.error || rg.error) { A.error(rf.error ? 'f: ' + rf.error : 'g: ' + rg.error); return false; }
    F = rf.fn; G = rg.fn; tF = AulaGraph.expr.paraLatex(rf.tree); tG = AulaGraph.expr.paraLatex(rg.tree); A.error(''); return true;
  }
  function roots(a, b) {
    const d = x => F(x) - G(x);
    const n = 1200, step = (b - a) / n;
    const samples = Array.from({ length: n + 1 }, (_, i) => d(i === n ? b : a + i * step));
    const found = [];
    const near = (x, scale) => Math.abs(d(x)) <= 1e-10 * Math.max(1, scale);
    function save(x) {
      if (!found.some(root => Math.abs(root - x) <= step * 1e-4)) found.push(x);
    }
    for (let i = 0; i <= n; i++) {
      const x = i === n ? b : a + i * step;
      const prev = samples[i - 1], now = samples[i], next = samples[i + 1];
      if (!Number.isFinite(now)) continue;
      if ((i === 0 && next !== 0 && near(x, next)) || (i === n && prev !== 0 && near(x, prev))) save(x);
      if (!Number.isFinite(next)) continue;
      if (now * next < 0) {
        let lo = x, hi = x + step;
        for (let k = 0; k < 45; k++) {
          const mid = (lo + hi) / 2;
          if (Math.sign(d(mid)) === Math.sign(now)) lo = mid; else hi = mid;
        }
        const candidate = (lo + hi) / 2;
        if (near(candidate, Math.min(Math.abs(now), Math.abs(next)))) save(candidate);
      } else if (Number.isFinite(prev) && Math.abs(now) < Math.abs(prev) && Math.abs(now) < Math.abs(next)) {
        let lo = x - step, hi = x + step;
        for (let k = 0; k < 45; k++) {
          const p = (2 * lo + hi) / 3, q = (lo + 2 * hi) / 3;
          if (Math.abs(d(p)) < Math.abs(d(q))) hi = q; else lo = p;
        }
        const candidate = (lo + hi) / 2;
        if (near(candidate, Math.min(Math.abs(prev), Math.abs(next)))) save(candidate);
      }
    }
    return found.sort((u, v) => u - v);
  }
  function render(fit) {
    if (!read()) return;
    var a = A.num('a'), b = A.num('b');
    if (!Number.isFinite(a) || !Number.isFinite(b)) { A.error('Digite limites numéricos válidos.'); return; }
    if (!(b > a)) { A.error('Use a < b.'); return; }
    var cuts = roots(a, b), pts = [a].concat(cuts.filter(c => c > a && c < b), [b]);
    var area = 0, signed = 0, mx = 0, my = 0;
    var d = x => F(x) - G(x);
    var height = x => Math.abs(d(x));
    try {
      for (var i = 0; i + 1 < pts.length; i++) {
        var p = pts[i], q = pts[i + 1];
        if (q - p < 1e-12) continue;
        signed += I(d, p, q);
        area += I(height, p, q);
        mx += I(x => x * height(x), p, q);
        my += I(x => (F(x) + G(x)) * height(x) / 2, p, q);
      }
    } catch (cause) {
      A.error(cause.message);
      return;
    }
    var layers = [
      { type: 'area', f: function (x) { return F(x) >= G(x) ? F(x) : NaN; }, g: function (x) { return F(x) >= G(x) ? G(x) : NaN; }, a: a, b: b, color: '#8117cb', alpha: 0.28, label: 'f ≥ g' },
      { type: 'area', f: function (x) { return G(x) > F(x) ? G(x) : NaN; }, g: function (x) { return G(x) > F(x) ? F(x) : NaN; }, a: a, b: b, color: '#e07a1f', alpha: 0.35, label: 'g > f' },
      { type: 'fn', f: F, color: '#8117cb', width: 2.4, label: 'y = f(x)' },
      { type: 'fn', f: G, color: '#1d8a6b', width: 2.4, label: 'y = g(x)' },
      { type: 'vline', x: a, color: '#c9b8d6', dash: [4, 4], width: 1.2 }, { type: 'vline', x: b, color: '#c9b8d6', dash: [4, 4], width: 1.2 }
    ];
    if (cuts.length) layers.push({ type: 'points', pts: cuts.map(function (c) { return [c, F(c)]; }), color: '#553396', r: 6, labels: cuts.map((_, i) => 'I' + (i + 1)), label: 'Interseções' });
    var xc = mx / area, yc = my / area;
    if ($('cent').checked && area > 0) layers.push({ type: 'points', pts: [[xc, yc]], color: '#a02040', r: 7, labels: ['C'], label: 'C · Centroide' });
    plot.setLayers(layers);
    if (fit) { var span = b - a, yr = A.fitY([F, G], a, b); plot.setView({ xmin: a - span * 0.25, xmax: b + span * 0.25, ymin: yr.ymin, ymax: yr.ymax }, true); }
    $('act-result').textContent = 'A ≈ ' + A.fmt(area, 6);
    $('act-meaning').textContent = 'Integral com sinal ∫(f − g)dx ≈ ' + A.fmt(signed, 6) + '. ' + (cuts.length ? 'Interseções em x ≈ ' + cuts.map(function (c) { return A.fmt(c, 5); }).join('; ') + '. ' : 'Nenhuma interseção isolada encontrada no intervalo. ') + ($('cent').checked && area > 0 ? 'Centroide ≈ (' + A.fmt(xc, 5) + '; ' + A.fmt(yc, 5) + ').' : '');
    var tex = number => String(Number(number.toPrecision(11))).replace('.', '{,}');
    A.math('act-formula', '\\displaystyle A = \\int_{' + tex(a) + '}^{' + tex(b) + '} \\left|\\,(' + tF + ') - (' + tG + ')\\,\\right|\\,dx');
    $('act-description').textContent = 'Intervalo [' + A.fmt(a, 5) + '; ' + A.fmt(b, 5) + '].';
  }
  function fitCross() {
    if (!read()) return;
    var v = plot.view, c = roots(v.xmin, v.xmax);
    if (c.length < 2) { A.error('Foram encontrados menos de dois cruzamentos na janela visível. Ajuste a vista ou digite a e b.'); return; }
    $('a').value = ''; $('b').value = '';
    $('a').placeholder = String(+c[0].toFixed(6)); $('b').placeholder = String(+c[c.length - 1].toFixed(6));
    render(true);
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f, g: ex.g }); $('a').value = ''; $('b').value = ''; $('a').placeholder = ex.a; $('b').placeholder = ex.b; render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Região entre as curvas' } }], function () { render(true); })[0];
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    $('cross').addEventListener('click', fitCross);
    $('cent').addEventListener('change', function () { render(false); });
    A.onEnter(['f', 'g', 'a', 'b'], function () { render(true); });
    choose(0);
  });
})();

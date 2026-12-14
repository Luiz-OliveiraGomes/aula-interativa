/* Otimização: caixa de base quadrada e volume fixo. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var plot, box, sX;
  function params() { var V = A.num('V', 500); return { V: V > 0 ? V : 500, fechada: $('tipo').value === 'fechada' }; }
  function area(x, p) { return (p.fechada ? 2 : 1) * x * x + 4 * p.V / x; }
  function xbest(p) { return p.fechada ? Math.cbrt(p.V) : Math.cbrt(2 * p.V); }
  function drawBox(ctx, pl, x, h, p) {
    var W = pl._w, H = pl._h;
    var s = Math.min(W * 0.55 / (x * 1.55), H * 0.7 / (h + x * 0.45)), bx = x * s, bh = h * s, dx = bx * 0.5, dy = bx * 0.32;
    var ox = W / 2 - (bx + dx) / 2, oy = H / 2 + (bh + dy) / 2;
    ctx.lineWidth = 2; ctx.strokeStyle = '#5d1394';
    function poly(pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.stroke(); }
    poly([[ox + bx, oy], [ox + bx + dx, oy - dy], [ox + bx + dx, oy - dy - bh], [ox + bx, oy - bh]], '#d9c3ee');
    poly([[ox, oy], [ox + bx, oy], [ox + bx, oy - bh], [ox, oy - bh]], '#efe4f8');
    if (p.fechada) poly([[ox, oy - bh], [ox + bx, oy - bh], [ox + bx + dx, oy - dy - bh], [ox + dx, oy - dy - bh]], '#c7a4e6');
    else { ctx.setLineDash([5, 4]); poly([[ox, oy - bh], [ox + bx, oy - bh], [ox + bx + dx, oy - dy - bh], [ox + dx, oy - dy - bh]], 'rgba(255,255,255,0.4)'); ctx.setLineDash([]); }
    ctx.fillStyle = '#351045'; ctx.font = '600 14px "DM Sans", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('x = ' + A.fmt(x, 3), ox + bx / 2, oy + 6);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('h = ' + A.fmt(h, 3), ox + bx + dx + 8, oy - dy - bh / 2);
    ctx.textAlign = 'center'; ctx.fillStyle = '#685474'; ctx.font = '13px "DM Sans", Arial, sans-serif';
    ctx.fillText(p.fechada ? 'caixa com tampa' : 'caixa aberta (sem tampa)', W / 2, 18);
  }
  function render(fit) {
    var p = params(), x = sX.value(), h = p.V / (x * x), xb = xbest(p), hb = p.V / (xb * xb), Ab = area(xb, p), Ax = area(x, p);
    var dA = (p.fechada ? 4 : 2) * x - 4 * p.V / (x * x);
    plot.setLayers([
      { type: 'fn', f: function (t) { return t > 0 ? area(t, p) : NaN; }, color: '#8117cb', width: 2.4, label: p.fechada ? 'A(x) = 2x² + 4V/x' : 'A(x) = x² + 4V/x' },
      { type: 'fn', f: function (t) { return Ax + dA * (t - x); }, color: '#e07a1f', width: 1.4, dash: [6, 4], label: 'tangente em x (inclinação A′(x))' },
      { type: 'points', pts: [[xb, Ab]], color: '#1d8a6b', labels: ['mínimo'] },
      { type: 'points', pts: [[x, Ax]], color: '#e07a1f', labels: ['x escolhido'] }
    ]);
    if (fit) { var xm = xb * 3; plot.setView({ xmin: -xm * 0.05, xmax: xm, ymin: 0, ymax: Ab * 3 }, true); }
    box.setLayers([{ type: 'custom', draw: function (ctx, pl) { drawBox(ctx, pl, x, h, p); } }]);
    $('act-result').textContent = 'x = ' + A.fmt(x, 4) + ', h = ' + A.fmt(h, 4) + ', A = ' + A.fmt(Ax, 5);
    $('act-meaning').textContent = 'A′(x) = ' + A.fmt(dA, 4) + (Math.abs(dA) < 0.05 ? ' ≈ 0: você está no mínimo.' : dA < 0 ? ' < 0: aumentar x reduz a área.' : ' > 0: diminuir x reduz a área.') + ' Ótimo: x = ' + A.fmt(xb, 5) + ', h = ' + A.fmt(hb, 5) + ' (h = ' + (p.fechada ? 'x' : 'x/2') + '), área mínima = ' + A.fmt(Ab, 6) + '.';
    A.html('act-formula', '\\(V = x^2 h = ' + A.fmt(p.V, 4).replace(',', '{,}') + '\\ \\Rightarrow\\ A(x) = ' + (p.fechada ? '2x^2' : 'x^2') + ' + \\frac{' + A.fmt(4 * p.V, 4).replace(',', '{,}') + '}{x},\\quad A\'(x) = ' + (p.fechada ? '4x' : '2x') + ' - \\frac{' + A.fmt(4 * p.V, 4).replace(',', '{,}') + '}{x^2}\\)');
    $('act-description').textContent = 'Ponto crítico: x = ' + (p.fechada ? '∛V' : '∛(2V)') + ' = ' + A.fmt(xb, 5) + '. A″(x) > 0 para x > 0, então é mínimo.';
  }
  document.addEventListener('DOMContentLoaded', function () {
    var ps = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'A', ariaLabel: 'Área em função do lado' } }, { id: 'box', opts: { xlabel: '', ylabel: '', ariaLabel: 'Desenho da caixa', height: 260, ratio: 0.45, noLegend: true } }], function () { render(false); });
    plot = ps[0]; box = ps[1];
    box._axes = function () {}; // o desenho da caixa não usa eixos
    sX = A.slider('xr', 'x', function () { render(false); }, 4);
    A.setDefault('V', 500);
    function reset() { var p = params(); $('xr').max = Math.ceil(xbest(p) * 3); sX.set(xbest(p) * 0.55); render(true); }
    $('tipo').addEventListener('change', reset);
    $('apply').addEventListener('click', reset);
    $('best').addEventListener('click', function () { sX.set(xbest(params())); $('xr').dataset.typed = xbest(params()); render(false); });
    A.onEnter(['V'], reset);
    reset();
  });
})();

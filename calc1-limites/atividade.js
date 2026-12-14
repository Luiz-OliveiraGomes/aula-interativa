/* Limites e continuidade. */
(function () {
  'use strict';
  var A = AulaAtv, $ = A.$;
  var EX = [
    { nome: 'Substituição direta: x² − x + 2, x → 2', f: 'x^2 - x + 2', a: 2, view: [-1, 4, -1, 8] },
    { nome: 'Removível: (x² − 1)/(x − 1), x → 1', f: '(x^2 - 1)/(x - 1)', a: 1, view: [-2, 4, -1, 5] },
    { nome: 'Salto: |x|/x, x → 0', f: 'abs(x)/x', a: 0, view: [-3, 3, -2, 2] },
    { nome: 'Por partes: x² se x < 1, 3 − x se x ≥ 1', f: '(x<1)*x^2 + (x>=1)*(3-x)', a: 1, view: [-2, 4, -1, 4] },
    { nome: 'Infinito: 1/x², x → 0', f: '1/x^2', a: 0, view: [-3, 3, -1, 10] },
    { nome: 'Laterais infinitos: 1/(x − 2), x → 2', f: '1/(x-2)', a: 2, view: [-1, 5, -8, 8] },
    { nome: 'Fundamental: sen(x)/x, x → 0', f: 'sen(x)/x', a: 0, view: [-10, 10, -0.5, 1.4] },
    { nome: 'L\u2019Hôpital: (3e^(sen 6x) − 3)/sen(2x), x → 0 (prova Estrela)', f: '(3*exp(sen(6x)) - 3)/sen(2x)', a: 0, view: [-0.6, 0.6, -10, 25] },
    { nome: 'Oscilação: sen(1/x), x → 0', f: 'sen(1/x)', a: 0, view: [-0.5, 0.5, -1.5, 1.5] },
    { nome: 'Confronto: x² sen(1/x), x → 0', f: 'x^2*sen(1/x)', a: 0, view: [-0.5, 0.5, -0.3, 0.3] }
  ];
  var plot, sH, ex = EX[0], f = null;
  function side(a, s) {
    var hs = [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6], vals = hs.map(function (h) { var v; try { v = f(a + s * h); } catch (e) { v = NaN; } return v; });
    var last = vals.slice(-3);
    if (last.every(function (v) { return isFinite(v); })) {
      var spread = Math.max.apply(null, last) - Math.min.apply(null, last), mag = Math.max(1, Math.abs(last[2]));
      if (spread < 1e-3 * mag) return { kind: 'finito', L: last[2], vals: vals };
      if (Math.abs(last[2]) > 1e4 && Math.abs(last[2]) > Math.abs(last[0]) * 10) return { kind: last[2] > 0 ? '+inf' : '-inf', vals: vals };
    } else if (last.every(function (v) { return !isFinite(v) && !isNaN(v); })) return { kind: last[2] > 0 ? '+inf' : '-inf', vals: vals };
    return { kind: 'nao', vals: vals };
  }
  function desc(r) { return r.kind === 'finito' ? '≈ ' + A.fmt(r.L, 4) : r.kind === '+inf' ? '+∞' : r.kind === '-inf' ? '−∞' : 'não se estabiliza'; }
  EX.push(
    { nome: 'No infinito: 1/x, x → +∞', f: '1/x', a: '+∞', view: [0, 12, -0.2, 1.2] },
    { nome: 'No infinito: arctg(x), x → −∞', f: 'arctg(x)', a: '−∞', view: [-12, 0, -2, 0.2] },
    { nome: 'Crescimento ilimitado: x², x → +∞', f: 'x^2', a: '+∞', view: [0, 12, -5, 150] }
  );

  function renderInfinito(fit) {
    var entrada = $('a').value.trim().toLowerCase().replace(/−/g, '-');
    var infinito = /^([+-]?)(?:∞|inf|infinito|infinity)$/.exec(entrada);
    var label = document.querySelector('label[for="h"]');
    $('act-result-label').textContent = infinito ? 'Limite no infinito (estimativa numérica)' : 'Limites laterais (estimativa numérica)';
    label.textContent = infinito ? 'Parâmetro h (quanto menor, mais distante)' : 'Distância h até a';
    if (!infinito) return false;

    var sinal = infinito[1] === '-' ? -1 : 1;
    var destino = sinal < 0 ? '−∞' : '+∞';
    var x = sinal * Math.pow(10, -sH.value());
    function avaliar(t) {
      try { return f(t); } catch (e) { return NaN; }
    }
    function formato(y) {
      return Number.isFinite(y) ? A.fmt(y, 6) : y === Infinity ? '+∞' : y === -Infinity ? '−∞' : 'indefinido';
    }
    var y = avaliar(x);
    var amostras = [1, 10, 100, 1000, 10000, 100000].map(function (r) {
      return [sinal * r, avaliar(sinal * r)];
    });
    var cauda = amostras.slice(-3).map(function (par) { return par[1]; });
    var ultimo = cauda[2];
    var resumo = 'A amostragem não indicou uma tendência estável.';
    if (cauda.every(Number.isFinite) &&
        Math.max.apply(null, cauda) - Math.min.apply(null, cauda) < 0.001 * Math.max(1, Math.abs(ultimo))) {
      resumo = 'As amostras sugerem aproximação de ' + formato(Math.abs(ultimo) < 0.00005 ? 0 : ultimo) + '.';
    } else if (cauda.every(function (v) { return v === Infinity; }) ||
               cauda.every(function (v) { return v === -Infinity; }) ||
               (cauda.every(Number.isFinite) && Math.abs(ultimo) > 10000 &&
                cauda.every(function (v) { return Math.sign(v) === Math.sign(ultimo); }) &&
                Math.abs(cauda[1]) > 2 * Math.abs(cauda[0]) && Math.abs(ultimo) > 2 * Math.abs(cauda[1]))) {
      resumo = 'As amostras sugerem divergência para ' + (ultimo < 0 ? '−∞' : '+∞') + '.';
    }
    var layers = [{ type: 'fn', f: f, color: '#8117cb', width: 2.4, label: 'y = f(x)' }];
    if (Number.isFinite(y)) layers.push({ type: 'points', pts: [[x, y]], color: '#1d8a6b', r: 6 });
    plot.setLayers(layers);
    var vista = plot.view;
    var foraDaVista = vista && (x < vista.xmin || x > vista.xmax ||
      (Number.isFinite(y) && (y < vista.ymin || y > vista.ymax)));
    if (fit || foraDaVista) {
      var alcance = Math.max(12, Math.abs(x) * 1.1);
      var ys = [0, 0.1, 0.25, 0.5, 0.75, 1].map(function (fracao) {
        return avaliar(sinal * alcance * fracao);
      }).concat(y).filter(Number.isFinite);
      var minimo = Math.min.apply(null, [0].concat(ys));
      var maximo = Math.max.apply(null, [0].concat(ys));
      var margem = Math.max(0.2, (maximo - minimo) * 0.12);
      plot.setView({ xmin: sinal < 0 ? -alcance : 0, xmax: sinal < 0 ? 0 : alcance, ymin: minimo - margem, ymax: maximo + margem }, true);
    }
    $('act-result').textContent = 'x → ' + destino + ': ' + resumo;
    $('act-meaning').textContent = 'O infinito indica a direção de crescimento de |x|. A tabela mostra estimativas numéricas, e a continuidade é avaliada em pontos finitos.';
    $('act-description').textContent = 'Para x = ' + formato(x) + ', f(x) = ' + formato(y) + '.';
    var expressao = A.text('f').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*/g, '\\,')
      .replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}')
      .replace(/\bpi\b/g, '\\pi ');
    A.html('act-formula', '\\(\\lim_{x \\to ' + (sinal < 0 ? '-' : '+') +
      '\\infty} f(x),\\quad f(x) = ' + expressao + '\\)');
    $('tab').innerHTML = '<thead><tr><th>x</th><th>f(x)</th></tr></thead><tbody>' +
      amostras.map(function (par) { return '<tr><td>' + formato(par[0]) + '</td><td>' + formato(par[1]) + '</td></tr>'; }).join('') + '</tbody>';
    return true;
  }


  function render(fit) {
    var res = AulaExpr.tryCompile(A.text('f'), ['x']);
    if (res.error) { A.error('f(x): ' + res.error); return; }
    A.error(''); f = res.fn;
    if (renderInfinito(fit)) return;
    var a = A.num('a', ex.a), h = Math.pow(10, sH.value());
    var L = side(a, -1), R = side(a, 1), fa; try { fa = f(a); } catch (e) { fa = NaN; }
    var layers = [{ type: 'fn', f: f, color: '#8117cb', width: 2.4, label: 'y = f(x)' }];
    var both = L.kind === 'finito' && R.kind === 'finito' && Math.abs(L.L - R.L) < 1e-3 * Math.max(1, Math.abs(L.L));
    if (L.kind.indexOf('inf') >= 0 || R.kind.indexOf('inf') >= 0) layers.push({ type: 'vline', x: a, color: '#a02040', dash: [6, 5], width: 1.4, text: 'x = ' + A.fmt(a, 4) });
    else layers.push({ type: 'vline', x: a, color: '#c9b8d6', dash: [4, 4], width: 1.2 });
    var pts = [], lab = [];
    [[-1, '#e07a1f', 'x = a − h'], [1, '#1d8a6b', 'x = a + h']].forEach(function (s) {
      var x = a + s[0] * h, y; try { y = f(x); } catch (e) { y = NaN; }
      layers.push({ type: 'points', pts: [[x, y]], color: s[1], r: 6, labels: [s[2]] });
      layers.push({ type: 'segments', segs: [[x, 0, x, y]], color: s[1], dash: [3, 3], width: 1.2 });
    });
    if (L.kind === 'finito') layers.push({ type: 'points', pts: [[a, L.L]], color: '#8117cb', hollow: true, r: 6 });
    if (R.kind === 'finito' && !both) layers.push({ type: 'points', pts: [[a, R.L]], color: '#8117cb', hollow: true, r: 6 });
    if (isFinite(fa)) layers.push({ type: 'points', pts: [[a, fa]], color: '#351045', r: 5, labels: ['f(a)'] });
    plot.setLayers(layers);
    if (fit) plot.setView({ xmin: ex.view[0], xmax: ex.view[1], ymin: ex.view[2], ymax: ex.view[3] }, true);
    var tipo;
    if (both) tipo = isFinite(fa) ? (Math.abs(fa - L.L) < 1e-6 * Math.max(1, Math.abs(fa)) ? 'Contínua em x = a: o limite existe e é igual a f(a).' : 'O limite existe, mas é diferente de f(a): descontinuidade removível.') : 'O limite existe, mas f(a) não está definido: descontinuidade removível (um "buraco" no gráfico).';
    else if (L.kind === 'finito' && R.kind === 'finito') tipo = 'Os limites laterais existem e são diferentes: descontinuidade de salto. O limite não existe.';
    else if (L.kind.indexOf('inf') >= 0 || R.kind.indexOf('inf') >= 0) tipo = (L.kind === R.kind ? 'O limite é ' + desc(L) + ' (não existe como número real).' : 'Os limites laterais são infinitos de sinais diferentes ou não coincidem.') + ' A reta x = a é assíntota vertical.';
    else tipo = 'Pelo menos um limite lateral não se estabiliza (oscila): o limite não existe.';
    $('act-result').textContent = 'x → a⁻: ' + desc(L) + ' · x → a⁺: ' + desc(R);
    $('act-meaning').textContent = tipo + ' f(a) = ' + (isFinite(fa) ? A.fmt(fa, 6) : 'não definido') + '. (Estimativas numéricas.)';
    var rows = '<thead><tr><th>h</th><th>f(a − h)</th><th>f(a + h)</th></tr></thead><tbody>';
    [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6].forEach(function (hh, i) { rows += '<tr><td>' + A.fmt(hh, 6) + '</td><td>' + A.fmt(L.vals[i], 8) + '</td><td>' + A.fmt(R.vals[i], 8) + '</td></tr>'; });
    $('tab').innerHTML = rows + '</tbody>';
    A.html('act-formula', '\\(\\lim_{x \\to ' + A.fmt(a, 4).replace(',', '{,}').replace('−', '-') + '} f(x),\\quad f(x) = ' + A.text('f').replace(/\*/g, '\\,').replace(/\b(sen|cos|tg|tan|ln|exp|raiz|arctg|cosh|senh|abs)\b/g, '\\operatorname{$1}').replace(/\bpi\b/g, '\\pi ') + '\\)');
    $('act-description').textContent = 'h = ' + A.fmt(h, 6) + ': f(a − h) = ' + A.fmt(f(a - h), 6) + ' e f(a + h) = ' + A.fmt(f(a + h), 6) + '.';
  }
  function choose(i) { ex = EX[i]; A.fillExample({ f: ex.f, a: ex.a }); sH.set(-0.5); render(true); }
  document.addEventListener('DOMContentLoaded', function () {
    $('a').placeholder = 'Ex.: 2, +∞ ou −∞';
    var sel = $('ex');
    EX.forEach(function (e, i) { var o = document.createElement('option'); o.value = i; o.textContent = e.nome; sel.appendChild(o); });
    plot = A.plots([{ id: 'plot', opts: { xlabel: 'x', ylabel: 'y', ariaLabel: 'Gráfico de f e aproximação de a' } }], function () { render(false); })[0];
    var r = $('hr'), b = $('h');
    sH = AulaParametro.ligar({ caixa: b, slider: r, casas: 6, min: function () { return 1e-4; }, max: function () { return 1; },
      valorAtual: function () { return Math.pow(10, parseFloat(r.value)); },
      aplicar: function (v) { r.value = Math.log10(Math.max(1e-4, v)); render(false); } });
    sH.value = function () { var v = AulaParametro.parse(b.value); return isFinite(v) && v > 0 ? Math.log10(v) : parseFloat(r.value); };
    sH.set = function (v) { r.value = v; b.value = ''; sH.atualizar(); };
    r.addEventListener('input', function () { render(false); });
    sel.addEventListener('change', function () { choose(+sel.value); });
    $('apply').addEventListener('click', function () { render(true); });
    A.onEnter(['f', 'a'], function () { render(true); });
    choose(0);
  });
})();

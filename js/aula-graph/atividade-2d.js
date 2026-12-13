/* Controles das atividades de Cálculo I e adaptação das camadas para AulaPlano. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const text = id => $(id).value.trim() || $(id).placeholder || '';
  const fmt = (value, digits = 4) => Number.isFinite(value)
    ? (Math.abs(value) < 1e-11 ? '0' : value.toLocaleString('pt-BR', { useGrouping: false, maximumFractionDigits: digits }))
    : '—';
  const error = message => { $('act-error').textContent = message; };

  function setDefault(id, value) {
    $(id).value = '';
    $(id).placeholder = String(value);
  }

  function tryCompile(source, variables = ['x']) {
    try {
      const tree = AulaGraph.expr.ler(source);
      return { tree, fn: AulaGraph.expr.compilar(tree, variables) };
    } catch (cause) {
      return { error: cause.message };
    }
  }

  function slider(rangeId, boxId, onChange, digits) {
    const range = $(rangeId);
    const box = $(boxId);
    const clamp = next => Math.min(Number(range.max), Math.max(Number(range.min), next));
    const value = () => Number(range.dataset.typed ?? range.value);
    const binding = AulaParametro.ligar({
      caixa: box, slider: range, casas: digits,
      min: () => Number(range.min), max: () => Number(range.max),
      valorAtual: value,
      aplicar(next) {
        range.value = next;
        range.dataset.typed = next;
        onChange();
      }
    });
    range.addEventListener('input', () => {
      delete range.dataset.typed;
      binding.atualizar();
      onChange();
    });
    return {
      clamp, value,
      set(next) {
        const bounded = clamp(next);
        range.value = bounded;
        range.dataset.typed = bounded;
        delete range.dataset.fullscreenTyped;
        binding.atualizar();
      }
    };
  }

  function plots(defs, onReset) {
    const container = $('canvas-container');
    container.aulaReset = onReset;
    return defs.map(({ id, opts }) => {
      const host = $(id);
      const canvas = document.createElement('canvas');
      canvas.className = 'aula-plot-canvas aulagraph-activity-canvas';
      canvas.tabIndex = 0;
      canvas.dataset.aulaKeyboardPlot = '2d';
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', opts.ariaLabel);
      host.append(canvas);
      const legend = document.createElement('ul');
      legend.className = 'aulagraph-legend';
      legend.setAttribute('aria-label', 'Legenda do gráfico');
      host.append(legend);
      const plane = AulaPlano.criar(canvas);
      let objects = [];
      canvas.addEventListener('keydown', event => {
        const key = event.key;
        if (key === '0') onReset();
        else if (key === '+' || key === '=') plane.zoom(1.25);
        else if (key === '-') plane.zoom(0.8);
        else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) {
          const { x, y } = plane.vista();
          const dx = ((key === 'ArrowRight') - (key === 'ArrowLeft')) * (x[1] - x[0]) / 12;
          const dy = ((key === 'ArrowUp') - (key === 'ArrowDown')) * (y[1] - y[0]) / 12;
          plane.vista(x.map(v => v + dx), y.map(v => v + dy));
        } else return;
        event.preventDefault();
      });
      function view() {
        const { x, y } = plane.vista();
        return { xmin: x[0], xmax: x[1], ymin: y[0], ymax: y[1] };
      }
      return {
        get view() { return view(); },
        setView({ xmin, xmax, ymin, ymax }) {
          plane.vista([xmin, xmax], [ymin, ymax]);
        },
        setLayers(layers) {
          objects.forEach(object => plane.remover(object));
          objects = [];
          const labels = [];
          for (const layer of layers) {
            const style = { cor: layer.color, espessura: layer.width, tracejado: layer.dash };
            switch (layer.type) {
              case 'fn':
                objects.push(plane.adicionar({ tipo: 'funcao', f: layer.f, ...style }));
                break;
              case 'area':
                objects.push(plane.adicionar({ tipo: 'area', f: layer.f, g: layer.g, a: layer.a, b: layer.b, opacidade: layer.alpha, ...style }));
                break;
              case 'vline':
                objects.push(plane.adicionar({
                  tipo: 'segmento', de: () => [layer.x, view().ymin], ate: () => [layer.x, view().ymax], ...style
                }));
                break;
              case 'points':
                layer.pts.forEach(([x, y], i) => {
                  const drag = layer.drags?.[i];
                  objects.push(plane.adicionar({
                    tipo: 'ponto', x, y, cor: layer.colors?.[i] || layer.color, raio: layer.r,
                    rotulo: layer.labels?.[i], arrastavel: Boolean(drag), prender: drag?.constrain, aoMover: drag?.move
                  }));
                });
                break;
            }
            if (layer.label) {
              const item = document.createElement('li');
              const marker = document.createElement('i');
              marker.style.backgroundColor = layer.color;
              item.append(marker, layer.label);
              labels.push(item);
            }
          }
          legend.replaceChildren(...labels);
        }
      };
    });
  }

  function fitY(functions, a, b) {
    const values = [];
    for (let i = 0; i <= 100; i++) {
      const x = a + (b - a) * i / 100;
      for (const f of functions) {
        const y = f(x);
        if (Number.isFinite(y)) values.push(y);
      }
    }
    if (!values.length) return { ymin: -1, ymax: 1 };
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = max === min ? 1 : (max - min) * 0.18;
    return { ymin: min - padding, ymax: max + padding };
  }

  // Simpson adaptativo, com divisão da tolerância ao subdividir.
  function integrate(f, a, b, tolerance = 1e-10) {
    if (a === b) return 0;
    function at(x) {
      const value = f(x);
      if (!Number.isFinite(value)) throw new Error('As curvas precisam ter valores finitos no intervalo.');
      return value;
    }
    function simpson(width, fl, fm, fr) {
      return width * (fl + 4 * fm + fr) / 6;
    }
    function recurse(l, r, fl, fm, fr, whole, tol, depth) {
      const m = (l + r) / 2;
      const flm = at((l + m) / 2);
      const frm = at((m + r) / 2);
      const left = simpson(m - l, fl, flm, fm);
      const right = simpson(r - m, fm, frm, fr);
      const difference = left + right - whole;
      if (Math.abs(difference) <= 15 * tol || depth === 0) return left + right + difference / 15;
      return recurse(l, m, fl, flm, fm, left, tol / 2, depth - 1)
        + recurse(m, r, fm, frm, fr, right, tol / 2, depth - 1);
    }
    const fl = at(a);
    const fr = at(b);
    const fm = at((a + b) / 2);
    return recurse(a, b, fl, fm, fr, simpson(b - a, fl, fm, fr), tolerance, 17);
  }

  AulaGraph.atividade2d = {
    $, text, fmt, error, setDefault, tryCompile, slider, plots, fitY, integrate,
    num(id) { return AulaParametro.parse(text(id)); },
    math(id, tex) { AulaGraph.controles.rotuloLatex($(id), tex); },
    fillExample(fields) { Object.entries(fields).forEach(([id, value]) => setDefault(id, value)); },
    onEnter(ids, apply) {
      ids.forEach(id => {
        $(id).dataset.aulaEnterApplies = 'true';
        $(id).addEventListener('keydown', event => {
          if (event.key !== 'Enter') return;
          event.preventDefault();
          apply();
        });
      });
    }
  };
})();

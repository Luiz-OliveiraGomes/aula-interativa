   /*
    * plano.js — plano cartesiano 2D em Canvas, para Cálculo 1 (esboço).
    * Inspirações:
    *   - Mafs: API declarativa, visual limpo, pontos arrastáveis.
    *   - function-plot: uma chamada só monta o gráfico; derivada segue o mouse.
    *   - JSXGraph: objetos que dependem de outros (valor pode ser uma função).
    *
    * Uso:
    *   var p = AulaPlano.criar(document.getElementById('grafico'), {
    *     x: [-4, 4], y: [-2, 6]
    *   });
    *   p.parametro('a', 1);
    *   p.adicionar({ tipo: 'funcao', f: 'a x^2', cor: '#2563eb' });
    *   var P = p.adicionar({ tipo: 'ponto', x: 1, y: 1, arrastavel: true,
    *     prender: function (x) { return [x, p.avaliar('a x^2', x)]; } });
    *   p.adicionar({ tipo: 'tangente', f: 'a x^2', x0: function () { return P.x; } });
    *   p.adicionar({ tipo: 'riemann', f: 'a x^2', a: 0, b: 2, n: 8, regra: 'meio' });
    *
    * Depende de expr.js (AulaExpr). Formato UMD.
    */
   (function (raiz, fabrica) {
     if (typeof module === 'object' && module.exports) module.exports = fabrica(require('./expr.js'));
     else {
       raiz.AulaPlano = fabrica(raiz.AulaExpr);
       (raiz.AulaGraph ??= {}).plano = raiz.AulaPlano;
     }
   })(typeof globalThis !== 'undefined' ? globalThis : this, function (AulaExpr) {
     'use strict';
     // ---------- Funções puras (testáveis fora do navegador) ----------
     // p_x = W (x - xmin)/(xmax - xmin),  p_y = H - H (y - ymin)/(ymax - ymin)
     function transformacao(vista, W, H) {
       var dx = vista.x[1] - vista.x[0], dy = vista.y[1] - vista.y[0];
       return {
         px: function (x) { return W * (x - vista.x[0]) / dx; },
         py: function (y) { return H - H * (y - vista.y[0]) / dy; },
         x: function (px) { return vista.x[0] + dx * px / W; },
         y: function (py) { return vista.y[0] + dy * (H - py) / H; },
         escalaX: W / dx, escalaY: H / dy
       };
     }
     // Marcas "bonitas" do eixo: passos 1, 2 ou 5 vezes 10^k.
     function marcas(min, max, alvo) {
       alvo = alvo || 8;
       if (!Number.isFinite(max - min) || !(max > min) || !(alvo > 0)) return { passo: 0, valores: [] };
       var bruto = (max - min) / alvo, k = Math.pow(10, Math.floor(Math.log10(bruto)));
       var passo = [1, 2, 5, 10].map(function (m) { return m * k; }).filter(function (s) { return s >= bruto; })[0];
       var lista = [];
       for (var i = 0, inicio = Math.ceil(min / passo) * passo; i < 500; i++) {
         var v = inicio + i * passo;
         if (v > max + 1e-9 * passo) break;
         lista.push(v);
       }
       return { passo: passo, valores: lista };
     }
     // Amostragem adaptativa: subdivide onde a curva entorta e quebra o traço
     // em assíntotas e buracos (valores não finitos ou saltos enormes).
     function amostrar(f, xmin, xmax, n, alturaVista) {
       n = n || 400; alturaVista = alturaVista || Infinity;
       var segmentos = [], atual = [];
       function fechar() { if (atual.length > 1) segmentos.push(atual); atual = []; }
       function adicionar(x, y) {
         if (!isFinite(y)) { fechar(); return; }
         var ant = atual[atual.length - 1];
         if (ant && Math.abs(y - ant[1]) > 3 * alturaVista) fechar(); // salto: provável assíntota
         atual.push([x, y]);
       }
       function refinar(x0, y0, x1, y1, prof) {
         var xm = (x0 + x1) / 2, ym = f(xm);
         var curva = isFinite(y0) && isFinite(y1) && isFinite(ym) &&
           Math.abs(ym - (y0 + y1) / 2) > alturaVista / 500;
         var quebra = (isFinite(y0) !== isFinite(y1)) || (isFinite(y0) && isFinite(y1) && !isFinite(ym));
         if (prof < 5 && (curva || quebra)) {
           refinar(x0, y0, xm, ym, prof + 1);
           refinar(xm, ym, x1, y1, prof + 1);
         } else {
           if (!isFinite(ym) || (curva && Math.abs(ym - y0) > 3 * alturaVista)) fechar();
           adicionar(x1, y1);
         }
       }
       var h = (xmax - xmin) / n, x0 = xmin, y0 = f(x0);
       adicionar(x0, y0);
       for (var i = 1; i <= n; i++) {
         var x1 = xmin + i * h, y1 = f(x1);
         refinar(x0, y0, x1, y1, 0);
         x0 = x1; y0 = y1;
       }
       fechar();
       return segmentos;
     }
     // Somas de Riemann: regra 'esquerda', 'direita', 'meio' ou 'trapezio'.
     // S_n = sum_{i=0}^{n-1} f(x_i^*) Δx,  Δx = (b - a)/n
     function somaRiemann(f, a, b, n, regra) {
       regra = regra || 'meio';
       if (![a,b].every(Number.isFinite) || !(b > a) || !Number.isInteger(n) || n < 1 || n > 100000 ||
           !['esquerda','direita','meio','trapezio'].includes(regra)) throw new Error('Configure intervalo, regra e número de divisões válidos.');
       var dx = (b - a) / n, soma = 0, pecas = [];
       for (var i = 0; i < n; i++) {
         var x0 = a + i * dx, x1 = x0 + dx, y0, y1;
         if (regra === 'trapezio') { y0 = f(x0); y1 = f(x1); soma += (y0 + y1) / 2 * dx; }
         else {
           var xe = regra === 'esquerda' ? x0 : regra === 'direita' ? x1 : (x0 + x1) / 2;
           y0 = y1 = f(xe); soma += y0 * dx;
         }
         pecas.push({ x0: x0, x1: x1, y0: y0, y1: y1 });
       }
       return { soma: soma, pecas: pecas, dx: dx };
     }
    function derivadaNumerica(f, x, h) { h = h || 1e-5; return (f(x + h) - f(x - h)) / (2 * h);}
    // ---------- O plano ----------
    var CORES = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c', '#0891b2'];
    function criar(canvas, opcoes) {
      opcoes = opcoes || {};
      var estado = {
        vista: { x: (opcoes.x || [-5, 5]).slice(), y: (opcoes.y || [-5, 5]).slice() },
        objetos: [], parametros: Object.create(null), arrastando: null
      };
      var ctx = canvas.getContext('2d');
      var dpr = 1, W = 0, H = 0, T = null;
      var ativo = true, quadro = null, observador;
      function valor(v) { return typeof v === 'function' ? v() : v; }
      function tracejado(o) {
        var estilo = valor(o.tracejado);
        return estilo === true ? [6, 4] : estilo || [];
      }
      // Aceita texto ('a x^2') ou função JS; parâmetros entram como variáveis.
      function funcaoDe(f, variavel = 'x') {
        if (typeof f === 'function') return f;
        var nomes = [variavel].concat(Object.keys(estado.parametros).filter(nome => nome !== variavel));
        var g = AulaExpr.compilar(f, nomes);
        return function (x) {
          var args = [x];
          for (var i = 1; i < nomes.length; i++) args.push(estado.parametros[nomes[i]]);
          return g.apply(null, args);
        };
      }
      function derivadaDe(f) {
        if (typeof f === 'string') return funcaoDe(AulaExpr.derivar(AulaExpr.ler(f), 'x'));
        var g = funcaoDe(f);
        return function (x) { return derivadaNumerica(g, x); };
      }
      function prepararFuncao(f) {
        if (typeof f !== 'string') return funcaoDe(f);
        return funcaoDe(AulaExpr.ler(f)); // aceita árvore também
      }
      function redimensionar() {
        dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
        var r = canvas.getBoundingClientRect();
        W = r.width; H = r.height;
        const width = Math.round(W * dpr), height = Math.round(H * dpr);
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;
        desenhar();
      }
      // ---- desenho ----
      function grade() {
        var mx = marcas(estado.vista.x[0], estado.vista.x[1], W / 80);
        var my = marcas(estado.vista.y[0], estado.vista.y[1], H / 80);
        const dark = canvas.ownerDocument?.documentElement.getAttribute('data-tema') === 'escuro';
        ctx.fillStyle = dark ? '#18212f' : '#fff'; ctx.fillRect(0, 0, W, H);
        ctx.lineWidth = 1; ctx.strokeStyle = dark ? '#344357' : '#e5e7eb';
        if (!estado.semGrade) {
          ctx.beginPath();
          mx.valores.forEach(function (x) { ctx.moveTo(T.px(x), 0); ctx.lineTo(T.px(x), H); });
          my.valores.forEach(function (y) { ctx.moveTo(0, T.py(y)); ctx.lineTo(W, T.py(y)); });
          ctx.stroke();
        }
        // eixos, presos à borda quando a origem sai da tela
        var ox = Math.min(Math.max(T.px(0), 0), W), oy = Math.min(Math.max(T.py(0), 0), H);
        ctx.strokeStyle = dark ? '#9aacc1' : '#374151'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke();
        ctx.fillStyle = dark ? '#c1cedf' : '#4b5563'; ctx.font = '12px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        mx.valores.forEach(function (x) { if (Math.abs(x) > 1e-12) ctx.fillText(rotulo(x), T.px(x), Math.min(oy + 4, H - 16)); });
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        my.valores.forEach(function (y) { if (Math.abs(y) > 1e-12) ctx.fillText(rotulo(y), Math.max(ox - 4, 28), T.py(y)); });
      }
      function rotulo(v) { return String(+v.toPrecision(6)); }
      function tracar(segmentos) {
        ctx.beginPath();
        segmentos.forEach(function (seg) {
          ctx.moveTo(T.px(seg[0][0]), T.py(seg[0][1]));
          for (var i = 1; i < seg.length; i++) ctx.lineTo(T.px(seg[i][0]), T.py(seg[i][1]));
        });
        ctx.stroke();
      }
      var DESENHISTAS = {
        funcao: function (o) {
          var f = prepararFuncao(o.f), alt = estado.vista.y[1] - estado.vista.y[0];
          ctx.strokeStyle = valor(o.cor); ctx.lineWidth = valor(o.espessura) || 2.5;
          if (ctx.setLineDash) ctx.setLineDash(tracejado(o));
          tracar(amostrar(f, estado.vista.x[0], estado.vista.x[1], Math.ceil(W / 2), alt));
          if (ctx.setLineDash) ctx.setLineDash([]);
        },
        parametrica: function (o) { // (x(t), y(t)), t em [t0, t1]
          var fx = funcaoDe(o.x, 't'), fy = funcaoDe(o.y, 't');
          var intervalo = valor(o.t), t0 = valor(intervalo[0]), t1 = valor(intervalo[1]);
          var n = Math.max(2, Math.min(5000, Math.floor(valor(o.n) || 600))), pts = [], partes = [];
          for (var i = 0; i <= n; i++) {
            var t = t0 + (t1 - t0) * i / n, x = fx(t), y = fy(t);
            if (!Number.isFinite(x) || !Number.isFinite(y)) {
              if (pts.length > 1) partes.push(pts);
              pts = [];
            } else pts.push([x, y]);
          }
          if (pts.length > 1) partes.push(pts);
          ctx.strokeStyle = valor(o.cor); ctx.lineWidth = valor(o.espessura) || 2.5; tracar(partes);
        },
        area: function (o) { // região entre f e g (g = 0 se omitida) em [a, b]
          var f = prepararFuncao(o.f), g = o.g ? prepararFuncao(o.g) : function () { return 0;};
          var a = valor(o.a), b = valor(o.b), n = 400;
          var cima = [], baixo = [];
          function preencher() {
            if (cima.length > 1) {
              const poligono = cima.concat(baixo.slice().reverse());
              ctx.beginPath();
              poligono.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](T.px(x), T.py(y)));
              ctx.closePath(); ctx.fill();
            }
            cima = []; baixo = [];
          }
          ctx.fillStyle = valor(o.cor); ctx.globalAlpha = valor(o.opacidade) ?? 0.25;
          for (var i = 0; i <= n; i++) {
            var x = a + (b - a) * i / n, y = f(x), z = g(x);
            if (![x,y,z].every(Number.isFinite)) preencher();
            else { cima.push([x,y]); baixo.push([x,z]); }
          }
          preencher(); ctx.globalAlpha = 1;
        },
        riemann: function (o) {
          var r = valor(o.dados) ?? somaRiemann(prepararFuncao(o.f), valor(o.a), valor(o.b), valor(o.n), valor(o.regra));
          o.resultado = r.soma;
          r.pecas.forEach(function (p) {
            if (![p.y0, p.y1].every(Number.isFinite)) return;
            ctx.beginPath();
            ctx.moveTo(T.px(p.x0), T.py(0)); ctx.lineTo(T.px(p.x0), T.py(p.y0));
            ctx.lineTo(T.px(p.x1), T.py(p.y1)); ctx.lineTo(T.px(p.x1), T.py(0)); ctx.closePath();
            ctx.globalAlpha = valor(o.opacidade) ?? 0.3;
            ctx.fillStyle = p.y0 + p.y1 >= 0 ? valor(o.cor) : valor(o.corNegativa) ?? '#dc2626'; ctx.fill();
            ctx.globalAlpha = 1; ctx.strokeStyle = valor(o.cor); ctx.lineWidth = 1; ctx.stroke();
          });
        },
        tangente: function (o) { // y = f(x0) + f'(x0)(x - x0)
          var f = prepararFuncao(o.f), df = derivadaDe(o.f), x0 = valor(o.x0), y0 = f(x0), m =df(x0);
          o.inclinacao = m;
          var xa = estado.vista.x[0], xb = estado.vista.x[1];
          if (![x0,y0,m].every(Number.isFinite)) return;
          ctx.strokeStyle = valor(o.cor); ctx.lineWidth = valor(o.espessura) || 1.5;
          ctx.beginPath(); ctx.moveTo(T.px(xa), T.py(y0 + m * (xa - x0))); ctx.lineTo(T.px(xb),T.py(y0 + m * (xb - x0))); ctx.stroke();
        },
        polilinhas: function (o) {
          ctx.strokeStyle = valor(o.cor);
          ctx.lineWidth = valor(o.espessura) || 1.4;
          ctx.globalAlpha = valor(o.opacidade) ?? 1;
          tracar(valor(o.linhas).filter(linha => linha.length > 1));
        },
        // Campo de direções: a grade é refeita sobre a janela visível a cada quadro,
        // com espaçamento fixo em pixels, para o campo continuar preenchendo a tela no zoom e no arraste.
        campo: function (o) {
          var F = o.F, porLado = valor(o.divisoes) || 14;
          var passoPx = Math.max(16, Math.min(W, H) / porLado);
          var sx = passoPx / T.escalaX, sy = passoPx / T.escalaY;
          var vx = estado.vista.x, vy = estado.vista.y;
          var meia = passoPx * (valor(o.comprimento) || .36), ponta = Math.max(3, meia * .5);
          ctx.strokeStyle = valor(o.cor); ctx.lineWidth = valor(o.espessura) || 1.3;
          ctx.globalAlpha = valor(o.opacidade) ?? .75;
          ctx.beginPath();
          for (var gx = Math.floor(vx[0] / sx); gx * sx <= vx[1]; gx++) {
            for (var gy = Math.floor(vy[0] / sy); gy * sy <= vy[1]; gy++) {
              var x = gx * sx, y = gy * sy, v;
              try { v = F(x, y); } catch (e) { continue; }
              // Direção na tela (y cresce para baixo).
              var ux = v[0] * T.escalaX, uy = -v[1] * T.escalaY, L = Math.hypot(ux, uy);
              if (!Number.isFinite(L) || L === 0) continue;
              ux /= L; uy /= L;
              var cx = T.px(x), cy = T.py(y);
              var bx = cx + ux * meia, by = cy + uy * meia;
              ctx.moveTo(cx - ux * meia, cy - uy * meia); ctx.lineTo(bx, by);
              ctx.moveTo(bx - ponta * (ux - .55 * uy), by - ponta * (uy + .55 * ux)); ctx.lineTo(bx, by);
              ctx.lineTo(bx - ponta * (ux + .55 * uy), by - ponta * (uy - .55 * ux));
            }
          }
          ctx.stroke();
        },
        // Curvas de nível recalculadas para a janela visível (com cache enquanto a vista não muda).
        niveis: function (o) {
          var CN = (typeof globalThis !== 'undefined' && (globalThis.AulaGraph?.curvasNivel || globalThis.AulaCurvasNivel)) || null;
          if (!CN) return;
          var vx = estado.vista.x, vy = estado.vista.y, chave = [vx, vy, W, H].join();
          if (o._chave !== chave) {
            o._chave = chave;
            o._curvas = CN.calcular(o.f, { x: vx.slice(), y: vy.slice(), n: valor(o.n) || 90, niveis: valor(o.niveis) });
          }
          ctx.strokeStyle = valor(o.cor); ctx.lineWidth = valor(o.espessura) || 1.4;
          ctx.globalAlpha = valor(o.opacidade) ?? .6;
          o._curvas.forEach(function (c) { tracar(c.segmentos); });
        },
        segmento: function (o) {
          var a = valor(o.de), b = valor(o.ate);
          if (![...a,...b].every(Number.isFinite)) return;
          ctx.strokeStyle = valor(o.cor); ctx.lineWidth = valor(o.espessura) || 2;
          ctx.setLineDash?.(tracejado(o));
          ctx.beginPath(); ctx.moveTo(T.px(a[0]), T.py(a[1])); ctx.lineTo(T.px(b[0]), T.py(b[1])); ctx.stroke();
        },
        ponto: function (o) {
          const x = valor(o.x), y = valor(o.y);
          if (![x,y].every(Number.isFinite)) return;
          const px = T.px(x), py = T.py(y), radius = valor(o.raio) || (valor(o.arrastavel) ? 7 : 4.5);
          ctx.fillStyle = valor(o.cor); ctx.beginPath();
          ctx.arc(px, py, radius, 0, 2 * Math.PI); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
          if (valor(o.arrastavel)) { ctx.globalAlpha = 0.17; ctx.beginPath(); ctx.arc(px, py, radius + 7, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1; }
          const nome = valor(o.rotulo);
          if (nome) {
            ctx.font = '600 13px system-ui';
            ctx.textAlign = px + ctx.measureText(nome).width + 14 > W ? 'right' : 'left';
            ctx.textBaseline = py < 23 ? 'top' : 'bottom';
            const tx = px + (ctx.textAlign === 'right' ? -11 : 11);
            const ty = py + (ctx.textBaseline === 'top' ? 9 : -8);
            ctx.lineWidth = 3; ctx.strokeText(nome, tx, ty); ctx.fillText(nome, tx, ty);
          }
        },
        texto: function (o) {
          var p = valor(o.em);
          ctx.fillStyle = o.cor; ctx.font = (o.tamanho || 14) + 'px sans-serif';
          ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
          ctx.fillText(valor(o.texto), T.px(p[0]) + 6, T.py(p[1]) - 6);
        },
        // Desenho livre em coordenadas de tela: desenhar(ctx, { px, py, x, y, W, H, vista }).
        desenho: function (o) {
          o.desenhar(ctx, { px: T.px, py: T.py, x: T.x, y: T.y, W: W, H: H, vista: estado.vista });
        }
      };
      function desenhar() {
        if (!ativo || !W || !H) return;
        T = transformacao(estado.vista, W, H);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        grade();
        estado.objetos.forEach(function (o) {
          if (valor(o.visivel) === false) return;
          ctx.save();
          try { DESENHISTAS[o.tipo](o); delete o.erro; }
          catch (e) { o.erro = e.message; }
          finally { ctx.restore(); }
        });
      }
      function agendar() {
        if (!ativo || quadro !== null) return;
        quadro = (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : setTimeout)(function () {
          quadro = null;
          desenhar();
        });
      }
      // ---- interação: arrastar ponto, arrastar plano, zoom ----
      function posicao(ev) { var r = canvas.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
      function pontoPerto(px, py) {
        var melhor = null, dmin = 16;
        estado.objetos.forEach(function (o) {
          if (o.tipo !== 'ponto' || !valor(o.arrastavel) || valor(o.visivel) === false) return;
          var d = Math.hypot(T.px(valor(o.x)) - px, T.py(valor(o.y)) - py);
          if (d < dmin) { dmin = d; melhor = o; }
        });
        return melhor;
      }
      function aoPressionar(ev) {
        if (!T || ev.button !== 0 || estado.arrastando) return;
        var p = posicao(ev), alvo = pontoPerto(p[0], p[1]);
        estado.arrastando = alvo ? { ponto: alvo } : { inicio: p, vista: JSON.parse(JSON.stringify(estado.vista)) };
        estado.arrastando.id = ev.pointerId;
        if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
      }
      function aoMover(ev) {
        var a = estado.arrastando; if (!a || a.id !== ev.pointerId) return;
        var p = posicao(ev);
        if (a.ponto) {
          var nx = T.x(p[0]), ny = T.y(p[1]);
          if (a.ponto.prender) { var r = a.ponto.prender(nx, ny); nx = r[0]; ny = r[1]; }
          if (![nx,ny].every(Number.isFinite)) return;
          if (typeof a.ponto.x !== 'function') a.ponto.x = nx;
          if (typeof a.ponto.y !== 'function') a.ponto.y = ny;
          if (a.ponto.aoMover) a.ponto.aoMover(nx, ny);
        } else {
          var dx = (p[0] - a.inicio[0]) / T.escalaX, dy = (p[1] - a.inicio[1]) / T.escalaY;
          estado.vista.x = [a.vista.x[0] - dx, a.vista.x[1] - dx];
          estado.vista.y = [a.vista.y[0] + dy, a.vista.y[1] + dy];
        }
        agendar();
      }
      function aoSoltar() { estado.arrastando = null; }
      function zoom(fator, cx, cy) { // fator > 1 aproxima
        if (!Number.isFinite(fator) || fator <= 0) return;
        const span = (estado.vista.x[1] - estado.vista.x[0]) / fator;
        if (span < 1e-8 || span > 1e8) return;
        var x = cx === undefined ? (estado.vista.x[0] + estado.vista.x[1]) / 2 : cx;
        var y = cy === undefined ? (estado.vista.y[0] + estado.vista.y[1]) / 2 : cy;
        estado.vista.x = estado.vista.x.map(function (v) { return x + (v - x) / fator; });
        estado.vista.y = estado.vista.y.map(function (v) { return y + (v - y) / fator; });
        agendar();
      }
      function aoRolar(ev) {
        ev.preventDefault();
        if (!T) return;
        var p = posicao(ev);
        zoom(ev.deltaY < 0 ? 1.15 : 1 / 1.15, T.x(p[0]), T.y(p[1]));
      }
      var eventos = {
        pointerdown: aoPressionar, pointermove: aoMover, pointerup: aoSoltar,
        pointercancel: aoSoltar, lostpointercapture: aoSoltar, wheel: aoRolar
      };
      if (canvas.addEventListener) {
        Object.entries(eventos).forEach(([tipo, lidar]) => {
          canvas.addEventListener(tipo, lidar, tipo === 'wheel' ? { passive: false } : undefined);
        });
        canvas.style && (canvas.style.touchAction = 'none');
      }
      if (typeof ResizeObserver === 'function') {
        observador = new ResizeObserver(redimensionar);
        observador.observe(canvas);
      }
      var api = {
        adicionar: function (o) {
          if (!Object.hasOwn(DESENHISTAS, o.tipo)) throw new Error('Tipo de objeto desconhecido: ' + o.tipo);
          o.cor = o.cor || CORES[estado.objetos.length % CORES.length];
          estado.objetos.push(o); agendar(); return o;
        },
        remover: function (o) { var i = estado.objetos.indexOf(o); if (i >= 0) estado.objetos.splice(i, 1); agendar(); },
        parametro: function (nome, v) {
          if (arguments.length === 1) return estado.parametros[nome];
          estado.parametros[nome] = v; agendar(); return v;
        },
        controle: function (elemento, nome, config) {
          const slider = globalThis.AulaGraph?.controles?.slider;
          if (!slider) throw new Error('Carregue controles.js para vincular um controle.');
          const control = slider(elemento, nome, { ...config, aoMudar: function (v) {
            api.parametro(nome, v); config.aoMudar?.(v);
          } });
          api.parametro(nome, control.valor);
          return control;
        },
        avaliar: function (f, x) { return prepararFuncao(f)(x); },
        vista: function (x, y) { if (x) { estado.vista.x = x.slice(); estado.vista.y = y.slice(); agendar(); } return estado.vista; },
        // grade(false) esconde as linhas da grade; os eixos e as marcas continuam.
        grade: function (v) { if (arguments.length) { estado.semGrade = !v; agendar(); } return !estado.semGrade; },
        zoom: zoom, desenhar: desenhar, redimensionar: redimensionar, objetos: estado.objetos,
        destruir: function () {
          ativo = false;
          observador?.disconnect();
          if (quadro !== null) (typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout)(quadro);
          Object.entries(eventos).forEach(([tipo, lidar]) => canvas.removeEventListener?.(tipo, lidar));
          if (conteiner?.aulaZoom === zoomDoConteiner) delete conteiner.aulaZoom;
          estado.objetos.length = 0;
        }
      };
      // Ganchos que o site já usa (fullscreen-parameters.js e local-ui.js).
      var conteiner = canvas.closest?.('#canvas-container') || canvas.parentNode;
      function zoomDoConteiner(fator) { zoom(fator); }
      if (conteiner) conteiner.aulaZoom = zoomDoConteiner;
      redimensionar();
      if (typeof window !== 'undefined' && window.dispatchEvent && typeof CustomEvent === 'function')
        window.dispatchEvent(new CustomEvent('aula:graph-ready', { detail: { tipo: '2d', api: api } }));
      return api;
    }
    return { criar: criar, descartavel: true, transformacao: transformacao, marcas: marcas, amostrar: amostrar,
      somaRiemann: somaRiemann, derivadaNumerica: derivadaNumerica };
  });

   /*
    * curvas-nivel.js — curvas de nível f(x, y) = c por "marching squares" (esboço).
    * Inspirações: CalcPlot3D (contour plot) e Plotly (contornos projetados sob a superfície).
    *
    * Uso:
    *   var nivel = AulaCurvasNivel.calcular(function (x, y) { return x*x + y*y; },
    *     { x: [-2, 2], y: [-2, 2], n: 80, niveis: [0.5, 1, 2, 3] });
    *   // nivel[i] = { c: 0.5, segmentos: [[[x0,y0],[x1,y1]], ...] }
    *   AulaCurvasNivel.desenhar(ctx, T, nivel);   // T = AulaPlano.transformacao(...)
    *   AulaCurvasNivel.gradiente(f, x, y);        // ∇f(x, y), perpendicular à curva
    */
   (function (raiz, fabrica) {
     if (typeof module === 'object' && module.exports) module.exports = fabrica();
     else {
       raiz.AulaCurvasNivel = fabrica();
       (raiz.AulaGraph ??= {}).curvasNivel = raiz.AulaCurvasNivel;
     }
   })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
     'use strict';
     // Níveis igualmente espaçados entre o mínimo e o máximo da grade.
     function niveisAutomaticos(valores, quantos) {
       var min = Infinity, max = -Infinity;
       valores.forEach(function (v) { if (isFinite(v)) { if (v < min) min = v; if (v > max) max= v; } });
       if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) return [];
       var lista = [];
       for (var i = 1; i <= quantos; i++) lista.push(min + (max - min) * i / (quantos + 1));
       return lista;
     }
     function calcular(f, opc) {
       var n = opc.n || 60, x0 = opc.x[0], x1 = opc.x[1], y0 = opc.y[0], y1 = opc.y[1];
       if (!Number.isInteger(n) || n < 2 || n > 500 || ![x0,x1,y0,y1].every(Number.isFinite) || x1 <= x0 || y1 <= y0) {
         throw new Error('Configure uma grade crescente com 2 a 500 divisões.');
       }
       var hx = (x1 - x0) / n, hy = (y1 - y0) / n, g = new Array((n + 1) * (n + 1));
       for (var j = 0; j <= n; j++) for (var i = 0; i <= n; i++) g[j * (n + 1) + i] = f(x0 + i *
    hx, y0 + j * hy);
       var niveis = opc.niveis || niveisAutomaticos(g, opc.quantos || 10);
       if (!Array.isArray(niveis) || niveis.length > 100 || !niveis.every(Number.isFinite)) throw new Error('Níveis inválidos.');
       return niveis.map(function (c) {
         var segs = [];
         for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
           // cantos: a (i,j) b (i+1,j) d (i+1,j+1) e (i,j+1)
           var va = g[j * (n + 1) + i], vb = g[j * (n + 1) + i + 1];
           var vd = g[(j + 1) * (n + 1) + i + 1], ve = g[(j + 1) * (n + 1) + i];
           if (!isFinite(va) || !isFinite(vb) || !isFinite(vd) || !isFinite(ve)) continue;
           var xa = x0 + i * hx, ya = y0 + j * hy;
           // pontos onde f = c cruza cada aresta (interpolação linear)
           var cortes = [];
           function aresta(v1, v2, p1, p2) {
             if ((v1 < c) === (v2 < c)) return;
             var t = (c - v1) / (v2 - v1);
             cortes.push([p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]);
           }
           var A = [xa, ya], B = [xa + hx, ya], D = [xa + hx, ya + hy], E = [xa, ya + hy];
           aresta(va, vb, A, B); aresta(vb, vd, B, D); aresta(vd, ve, D, E); aresta(ve, va, E, A);
           if (cortes.length === 2) segs.push(cortes);
           else if (cortes.length === 4) {
             // caso de sela: decide pelo valor no centro
             var centro = (va + vb + vd + ve) / 4;
             if ((centro < c) === (va < c)) { segs.push([cortes[0], cortes[1]]); segs.push([cortes[2], cortes[3]]); }
             else { segs.push([cortes[0], cortes[3]]); segs.push([cortes[1], cortes[2]]); }
           }
         }
         return { c: c, segmentos: segs };
       });
     }
     // Cor do nível: azul (baixo) -> vermelho (alto), como mapa de calor.
     function cor(t) {
       t = Math.max(0, Math.min(1, t));
       var r = Math.round(255 * Math.min(1, 2 * t)), b = Math.round(255 * Math.min(1, 2 * (1 - t)));
       return 'rgb(' + r + ',' + Math.round(80 + 60 * (1 - Math.abs(2 * t - 1))) + ',' + b + ')';
     }
     function desenhar(ctx, T, niveis) {
       var cs = niveis.map(function (n) { return n.c; }), cmin = Math.min.apply(null, cs), cmax= Math.max.apply(null, cs);
       niveis.forEach(function (n) {
         ctx.strokeStyle = cor(cmax > cmin ? (n.c - cmin) / (cmax - cmin) : 0.5);
         ctx.lineWidth = 1.5; ctx.beginPath();
         n.segmentos.forEach(function (s) { ctx.moveTo(T.px(s[0][0]), T.py(s[0][1])); ctx.lineTo(T.px(s[1][0]), T.py(s[1][1])); });
         ctx.stroke();
       });
     }
     // ∇f = (∂f/∂x, ∂f/∂y) por diferenças centrais.
     function gradiente(f, x, y, h) {
       h = h || 1e-5;
       return [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)];
     }
     return { calcular: calcular, desenhar: desenhar, gradiente: gradiente, cor: cor, niveisAutomaticos: niveisAutomaticos };
   });

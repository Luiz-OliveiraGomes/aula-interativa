   /*
    * campo-vetorial.js — campo vetorial 2D com setas e partículas (esboço).
    * Inspiração: fieldplay (partículas que seguem o campo e deixam rastro).
    *
    * F(x, y) = (P(x, y), Q(x, y))
    * div F = ∂P/∂x + ∂Q/∂y      rot F (componente z) = ∂Q/∂x - ∂P/∂y
    *
    * Uso:
    *   var campo = AulaCampo.criar(canvas, { P: '-y', Q: 'x', x: [-3, 3], y: [-3, 3] });
    *   campo.iniciar();   // anima as partículas
    *   campo.parar();
    *
    * Depende de expr.js e plano.js (só a função transformacao). Formato UMD.
    */
   (function (raiz, fabrica) {
     if (typeof module === 'object' && module.exports) module.exports = fabrica(require('./expr.js'), require('./plano.js'));
     else {
       raiz.AulaCampo = fabrica(raiz.AulaExpr, raiz.AulaPlano);
       (raiz.AulaGraph ??= {}).campoVetorial = raiz.AulaCampo;
     }
   })(typeof globalThis !== 'undefined' ? globalThis : this, function (AulaExpr, AulaPlano) {
     'use strict';
     // Um passo de Runge-Kutta de 4ª ordem para p' = F(p).
     function rk4(F, p, h) {
       var k1 = F(p[0], p[1]);
       var k2 = F(p[0] + h / 2 * k1[0], p[1] + h / 2 * k1[1]);
       var k3 = F(p[0] + h / 2 * k2[0], p[1] + h / 2 * k2[1]);
       var k4 = F(p[0] + h * k3[0], p[1] + h * k3[1]);
       return [p[0] + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
               p[1] + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
     }
     function divergente(F, x, y, h) {
       h = h || 1e-5;
       return (F(x + h, y)[0] - F(x - h, y)[0]) / (2 * h) + (F(x, y + h)[1] - F(x, y - h)[1]) /(2 * h);
     }
     function rotacional(F, x, y, h) {
       h = h || 1e-5;
       return (F(x + h, y)[1] - F(x - h, y)[1]) / (2 * h) - (F(x, y + h)[0] - F(x, y - h)[0]) /(2 * h);
     }
     function campoDe(P, Q) {
       var p = typeof P === 'function' ? P : AulaExpr.compilar(P, ['x', 'y']);
       var q = typeof Q === 'function' ? Q : AulaExpr.compilar(Q, ['x', 'y']);
       return function (x, y) { return [p(x, y), q(x, y)]; };
     }
     // Linha de fluxo (curva integral) a partir de p0.
     function linhaDeFluxo(F, p0, h, passos) {
       var pts = [p0], p = p0;
       for (var i = 0; i < passos; i++) { p = rk4(F, p, h); if (!isFinite(p[0]) || !isFinite(p[1])) break; pts.push(p); }
       return pts;
     }
     function criar(canvas, opc) {
       var F = campoDe(opc.P, opc.Q), vista = { x: opc.x || [-3, 3], y: opc.y || [-3, 3] };
       var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
       var T = AulaPlano.transformacao(vista, W, H);
       var N = opc.particulas || 1500, h = opc.passo || 0.01, idadeMax = opc.idade || 120;
       var parts = [], rodando = false, frame = null;
       function sortear() {
         return { p: [vista.x[0] + Math.random() * (vista.x[1] - vista.x[0]),
                      vista.y[0] + Math.random() * (vista.y[1] - vista.y[0])],
                  idade: Math.floor(Math.random() * idadeMax) };
       }
       for (var i = 0; i < N; i++) parts.push(sortear());
       function setas() { // grade de setas, normalizadas, cor pela intensidade |F|
         var n = opc.setas || 16;
         for (var a = 0; a <= n; a++) for (var b = 0; b <= n; b++) {
           var x = vista.x[0] + (vista.x[1] - vista.x[0]) * a / n, y = vista.y[0] + (vista.y[1]- vista.y[0]) * b / n;
           var v = F(x, y), m = Math.hypot(v[0], v[1]); if (!m || !isFinite(m)) continue;
           var L = 0.35 * (vista.x[1] - vista.x[0]) / n, ux = v[0] / m * L, uy = v[1] / m * L;
           var x1 = T.px(x + ux), y1 = T.py(y + uy), ang = Math.atan2(y1 - T.py(y), x1 - T.px(x));
           ctx.strokeStyle = 'hsl(' + Math.round(225 - 190 * m / (m + 2)) + ' 55% 41% / .75)'; ctx.lineWidth = 1.3;
           ctx.beginPath(); ctx.moveTo(T.px(x), T.py(y)); ctx.lineTo(x1, y1);
           ctx.lineTo(x1 - 5 * Math.cos(ang - 0.4), y1 - 5 * Math.sin(ang - 0.4));
           ctx.moveTo(x1, y1); ctx.lineTo(x1 - 5 * Math.cos(ang + 0.4), y1 - 5 * Math.sin(ang +0.4)); ctx.stroke();
         }
       }
      function quadro() {
        if (!rodando) return;
        // rastro: pinta um véu branco translúcido em vez de limpar a tela
        ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = opc.cor || '#2563eb'; ctx.lineWidth = 1.2; ctx.beginPath();
        parts.forEach(function (q, k) {
          var novo = rk4(F, q.p, h);
          var fora = novo[0] < vista.x[0] || novo[0] > vista.x[1] || novo[1] < vista.y[0] || novo[1] > vista.y[1];
          if (fora || !novo.every(Number.isFinite) || ++q.idade > idadeMax) { parts[k] = sortear(); parts[k].idade = 0; return; }
          ctx.moveTo(T.px(q.p[0]), T.py(q.p[1])); ctx.lineTo(T.px(novo[0]), T.py(novo[1]));
          q.p = novo;
        });
        ctx.stroke();
        if (rodando) frame = requestAnimationFrame(quadro);
      }
      return {
        iniciar: function () { if (!rodando) { rodando = true; ctx.clearRect(0, 0, W, H); setas(); frame = requestAnimationFrame(quadro); } },
        parar: function () { rodando = false; if (frame !== null) cancelAnimationFrame(frame); frame = null; ctx.clearRect(0, 0, W, H); setas(); },
        desenharSetas: setas,
        campo: F
      };
    }
    return { criar: criar, rk4: rk4, divergente: divergente, rotacional: rotacional,
      campoDe: campoDe, linhaDeFluxo: linhaDeFluxo };
  });

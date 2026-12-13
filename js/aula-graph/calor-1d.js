   /*
    * calor-1d.js — equação do calor u_t = α u_xx numa barra (esboço).
    * Inspiração: VisualPDE (o aluno desenha a condição inicial com o mouse e vê evoluir).
    *
    * Diferenças finitas explícitas:
    *   u_i^{k+1} = u_i^k + r (u_{i+1}^k - 2 u_i^k + u_{i-1}^k),   r = α Δt / Δx^2
    * Estável só se r <= 1/2; o esboço escolhe Δt para garantir isso.
    *
    * Uso:
    *   var barra = AulaCalor.criar({ n: 100, comprimento: 1, alfa: 0.01, contorno: 'dirichlet'
   });
    *   barra.definir(function (x) { return Math.sin(Math.PI * x); });
    *   barra.avancar(0.5);   // avança 0,5 s
    *   barra.u;              // Float64Array com a temperatura
    *   AulaCalor.ligarCanvas(canvas, barra);  // desenhar com o mouse e animar
    */
   (function (raiz, fabrica) {
     if (typeof module === 'object' && module.exports) module.exports = fabrica();
     else {
       raiz.AulaCalor = fabrica();
       (raiz.AulaGraph ??= {}).calor1d = raiz.AulaCalor;
     }
   })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
     'use strict';
     function criar(opc = {}) {
       var n = opc.n ?? 100, L = opc.comprimento ?? 1, alfa = opc.alfa ?? 0.01;
       var r = opc.r ?? 0.4;
       if (!Number.isInteger(n) || n < 2 || n > 2000 || ![L, alfa].every(v => Number.isFinite(v) && v > 0)) {
         throw new Error('Use comprimento e difusividade positivos e uma grade válida.');
       }
       if (!(r > 0 && r <= 0.5)) throw new Error('Use 0 < r = αΔt/Δx² ≤ 1/2.');
       var dx = L / n, dt = r * dx * dx / alfa;
       if (!(dt > 0) || !Number.isFinite(dt)) throw new Error('Passo de tempo inválido.');
       var u = new Float64Array(n + 1), v = new Float64Array(n + 1), tempo = 0;
       var contorno = opc.contorno || 'dirichlet'; // 'dirichlet' (pontas a 0) ou 'neumann' (isoladas)
       if (!['dirichlet','neumann'].includes(contorno)) throw new Error('Contorno desconhecido.');
       function fixarPontas() { if (contorno === 'dirichlet') { u[0] = 0; u[n] = 0; } }
       function passo() {
         for (var i = 1; i < n; i++) v[i] = u[i] + r * (u[i + 1] - 2 * u[i] + u[i - 1]);
         if (contorno === 'neumann') { v[0] = u[0] + 2 * r * (u[1] - u[0]); v[n] = u[n] + 2 * r* (u[n - 1] - u[n]); }
         else { v[0] = 0; v[n] = 0; }
         var t = u; u = v; v = t; barra.u = u; tempo += dt;
       }
       var barra = {
         u: u, dx: dx, dt: dt, r: r,
         tempo: function () { return tempo; },
         definir: function (f) {
           const iniciais = Float64Array.from(u, (_, i) => f(i * dx));
           if (!iniciais.every(Number.isFinite)) throw new Error('A temperatura inicial precisa ser finita.');
           u.set(iniciais); fixarPontas(); tempo = 0;
         },
         pintar: function (x, valor, raio) { // usado pelo mouse
           raio = raio || 0.05;
           if (![x, valor, raio].every(Number.isFinite) || raio <= 0) return;
           for (var i = 0; i <= n; i++) { var d = Math.abs(i * dx - x); if (d < raio) u[i] = valor * (1 - d / raio) + u[i] * d / raio; }
           fixarPontas();
         },
         avancar: function (segundos) {
           var k = Math.round(segundos / dt);
           if (k < 0 || !Number.isFinite(k) || k > 1000000) throw new Error('Escolha um tempo de simulação menor.');
           for (var i = 0; i < k; i++) passo();
         },
         passo: passo,
         energia: function () { var s = (u[0] + u[n]) / 2; for (var i = 1; i < n; i++) s += u[i]; return s * dx; }
       };
       return barra;
     }
     function ligarCanvas(canvas, barra, opc) {
       opc = opc || {};
       var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height, n = barra.u.length - 1;
       var umax = opc.umax || 1, ponteiro = null, rodando = false, frame = null;
       var listeners = new AbortController();
       function desenhar() {
         ctx.clearRect(0, 0, W, H);
         for (var i = 0; i < n; i++) { // faixa colorida em cima: azul frio, vermelho quente
           var t = Math.max(0, Math.min(1, barra.u[i] / umax));
           ctx.fillStyle = 'rgb(' + Math.round(255 * t) + ',60,' + Math.round(255 * (1 - t)) + ')';
           ctx.fillRect(W * i / n, 0, W / n + 1, 24);
         }
         ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.beginPath();
         for (var j = 0; j <= n; j++) ctx[j ? 'lineTo' : 'moveTo'](W * j / n, H - (H - 40) * barra.u[j] / umax - 8);
         ctx.stroke();
         opc.aoDesenhar?.(barra);
       }
       function aoMouse(ev) {
         if (ponteiro !== ev.pointerId) return;
         var r = canvas.getBoundingClientRect();
         var px = (ev.clientX - r.left) / r.width;
         var py = (ev.clientY - r.top) * H / r.height;
         var x = Math.max(0, Math.min(1, px)) * barra.dx * n;
         var val = umax * (H - 8 - py) / (H - 40);
         barra.pintar(x, Math.max(0, Math.min(umax, val)), opc.raio ?? barra.dx * n * 0.07);
         desenhar();
       }
       canvas.style.touchAction = 'none';
       var signal = listeners.signal;
       canvas.addEventListener('pointerdown', function (e) {
         if (e.button !== 0 || ponteiro !== null) return;
         ponteiro = e.pointerId; canvas.setPointerCapture?.(e.pointerId); aoMouse(e);
       }, { signal });
       canvas.addEventListener('pointermove', aoMouse, { signal });
       ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (evento) {
         canvas.addEventListener(evento, function (e) { if (e.pointerId === ponteiro) ponteiro = null; }, { signal });
       });
       function laco() {
         if (!rodando) return;
         if (ponteiro === null) for (var k = 0; k < (opc.passosPorQuadro || 20); k++) barra.passo();
         desenhar(); frame = requestAnimationFrame(laco);
       }
       var api = {
         parar() { rodando = false; if (frame !== null) cancelAnimationFrame(frame); frame = null; },
         iniciar() { if (!rodando && !signal.aborted) { rodando = true; frame = requestAnimationFrame(laco); } },
         desligar() { api.parar(); listeners.abort(); },
         desenhar
       };
       desenhar();
       if (opc.animar !== false) api.iniciar();
       return api;
     }
     return { criar: criar, ligarCanvas: ligarCanvas };
   });

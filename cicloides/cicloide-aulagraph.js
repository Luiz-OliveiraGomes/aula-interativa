/* Ciclóides com o plano 2D da AulaGraph.
 * Mantém os formulários da página (ids, validação, botões Parar/Continuar e avisos de caso especial)
 * e as mesmas equações. O desenho antigo, em três canvas sobrepostos, continua em cicloide.js,
 * usado por index-original.html. */
(() => {
  'use strict';
  const G = window.AulaGraph;
  if (!G || !G.plano) return;
  const $ = id => document.getElementById(id);
  const fmt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 3 });
  const AZUL = '#2563eb', VERMELHO = '#dc2626', ESCURO = '#1f2937', GUIA = '#94a3b8';

  // Ângulo digitado em múltiplos de π; aceita fração ("1/2") e vírgula.
  function emPi(texto) {
    const partes = String(texto).replace(',', '.').split('/');
    return partes.length > 1 ? parseFloat(partes[0]) / parseFloat(partes[1]) : parseFloat(partes[0]);
  }
  function mdc(a, b) {
    for (let i = 0; i < 60 && Math.abs(b) > 1e-9 * Math.max(1, Math.abs(a)); i++) [a, b] = [b, a % b];
    return Math.abs(a);
  }

  function montar(conteiner, estilo, rotulo) {
    conteiner.replaceChildren();
    conteiner.className = 'aulagraph-ciclo';
    conteiner.style.cssText = 'position:relative;margin:0 auto;' + estilo;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;border:1px solid #dfe6ee;border-radius:10px;touch-action:none';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', rotulo);
    canvas.tabIndex = 0;
    conteiner.append(canvas);
    const info = document.createElement('p');
    info.className = 'aulagraph-ciclo-info';
    info.setAttribute('aria-live', 'polite');
    info.style.cssText = 'margin:8px 0 0;font-weight:600;text-align:center';
    (conteiner.closest('.scroll-div') || conteiner).after(info);
    const plano = G.plano.criar(canvas, { x: [-5, 5], y: [-5, 5] });
    return { plano, canvas, info };
  }
  // Mesma escala nos dois eixos, para as circunferências saírem redondas.
  function enquadrar(g, cx, cy, mx, my) {
    const r = g.canvas.getBoundingClientRect();
    const W = r.width || 400, H = r.height || 400;
    if (mx / my < W / H) mx = my * W / H; else my = mx * H / W;
    g.plano.vista([cx - mx, cx + mx], [cy - my, cy + my]);
  }
  // setTimeout, como no original: segue o tempo real mesmo quando o navegador reduz os quadros.
  function animacao(passo) {
    let anterior = null, quadro = null;
    const laco = () => {
      quadro = null;
      const agora = performance.now();
      const dt = anterior === null ? 0 : Math.min(.25, (agora - anterior) / 1000);
      anterior = agora;
      if (passo(dt) !== false) quadro = setTimeout(laco, 16);
    };
    return {
      iniciar() { if (quadro === null) { anterior = null; quadro = setTimeout(laco, 0); } },
      parar() { if (quadro !== null) clearTimeout(quadro); quadro = null; }
    };
  }
  function botoes(parar, continuar, rodando) {
    parar.classList.toggle('hidden', !rodando);
    continuar.classList.toggle('hidden', rodando);
  }

  // ---------- Hipociclóide e epiciclóide ----------
  (function ciclicas() {
    const form = $('formCyc'), tipo = $('typeCyc'), R1 = $('r1Cyc'), r2 = $('r2Cyc'), a0 = $('minAngleCyc'), a1 = $('maxAngleCyc');
    const parar = $('stopCyc'), continuar = $('continueCyc'), host = $('simpleCanvasContainer');
    if (!form || !host) return;
    const g = montar(host, 'width:min(100%,460px);aspect-ratio:1/1', 'Circunferência de raio r rolando sobre a circunferência de raio R');
    const s = { R: 3, r: 1, hipo: true, t0: 0, t1: 2 * Math.PI, t: 0, traco: [], espera: 0 };
    const centro = t => { const d = s.hipo ? s.R - s.r : s.R + s.r; return [d * Math.cos(t), d * Math.sin(t)]; };
    const ponto = t => {
      if (s.hipo) {
        const k = s.R / s.r - 1;
        return [(s.R - s.r) * Math.cos(t) + s.r * Math.cos(k * t), (s.R - s.r) * Math.sin(t) - s.r * Math.sin(k * t)];
      }
      const k = s.R / s.r + 1;
      return [(s.R + s.r) * Math.cos(t) - s.r * Math.cos(k * t), (s.R + s.r) * Math.sin(t) - s.r * Math.sin(k * t)];
    };
    const p = g.plano;
    p.adicionar({ tipo: 'parametrica', x: t => (s.hipo ? s.R - s.r : s.R + s.r) * Math.cos(t), y: t => (s.hipo ? s.R - s.r : s.R + s.r) * Math.sin(t),
      t: [0, 2 * Math.PI], cor: GUIA, espessura: 1.2, n: 160 });
    p.adicionar({ tipo: 'parametrica', x: t => s.R * Math.cos(t), y: t => s.R * Math.sin(t), t: [0, 2 * Math.PI], cor: AZUL, espessura: 2.6, n: 240 });
    p.adicionar({ tipo: 'polilinhas', linhas: () => [s.traco], cor: VERMELHO, espessura: 2.8 });
    p.adicionar({ tipo: 'parametrica', x: u => centro(s.t)[0] + s.r * Math.cos(u), y: u => centro(s.t)[1] + s.r * Math.sin(u),
      t: [0, 2 * Math.PI], cor: ESCURO, espessura: 2, n: 120 });
    p.adicionar({ tipo: 'segmento', de: () => centro(s.t), ate: () => ponto(s.t), cor: ESCURO, espessura: 1.6 });
    p.adicionar({ tipo: 'ponto', x: () => centro(s.t)[0], y: () => centro(s.t)[1], cor: ESCURO, raio: 3.5 });
    p.adicionar({ tipo: 'ponto', x: () => ponto(s.t)[0], y: () => ponto(s.t)[1], cor: VERMELHO, raio: 5.5, rotulo: 'P' });

    function periodo() {
      const d = mdc(s.r, s.R);
      return d > 0 ? fmt.format(2 * s.r / d) + 'π' : '—';
    }
    function informar() {
      g.info.textContent = 'R = ' + fmt.format(s.R) + ' · r = ' + fmt.format(s.r) + ' · Período T = ' + periodo() + ' · t = ' + fmt.format(s.t / Math.PI) + 'π';
    }
    const anim = animacao(dt => {
      if (s.espera > 0) { s.espera -= dt; if (s.espera <= 0) { s.t = s.t0; s.traco = [ponto(s.t0)]; informar(); } p.desenhar(); return; }
      const alvo = Math.min(s.t1, s.t + 1.25 * dt);
      for (let t = s.t + .01; t < alvo; t += .01) s.traco.push(ponto(t));
      s.t = alvo; s.traco.push(ponto(s.t));
      if (s.t >= s.t1) s.espera = .5;
      informar(); p.desenhar();
    });
    function casosEspeciais() {
      document.querySelectorAll('.special-case').forEach(e => e.classList.add('hidden'));
      if (tipo.value === 'epi') { if (R1.value === r2.value) $('cardioid-message')?.classList.remove('hidden'); }
      else {
        const q = parseFloat(R1.value) / parseFloat(r2.value);
        if (q === 3) $('deltoid-message')?.classList.remove('hidden');
        if (q === 4) $('astroid-message')?.classList.remove('hidden');
      }
    }
    function validar() {
      [r2, a0, a1].forEach(e => e.setCustomValidity(''));
      const R = parseFloat(R1.value), r = parseFloat(r2.value);
      if (!(R > 0) || !(r > 0)) { r2.setCustomValidity('Os raios precisam ser positivos.'); return false; }
      if (tipo.value === 'hypo' && R <= r) { r2.setCustomValidity('Raio inválido. Lembre que R > r'); return false; }
      if (!Number.isFinite(emPi(a0.value))) { a0.setCustomValidity('Valor inválido. Insira somente números'); return false; }
      if (!Number.isFinite(emPi(a1.value))) { a1.setCustomValidity('Valor inválido. Insira somente números'); return false; }
      if (emPi(a1.value) <= emPi(a0.value)) { a1.setCustomValidity('O ângulo final precisa ser maior que o inicial.'); return false; }
      return true;
    }
    function reiniciar() {
      if (!validar()) { form.reportValidity?.(); return; }
      Object.assign(s, { R: parseFloat(R1.value), r: parseFloat(r2.value), hipo: tipo.value === 'hypo',
        t0: emPi(a0.value) * Math.PI, t1: emPi(a1.value) * Math.PI, espera: 0 });
      s.t = s.t0; s.traco = [ponto(s.t0)];
      const meia = (s.hipo ? s.R : s.R + 2 * s.r) * 1.12;
      enquadrar(g, 0, 0, meia, meia);
      casosEspeciais(); informar();
      anim.parar(); anim.iniciar(); botoes(parar, continuar, true);
    }
    [R1, r2, tipo, a0, a1].forEach(e => { e.addEventListener('input', validar); e.addEventListener('change', validar); });
    form.addEventListener('submit', ev => { ev.preventDefault(); reiniciar(); });
    parar.addEventListener('click', () => { anim.parar(); botoes(parar, continuar, false); });
    continuar.addEventListener('click', () => { anim.iniciar(); botoes(parar, continuar, true); });
    if (typeof ResizeObserver === 'function') new ResizeObserver(() => { const m = (s.hipo ? s.R : s.R + 2 * s.r) * 1.12; enquadrar(g, 0, 0, m, m); }).observe(g.canvas);
    reiniciar();
  })();

  // ---------- Ciclóide reta ----------
  (function reta() {
    const form = $('formStr'), R1 = $('rStr'), k1 = $('wStr'), a0 = $('minAngleStr'), a1 = $('maxAngleStr');
    const parar = $('stopStr'), continuar = $('continueStr'), host = $('cycloidCanvasContainer');
    if (!form || !host) return;
    const g = montar(host, 'width:100%;height:340px', 'Circunferência de raio R rolando sobre uma reta');
    const s = { R: 1, k: 1, t0: 0, t1: 4 * Math.PI, t: 0, traco: [], espera: 0 };
    const ponto = t => [s.k * s.R * t - s.R * Math.sin(s.k * t), s.R - s.R * Math.cos(s.k * t)];
    const centro = t => [s.k * s.R * t, s.R];
    const p = g.plano;
    p.adicionar({ tipo: 'segmento', de: () => [ponto(s.t0)[0] - s.R, 0], ate: () => [ponto(s.t1)[0] + s.R, 0], cor: AZUL, espessura: 2.6 });
    p.adicionar({ tipo: 'polilinhas', linhas: () => [s.traco], cor: VERMELHO, espessura: 2.8 });
    p.adicionar({ tipo: 'parametrica', x: u => centro(s.t)[0] + s.R * Math.cos(u), y: u => centro(s.t)[1] + s.R * Math.sin(u),
      t: [0, 2 * Math.PI], cor: ESCURO, espessura: 2, n: 120 });
    p.adicionar({ tipo: 'segmento', de: () => centro(s.t), ate: () => ponto(s.t), cor: ESCURO, espessura: 1.6 });
    p.adicionar({ tipo: 'ponto', x: () => centro(s.t)[0], y: () => centro(s.t)[1], cor: ESCURO, raio: 3.5 });
    p.adicionar({ tipo: 'ponto', x: () => ponto(s.t)[0], y: () => ponto(s.t)[1], cor: VERMELHO, raio: 5.5, rotulo: 'P' });
    function informar() {
      g.info.textContent = 'R = ' + fmt.format(s.R) + ' · k = ' + fmt.format(s.k) + ' · t = ' + fmt.format(s.t / Math.PI) + 'π';
    }
    const anim = animacao(dt => {
      if (s.espera > 0) {
        s.espera -= dt;
        if (s.espera <= 0) { s.t = s.t0; s.traco = [ponto(s.t0)]; informar(); acompanhar(); }
        p.desenhar(); return;
      }
      const alvo = Math.min(s.t1, s.t + 3 * dt), passo = Math.min(.02, .05 / Math.max(Math.abs(s.k), .1));
      for (let t = s.t + passo; t < alvo; t += passo) s.traco.push(ponto(t));
      s.t = alvo; s.traco.push(ponto(s.t));
      if (s.t >= s.t1) s.espera = .5;
      informar(); acompanhar(); p.desenhar();
    });
    function validar() {
      [R1, k1, a0, a1].forEach(e => e.setCustomValidity(''));
      if (!(parseFloat(R1.value) > 0)) { R1.setCustomValidity('Raio inválido. Lembre que r > 0'); return false; }
      if (!Number.isFinite(parseFloat(k1.value))) { k1.setCustomValidity('Informe a velocidade angular.'); return false; }
      if (!(emPi(a1.value) > emPi(a0.value))) { a1.setCustomValidity('Valores inválidos'); return false; }
      return true;
    }
    // O percurso inteiro aparece quando o disco ainda fica legível (diâmetro ≥ 70 px);
    // num percurso longo, a vista acompanha o disco na mesma escala dos dois eixos.
    function caixa() {
      const r = g.canvas.getBoundingClientRect(), W = r.width || 400, H = r.height || 300;
      const xa = ponto(s.t0)[0], xb = ponto(s.t1)[0];
      s.lo = Math.min(xa, xb) - 1.4 * s.R; s.hi = Math.max(xa, xb) + 1.4 * s.R;
      const escala = Math.min(W / (s.hi - s.lo), H / (3.4 * s.R));
      s.seguir = 2 * s.R * escala < 70;
      if (s.seguir) acompanhar();
      else enquadrar(g, (s.lo + s.hi) / 2, s.R * .9, (s.hi - s.lo) / 2, 1.7 * s.R);
    }
    function acompanhar() {
      if (!s.seguir) return;
      const r = g.canvas.getBoundingClientRect(), W = r.width || 400, H = r.height || 300;
      const meiaY = 1.7 * s.R, meiaX = meiaY * W / H;
      const cx = Math.min(Math.max(centro(s.t)[0], s.lo + meiaX), s.hi - meiaX);
      p.vista([cx - meiaX, cx + meiaX], [.9 * s.R - meiaY, .9 * s.R + meiaY]);
    }
    function reiniciar() {
      if (!validar()) { form.reportValidity?.(); return; }
      Object.assign(s, { R: parseFloat(R1.value), k: parseFloat(k1.value), t0: emPi(a0.value) * Math.PI, t1: emPi(a1.value) * Math.PI, espera: 0 });
      s.t = s.t0; s.traco = [ponto(s.t0)];
      caixa(); informar();
      anim.parar(); anim.iniciar(); botoes(parar, continuar, true);
    }
    [R1, k1, a0, a1].forEach(e => { e.addEventListener('input', validar); e.addEventListener('change', validar); });
    form.addEventListener('submit', ev => { ev.preventDefault(); reiniciar(); });
    parar.addEventListener('click', () => { anim.parar(); botoes(parar, continuar, false); });
    continuar.addEventListener('click', () => { anim.iniciar(); botoes(parar, continuar, true); });
    if (typeof ResizeObserver === 'function') new ResizeObserver(caixa).observe(g.canvas);
    reiniciar();
  })();
})();

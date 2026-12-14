/* AulaPlot sobre a AulaGraph.
   Mantém a interface do antigo js/aula-plot.js, usada pelas atividades de Cálculo I e EDT,
   e desenha as camadas no plano da AulaGraph (AulaGraph.plano: grade, eixos, tema escuro,
   arrastar e zoom). As camadas são as mesmas:
     fn, area, rects, poly, param, points, segments, field, vline, hline, text, custom.
   Uso (igual ao anterior):
     var p = new AulaPlot(elemento, { xlabel: 'x', ylabel: 'y', height, ratio, noLegend, caption });
     p.setLayers([...]); p.setView({ xmin, xmax, ymin, ymax }, true);
   Depende de expr.js e plano.js da AulaGraph. */
(function (global) {
  'use strict';
  var FONT = '13px "DM Sans", Arial, sans-serif';
  function escuro() { return document.documentElement.getAttribute('data-tema') === 'escuro'; }
  function corTexto() { return escuro() ? '#ece4f3' : '#351045'; }

  function barra(host) {
    var elemento = document.createElement('div');
    elemento.className = 'aulagraph-plot-bar';
    elemento.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:8px 0;font-size:14px';
    host.before(elemento);
    return elemento;
  }

  function AulaPlot(el, opts) {
    opts = opts || {};
    var self = this;
    this.el = el;
    this.opts = opts;
    this.layers = [];
    this.defaultView = Object.assign({ xmin: -5, xmax: 5, ymin: -3, ymax: 3 }, opts.view || {});
    this.height = opts.height || 440;
    var c = this.canvas = document.createElement('canvas');
    c.className = 'aula-plot-canvas aulagraph-activity-canvas';
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', opts.ariaLabel || 'Gráfico');
    c.tabIndex = 0;
    c.dataset.aulaKeyboardPlot = '2d';
    el.appendChild(c);
    if (!opts.noLegend) {
      this.legenda = document.createElement('ul');
      this.legenda.className = 'aulagraph-legend';
      this.legenda.setAttribute('aria-label', 'Legenda do gráfico');
      el.appendChild(this.legenda);
    }
    this.ctx = c.getContext('2d');
    this._ajustarAltura();
    var v = this.defaultView;
    this.plano = global.AulaGraph.plano.criar(c, { x: [v.xmin, v.xmax], y: [v.ymin, v.ymax] });
    this.plano.adicionar({ tipo: 'desenho', cor: '#000', desenhar: function (ctx) { self._pintar(ctx); } });
    this._seletorGrade();
    this._bind();
    var ajustar = function () { self._ajustarAltura(); };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(ajustar).observe(el);
    window.addEventListener('resize', ajustar);
    document.addEventListener('fullscreenchange', function () { setTimeout(ajustar, 60); });
    new MutationObserver(function () { self.draw(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  }

  var P = AulaPlot.prototype;

  P._expanded = function () {
    try { return !!this.el.closest(':fullscreen, .local-graph-expanded'); }
    catch (e) { return !!this.el.closest('.local-graph-expanded'); }
  };

  // Fora da tela cheia a altura segue a regra antiga (altura máxima e proporção);
  // em tela cheia o CSS da AulaGraph faz o canvas ocupar o espaço livre.
  P._ajustarAltura = function () {
    var alvo = '';
    if (!this._expanded()) {
      var w = Math.max(200, Math.floor(this.el.clientWidth));
      alvo = Math.round(Math.min(this.height, Math.max(260, w * (this.opts.ratio || 0.72)))) + 'px';
    }
    if (this.canvas.style.height !== alvo) this.canvas.style.height = alvo;
  };
  // Nome antigo, usado por atividades que mostram um gráfico antes escondido.
  P._resize = function () { this._ajustarAltura(); this.plano.redimensionar(); };
  // Atividades que trocam _axes por uma função vazia pedem um quadro sem grade nem eixos.
  P._axes = function () {};

  P._seletorGrade = function () {
    var self = this, label = document.createElement('label'), select = document.createElement('select');
    label.style.margin = '0';
    label.append('Grade do plano ', select);
    [['malha', 'Com grade'], ['sem-malha', 'Sem grade']].forEach(function (par) {
      var option = document.createElement('option');
      option.value = par[0]; option.textContent = par[1]; select.append(option);
    });
    select.addEventListener('change', function () {
      self.semGrade = select.value === 'sem-malha';
      self.plano.grade(!self.semGrade);
    });
    barra(this.el).append(label);
  };

  Object.defineProperty(P, 'view', {
    get: function () {
      var v = this.plano.vista();
      return { xmin: v.x[0], xmax: v.x[1], ymin: v.y[0], ymax: v.y[1] };
    },
    set: function (v) { this.plano.vista([v.xmin, v.xmax], [v.ymin, v.ymax]); }
  });

  P.X = function (x) { var v = this.plano.vista(); return (x - v.x[0]) / (v.x[1] - v.x[0]) * this._w; };
  P.Y = function (y) { var v = this.plano.vista(); return this._h - (y - v.y[0]) / (v.y[1] - v.y[0]) * this._h; };
  P.toWorld = function (px, py) {
    var v = this.plano.vista();
    return [v.x[0] + px / this._w * (v.x[1] - v.x[0]), v.y[0] + (this._h - py) / this._h * (v.y[1] - v.y[0])];
  };

  P.setView = function (v, asDefault) {
    if (asDefault) this.defaultView = Object.assign({}, v);
    this.plano.vista([v.xmin, v.xmax], [v.ymin, v.ymax]);
    this.draw();
  };
  P.reset = function () { this.setView(this.defaultView); };
  P.zoom = function (factor, px, py) {
    if (px == null || !this._w) this.plano.zoom(factor);
    else { var c = this.toWorld(px, py); this.plano.zoom(factor, c[0], c[1]); }
    this.draw();
    if (this.onViewChange) this.onViewChange();
  };
  P.setLayers = function (layers) { this.layers = layers || []; this.draw(); };
  P.draw = function () {
    this._atualizarLegenda();
    this.plano.desenhar();
  };

  // O plano da AulaGraph já cuida de arrastar a vista e do zoom pela roda;
  // aqui ficam clique, duplo clique, pinça, teclado e os avisos de mudança de vista.
  P._bind = function () {
    var self = this, c = this.canvas, toque = null, pinch = null;
    function local(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    c.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      toque = { x: e.clientX, y: e.clientY, moved: false };
    });
    c.addEventListener('pointermove', function (e) {
      if (self.onHover && self._w) { var p = local(e); self.onHover(self.toWorld(p[0], p[1])); }
      if (toque && Math.abs(e.clientX - toque.x) + Math.abs(e.clientY - toque.y) > 3) toque.moved = true;
    });
    c.addEventListener('pointerup', function (e) {
      if (toque && !toque.moved && !pinch && self.onClick && self._w) { var p = local(e); self.onClick(self.toWorld(p[0], p[1])); }
      if (toque && toque.moved && self.onViewChange) self.onViewChange();
      toque = null;
    });
    c.addEventListener('pointercancel', function () { toque = null; });
    c.addEventListener('wheel', function () { if (self.onViewChange) self.onViewChange(); }, { passive: true });
    c.addEventListener('dblclick', function () { self.reset(); if (self.onViewChange) self.onViewChange(); });
    c.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) };
    }, { passive: true });
    c.addEventListener('touchmove', function (e) {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      var r = c.getBoundingClientRect();
      self.zoom(d / pinch.d, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top);
      pinch.d = d;
    }, { passive: false });
    c.addEventListener('touchend', function () { pinch = null; });
    c.addEventListener('keydown', function (e) {
      var v = self.view, sx = (v.xmax - v.xmin) / 10, sy = (v.ymax - v.ymin) / 10, d = null;
      if (e.key === 'ArrowLeft') d = [-sx, 0]; else if (e.key === 'ArrowRight') d = [sx, 0];
      else if (e.key === 'ArrowUp') d = [0, sy]; else if (e.key === 'ArrowDown') d = [0, -sy];
      else if (e.key === '+' || e.key === '=') { self.zoom(1.25); e.preventDefault(); return; }
      else if (e.key === '-') { self.zoom(0.8); e.preventDefault(); return; }
      else if (e.key === '0') { self.reset(); if (self.onViewChange) self.onViewChange(); e.preventDefault(); return; }
      if (!d) return;
      e.preventDefault();
      self.setView({ xmin: v.xmin + d[0], xmax: v.xmax + d[0], ymin: v.ymin + d[1], ymax: v.ymax + d[1] });
      if (self.onViewChange) self.onViewChange();
    });
  };

  // ---------- Legenda em HTML, abaixo do gráfico ----------
  P._atualizarLegenda = function () {
    if (!this.legenda) return;
    var itens = this.layers.filter(function (L) { return L && !L.hidden && L.label; });
    var assinatura = JSON.stringify(itens.map(function (L) { return [L.label, L.type, L.color, L.dash || null]; }));
    if (assinatura === this._assinatura) return;
    this._assinatura = assinatura;
    this.legenda.replaceChildren.apply(this.legenda, itens.map(function (L) {
      var item = document.createElement('li'), marca = document.createElement('i'), cor = L.color || '#8117cb';
      if (L.type === 'points') {
        marca.style.cssText = 'width:11px;height:11px;border-radius:50%;background:' + cor;
      } else if (L.type === 'area' || L.type === 'rects') {
        marca.style.cssText = 'height:12px;border-radius:3px;opacity:.45;background:' + cor;
      } else if (L.dash && L.dash.length) {
        marca.style.cssText = 'width:24px;background:repeating-linear-gradient(90deg,' + cor + ' 0 5px,transparent 5px 9px)';
      } else {
        marca.style.background = cor;
      }
      item.append(marca, L.label);
      return item;
    }));
  };

  // ---------- Desenho das camadas (chamado pelo plano a cada quadro) ----------
  P._pintar = function (ctx) {
    var r = this.canvas.getBoundingClientRect();
    this._w = r.width; this._h = r.height;
    if (!this._w || !this._h) return;
    var self = this, semEixos = Object.prototype.hasOwnProperty.call(this, '_axes');
    if (semEixos) {
      // Fundo claro também no tema escuro: esses desenhos usam cores próprias, pensadas para fundo branco.
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, this._w, this._h);
    }
    this.layers.forEach(function (L) {
      if (!L || L.hidden || typeof self['_draw_' + L.type] !== 'function') return;
      ctx.save();
      ctx.strokeStyle = L.color || '#8117cb'; ctx.fillStyle = L.fill || L.color || '#8117cb';
      ctx.lineWidth = L.width || 2.4; ctx.setLineDash(L.dash || []); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      try { self['_draw_' + L.type](L); } catch (e) { /* uma camada com erro não impede as outras */ }
      ctx.restore();
    });
    if (!semEixos) this._nomesEixos();
    if (this.opts.caption) {
      ctx.save();
      ctx.font = '12px "DM Sans", Arial, sans-serif'; ctx.fillStyle = escuro() ? '#c1cedf' : '#725980';
      ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      this._label(this.opts.caption, this._w - 8, this._h - 6);
      ctx.restore();
    }
  };

  P._nomesEixos = function () {
    var ctx = this.ctx, w = this._w, h = this._h;
    var ax = Math.min(Math.max(this.Y(0), 0), h), ay = Math.min(Math.max(this.X(0), 0), w);
    ctx.save();
    ctx.font = 'italic 600 14px "DM Sans", Arial, sans-serif'; ctx.fillStyle = corTexto();
    if (this.opts.xlabel !== '') {
      ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      this._label(this.opts.xlabel || 'x', w - 6, Math.max(18, ax - 4));
    }
    if (this.opts.ylabel !== '') {
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      this._label(this.opts.ylabel || 'y', Math.min(ay + 6, w - 40), 4);
    }
    ctx.restore();
  };

  P._label = function (text, x, y) {
    var ctx = this.ctx;
    ctx.save(); ctx.strokeStyle = escuro() ? 'rgba(24,33,47,0.9)' : 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.setLineDash([]); ctx.strokeText(text, x, y); ctx.restore(); ctx.fillText(text, x, y);
  };

  /* Amostra y = f(x) e quebra a linha em descontinuidades e fora do domínio. */
  P._fnPath = function (f, xmin, xmax) {
    var ctx = this.ctx, w = this._w, h = this._h, v = this.view;
    var a = Math.max(v.xmin, xmin == null ? -Infinity : xmin), b = Math.min(v.xmax, xmax == null ? Infinity : xmax);
    if (!(b > a)) return;
    var n = Math.max(200, Math.ceil(w * 2)), dx = (b - a) / n, span = v.ymax - v.ymin;
    var prev = null, started = false;
    ctx.beginPath();
    for (var i = 0; i <= n; i++) {
      var x = a + i * dx, y;
      try { y = f(x); } catch (e) { y = NaN; }
      if (!isFinite(y)) { started = false; prev = null; continue; }
      var py = this.Y(y);
      if (prev && (Math.abs(y - prev.y) > span * 2 || (Math.abs(y - prev.y) > span * 0.4 && this._jump(f, prev.x, x)))) started = false;
      var cy = Math.max(-h, Math.min(2 * h, py));
      if (!started) { ctx.moveTo(this.X(x), cy); started = true; } else ctx.lineTo(this.X(x), cy);
      prev = { x: x, y: y };
    }
    ctx.stroke();
  };
  // Detecta salto: a diferença não diminui ao refinar o intervalo.
  P._jump = function (f, x0, x1) {
    var lo = x0, hi = x1, flo = f(lo), fhi = f(hi), d0 = Math.abs(fhi - flo);
    for (var k = 0; k < 30; k++) {
      var m = (lo + hi) / 2, fm = f(m);
      if (!isFinite(fm)) return true;
      if (Math.abs(fm - flo) > Math.abs(fhi - fm)) { hi = m; fhi = fm; } else { lo = m; flo = fm; }
    }
    return Math.abs(fhi - flo) > d0 * 0.25;
  };

  P._draw_fn = function (L) { this._fnPath(L.f, L.xmin, L.xmax); };

  P._draw_area = function (L) {
    var ctx = this.ctx, f = L.f, g = L.g || function () { return 0; }, v = this.view;
    var a = Math.max(L.a, v.xmin - (v.xmax - v.xmin)), b = Math.min(L.b, v.xmax + (v.xmax - v.xmin));
    if (!(b > a)) return;
    var n = Math.max(120, Math.ceil(this._w)), dx = (b - a) / n, top = [], bot = [], h = this._h;
    function flush() {
      if (top.length > 1) {
        ctx.beginPath(); ctx.moveTo(top[0][0], top[0][1]);
        for (var i = 1; i < top.length; i++) ctx.lineTo(top[i][0], top[i][1]);
        for (var j = bot.length - 1; j >= 0; j--) ctx.lineTo(bot[j][0], bot[j][1]);
        ctx.closePath(); ctx.fill();
      }
      top = []; bot = [];
    }
    ctx.globalAlpha = L.alpha == null ? 0.32 : L.alpha;
    for (var i = 0; i <= n; i++) {
      var x = a + i * dx, y1 = f(x), y2 = g(x);
      if (!isFinite(y1) || !isFinite(y2)) { flush(); continue; }
      top.push([this.X(x), Math.max(-h, Math.min(2 * h, this.Y(y1)))]);
      bot.push([this.X(x), Math.max(-h, Math.min(2 * h, this.Y(y2)))]);
    }
    flush();
  };

  P._draw_rects = function (L) {
    var ctx = this.ctx, self = this;
    L.rects.forEach(function (r) {
      var x = self.X(r[0]), x2 = self.X(r[1]), y = self.Y(r[3]), y2 = self.Y(r[2]);
      ctx.globalAlpha = L.alpha == null ? 0.3 : L.alpha; ctx.fillRect(Math.min(x, x2), Math.min(y, y2), Math.abs(x2 - x), Math.abs(y2 - y));
      ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.strokeStyle = L.stroke || L.color; ctx.strokeRect(Math.min(x, x2), Math.min(y, y2), Math.abs(x2 - x), Math.abs(y2 - y));
    });
  };

  P._draw_poly = function (L) {
    var ctx = this.ctx, self = this, started = false;
    ctx.beginPath();
    L.pts.forEach(function (p) {
      if (!isFinite(p[0]) || !isFinite(p[1])) { started = false; return; }
      var X = self.X(p[0]), Y = Math.max(-self._h, Math.min(2 * self._h, self.Y(p[1])));
      if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
    });
    if (L.closed) ctx.closePath();
    if (L.fillPoly) { ctx.globalAlpha = L.alpha == null ? 0.25 : L.alpha; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.stroke();
  };

  P._draw_param = function (L) {
    var n = L.n || 600, pts = [];
    for (var i = 0; i <= n; i++) { var t = L.t0 + (L.t1 - L.t0) * i / n; pts.push([L.x(t), L.y(t)]); }
    this._draw_poly({ pts: pts });
  };

  P._draw_points = function (L) {
    var ctx = this.ctx, self = this, r = L.r || 5;
    L.pts.forEach(function (p, i) {
      if (!isFinite(p[0]) || !isFinite(p[1])) return;
      var X = self.X(p[0]), Y = self.Y(p[1]);
      ctx.beginPath(); ctx.arc(X, Y, r, 0, 2 * Math.PI);
      if (L.hollow) { ctx.fillStyle = escuro() ? '#18212f' : '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); }
      else { ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.strokeStyle = L.color || '#8117cb'; }
      if (L.labels && L.labels[i]) {
        ctx.fillStyle = corTexto(); ctx.font = '600 13px "DM Sans", Arial, sans-serif';
        ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; self._label(L.labels[i], X + 7, Y - 5);
      }
      ctx.fillStyle = L.fill || L.color || '#8117cb';
    });
  };

  P._draw_segments = function (L) {
    var ctx = this.ctx, self = this;
    ctx.beginPath();
    L.segs.forEach(function (s) { ctx.moveTo(self.X(s[0]), self.Y(s[1])); ctx.lineTo(self.X(s[2]), self.Y(s[3])); });
    ctx.stroke();
  };

  // Campo de direções: segmentos com a inclinação f(t, y), refeitos para a janela visível.
  P._draw_field = function (L) {
    var ctx = this.ctx, v = this.view, nx = Math.max(10, Math.round(this._w / (L.spacing || 34))), ny = Math.max(8, Math.round(this._h / (L.spacing || 34)));
    var dx = (v.xmax - v.xmin) / nx, dy = (v.ymax - v.ymin) / ny, len = Math.min(this._w / nx, this._h / ny) * 0.36;
    var kx = this._w / (v.xmax - v.xmin), ky = this._h / (v.ymax - v.ymin);
    ctx.lineWidth = L.width || 1.3; ctx.beginPath();
    for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) {
      var t = v.xmin + (i + 0.5) * dx, y = v.ymin + (j + 0.5) * dy, m;
      try { m = L.f(t, y); } catch (e) { m = NaN; }
      if (!isFinite(m)) continue;
      var px = kx, py = -m * ky, nrm = Math.hypot(px, py); px *= len / nrm; py *= len / nrm;
      var X = this.X(t), Y = this.Y(y);
      ctx.moveTo(X - px, Y - py); ctx.lineTo(X + px, Y + py);
    }
    ctx.stroke();
  };

  P._draw_vline = function (L) {
    var X = this.X(L.x), ctx = this.ctx;
    ctx.beginPath(); ctx.moveTo(X, 0); ctx.lineTo(X, this._h); ctx.stroke();
    if (L.text) { ctx.font = FONT; ctx.fillStyle = L.color; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; this._label(L.text, X + 4, 26); }
  };
  P._draw_hline = function (L) {
    var Y = this.Y(L.y), ctx = this.ctx;
    ctx.beginPath(); ctx.moveTo(0, Y); ctx.lineTo(this._w, Y); ctx.stroke();
    if (L.text) { ctx.font = FONT; ctx.fillStyle = L.color; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; this._label(L.text, this._w - 8, Y - 3); }
  };
  P._draw_text = function (L) {
    var ctx = this.ctx;
    ctx.font = L.font || '600 13px "DM Sans", Arial, sans-serif'; ctx.fillStyle = L.color || corTexto();
    ctx.textAlign = L.align || 'left'; ctx.textBaseline = L.baseline || 'bottom';
    this._label(L.text, this.X(L.x) + (L.dx || 0), this.Y(L.y) + (L.dy || 0));
  };
  P._draw_custom = function (L) { L.draw(this.ctx, this); };

  /* Enquadra automaticamente as curvas dadas no intervalo [a, b] (ignora valores enormes). */
  AulaPlot.fitY = function (fns, a, b, opts) {
    opts = opts || {};
    var ys = [];
    fns.forEach(function (f) {
      for (var i = 0; i <= 400; i++) { var x = a + (b - a) * i / 400, y; try { y = f(x); } catch (e) { y = NaN; } if (isFinite(y)) ys.push(y); }
    });
    if (!ys.length) return { ymin: -1, ymax: 1 };
    ys.sort(function (p, q) { return p - q; });
    var lo = ys[Math.floor(ys.length * (opts.clip || 0.02))], hi = ys[Math.ceil(ys.length * (1 - (opts.clip || 0.02))) - 1];
    if (opts.includeZero !== false) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    var pad = (hi - lo) * 0.12;
    return { ymin: lo - pad, ymax: hi + pad };
  };

  /* Integra o PVI y' = f(t, y) por Runge-Kutta de 4ª ordem. */
  AulaPlot.rk4 = function (f, t0, y0, t1, h) {
    var pts = [[t0, y0]], t = t0, y = y0, n = Math.ceil(Math.abs(t1 - t0) / h), s = (t1 - t0) / n;
    for (var i = 0; i < n; i++) {
      var k1 = f(t, y), k2 = f(t + s / 2, y + s * k1 / 2), k3 = f(t + s / 2, y + s * k2 / 2), k4 = f(t + s, y + s * k3);
      y = y + s * (k1 + 2 * k2 + 2 * k3 + k4) / 6; t = t0 + (i + 1) * s;
      if (!isFinite(y) || Math.abs(y) > 1e8) break;
      pts.push([t, y]);
    }
    return pts;
  };

  /* Liga os botões do painel (local-ui.js) a um ou mais gráficos e adiciona "Restaurar vista". */
  AulaPlot.attachPanel = function (container, plots, onReset) {
    container.aulaZoom = function (factor) { plots.forEach(function (p) { p.zoom(factor); }); };
    function addReset() {
      var panel = container.closest('.local-graph-panel');
      var toolbar = panel && panel.querySelector('.local-graph-toolbar');
      if (!toolbar) return false;
      if (!toolbar.querySelector('.aula-reset-view')) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'btn btn-default aula-reset-view'; b.textContent = 'Restaurar vista';
        b.title = 'Volta ao enquadramento original (atalho: duplo clique no gráfico)';
        b.addEventListener('click', function () { plots.forEach(function (p) { p.reset(); }); if (onReset) onReset(); });
        toolbar.insertBefore(b, toolbar.querySelector('.local-zoom-button') || toolbar.firstChild);
        var hint = toolbar.querySelector('.local-graph-hint');
        if (hint) hint.textContent = 'Arraste para mover a vista. Use a roda do mouse ou + e − para zoom. Duplo clique restaura.';
      }
      return true;
    }
    if (!addReset()) {
      var tries = 0, timer = setInterval(function () { if (addReset() || ++tries > 60) clearInterval(timer); }, 100);
    }
    window.dispatchEvent(new Event('aula:graph-ready'));
  };

  global.AulaPlot = AulaPlot;
})(window);


var AulaExibicao = window.AulaExibicao || (() => {
  function barra(host) {
    const elemento = document.createElement('div');
    elemento.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:8px 0;font-size:14px';
    host.before(elemento);
    return elemento;
  }
  function seletor(container, rotulo, opcoes, aplicar) {
    const label=document.createElement('label'), select=document.createElement('select');
    label.style.margin='0';
    label.append(rotulo+' ',select);
    for(const [valor,texto] of opcoes) {
      const option=document.createElement('option');
      option.value=valor;option.textContent=texto;select.append(option);
    }
    select.addEventListener('change',()=>aplicar(select.value));
    container.append(label);
    return select;
  }
  const opcoes3d=[
    ['original','Original'],['malha','Malha'],['sem-malha','Sem malha (translúcida)'],['macico','Maciço (opaco)']
  ];

  function plano(plot) {
    const controle=barra(plot.el);
    seletor(controle,'Grade do plano',[['malha','Com grade'],['sem-malha','Sem grade']],valor=>{
      plot.semGrade=valor==='sem-malha';
      plot.draw();
    });
  }

  function geogebra(host,api) {
    if(!host || !api) return;
    const controle=barra(host);
    if(typeof api.getGridVisible==='function' && typeof api.setGridVisible==='function') {
      const grade=seletor(controle,'Grade de referência',[['malha','Com grade'],['sem-malha','Sem grade']],valor=>{
        api.setGridVisible(valor==='malha');
        api.setGridVisible(3,valor==='malha');
      });
      grade.value=api.getGridVisible() || api.getGridVisible(3) ? 'malha' : 'sem-malha';
    }
    if(typeof api.getFilling!=='function'||typeof api.setFilling!=='function') return;
    const formas=/^(surface(?:cartesian)?|cartesiansurface|quadric(?:part|limited)?|sphere|cone|cylinder|polyhedron|prism|pyramid|cube|net|implicitSurface)$/i;
    const originais=new Map();
    let modo='original', pendente=false;
    const preenchimento=seletor(controle,'Preenchimento 3D',[
      ['original','Original'],['malha','Sem preenchimento'],['sem-malha','Translúcido'],['macico','Maciço (opaco)']
    ],valor=>{ modo=valor; atualizar(); });
    function atualizar() {
      const nomes=api.getAllObjectNames().filter(nome=>formas.test(api.getObjectType(nome)));
      preenchimento.parentElement.hidden=nomes.length===0;
      for(const nome of nomes) {
        if(modo==='original') {
          if(originais.has(nome)) api.setFilling(nome,originais.get(nome));
          originais.delete(nome);
          continue;
        }
        const atual=api.getFilling(nome);
        if(!Number.isFinite(atual)||atual<0) continue;
        if(!originais.has(nome)) originais.set(nome,atual);
        api.setFilling(nome,modo==='macico'?1:modo==='sem-malha'?0.48:0);
      }
    }
    function agendar() {
      if(pendente) return;
      pendente=true;
      requestAnimationFrame(()=>{pendente=false;atualizar();});
    }
    if(typeof api.registerAddListener==='function') api.registerAddListener(agendar);
    if(typeof api.registerRemoveListener==='function') api.registerRemoveListener(nome=>{originais.delete(nome);agendar();});
    atualizar();
  }

  function tres(host, aplicar) {
    return seletor(barra(host),'Exibição da superfície',opcoes3d,aplicar);
  }

  function material(mesh,modo) {
    if(!mesh) return;
    const mat=mesh.material;
    if(!mesh.userData.estiloOriginal) mesh.userData.estiloOriginal={
      map:mat.map,opacity:mat.opacity,transparent:mat.transparent,depthWrite:mat.depthWrite,wireframe:mat.wireframe
    };
    Object.assign(mat,mesh.userData.estiloOriginal);
    if(modo!=='original') {
      mat.map=null;
      mat.wireframe=modo==='malha';
      mat.opacity=modo==='sem-malha'?0.48:1;
      mat.transparent=modo==='sem-malha';
      mat.depthWrite=!mat.transparent;
    }
    mat.needsUpdate=true;
  }
  return {plano,geogebra,tres,material};
})();



/* Aula Interativa: gráfico 2D em canvas para as atividades de Cálculo I e EDT.
   Recursos: eixos com escala, grade, legenda, arrastar para mover, roda do mouse
   ou botões + e − para zoom, duplo clique ou "Restaurar vista", tela cheia
   (painel do local-ui.js) e redimensionamento automático.

   Uso:
     var p = new AulaPlot(elemento, {view:{xmin,xmax,ymin,ymax}, xlabel:'x', ylabel:'y'});
     p.setLayers([...camadas]); p.setView({...}, true);  // true = nova vista padrão
   Camadas (desenhadas na ordem):
     {type:'fn', f, color, width, dash, label, xmin, xmax}        gráfico y = f(x)
     {type:'area', f, g, a, b, color, label}                       região entre f e g (g padrão 0)
     {type:'rects', rects:[[x0,x1,y0,y1],...], color, stroke}     retângulos
     {type:'poly', pts:[[x,y],...], color, width, dash, label, closed, fill}
     {type:'param', x, y, t0, t1, color, width, label}             curva paramétrica
     {type:'points', pts:[[x,y],...], color, r, labels:[...], hollow}
     {type:'segments', segs:[[x0,y0,x1,y1],...], color, width, dash}
     {type:'field', f(t,y), color, density}                         campo de direções
     {type:'vline', x, color, dash, label} / {type:'hline', y, ...}
     {type:'text', x, y, text, color, align, dx, dy}
     {type:'custom', draw(ctx, plot)} */
(function (global) {
  'use strict';

  var FONT = '13px "DM Sans", Arial, sans-serif';

  function niceStep(span, target) {
    var raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / p;
    return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p;
  }
  function fmtTick(v, step) {
    var d = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
    var s = Math.abs(v) < step / 1e6 ? '0' : v.toFixed(Math.min(d, 6));
    return s.replace('.', ',').replace('-', '−');
  }
  function piTick(v, step) {
    // rótulos em múltiplos de π quando a escala é em π/k
    var k = Math.round(v / (Math.PI / 2));
    if (Math.abs(v - k * Math.PI / 2) > step * 1e-6) return null;
    if (k === 0) return '0';
    if (k % 2 === 0) { var n = k / 2; return (n === 1 ? '' : n === -1 ? '−' : String(n).replace('-', '−')) + 'π'; }
    return (k === 1 ? '' : k === -1 ? '−' : String(k).replace('-', '−')) + 'π/2';
  }

  function AulaPlot(el, opts) {
    opts = opts || {};
    this.el = el;
    this.opts = opts;
    this.layers = [];
    this.defaultView = Object.assign({ xmin: -5, xmax: 5, ymin: -3, ymax: 3 }, opts.view || {});
    this.view = Object.assign({}, this.defaultView);
    this.height = opts.height || 440;
    this.equal = !!opts.equalAspect;
    this.piTicks = !!opts.piTicks;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'aula-plot-canvas';
    this.canvas.setAttribute('role', 'img');
    this.canvas.setAttribute('aria-label', opts.ariaLabel || 'Gráfico');
    this.canvas.tabIndex = 0;
    this.canvas.dataset.aulaKeyboardPlot = "2d";
    el.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this._bind();
    AulaExibicao.plano(this);
    var self = this;
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(function () { self._resize(); }).observe(el);
    window.addEventListener('resize', function () { self._resize(); });
    document.addEventListener('fullscreenchange', function () { setTimeout(function () { self._resize(); }, 60); });
    this._resize();
  }

  AulaPlot.prototype._expanded = function () { return !!this.el.closest(':fullscreen, .local-graph-expanded'); };

  AulaPlot.prototype._resize = function () {
    var w = Math.max(200, Math.floor(this.el.clientWidth));
    var h;
    var share = this.opts.share || 1; // fração da altura quando há vários gráficos no mesmo painel
    if (this._expanded()) {
      // em tela cheia o contêiner do gráfico ocupa o espaço livre (flex) e o canvas o acompanha
      this.canvas.style.height = '0px';
      h = Math.max(200, Math.floor(this.el.clientHeight) - 2);
      if (h < 210) { var host = this.el.closest('.local-graph-surface') || this.el; h = Math.max(220, Math.floor(host.clientHeight * share) - 6); }
    } else {
      h = Math.round(Math.min(this.height, Math.max(260, w * (this.opts.ratio || 0.72))));
    }
    if (w === this._w && h === this._h) { this.canvas.style.height = h + 'px'; return; }
    var keepCenter = this._w ? { x: (this.view.xmin + this.view.xmax) / 2, y: (this.view.ymin + this.view.ymax) / 2 } : null;
    var oldW = this._w, oldH = this._h;
    this._w = w; this._h = h;
    var dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (keepCenter && oldW && oldH) {
      // mantém a escala (unidades por pixel) e o centro ao mudar o tamanho
      var ux = (this.view.xmax - this.view.xmin) / oldW, uy = (this.view.ymax - this.view.ymin) / oldH;
      this.view = { xmin: keepCenter.x - ux * w / 2, xmax: keepCenter.x + ux * w / 2, ymin: keepCenter.y - uy * h / 2, ymax: keepCenter.y + uy * h / 2 };
    }
    if (this.equal) this._fixAspect();
    this.draw();
  };

  AulaPlot.prototype._fixAspect = function () {
    var v = this.view, w = this._w || 1, h = this._h || 1;
    var ux = (v.xmax - v.xmin) / w, uy = (v.ymax - v.ymin) / h, u = Math.max(ux, uy);
    var cx = (v.xmin + v.xmax) / 2, cy = (v.ymin + v.ymax) / 2;
    this.view = { xmin: cx - u * w / 2, xmax: cx + u * w / 2, ymin: cy - u * h / 2, ymax: cy + u * h / 2 };
  };

  AulaPlot.prototype.X = function (x) { return (x - this.view.xmin) / (this.view.xmax - this.view.xmin) * this._w; };
  AulaPlot.prototype.Y = function (y) { return this._h - (y - this.view.ymin) / (this.view.ymax - this.view.ymin) * this._h; };
  AulaPlot.prototype.toWorld = function (px, py) {
    return [this.view.xmin + px / this._w * (this.view.xmax - this.view.xmin), this.view.ymin + (this._h - py) / this._h * (this.view.ymax - this.view.ymin)];
  };

  AulaPlot.prototype.setView = function (v, asDefault) {
    this.view = Object.assign({}, v);
    if (asDefault) this.defaultView = Object.assign({}, v);
    if (this.equal) this._fixAspect();
    this.draw();
  };
  AulaPlot.prototype.reset = function () { this.setView(this.defaultView); };
  AulaPlot.prototype.zoom = function (factor, px, py) {
    var c = (px == null) ? [(this.view.xmin + this.view.xmax) / 2, (this.view.ymin + this.view.ymax) / 2] : this.toWorld(px, py);
    var v = this.view;
    this.view = { xmin: c[0] + (v.xmin - c[0]) / factor, xmax: c[0] + (v.xmax - c[0]) / factor, ymin: c[1] + (v.ymin - c[1]) / factor, ymax: c[1] + (v.ymax - c[1]) / factor };
    this.draw();
    if (this.onViewChange) this.onViewChange();
  };
  AulaPlot.prototype.setLayers = function (layers) { this.layers = layers || []; this.draw(); };

  AulaPlot.prototype._bind = function () {
    var self = this, c = this.canvas, drag = null, moved = false, pinch = null;
    c.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      drag = { x: e.clientX, y: e.clientY, view: Object.assign({}, self.view) }; moved = false;
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    });
    c.addEventListener('pointermove', function (e) {
      if (self.onHover) { var r0 = c.getBoundingClientRect(); self.onHover(self.toWorld(e.clientX - r0.left, e.clientY - r0.top)); }
      if (!drag || pinch) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      if (!moved) return;
      var ux = (drag.view.xmax - drag.view.xmin) / self._w, uy = (drag.view.ymax - drag.view.ymin) / self._h;
      self.view = { xmin: drag.view.xmin - dx * ux, xmax: drag.view.xmax - dx * ux, ymin: drag.view.ymin + dy * uy, ymax: drag.view.ymax + dy * uy };
      self.draw();
    });
    c.addEventListener('pointerup', function (e) {
      if (drag && !moved && self.onClick) { var r = c.getBoundingClientRect(); self.onClick(self.toWorld(e.clientX - r.left, e.clientY - r.top)); }
      if (drag && moved && self.onViewChange) self.onViewChange();
      drag = null;
    });
    c.addEventListener('pointercancel', function () { drag = null; });
    c.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = c.getBoundingClientRect();
      self.zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    c.addEventListener('dblclick', function () { self.reset(); if (self.onViewChange) self.onViewChange(); });
    c.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        drag = null;
        pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) };
      }
    }, { passive: true });
    c.addEventListener('touchmove', function (e) {
      if (pinch && e.touches.length === 2) {
        e.preventDefault();
        var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        var r = c.getBoundingClientRect();
        self.zoom(d / pinch.d, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top);
        pinch.d = d;
      }
    }, { passive: false });
    c.addEventListener('touchend', function () { pinch = null; });
    c.addEventListener('keydown', function (e) {
      var v = self.view, sx = (v.xmax - v.xmin) / 10, sy = (v.ymax - v.ymin) / 10, d = null;
      if (e.key === 'ArrowLeft') d = [-sx, 0]; else if (e.key === 'ArrowRight') d = [sx, 0];
      else if (e.key === 'ArrowUp') d = [0, sy]; else if (e.key === 'ArrowDown') d = [0, -sy];
      else if (e.key === '+' || e.key === '=') { self.zoom(1.25); e.preventDefault(); return; }
      else if (e.key === '-') { self.zoom(0.8); e.preventDefault(); return; }
      else if (e.key === '0') { self.reset(); e.preventDefault(); return; }
      if (d) { e.preventDefault(); self.view = { xmin: v.xmin + d[0], xmax: v.xmax + d[0], ymin: v.ymin + d[1], ymax: v.ymax + d[1] }; self.draw(); }
    });
  };

  AulaPlot.prototype._axes = function () {
    var ctx = this.ctx, v = this.view, w = this._w, h = this._h, self = this;
    var sx = this.piTicks ? Math.PI / 2 * Math.max(1, Math.round(niceStep(v.xmax - v.xmin, Math.max(4, w / 90)) / (Math.PI / 2))) : niceStep(v.xmax - v.xmin, Math.max(4, w / 90));
    var sy = niceStep(v.ymax - v.ymin, Math.max(4, h / 60));
    ctx.lineWidth = 1;
    // grade
    if (!this.semGrade) {
    ctx.strokeStyle = '#eee6f4';
    ctx.beginPath();
    for (var x = Math.ceil(v.xmin / sx) * sx; x <= v.xmax; x += sx) { var px = Math.round(this.X(x)) + 0.5; ctx.moveTo(px, 0); ctx.lineTo(px, h); }
    for (var y = Math.ceil(v.ymin / sy) * sy; y <= v.ymax; y += sy) { var py = Math.round(this.Y(y)) + 0.5; ctx.moveTo(0, py); ctx.lineTo(w, py); }
    ctx.stroke();
    }
    // eixos (presos à borda quando a origem sai da vista)
    var ax = Math.min(Math.max(this.Y(0), 0), h), ay = Math.min(Math.max(this.X(0), 0), w);
    ctx.strokeStyle = '#6b5a78'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(0, Math.round(ax) + 0.5); ctx.lineTo(w, Math.round(ax) + 0.5); ctx.moveTo(Math.round(ay) + 0.5, 0); ctx.lineTo(Math.round(ay) + 0.5, h); ctx.stroke();
    // marcas e rótulos
    ctx.fillStyle = '#4b3c57'; ctx.font = FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    var labelY = ax > h - 22 ? ax - 18 : ax + 4;
    for (x = Math.ceil(v.xmin / sx) * sx; x <= v.xmax; x += sx) {
      if (Math.abs(x) < sx / 2) continue;
      px = this.X(x);
      if (px < 14 || px > w - 14) continue;
      ctx.beginPath(); ctx.moveTo(px, ax - 3); ctx.lineTo(px, ax + 3); ctx.stroke();
      var t = this.piTicks ? (piTick(x, sx) || fmtTick(x, sx)) : fmtTick(x, sx);
      self._label(t, px, labelY);
    }
    ctx.textAlign = ay < 40 ? 'left' : 'right'; ctx.textBaseline = 'middle';
    var labelX = ay < 40 ? ay + 6 : ay - 6;
    for (y = Math.ceil(v.ymin / sy) * sy; y <= v.ymax; y += sy) {
      if (Math.abs(y) < sy / 2) continue;
      py = this.Y(y);
      if (py < 10 || py > h - 10) continue;
      ctx.beginPath(); ctx.moveTo(ay - 3, py); ctx.lineTo(ay + 3, py); ctx.stroke();
      self._label(fmtTick(y, sy), labelX, py);
    }
    // nomes dos eixos
    ctx.font = 'italic 600 14px "DM Sans", Arial, sans-serif'; ctx.fillStyle = '#351045';
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    self._label(this.opts.xlabel || 'x', w - 6, ax > h - 22 ? ax - 4 : ax - 4);
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    self._label(this.opts.ylabel || 'y', Math.min(ay + 6, w - 40), 4);
  };

  AulaPlot.prototype._label = function (text, x, y) {
    var ctx = this.ctx;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y); ctx.restore(); ctx.fillText(text, x, y);
  };

  /* Amostra y = f(x) e quebra a linha em descontinuidades e fora do domínio. */
  AulaPlot.prototype._fnPath = function (f, xmin, xmax) {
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
  AulaPlot.prototype._jump = function (f, x0, x1) {
    var lo = x0, hi = x1, flo = f(lo), fhi = f(hi), d0 = Math.abs(fhi - flo);
    for (var k = 0; k < 30; k++) {
      var m = (lo + hi) / 2, fm = f(m);
      if (!isFinite(fm)) return true;
      if (Math.abs(fm - flo) > Math.abs(fhi - fm)) { hi = m; fhi = fm; } else { lo = m; flo = fm; }
    }
    return Math.abs(fhi - flo) > d0 * 0.25;
  };

  AulaPlot.prototype.draw = function () {
    if (!this._w) return;
    var ctx = this.ctx, w = this._w, h = this._h, self = this;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    this._axes();
    var legend = [];
    this.layers.forEach(function (L) {
      if (!L || L.hidden) return;
      ctx.save();
      ctx.strokeStyle = L.color || '#8117cb'; ctx.fillStyle = L.fill || L.color || '#8117cb';
      ctx.lineWidth = L.width || 2.4; ctx.setLineDash(L.dash || []); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      try { self['_draw_' + L.type](L); } catch (e) { /* uma camada com erro não impede as outras */ }
      ctx.restore();
      if (L.label) legend.push(L);
    });
    if (legend.length && !this.opts.noLegend) this._legend(legend);
    if (this.opts.caption) {
      ctx.font = '12px "DM Sans", Arial, sans-serif'; ctx.fillStyle = '#725980'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      this._label(this.opts.caption, w - 8, h - 6);
    }
  };

  AulaPlot.prototype._legend = function (items) {
    var ctx = this.ctx; ctx.save(); ctx.font = FONT;
    var lh = 20, pad = 8, wmax = 0;
    items.forEach(function (L) { wmax = Math.max(wmax, ctx.measureText(L.label).width); });
    var bw = Math.min(this._w - 20, wmax + 44), bh = items.length * lh + pad * 2 - 4;
    var x0 = this.opts.legendRight ? this._w - bw - 10 : 10, y0 = 10;
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.strokeStyle = '#e2d1ed'; ctx.lineWidth = 1;
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y0, bw, bh, 8); else ctx.rect(x0, y0, bw, bh); ctx.fill(); ctx.stroke();
    items.forEach(function (L, i) {
      var y = y0 + pad + i * lh + 7;
      ctx.strokeStyle = L.color || '#8117cb'; ctx.fillStyle = L.fill || L.color || '#8117cb';
      ctx.lineWidth = L.type === 'area' || L.type === 'rects' ? 10 : (L.width || 2.4);
      ctx.setLineDash(L.dash || []);
      if (L.type === 'points') { ctx.beginPath(); ctx.arc(x0 + 20, y, 4.5, 0, 7); ctx.fill(); }
      else { ctx.globalAlpha = L.type === 'area' || L.type === 'rects' ? 0.45 : 1; ctx.beginPath(); ctx.moveTo(x0 + 10, y); ctx.lineTo(x0 + 30, y); ctx.stroke(); ctx.globalAlpha = 1; }
      ctx.setLineDash([]); ctx.fillStyle = '#351045'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(L.label, x0 + 36, y);
    });
    ctx.restore();
  };

  AulaPlot.prototype._draw_fn = function (L) { this._fnPath(L.f, L.xmin, L.xmax); };

  AulaPlot.prototype._draw_area = function (L) {
    var ctx = this.ctx, f = L.f, g = L.g || function () { return 0; };
    var a = Math.max(L.a, this.view.xmin - (this.view.xmax - this.view.xmin)), b = Math.min(L.b, this.view.xmax + (this.view.xmax - this.view.xmin));
    if (!(b > a)) return;
    var n = Math.max(120, Math.ceil(this._w)), dx = (b - a) / n, top = [], bot = [];
    var flush = function () {
      if (top.length > 1) {
        ctx.beginPath(); ctx.moveTo(top[0][0], top[0][1]);
        for (var i = 1; i < top.length; i++) ctx.lineTo(top[i][0], top[i][1]);
        for (var j = bot.length - 1; j >= 0; j--) ctx.lineTo(bot[j][0], bot[j][1]);
        ctx.closePath(); ctx.fill();
      }
      top = []; bot = [];
    };
    ctx.globalAlpha = L.alpha == null ? 0.32 : L.alpha;
    var h = this._h;
    for (var i = 0; i <= n; i++) {
      var x = a + i * dx, y1 = f(x), y2 = g(x);
      if (!isFinite(y1) || !isFinite(y2)) { flush(); continue; }
      top.push([this.X(x), Math.max(-h, Math.min(2 * h, this.Y(y1)))]);
      bot.push([this.X(x), Math.max(-h, Math.min(2 * h, this.Y(y2)))]);
    }
    flush();
  };

  AulaPlot.prototype._draw_rects = function (L) {
    var ctx = this.ctx, self = this;
    L.rects.forEach(function (r) {
      var x = self.X(r[0]), x2 = self.X(r[1]), y = self.Y(r[3]), y2 = self.Y(r[2]);
      ctx.globalAlpha = L.alpha == null ? 0.3 : L.alpha; ctx.fillRect(Math.min(x, x2), Math.min(y, y2), Math.abs(x2 - x), Math.abs(y2 - y));
      ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.strokeStyle = L.stroke || L.color; ctx.strokeRect(Math.min(x, x2), Math.min(y, y2), Math.abs(x2 - x), Math.abs(y2 - y));
    });
  };

  AulaPlot.prototype._draw_poly = function (L) {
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

  AulaPlot.prototype._draw_param = function (L) {
    var n = L.n || 600, pts = [];
    for (var i = 0; i <= n; i++) { var t = L.t0 + (L.t1 - L.t0) * i / n; pts.push([L.x(t), L.y(t)]); }
    this._draw_poly({ pts: pts });
  };

  AulaPlot.prototype._draw_points = function (L) {
    var ctx = this.ctx, self = this, r = L.r || 5;
    L.pts.forEach(function (p, i) {
      if (!isFinite(p[0]) || !isFinite(p[1])) return;
      var X = self.X(p[0]), Y = self.Y(p[1]);
      ctx.beginPath(); ctx.arc(X, Y, r, 0, 2 * Math.PI);
      if (L.hollow) { ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke(); }
      if (L.labels && L.labels[i]) {
        ctx.fillStyle = '#351045'; ctx.font = '600 13px "DM Sans", Arial, sans-serif';
        ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; self._label(L.labels[i], X + 7, Y - 5);
        ctx.fillStyle = L.color;
      }
    });
  };

  AulaPlot.prototype._draw_segments = function (L) {
    var ctx = this.ctx, self = this;
    ctx.beginPath();
    L.segs.forEach(function (s) { ctx.moveTo(self.X(s[0]), self.Y(s[1])); ctx.lineTo(self.X(s[2]), self.Y(s[3])); });
    ctx.stroke();
  };

  AulaPlot.prototype._draw_field = function (L) {
    var ctx = this.ctx, v = this.view, nx = Math.max(10, Math.round(this._w / (L.spacing || 34))), ny = Math.max(8, Math.round(this._h / (L.spacing || 34)));
    var dx = (v.xmax - v.xmin) / nx, dy = (v.ymax - v.ymin) / ny, len = Math.min(this._w / nx, this._h / ny) * 0.36;
    var kx = this._w / (v.xmax - v.xmin), ky = this._h / (v.ymax - v.ymin);
    ctx.lineWidth = L.width || 1.3; ctx.beginPath();
    for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) {
      var t = v.xmin + (i + 0.5) * dx, y = v.ymin + (j + 0.5) * dy, m;
      try { m = L.f(t, y); } catch (e) { m = NaN; }
      if (!isFinite(m)) continue;
      // direção (1, m) convertida para pixels
      var px = kx, py = -m * ky, nrm = Math.hypot(px, py); px *= len / nrm; py *= len / nrm;
      var X = this.X(t), Y = this.Y(y);
      ctx.moveTo(X - px, Y - py); ctx.lineTo(X + px, Y + py);
    }
    ctx.stroke();
  };

  AulaPlot.prototype._draw_vline = function (L) {
    var X = this.X(L.x); this.ctx.beginPath(); this.ctx.moveTo(X, 0); this.ctx.lineTo(X, this._h); this.ctx.stroke();
    if (L.text) { this.ctx.font = FONT; this.ctx.fillStyle = L.color; this.ctx.textAlign = 'left'; this.ctx.textBaseline = 'top'; this._label(L.text, X + 4, 26); }
  };
  AulaPlot.prototype._draw_hline = function (L) {
    var Y = this.Y(L.y); this.ctx.beginPath(); this.ctx.moveTo(0, Y); this.ctx.lineTo(this._w, Y); this.ctx.stroke();
    if (L.text) { this.ctx.font = FONT; this.ctx.fillStyle = L.color; this.ctx.textAlign = 'right'; this.ctx.textBaseline = 'bottom'; this._label(L.text, this._w - 8, Y - 3); }
  };
  AulaPlot.prototype._draw_text = function (L) {
    var ctx = this.ctx; ctx.font = L.font || '600 13px "DM Sans", Arial, sans-serif'; ctx.fillStyle = L.color || '#351045';
    ctx.textAlign = L.align || 'left'; ctx.textBaseline = L.baseline || 'bottom';
    this._label(L.text, this.X(L.x) + (L.dx || 0), this.Y(L.y) + (L.dy || 0));
  };
  AulaPlot.prototype._draw_custom = function (L) { L.draw(this.ctx, this); };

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

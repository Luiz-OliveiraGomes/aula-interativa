/* Gráficos de "Curvas de nível", "Superfícies de nível" e "Derivadas parciais" com o referencial da AulaGraph.
 * Substitui o desenho em SVG de graficos-3d.js nessas páginas e mantém os mesmos controles, o editor de
 * expressões, a vista do corte em 2D e os textos de resultado. As coordenadas são as verdadeiras; quando
 * z cresce muito mais que x e y, a altura é comprimida e as marcas do eixo z continuam mostrando os valores reais.
 * O arquivo graficos-3d.js continua disponível para as páginas originais (index-original.html). */
(() => {
  'use strict';
  const G = window.AulaGraph, THREE = window.THREE;
  if (!G || !G.espaco || !THREE) return;
  const cor = { malha: '#8e60bd', corte: '#7412b5', proj: '#087e70', secante: '#236297', tangente: '#b44720' };
  const fmt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 3 });
  const curva = {
    circular: { f: (x, y) => x * x + y * y },
    eliptica: { f: (x, y) => x * x + 4 * y * y },
    sela: { f: (x, y) => x * x - y * y }
  };
  const funcoesParciais = {
    original: [(x, y) => x * x * y + 3 * y, (x, y) => 2 * x * y, x => x * x + 3, 10],
    paraboloide: [(x, y) => x * x + y * y, x => 2 * x, (x, y) => 2 * y, 10],
    sela: [(x, y) => x * x - y * y, x => 2 * x, (x, y) => -2 * y, 6],
    ondulada: [(x, y) => Math.sin(x) * Math.cos(y), (x, y) => Math.cos(x) * Math.cos(y), (x, y) => -Math.sin(x) * Math.sin(y), 1.2]
  };
  const amostrar = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const circulo = (a, b, z) => amostrar(64, t => [a * Math.cos(2 * Math.PI * t), b * Math.sin(2 * Math.PI * t), z]);
  function elipsoide(a, b, c, t, u) {
    const az = 2 * Math.PI * t, pol = Math.PI * u;
    return [a * Math.cos(az) * Math.sin(pol), b * Math.sin(az) * Math.sin(pol), c * Math.cos(pol)];
  }
  function contornos(tipo, k) {
    if (tipo !== 'sela') {
      if (k <= 0) return [];
      return [circulo(Math.sqrt(k), Math.sqrt(k) / (tipo === 'eliptica' ? 2 : 1), 0)];
    }
    const limite = 2.2;
    if (k === 0) return [[[-limite, -limite, 0], [limite, limite, 0]], [[-limite, limite, 0], [limite, -limite, 0]]];
    const l = Math.sqrt(limite * limite - Math.abs(k));
    return [-1, 1].map(sinal => amostrar(64, t => {
      const u = l * (2 * t - 1), v = sinal * Math.sqrt(u * u + Math.abs(k));
      return k > 0 ? [v, u, 0] : [u, v, 0];
    }));
  }
  const textoMarca = v => String(Math.round(v * 1e6) / 1e6).replace('.', ',').replace('-', '−');

  document.querySelectorAll('[data-grafico-nivel]').forEach(painel => {
    const tipo = painel.dataset.graficoNivel;
    if (!['curva', 'superficie', 'parcial'].includes(tipo)) return;
    const svg = painel.querySelector('svg');
    const saida = painel.querySelector('output');
    const controle = painel.querySelector('[data-valor]');
    const modelo = painel.querySelector('[data-modelo]');
    const corte = painel.querySelector('[data-corte]');
    const passo = painel.querySelector('[data-passo]');
    const modo = painel.querySelector('[data-modo]');
    const plano = painel.querySelector('[data-plano]');
    const reset = painel.querySelector('[data-reset]');

    // ---- Vista do corte em 2D e editor de expressões (iguais à versão anterior) ----
    let vistaCorte = null, eixoCorte = null;
    const host = document.createElement('div');
    host.className = 'aulagraph-nivel';
    host.style.cssText = 'width:100%;height:min(440px,68vh);border-radius:10px;overflow:hidden;background:#fff';
    host.setAttribute('aria-label', svg.getAttribute('aria-label') || 'Gráfico 3D');
    host.setAttribute('aria-describedby', 'instrucoes-3d');
    svg.replaceWith(host);
    if (tipo === 'curva' || tipo === 'superficie') {
      const grade = document.createElement('div');
      grade.className = 'nivel-vistas';
      host.before(grade);
      grade.append(host);
      vistaCorte = document.createElement('section');
      vistaCorte.setAttribute('aria-label', 'Vista bidimensional do corte');
      vistaCorte.className = 'nivel-vista-corte';
      grade.append(vistaCorte);
      const label = document.createElement('label');
      label.textContent = 'Plano do corte ';
      eixoCorte = document.createElement('select');
      eixoCorte.innerHTML = '<option value="2">xy (z fixo)</option><option value="1">xz (y fixo)</option><option value="0">yz (x fixo)</option>';
      label.append(eixoCorte);
      controle.closest('.nivel-controles').append(label);
      eixoCorte.addEventListener('change', () => agendar());
    }
    function corte2d(segmentos, fixo, equacao, classificacao) {
      const eixos = [0, 1, 2].filter(i => i !== fixo);
      let raio = 3.25;
      segmentos.forEach(trajeto => trajeto.forEach(p => eixos.forEach(i => { raio = Math.max(raio, Math.abs(p[i]) * 1.07); })));
      const X = p => 160 + 130 * p[eixos[0]] / raio, Y = p => 150 - 130 * p[eixos[1]] / raio;
      vistaCorte.innerHTML = '<h3>Corte em 2D</h3><p><strong></strong></p><p></p><svg viewBox="0 0 320 300" role="img"><path d="M24 150H296 M160 20V280" stroke="#887392"/><text x="300" y="154" fill="currentColor"></text><text x="166" y="18" fill="currentColor"></text></svg>';
      vistaCorte.querySelector('strong').textContent = equacao;
      vistaCorte.querySelectorAll('p')[1].textContent = classificacao;
      const grafico = vistaCorte.querySelector('svg');
      grafico.setAttribute('aria-label', equacao + ' · ' + classificacao);
      grafico.querySelectorAll('text').forEach((e, i) => { e.textContent = 'xyz'[eixos[i]]; });
      for (const trajeto of segmentos) {
        const unico = trajeto.length === 1;
        const marca = document.createElementNS('http://www.w3.org/2000/svg', unico ? 'circle' : 'polyline');
        const attrs = unico ? { cx: X(trajeto[0]), cy: Y(trajeto[0]), r: 4, fill: '#851ec4' }
          : { points: trajeto.map(p => X(p) + ',' + Y(p)).join(' '), fill: 'none', stroke: '#851ec4', 'stroke-width': 2.5 };
        Object.entries(attrs).forEach(([chave, valor]) => marca.setAttribute(chave, valor));
        grafico.append(marca);
      }
    }
    let personalizada = null;
    const editor = document.createElement('form');
    editor.className = 'nivel-controles';
    const variaveis = tipo === 'curva' || tipo === 'parcial' ? ['x', 'y'] : ['x', 'y', 'z'];
    const camposEdicao = [tipo === 'superficie' ? 'Expressão F(x,y,z)' : 'Função f(x,y)'].map(nome => {
      const label = document.createElement('label'), input = document.createElement('input');
      label.textContent = nome;
      input.type = 'text'; input.required = true; input.spellcheck = false;
      input.placeholder = variaveis.join('^2 + ') + '^2';
      if (painel.dataset.expressao) input.value = painel.dataset.expressao;
      label.append(input); editor.append(label);
      return input;
    });
    const aplicar = document.createElement('button');
    aplicar.type = 'submit'; aplicar.className = 'btn btn-default'; aplicar.textContent = 'Aplicar expressão';
    const erro = document.createElement('p');
    erro.setAttribute('role', 'status');
    editor.append(aplicar); painel.prepend(editor, erro);
    function compilar() {
      const resultado = camposEdicao.map(input => window.AulaExpr.tryCompile(input.value, variaveis));
      const falha = resultado.find(r => r.error);
      if (falha) { erro.textContent = 'Expressão inválida: ' + falha.error; return; }
      personalizada = resultado.map(r => r.fn);
      if (tipo === 'superficie') modo.disabled = true;
      erro.textContent = 'Em uso: ' + camposEdicao.map(input => input.value).join(', ');
      agendar();
    }
    editor.addEventListener('submit', ev => { ev.preventDefault(); compilar(); });
    painel.querySelectorAll('[data-modelo],[data-funcao]').forEach(seletor => {
      if (tipo === 'parcial' && seletor === modelo) return;
      seletor.addEventListener('change', () => { personalizada = null; modo.disabled = false; erro.textContent = 'Exemplo predefinido em uso.'; agendar(); });
    });

    // ---- Cena AulaGraph: janela [-L, L]² em x e y, |z| ≤ zMax, altura comprimida pelo fator s ----
    let api = null, chaveCena = '', L = 1, zMax = 1, s = 1, marcas = [], ref = null, objetos = [];
    function janela() {
      if (tipo === 'superficie') return { L: 3.4, zMax: 3.4 };
      if (tipo === 'curva') {
        if (!personalizada) return { L: 2.2, zMax: 5 };
        return { L: 2.8, zMax: alturaDe(personalizada[0], 2.8) };
      }
      const chave = painel.querySelector('[data-funcao]').value;
      return { L: 2.4, zMax: personalizada ? alturaDe(personalizada[0], 2.4) : funcoesParciais[chave][3] };
    }
    function alturaDe(f, lado) {
      let m = 0;
      for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) {
        const v = Math.abs(f(lado * (i / 10 - 1), lado * (j / 10 - 1)));
        if (Number.isFinite(v)) m = Math.max(m, v);
      }
      return Math.min(12, Math.max(1, m * 1.05));
    }
    function montarCena() {
      const j = janela();
      const chave = j.L + ':' + j.zMax.toPrecision(3);
      if (api && chave === chaveCena) return;
      api?.destruir();
      marcas.forEach(m => m.elemento.remove());
      objetos = []; marcas = [];
      L = j.L; zMax = j.zMax;
      const T = L * 1.12;
      const p = G.espaco.passoDasMarcas(T);
      const passoZ = G.espaco.passoDasMarcas(zMax);
      s = zMax <= T ? 1 : Math.min(1, p / passoZ);
      api = G.espaco.superficie(host, THREE, null, {
        x: [-T, T], y: [-T, T], alvo: [0, 0, 0], eixos: false, tamanhoEixos: T, distancia: T * 3.7,
        rotulo: host.getAttribute('aria-label'),
        criarRenderer: () => {
          const r = window.createLocalRenderer({ antialias: true, aulaGraph: true });
          const render = r.render.bind(r);
          r.render = (cena, camera) => { render(cena, camera); posicionarMarcas(r, camera); };
          return r;
        }
      });
      ref = G.espaco.referencial(THREE, document, T, [0, 0, 0], { passo: p, pisoCobre: [[-2.6 * T, 2.6 * T], [-2.6 * T, 2.6 * T]] });
      api.cena.add(ref.grupo);
      marcas = ref.rotulos.map(({ texto, cor: c, posicao, tipo: t }) => {
        const elemento = document.createElement('span');
        elemento.textContent = t === 'z' && s !== 1 ? textoMarca(posicao.z / s) : texto;
        elemento.setAttribute('aria-hidden', 'true');
        elemento.style.cssText = t === 'nome'
          ? 'position:absolute;pointer-events:none;font:italic 700 15px system-ui;background:rgba(255,255,255,.85);border-radius:4px;padding:0 4px;transform:translate(-50%,-60%)'
          : 'position:absolute;pointer-events:none;font:600 11px system-ui;text-shadow:0 0 3px #fff,0 0 3px #fff;white-space:nowrap;transform:' + (t === 'z' ? 'translate(9px,-50%)' : 'translate(-50%,5px)');
        elemento.style.color = new THREE.Color(c).multiplyScalar(t === 'nome' ? 1 : .8).getStyle();
        host.append(elemento);
        return { elemento, posicao, tipo: t };
      });
      const canvas = host.querySelector('canvas');
      if (canvas) { canvas.tabIndex = 0; canvas.setAttribute('aria-describedby', 'instrucoes-3d'); }
      chaveCena = chave;
    }
    function posicionarMarcas(r, camera) {
      const W = r.domElement.clientWidth, H = r.domElement.clientHeight;
      for (const { elemento, posicao, tipo: t } of marcas) {
        const q = posicao.clone().project(camera);
        const fora = Math.abs(q.x) > 1 || Math.abs(q.y) > 1;
        elemento.hidden = Math.abs(q.z) > 1 || (t !== 'nome' && fora);
        elemento.style.left = Math.max(10, Math.min(W - 10, (q.x + 1) * W / 2)) + 'px';
        elemento.style.top = Math.max(10, Math.min(H - 10, (1 - q.y) * H / 2)) + 'px';
      }
    }

    // ---- Primitivas, em coordenadas reais ----
    const D = ([x, y, z]) => [x, y, z * s];
    const finito = p => p.every(Number.isFinite);
    function guardar(o) { api.cena.add(o); objetos.push(o); return o; }
    function tracoReto(pontos, tinta, largura) {
      const v = pontos.map(p => new THREE.Vector3(...D(p)));
      if (largura < 2) {
        const geo = new THREE.BufferGeometry();
        geo.addAttribute('position', new THREE.Float32BufferAttribute(v.flatMap(p => [p.x, p.y, p.z]), 3));
        return guardar(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: tinta })));
      }
      const caminho = new THREE.CurvePath();
      for (let i = 0; i + 1 < v.length; i++) if (v[i].distanceTo(v[i + 1]) > 1e-9) caminho.add(new THREE.LineCurve3(v[i], v[i + 1]));
      if (!caminho.curves.length) return null;
      const raio = L * .0042 * largura;
      return guardar(new THREE.Mesh(new THREE.TubeBufferGeometry(caminho, Math.min(400, 2 * caminho.curves.length), raio, 6, false),
        new THREE.MeshBasicMaterial({ color: tinta })));
    }
    function linha(pontos, tinta, largura = 1, tracejado = false) {
      // Trechos fora da janela ou indefinidos interrompem a linha.
      let trecho = [];
      const trechos = [];
      for (const p of pontos) {
        if (finito(p) && Math.abs(p[2]) <= zMax * 1.001) trecho.push(p);
        else { if (trecho.length > 1) trechos.push(trecho); trecho = []; }
      }
      if (trecho.length > 1) trechos.push(trecho);
      for (const t of trechos) {
        if (!tracejado) { tracoReto(t, tinta, largura); continue; }
        // Tracejado: pedaços alternados de comprimento fixo.
        const traco = L * .07;
        let ligado = true, resto = traco, atual = [t[0]];
        for (let i = 1; i < t.length; i++) {
          let a = t[i - 1];
          const b = t[i];
          let seg = Math.hypot(...D(b).map((c, j) => c - D(a)[j]));
          while (seg > resto) {
            const f = resto / seg;
            const m = a.map((c, j) => c + (b[j] - c) * f);
            if (ligado) { atual.push(m); tracoReto(atual, tinta, largura); }
            atual = [m]; ligado = !ligado; seg -= resto; resto = traco; a = m;
          }
          resto -= seg;
          if (ligado) atual.push(b);
        }
        if (ligado && atual.length > 1) tracoReto(atual, tinta, largura);
      }
    }
    function ponto(p, tinta) {
      if (!finito(p) || Math.abs(p[2]) > zMax * 1.001) return;
      const o = api.adicionarPonto(D(p), { cor: new THREE.Color(tinta).getHex(), raio: L * .035 });
      objetos.push(o);
    }
    function malha(pontoUV) {
      const exib = { malha: { opacidade: .2, malha: true }, 'sem-malha': { opacidade: .45, malha: false }, macico: { opacidade: 1, malha: true } }[modo.disabled ? 'malha' : modo.value];
      const o = api.adicionarParametrica((u, v) => {
        const p = pontoUV(u, v);
        return finito(p) && Math.abs(p[2]) <= zMax * 1.001 ? D(p) : [NaN, NaN, NaN];
      }, [0, 1], [0, 1], { nu: 72, nv: 72, cor: 0x8e60bd, opacidade: exib.opacidade, malha: exib.malha, linhasMalha: 14, corMalha: 0x6b3fa0 });
      objetos.push(o);
    }
    function contornoNumerico(f, nivel, z, altura, tinta, largura, lim = 2.8) {
      const segmentos = [];
      const n = 30;
      const pontos = amostrar(n, v => amostrar(n, u => {
        const x = 2 * lim * u - lim, y = 2 * lim * v - lim;
        return [x, y, f(x, y, z) - nivel];
      }));
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const q = [pontos[j][i], pontos[j][i + 1], pontos[j + 1][i + 1], pontos[j + 1][i]];
        if (!q.every(p => Number.isFinite(p[2]))) continue;
        const cortes = [];
        for (let e = 0; e < 4; e++) {
          const [x, y, v] = q[e], [X, Y, V] = q[(e + 1) % 4];
          if ((v < 0) === (V < 0)) continue;
          const t = v / (v - V);
          cortes.push([x + (X - x) * t, y + (Y - y) * t, altura]);
        }
        for (let c = 0; c + 1 < cortes.length; c += 2) {
          const trecho = cortes.slice(c, c + 2);
          segmentos.push(trecho);
          if (tinta) linha(trecho, tinta, largura);
        }
      }
      return segmentos;
    }

    // ---- Desenho (mesma lógica da versão anterior, sem compressão artificial de z) ----
    let quadro = 0;
    function desenhar() {
      quadro = 0;
      try {
        montarCena();
        objetos.forEach(o => api.remover(o));
        objetos = [];
        desenharConteudo();
        const piso = ref && ref.grupo.getObjectByName('piso');
        if (piso) piso.visible = plano.checked;
        api.atualizar();
      } catch (e) {
        saida.textContent = 'Não foi possível desenhar: ' + (e && e.message || e);
      }
    }
    function desenharConteudo() {
      const k = Number(controle.value);
      if (vistaCorte) {
        const fixo = Number(eixoCorte.value);
        const livres = [0, 1, 2].filter(i => i !== fixo);
        const transformar = (u, v, w) => [0, 1, 2].map(i => i === fixo ? w : i === livres[0] ? u : v);
        const letra = 'xyz'[fixo];
        if (tipo === 'curva') {
          const chave = modelo.value, f = personalizada ? personalizada[0] : curva[chave].f;
          const eqBase = personalizada ? camposEdicao[0].value : { circular: 'x² + y²', eliptica: 'x² + 4y²', sela: 'x² − y²' }[chave];
          if (fixo === 2) {
            const segmentos = personalizada ? contornoNumerico(f, k, 0, 0, null, 1) : contornos(chave, k);
            if (!personalizada && k === 0 && chave !== 'sela') segmentos.push([[0, 0, 0]]);
            const nome = personalizada ? (segmentos.length ? 'Contorno numérico' : 'Sem contorno detectado')
              : chave === 'sela' ? (k === 0 ? 'Par de retas' : 'Hipérbole') : k < 0 ? 'Vazio' : k === 0 ? 'Ponto' : chave === 'eliptica' ? 'Elipse' : 'Circunferência de raio ' + fmt.format(Math.sqrt(k));
            corte2d(segmentos, fixo, eqBase + ' = ' + fmt.format(k), nome);
          } else {
            const segmentos = [amostrar(80, t => { const u = 5.6 * t - 2.8; const p = transformar(u, 0, k); p[2] = f(p[0], p[1]); return p; }).filter(finito)].filter(sg => sg.length);
            segmentos.forEach(sg => linha(sg, cor.proj, 3));
            corte2d(segmentos, fixo, letra + ' = ' + fmt.format(k) + ' · z = ' + eqBase, personalizada ? 'Curva amostrada' : 'Parábola');
          }
        } else {
          const w = Number(corte.value), coef = modelo?.value === 'elipsoide' ? [1, .63, .76] : [1, 1, 1];
          const resto = k - (w / coef[fixo]) ** 2;
          let segmentos = [], nome = 'Vazio', eq;
          if (personalizada) {
            segmentos = contornoNumerico((u, v) => personalizada[0](...transformar(u, v, w)), k, 0, 0, null, 1).map(sg => sg.map(([u, v]) => transformar(u, v, w)));
            nome = segmentos.length ? 'Contorno numérico' : 'Sem contorno detectado';
            eq = camposEdicao[0].value + ' = ' + fmt.format(k);
          } else {
            eq = livres.map(i => 'xyz'[i] + '²' + (coef[i] === 1 ? '' : '/' + fmt.format(coef[i]) + '²')).join(' + ') + ' = ' + fmt.format(resto);
            if (Math.abs(resto) < 1e-8) { segmentos = [[transformar(0, 0, w)]]; nome = 'Ponto'; }
            if (resto > 1e-8) {
              const [a, b] = livres.map(i => coef[i] * Math.sqrt(resto));
              segmentos = [circulo(a, b, 0).map(([u, v]) => transformar(u, v, w))];
              nome = a === b ? 'Circunferência de raio ' + fmt.format(a) : 'Elipse';
            }
          }
          if (fixo !== 2) segmentos.forEach(sg => { if (sg.length === 1) ponto(sg[0], cor.proj); else linha(sg, cor.proj, 3); });
          corte2d(segmentos, fixo, letra + ' = ' + fmt.format(w) + ' · ' + eq, nome);
        }
      }

      if (tipo === 'curva' && personalizada) {
        const f = personalizada[0];
        malha((u, v) => { const x = 2.8 * (2 * u - 1), y = 2.8 * (2 * v - 1); return [x, y, f(x, y)]; });
        contornoNumerico(f, k, 0, k, cor.corte, 2.8);
        contornoNumerico(f, k, 0, 0, cor.proj, 2);
        saida.textContent = 'Nível ' + fmt.format(k) + ' · Contorno aproximado na janela de visualização.';
      } else if (tipo === 'superficie' && personalizada) {
        const f = personalizada[0], z = Number(corte.value);
        for (let altura = -2.8; altura <= 2.81; altura += .28) contornoNumerico(f, k, altura, altura, cor.malha, 1);
        contornoNumerico(f, k, z, z, cor.proj, 3);
        saida.textContent = 'F(x,y,z) = ' + fmt.format(k) + ' · Superfície aproximada por cortes horizontais; em verde: z = ' + fmt.format(z) + '.';
      } else if (tipo === 'curva') {
        const chave = modelo.value, m = curva[chave], lim = 2.2;
        if (chave === 'sela') malha((u, v) => { const x = lim * (2 * u - 1), y = lim * (2 * v - 1); return [x, y, m.f(x, y)]; });
        else {
          // Paraboloides em coordenadas polares até z = zMax: a borda de cima fica lisa.
          const fy = chave === 'eliptica' ? .5 : 1;
          malha((u, v) => { const r = Math.sqrt(zMax) * u, t = 2 * Math.PI * v; return [r * Math.cos(t), fy * r * Math.sin(t), r * r]; });
        }
        for (const contorno of contornos(chave, k)) {
          const emCima = contorno.map(([x, y]) => [x, y, k]);
          linha(emCima, cor.corte, 4);
          linha(contorno, cor.proj, 2.5);
          if (k !== 0) linha([emCima[8] || emCima[0], contorno[8] || contorno[0]], cor.proj, 1.5, true);
        }
        const nome = chave === 'sela' ? (k === 0 ? 'duas retas concorrentes' : 'hipérbole')
          : k < 0 ? 'conjunto vazio' : k === 0 ? 'somente a origem' : chave === 'eliptica' ? 'elipse' : 'círculo';
        if (nome === 'somente a origem') ponto([0, 0, 0], cor.proj);
        saida.textContent = 'k = ' + fmt.format(k) + ' · ' + nome +
          (k === 0 && chave === 'sela' ? ' · Corte e projeção coincidem.' : ' · Roxo: corte. Verde: projeção no plano xy.');
      } else if (tipo === 'superficie') {
        const r = Math.sqrt(Math.max(0, k)), elipse = modelo.value === 'elipsoide';
        const a = r, b = r * (elipse ? .63 : 1), c = r * (elipse ? .76 : 1);
        const z = Number(corte.value);
        if (k > 0) malha((t, u) => elipsoide(a, b, c, t, u));
        if (k === 0) ponto([0, 0, 0], cor.corte);
        const margem = Math.abs(z) - c;
        let tipoCorte = 'vazio';
        if (k >= 0 && Math.abs(margem) < 1e-8) {
          ponto([0, 0, z], cor.proj);
          tipoCorte = 'um ponto';
        } else if (k > 0 && margem < 0) {
          const fator = Math.sqrt(1 - (z / c) ** 2);
          linha(circulo(a * fator, b * fator, z), cor.proj, 3.3);
          tipoCorte = (elipse ? 'elipse' : 'círculo') + ' com semieixos ' + fmt.format(a * fator) + ' e ' + fmt.format(b * fator);
        }
        saida.textContent = 'k = ' + fmt.format(k) + ' · ' + (k < 0 ? 'conjunto vazio' : k === 0 ? 'origem' : elipse ? 'elipsoide' : 'esfera de raio ' + fmt.format(r)) +
          ' · Corte em z = ' + fmt.format(z) + ': ' + tipoCorte + '.';
      } else {
        const ehX = modelo.value === 'x', fixo = Number(corte.value), h = Number(passo.value);
        const [exemplo, fx, fy] = funcoesParciais[painel.querySelector('[data-funcao]').value];
        const f = personalizada ? personalizada[0] : exemplo;
        const coordenadas = t => ehX ? [t, fixo] : [fixo, t];
        const pontoEm = t => { const [x, y] = coordenadas(t); return [x, y, f(x, y)]; };
        malha((u, v) => { const x = 2.4 * (2 * u - 1), y = 2.4 * (2 * v - 1); return [x, y, f(x, y)]; });
        const p = pontoEm(k), q = pontoEm(k + h);
        const delta = 1e-4;
        const exata = personalizada ? (pontoEm(k + delta)[2] - pontoEm(k - delta)[2]) / (2 * delta) : (ehX ? fx : fy)(p[0], p[1]);
        const aprox = (q[2] - p[2]) / h;
        linha(amostrar(64, t => pontoEm(4.8 * t - 2.4)), cor.corte, 3);
        // Secante e tangente prolongadas, para a inclinação ficar visível.
        linha([-.6, 1.6].map(d => [p[0] + (ehX ? d * h : 0), p[1] + (ehX ? 0 : d * h), p[2] + d * h * aprox]), cor.secante, 2.4, true);
        linha([-.7, .7].map(d => [p[0] + (ehX ? d : 0), p[1] + (ehX ? 0 : d), p[2] + d * exata]), cor.tangente, 2.8);
        ponto(p, cor.tangente);
        ponto(q, cor.secante);
        saida.textContent = 'Ponto (' + fmt.format(p[0]) + '; ' + fmt.format(p[1]) + ') · h = ' + fmt.format(h) +
          ' · Secante: ' + fmt.format(aprox) + (personalizada ? ' · Derivada parcial estimada: ' : ' · Derivada parcial: ') + fmt.format(exata) + '.';
      }
      if (s !== 1) saida.textContent += ' Altura do gráfico comprimida; o eixo z mostra os valores reais.';
    }
    function agendar() { if (!quadro) quadro = requestAnimationFrame(desenhar); }
    painel.querySelectorAll('input,select').forEach(el => {
      el.addEventListener('input', agendar);
      el.addEventListener('change', agendar);
    });

    // ---- Ferramentas da página ----
    const tela = painel.querySelector('[data-tela-cheia]');
    const emTelaCheia = () => document.fullscreenElement === painel || painel.classList.contains('nivel-tela-cheia');
    function atualizarTela() {
      const ativa = emTelaCheia();
      tela.textContent = ativa ? 'Sair da tela cheia' : 'Tela cheia';
      tela.setAttribute('aria-pressed', String(ativa));
      host.style.height = ativa ? '72vh' : 'min(440px,68vh)';
    }
    function sairTela() {
      if (document.fullscreenElement === painel) document.exitFullscreen();
      painel.classList.remove('nivel-tela-cheia');
      atualizarTela();
    }
    tela.addEventListener('click', async () => {
      if (emTelaCheia()) { sairTela(); return; }
      try {
        if (!painel.requestFullscreen) throw new Error();
        await painel.requestFullscreen();
      } catch (e) {
        painel.classList.add('nivel-tela-cheia');
      }
      atualizarTela();
    });
    document.addEventListener('fullscreenchange', atualizarTela);
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && painel.classList.contains('nivel-tela-cheia')) sairTela(); });
    reset.addEventListener('click', () => api && api.restaurar());
    painel.querySelector('[data-mais]').addEventListener('click', () => api && api.zoom(1.18));
    painel.querySelector('[data-menos]').addEventListener('click', () => api && api.zoom(1 / 1.18));
    if (painel.dataset.expressao) compilar();
    desenhar();
  });
})();

/* Triedro de Frenet com a cena 3D da AulaGraph.
 * cinematica-aulagraph.js (cópia do pacote original) chama window.AulaFrenet.criar(div) no lugar
 * da cena Three.js própria do pacote. Este adaptador oferece os mesmos métodos que a página usa
 * (drawLine, drawParticle, drawVector, drawCircle, clear, updateCamera, resize, defaultMaterial)
 * e redesenha com tubos, setas grossas, eixos com marcas e o piso xy da AulaGraph.
 * Os cálculos de T, N, B, curvatura e torção continuam no pacote original. */
(() => {
  'use strict';
  const G = window.AulaGraph, THREE = window.THREE;
  if (!G || !G.espaco || !THREE) return;

  const ROXO = 0x6d28d9, CINZA = 0x334155, LARANJA = 0xea580c;
  // Cores do pacote → cores AulaGraph próximas (as legendas da página continuam valendo).
  const CORES = { 16711765: 0xe0243a, 13260: 0x1d4ed8, 39219: 0x15803d };
  const NOMES = { T: 'T', N: 'N', B: 'B', a: 'a', aT: 'aT', aCpta: 'aN' };
  const finito = p => p && p.length === 3 && p.every(Number.isFinite);

  function criar(host) {
    host.replaceChildren();
    host.classList.add('aulagraph-frenet');
    host.setAttribute('aria-label', 'Curva no espaço com o triedro de Frenet');

    const estado = { segmentos: new Map(), particulas: [], vetores: new Map(), circulos: [], alvo: null };
    let api = null, mundo = null, dinamico = null, ref = null, marcas = [], etiquetas = [];
    let quadro = { c: [0, 0, 0], T: 3 }, curvaMudou = true, agendado = false, aproximado = false;

    function etiqueta(texto, cor, estilo) {
      const el = document.createElement('span');
      el.textContent = texto;
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:absolute;pointer-events:none;' + estilo;
      el.style.color = new THREE.Color(cor).getStyle();
      host.append(el);
      return el;
    }
    function posicionar(lista, camera, W, H, recorta) {
      for (const m of lista) {
        const q = m.posicao.clone().add(mundo.position).project(camera);
        const fora = Math.abs(q.x) > 1 || Math.abs(q.y) > 1;
        m.elemento.hidden = Math.abs(q.z) > 1 || (recorta(m) && fora);
        m.elemento.style.left = Math.max(10, Math.min(W - 10, (q.x + 1) * W / 2)) + 'px';
        m.elemento.style.top = Math.max(10, Math.min(H - 10, (1 - q.y) * H / 2)) + 'px';
      }
    }

    function pontosDaCurva() {
      const pedacos = [];
      for (const [nome, lista] of estado.segmentos) {
        if (nome !== 'function') continue;
        let atual = [];
        for (const [p, q] of lista) {
          if (!finito(p) || !finito(q)) { if (atual.length > 1) pedacos.push(atual); atual = []; continue; }
          const ultimo = atual[atual.length - 1];
          if (!ultimo || Math.hypot(ultimo[0] - p[0], ultimo[1] - p[1], ultimo[2] - p[2]) > 1e-9) {
            if (atual.length > 1) pedacos.push(atual);
            atual = [p];
          }
          atual.push(q);
        }
        if (atual.length > 1) pedacos.push(atual);
      }
      return pedacos;
    }

    // Monta a cena: refeita só quando a curva muda (botão Gerar gráfico).
    function montarQuadro(pedacos) {
      const todos = pedacos.flat();
      const min = [0, 0, 0], max = [0, 0, 0];
      for (const p of todos) for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], p[i]); max[i] = Math.max(max[i], p[i]); }
      const c = min.map((v, i) => (v + max[i]) / 2);
      const T = Math.max(1, ...max.map((v, i) => (v - min[i]) / 2)) * 1.25;
      quadro = { c, T };
      aproximado = false;
      api?.destruir();
      marcas.forEach(m => m.elemento.remove());
      api = G.espaco.superficie(host, THREE, null, {
        x: [c[0] - T, c[0] + T], y: [c[1] - T, c[1] + T], alvo: c, eixos: false, tamanhoEixos: T, distancia: T * 3.4,
        rotulo: host.getAttribute('aria-label'),
        criarRenderer: () => {
          const r = window.createLocalRenderer ? window.createLocalRenderer({ antialias: true, aulaGraph: true }) : new THREE.WebGLRenderer({ antialias: true });
          const render = r.render.bind(r);
          r.render = (cena, camera) => {
            render(cena, camera);
            const W = r.domElement.clientWidth, H = r.domElement.clientHeight;
            posicionar(marcas, camera, W, H, m => m.tipo !== 'nome');
            posicionar(etiquetas, camera, W, H, () => true);
          };
          return r;
        }
      });
      mundo = new THREE.Group();
      api.cena.add(mundo);
      const alcance = T * 1.8;
      ref = G.espaco.referencial(THREE, document, T, c, { pisoCobre: [[c[0] - alcance, c[0] + alcance], [c[1] - alcance, c[1] + alcance]] });
      mundo.add(ref.grupo);
      const desloc = { nome: 'translate(-50%,-60%)', x: 'translate(-50%,5px)', y: 'translate(-50%,5px)', z: 'translate(9px,-50%)' };
      marcas = ref.rotulos.map(({ texto, cor, posicao, tipo }) => {
        const el = etiqueta(texto, cor, tipo === 'nome'
          ? 'font:700 15px system-ui;font-style:italic;background:rgba(255,255,255,.85);border-radius:4px;padding:0 4px'
          : 'font:600 11px system-ui;text-shadow:0 0 3px #fff,0 0 3px #fff;white-space:nowrap');
        if (tipo !== 'nome') el.style.color = new THREE.Color(cor).multiplyScalar(.8).getStyle();
        el.style.transform = desloc[tipo] || desloc.nome;
        return { elemento: el, posicao, tipo };
      });
      const material = new THREE.MeshPhongMaterial({ color: ROXO, shininess: 40 });
      for (const pedaco of pedacos) {
        const curva = new THREE.CatmullRomCurve3(pedaco.map(p => new THREE.Vector3(...p)));
        const malha = new THREE.Mesh(new THREE.TubeGeometry(curva, Math.min(1600, pedaco.length * 3), T * .009, 8, false), material);
        mundo.add(malha);
      }
      dinamico = new THREE.Group();
      mundo.add(dinamico);
    }

    function liberar(grupo) {
      grupo.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
      grupo.children.slice().forEach(o => grupo.remove(o));
    }
    function esfera(p, cor, raio) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(raio, 20, 14), new THREE.MeshPhongMaterial({ color: cor, shininess: 60 }));
      m.position.set(...p);
      return m;
    }
    function tubo(pontos, cor, raio, fechado) {
      // Na r88 o construtor só recebe os pontos; fechada e tipo (centrípeta é o padrão) são propriedades.
      const curva = new THREE.CatmullRomCurve3(pontos.map(p => new THREE.Vector3(...p)));
      curva.closed = Boolean(fechado);
      return new THREE.Mesh(new THREE.TubeGeometry(curva, Math.max(16, pontos.length * 2), raio, 8, fechado),
        new THREE.MeshPhongMaterial({ color: cor, shininess: 30 }));
    }

    function redesenhar() {
      agendado = false;
      if (curvaMudou || !api) { curvaMudou = false; montarQuadro(pontosDaCurva()); }
      const { T } = quadro;
      liberar(dinamico);
      etiquetas.forEach(m => m.elemento.remove());
      etiquetas = [];
      const raioPonto = Math.max(.045, T * .016), raioSeta = Math.min(.04, T * .01);
      for (const p of estado.particulas) if (finito(p)) dinamico.add(esfera(p, 0x111827, raioPonto));
      for (const [nome, lista] of estado.segmentos) {
        if (nome === 'function') continue;
        for (const [p, q] of lista) if (finito(p) && finito(q)) dinamico.add(tubo([p, q], CINZA, T * .004, false));
      }
      for (const { r, c, T: t, N } of estado.circulos) {
        if (!(r > 0) || !finito(c) || !finito(t) || !finito(N)) continue;
        const pts = [];
        for (let i = 0; i < 96; i++) {
          const a = 2 * Math.PI * i / 96;
          pts.push([0, 1, 2].map(k => c[k] + r * Math.cos(a) * N[k] + r * Math.sin(a) * t[k]));
        }
        dinamico.add(tubo(pts, LARANJA, T * .006, true));
      }
      for (const [nome, v] of estado.vetores) {
        const n = Math.hypot(...v.dir);
        if (!finito(v.origem) || !finito(v.dir) || !(n > 0)) continue;
        const d = v.dir.map(x => x / n * v.comp);
        const seta = api.adicionarSeta(v.origem, d, v.cor, raioSeta);
        api.cena.remove(seta);
        dinamico.add(seta);
        const ponta = v.origem.map((x, i) => x + d[i] * 1.12);
        const el = etiqueta(NOMES[nome] || nome, v.cor, 'font:700 14px system-ui;font-style:italic;background:rgba(255,255,255,.85);border-radius:4px;padding:0 4px;transform:translate(-50%,-50%)');
        etiquetas.push({ elemento: el, posicao: new THREE.Vector3(...ponta) });
      }
      // Acompanhar partícula: desloca a cena para a partícula ficar no centro da vista.
      const seguir = document.getElementById('moveCamera')?.checked && finito(estado.alvo);
      if (seguir) mundo.position.set(...quadro.c.map((x, i) => x - estado.alvo[i]));
      else mundo.position.set(0, 0, 0);
      // Como no original, acompanhar também aproxima a vista da partícula (vetores unitários ficam legíveis).
      if (seguir && !aproximado) { api.zoom(Math.max(1, T / 6)); aproximado = true; }
      else if (!seguir && aproximado) { api.restaurar(); aproximado = false; }
      api.atualizar();
    }
    function agendar() {
      if (agendado) return;
      agendado = true;
      Promise.resolve().then(redesenhar);
    }

    const adaptador = {
      defaultMaterial: { color: { getHex: () => ROXO } },
      drawLine(_material, p, q, nome) {
        if (!estado.segmentos.has(nome)) estado.segmentos.set(nome, []);
        estado.segmentos.get(nome).push([p.slice(), q.slice()]);
        if (nome === 'function') curvaMudou = true;
        agendar();
      },
      drawParticle(p) { estado.particulas.push(p.slice()); agendar(); },
      drawVector(cor, origem, dir, nome, comp = 1) {
        if (dir.some(Number.isNaN) || dir.every(x => x === 0)) return;
        estado.vetores.set(nome, { cor: CORES[cor] ?? cor, origem: origem.slice(), dir: dir.slice(), comp: comp || 1 });
        agendar();
      },
      drawCircle(r, c, T, N) { estado.circulos.push({ r, c: c.slice(), T: T.slice(), N: N.slice() }); agendar(); },
      clear(nome) {
        if (nome === 'particle') estado.particulas = [];
        else if (nome === 'circle') estado.circulos = [];
        estado.segmentos.delete(nome);
        estado.vetores.delete(nome);
        if (nome === 'function') curvaMudou = true;
        agendar();
      },
      updateCamera(_posicao, alvo) { estado.alvo = alvo.slice(); agendar(); },
      resize() { api?.atualizar(); }
    };
    // Desmarcar "Acompanhar partícula" volta a vista ao centro da curva.
    document.getElementById('moveCamera')?.addEventListener('change', e => { if (!e.target.checked) estado.alvo = null; agendar(); });
    return adaptador;
  }

  window.AulaFrenet = { criar };
})();

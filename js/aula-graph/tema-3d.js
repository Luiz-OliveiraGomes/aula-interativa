/*
 * Tema AulaGraph para cenas Three.js antigas (superfícies paramétricas, fluxo, conchas de Raup).
 * Carregue depois de canvas-renderer.js e de espaco.js, e antes do script da página.
 * O script da página continua o mesmo: este arquivo só intercepta o renderizador do gráfico
 * principal (#canvas-container) e, a cada quadro,
 *  - troca o fundo lilás e a névoa pelo fundo claro da AulaGraph;
 *  - esconde a GridHelper e os eixos em tubo antigos;
 *  - acrescenta o referencial AulaGraph (piso xy, eixos que atravessam a origem e marcas numeradas),
 *    dimensionado pelas superfícies da cena;
 *  - ilumina superfícies desenhadas com material chapado (MeshBasicMaterial).
 */
(function (raiz) {
  'use strict';
  const original = raiz.createLocalRenderer;
  const THREE = raiz.THREE;
  const espaco = raiz.AulaGraph && raiz.AulaGraph.espaco;
  if (typeof original !== 'function' || !THREE || !espaco || !espaco.referencial) return;

  const EIXOS_ANTIGOS = new Set([0xff0000, 0x00ff00, 0x0000ff]);
  const DESLOCAMENTOS = { nome: 'translate(-50%, -60%)', x: 'translate(-50%, 5px)', y: 'translate(-50%, 5px)', z: 'translate(9px, -50%)' };

  function ehEixoAntigo(o) {
    return o.isMesh && o.material && o.material.type === 'MeshBasicMaterial' && !o.material.map &&
      EIXOS_ANTIGOS.has(o.material.color && o.material.color.getHex()) &&
      /Parametric|Cylinder|Tube/.test(o.geometry && o.geometry.type || '');
  }
  function ehSuperficie(o) {
    const pos = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    return o.isMesh && !o.userData.aulaTema && pos && pos.count > 60 && !ehEixoAntigo(o);
  }

  function iniciar(renderer, cena, host) {
    if (renderer.setClearColor) renderer.setClearColor(0xf5f8fb, 1);
    cena.fog = null;
    let temLuz = false;
    cena.traverse(o => { if (o.isLight) temLuz = true; });
    if (!temLuz) {
      const luzes = new THREE.Group();
      luzes.userData.aulaTema = true;
      luzes.add(new THREE.AmbientLight(0xffffff, .72));
      const sol = new THREE.DirectionalLight(0xffffff, .55); sol.position.set(14, -20, 30); luzes.add(sol);
      cena.add(luzes);
    }
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    return { cena, host, grade: [], chave: '', ref: null, marcas: [] };
  }

  function limparReferencial(e) {
    if (e.ref) e.cena.remove(e.ref.grupo);
    e.marcas.forEach(m => m.elemento.remove());
    e.ref = null; e.marcas = [];
  }

  function montarReferencial(e, superficies) {
    const caixa = new THREE.Box3();
    superficies.forEach(o => caixa.expandByObject(o));
    if (caixa.isEmpty()) return;
    const centro = caixa.getCenter(new THREE.Vector3()).toArray();
    const meia = caixa.getSize(new THREE.Vector3()).multiplyScalar(.5);
    const tamanho = Math.max(1, meia.x, meia.y, meia.z) * 1.05;
    limparReferencial(e);
    // Piso bem maior que a sombra da figura: a borda esmaece, então o miolo útil fica folgado.
    const alcance = Math.max(meia.x, meia.y, .8 * tamanho) * 1.8;
    e.ref = espaco.referencial(THREE, e.host.ownerDocument, tamanho, centro,
      { pisoCobre: [[centro[0] - alcance, centro[0] + alcance], [centro[1] - alcance, centro[1] + alcance]] });
    e.ref.centro = centro; e.ref.tamanho = tamanho;
    e.ref.grupo.userData.aulaTema = true;
    e.ref.grupo.traverse(o => { o.userData.aulaTema = true; });
    e.cena.add(e.ref.grupo);
    // Se a página apoiava a figura numa grade própria (como a "mesa" sob a concha), o piso fica na mesma altura.
    const antiga = e.grade.find(g => g.parent);
    const piso = e.ref.grupo.getObjectByName('piso');
    if (antiga && piso) {
      const z = antiga.getWorldPosition(new THREE.Vector3()).z;
      if (Math.abs(z) > 1e-3 * tamanho) piso.position.z = z;
    }
    e.marcas =e.ref.rotulos.map(({ texto, cor, posicao, tipo }) => {
      const elemento = e.host.ownerDocument.createElement('span');
      elemento.textContent = texto;
      elemento.setAttribute('aria-hidden', 'true');
      elemento.style.cssText = tipo === 'nome'
        ? 'position:absolute;pointer-events:none;font:italic 700 15px system-ui;background:rgba(255,255,255,.85);border-radius:4px;padding:0 4px;z-index:2'
        : 'position:absolute;pointer-events:none;font:600 11px system-ui;text-shadow:0 0 3px #fff,0 0 3px #fff;white-space:nowrap;z-index:2';
      elemento.style.color = new THREE.Color(cor).multiplyScalar(tipo === 'nome' ? 1 : .8).getStyle();
      elemento.style.transform = DESLOCAMENTOS[tipo] || DESLOCAMENTOS.nome;
      e.host.append(elemento);
      return { elemento, posicao, tipo };
    });
  }

  // Quando a superfície muda e a câmera da página ficou longe demais (a câmera antiga é fixa em
  // (20, 20, 30)), aproxima-a na mesma direção. Não age a cada quadro: o zoom do usuário é respeitado.
  function enquadrar(e, camera) {
    if (!e.ref || !camera || !camera.position) return;
    const c = new THREE.Vector3(...e.ref.centro);
    const d = camera.position.clone().sub(c);
    const ideal = e.ref.tamanho * 4.6;
    if (d.length() > 1.8 * ideal) {
      camera.position.copy(c).add(d.setLength(ideal));
      camera.updateProjectionMatrix && camera.updateProjectionMatrix();
    }
  }

  function aCadaQuadro(e, renderer, camera) {
    const superficies = [];
    e.grade = [];  // só as grades que ainda estão na cena
    e.cena.traverse(o => {
      if (o.userData.aulaTema) return;
      if (o instanceof THREE.GridHelper || o.type === 'GridHelper') {
        e.grade.push(o);
        o.visible = false;
        return;
      }
      if (ehEixoAntigo(o)) { o.visible = false; return; }
      if (ehSuperficie(o) && o.visible) superficies.push(o);
      // Superfície chapada ganha iluminação, preservando cor, textura e transparência.
      if (o.isMesh && o.material && o.material.type === 'MeshBasicMaterial' && o.material.map && !o.userData.aulaIluminada) {
        const m = o.material;
        o.material = new THREE.MeshPhongMaterial({ color: m.color, map: m.map, side: m.side, transparent: m.transparent,
          opacity: m.opacity, wireframe: m.wireframe, depthWrite: m.depthWrite, shininess: 22 });
        o.userData.aulaIluminada = true;
      }
    });
    const chave = superficies.map(o => o.id + ':' + (o.geometry.boundingSphere ? o.geometry.boundingSphere.radius.toFixed(3) : o.geometry.uuid)).join();
    if (superficies.length && chave !== e.chave) {
      e.chave = chave;
      montarReferencial(e, superficies);
      enquadrar(e, camera);
    }
    if (!e.ref) return;
    // A caixa "Mostrar grade" da página continua valendo: segue a visibilidade de quem guardava a grade antiga.
    const comGrade = !e.grade.length || e.grade.some(g => !g.parent || g.parent.visible);
    e.ref.grupo.visible = comGrade;
    const tela = renderer.domElement;
    const W = tela.clientWidth, H = tela.clientHeight;
    for (const { elemento, posicao, tipo } of e.marcas) {
      const p = posicao.clone().project(camera);
      const fora = Math.abs(p.x) > 1 || Math.abs(p.y) > 1;
      elemento.hidden = !comGrade || Math.abs(p.z) > 1 || (tipo !== 'nome' && fora);
      elemento.style.left = tela.offsetLeft + Math.max(10, Math.min(W - 10, (p.x + 1) * W / 2)) + 'px';
      elemento.style.top = tela.offsetTop + Math.max(10, Math.min(H - 10, (1 - p.y) * H / 2)) + 'px';
    }
  }

  raiz.createLocalRenderer = function (opcoes) {
    const renderer = original.apply(this, arguments);
    const render = renderer.render.bind(renderer);
    let estado = null;
    renderer.render = function (cena, camera) {
      const host = renderer.domElement.parentElement;
      if (host && host.id === 'canvas-container') {
        try {
          if (!estado || estado.cena !== cena) estado = iniciar(renderer, cena, host);
          aCadaQuadro(estado, renderer, camera);
        } catch (erro) { /* o tema nunca impede o desenho original */ }
      }
      return render(cena, camera);
    };
    return renderer;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

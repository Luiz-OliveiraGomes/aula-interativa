/*
 * Fluxo em superfícies: setas do campo que acompanham o zoom (pedido do professor, 19/12/2026).
 * Carregado só por index.html, depois de js/fluxo-parametrico.js e do script dos modos de entrada.
 * O index-original.html continua com as setas fixas.
 *
 * - O comprimento das setas segue a distância da câmera: ao aproximar, elas encolhem no espaço e
 *   mantêm o mesmo tamanho na tela, enquanto a superfície cresce. Ao afastar, crescem até um teto
 *   proporcional ao tamanho da superfície, para nunca ficarem maiores que ela.
 * - A superfície paramétrica é refeita com malha mais fina e com a grade mais densa.
 * - "Tamanho das setas" (ao lado de "Mostrar Campo Vetorial") multiplica o comprimento automático.
 */
(function () {
  'use strict';
  if (!window.THREE || typeof window.render !== 'function') return;

  var POR_DISTANCIA = 0.075; // comprimento da seta / distância da câmera ao alvo
  var MINIMO = 0.03;         // em frações do tamanho da superfície
  var MAXIMO = 0.42;
  var SEGMENTOS = 128;       // a página original usa 64
  var REPETICAO = 40;        // grade da textura; a original usa 32

  var fator = 1;
  var cacheChave = '', cacheTamanho = 1;
  var ultimo = { L: 0, ids: '' };

  function ehSetas(o) { return o instanceof THREE.ArrowHelper; }
  function ehSuperficie(o) {
    var pos = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    return o.isMesh && o.visible && !o.userData.aulaTema && pos && pos.count > 60 &&
      !/Cylinder|Cone/.test(o.geometry.type || '') && !(o.parent && ehSetas(o.parent));
  }

  // Meia maior dimensão da caixa das superfícies na cena (com cache pela geometria).
  function tamanhoSuperficie(cena) {
    var lista = cena.children.filter(ehSuperficie);
    var chave = lista.map(function (o) { return o.geometry.uuid; }).join();
    if (chave === cacheChave) return cacheTamanho;
    var caixa = new THREE.Box3();
    lista.forEach(function (o) { caixa.expandByObject(o); });
    if (caixa.isEmpty()) return cacheTamanho;
    var meia = caixa.getSize(new THREE.Vector3()).multiplyScalar(0.5);
    cacheChave = chave;
    cacheTamanho = Math.max(0.05, meia.x, meia.y, meia.z);
    ultimo.L = 0;
    return cacheTamanho;
  }

  function ajustarSetas() {
    if (typeof scene === 'undefined' || typeof camera === 'undefined' || typeof controls === 'undefined') return;
    var setas = scene.children.filter(ehSetas);
    if (!setas.length) return;
    var R = tamanhoSuperficie(scene);
    var d = camera.position.distanceTo(controls.target);
    var L = Math.min(MAXIMO * R, Math.max(MINIMO * R, POR_DISTANCIA * d)) * fator;
    var ids = setas.length + ':' + setas[0].id;
    if (ids === ultimo.ids && Math.abs(L - ultimo.L) <= 0.004 * L) return;
    ultimo = { L: L, ids: ids };
    setas.forEach(function (s) { s.setLength(L, 0.28 * L, 0.12 * L); });
  }

  // O laço da página chama render() pelo nome global: o ajuste entra antes de cada quadro.
  var renderOriginal = window.render;
  window.render = function () {
    try { ajustarSetas(); } catch (e) { /* nunca impede o desenho */ }
    return renderOriginal.apply(this, arguments);
  };

  // Superfície paramétrica com malha mais fina e grade mais densa.
  var criarOriginal = window.createGraph;
  if (typeof criarOriginal === 'function') {
    window.createGraph = function () {
      var r = criarOriginal.apply(this, arguments);
      try {
        if (typeof graphMesh !== 'undefined' && graphMesh) {
          var fino = new THREE.ParametricBufferGeometry(function (u0, v0) {
            var u = uRange * u0 + uMin, v = vRange * v0 + vMin;
            return new THREE.Vector3(xFunc(u, v), yFunc(u, v), zFunc(u, v));
          }, SEGMENTOS, SEGMENTOS);
          graphMesh.geometry.dispose();
          graphMesh.geometry = fino;
          var estilo = graphMesh.userData.estiloOriginal;
          var mapa = (estilo && estilo.map) || graphMesh.material.map;
          if (mapa) mapa.repeat.set(REPETICAO, REPETICAO);
        }
      } catch (e) { /* fica a malha da página */ }
      return r;
    };
  }

  // Controle "Tamanho das setas".
  var caixa = document.getElementById('showField');
  var alvo = caixa && caixa.closest('.checkbox');
  if (alvo) {
    var rotulo = document.createElement('label');
    rotulo.className = 'setas-zoom-controle';
    rotulo.style.cssText = 'display:flex;align-items:center;gap:8px;font-weight:600;font-size:13.5px;margin:6px 0 0';
    rotulo.innerHTML = 'Tamanho das setas <input type="range" min="0.4" max="2.5" step="0.1" value="1" aria-describedby="setas-zoom-ajuda" style="flex:1;min-width:90px">';
    var ajuda = document.createElement('p');
    ajuda.id = 'setas-zoom-ajuda';
    ajuda.style.cssText = 'font-size:12px;margin:2px 0 0;opacity:.8';
    ajuda.textContent = 'As setas acompanham o zoom e nunca passam do tamanho da superfície.';
    alvo.after(rotulo, ajuda);
    rotulo.querySelector('input').addEventListener('input', function (ev) {
      fator = Number(ev.target.value) || 1;
      ultimo.L = 0;
    });
  }

  // Refaz o gráfico atual já com a malha nova.
  if (typeof window.processPage === 'function') {
    try { window.processPage(); } catch (e) { /* a página mostra o erro no próprio painel */ }
  }

  window.AulaSetasZoom = { ajustar: ajustarSetas, fator: function () { return fator; } };
})();

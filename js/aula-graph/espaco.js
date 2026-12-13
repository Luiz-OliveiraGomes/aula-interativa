/*
 * AulaGraph 3D, a partir de superficie3d.js do Apêndice A.
 * As funções de amostragem e os construtores Three.js funcionam sem WebGL.
 */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) {
    module.exports = fabrica(require('./expr.js'), require('./curvas-nivel.js'), require('./malha-implicita.js'));
  } else {
    const graph = (raiz.AulaGraph ??= {});
    raiz.AulaEspaco = graph.espaco = fabrica(graph.expr, graph.curvasNivel, graph.malhaImplicita);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (AulaExpr, AulaCurvasNivel, MarchingCubes) {
  'use strict';

  const EIXOS = [
    { nome: 'x', direcao: [1, 0, 0], cor: 0xb9384a },
    { nome: 'y', direcao: [0, 1, 0], cor: 0x16855b },
    { nome: 'z', direcao: [0, 0, 1], cor: 0x235ac0 }
  ];
  const PALETA = [[.27, 0, .33], [.23, .32, .55], [.13, .57, .55], [.37, .79, .38], [.99, .91, .14]];

  function intervalo(limites) {
    if (limites?.length !== 2 || !limites.every(Number.isFinite) || limites[0] >= limites[1] ||
        !Number.isFinite(limites[1] - limites[0])) throw new Error('Informe um intervalo finito e crescente.');
  }

  function divisoes(n, minimo, maximo) {
    if (!Number.isInteger(n) || n < minimo || n > maximo) {
      throw new Error('Use entre ' + minimo + ' e ' + maximo + ' divisões.');
    }
  }

  function pontoFinito(p) {
    return p?.length === 3 && p.every(v => Number.isFinite(v) && Number.isFinite(Math.fround(v)));
  }

  // Mapa aproximado de viridis, de roxo a amarelo.
  function mapaDeCor(t) {
    const k = Math.max(0, Math.min(1, t)) * (PALETA.length - 1);
    const i = Math.min(Math.floor(k), PALETA.length - 2);
    return PALETA[i].map((v, j) => v + (k - i) * (PALETA[i + 1][j] - v));
  }

  function malhaParametrica(r, u, v, nu = 60, nv = 60) {
    intervalo(u);
    intervalo(v);
    // Mantém os índices abaixo de 65.536 para WebGL 1 do r88.
    divisoes(nu, 1, 254);
    divisoes(nv, 1, 254);
    const largura = nu + 1;
    const total = largura * (nv + 1);
    const posicoes = new Float32Array(total * 3);
    const validos = new Uint8Array(total);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let j = 0; j <= nv; j++) {
      const b = v[0] + (v[1] - v[0]) * j / nv;
      for (let i = 0; i <= nu; i++) {
        const a = u[0] + (u[1] - u[0]) * i / nu;
        const p = r(a, b);
        const k = j * largura + i;
        if (!pontoFinito(p)) continue;
        posicoes.set(p, 3 * k);
        validos[k] = 1;
        for (let eixo = 0; eixo < 3; eixo++) {
          min[eixo] = Math.min(min[eixo], p[eixo]);
          max[eixo] = Math.max(max[eixo], p[eixo]);
        }
      }
    }

    const indices = [];
    for (let j = 0; j < nv; j++) {
      for (let i = 0; i < nu; i++) {
        const a = j * largura + i;
        const b = a + 1;
        const c = a + largura;
        const d = c + 1;
        if (validos[a] && validos[b] && validos[d]) indices.push(a, b, d);
        if (validos[a] && validos[d] && validos[c]) indices.push(a, d, c);
      }
    }

    const zmin = min[2];
    const zmax = max[2];
    const cores = new Float32Array(posicoes.length);
    for (let k = 0; k < total; k++) {
      if (!validos[k]) continue;
      const nivel = zmax > zmin ? (posicoes[3 * k + 2] - zmin) / (zmax - zmin) : 0.5;
      cores.set(mapaDeCor(nivel), 3 * k);
    }
    return { posicoes, indices, cores, zmin, zmax, min, max, nu, nv, validos };
  }

  // Linhas da grade (u, v) da malha, como num papel quadriculado: sem as diagonais dos triângulos.
  function linhasDeGrade(m, alvo = 10) {
    const pos = [];
    const largura = m.nu + 1;
    const passoU = Math.max(1, Math.round(m.nu / alvo));
    const passoV = Math.max(1, Math.round(m.nv / alvo));
    const empurrar = (a, b) => {
      if (!m.validos[a] || !m.validos[b]) return;
      pos.push(m.posicoes[3 * a], m.posicoes[3 * a + 1], m.posicoes[3 * a + 2],
        m.posicoes[3 * b], m.posicoes[3 * b + 1], m.posicoes[3 * b + 2]);
    };
    for (let j = 0; j <= m.nv; j++) {
      if (j % passoV && j !== m.nv) continue;
      for (let i = 0; i < m.nu; i++) empurrar(j * largura + i, j * largura + i + 1);
    }
    for (let i = 0; i <= m.nu; i++) {
      if (i % passoU && i !== m.nu) continue;
      for (let j = 0; j < m.nv; j++) empurrar(j * largura + i, (j + 1) * largura + i);
    }
    return pos;
  }

  function malhaGrafico(f, x, y, n = 60) {
    return malhaParametrica((a, b) => [a, b, f(a, b)], x, y, n, n);
  }

  function geometria(THREE, posicoes, cores) {
    const geo = new THREE.BufferGeometry();
    geo.addAttribute('position', new THREE.BufferAttribute(new Float32Array(posicoes), 3));
    if (cores) geo.addAttribute('color', new THREE.BufferAttribute(new Float32Array(cores), 3));
    return geo;
  }

  function paraThree(THREE, m, opcoes = {}) {
    const geo = geometria(THREE, m.posicoes, m.cores);
    geo.setIndex(m.indices);
    geo.computeVertexNormals();
    const opacidade = opcoes.opacidade ?? 1;
    const material = new THREE.MeshPhongMaterial({
      vertexColors: opcoes.cor == null ? THREE.VertexColors : THREE.NoColors,
      color: opcoes.cor ?? 0xffffff, side: THREE.DoubleSide, shininess: 30,
      transparent: opacidade < 1, opacity: opacidade, depthWrite: opacidade >= 1,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1
    });
    const grupo = new THREE.Group();
    grupo.add(new THREE.Mesh(geo, material));
    if (opcoes.malha !== false && m.indices.length) {
      const material = new THREE.LineBasicMaterial({ color: opcoes.corMalha ?? 0x1d2b3a, transparent: true,
        opacity: opcoes.opacidadeMalha ?? Math.min(.42, .16 + .3 * opacidade) });
      grupo.add(m.validos
        ? new THREE.LineSegments(geometria(THREE, linhasDeGrade(m, opcoes.linhasMalha)), material)
        : new THREE.LineSegments(new THREE.WireframeGeometry(geo), material));
    }
    return grupo;
  }

  // Cilindro fino entre dois pontos: dá espessura visível a eixos e setas (no WebGL a linha tem 1 px).
  function cilindro(THREE, a, b, raio, material) {
    const inicio = new THREE.Vector3(...a);
    const direcao = new THREE.Vector3(...b).sub(inicio);
    const comprimento = direcao.length();
    const tubo = new THREE.Mesh(new THREE.CylinderBufferGeometry(raio, raio, comprimento || 1e-9, 10, 1), material);
    if (comprimento) tubo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direcao.clone().normalize());
    tubo.position.copy(inicio).addScaledVector(direcao, .5);
    return tubo;
  }

  function setaGrossa(THREE, origem, componentes, cor = 0xdc2626, raio = .02) {
    if (!pontoFinito(origem) || !pontoFinito(componentes)) throw new Error('Informe três coordenadas finitas.');
    const grupo = new THREE.Group();
    const material = new THREE.MeshBasicMaterial({ color: cor });
    const dir = new THREE.Vector3(...componentes);
    const comprimento = dir.length();
    if (!comprimento) return grupo;
    dir.normalize();
    const ponta = Math.min(comprimento * .45, raio * 9);
    const fim = new THREE.Vector3(...origem).addScaledVector(dir, comprimento - ponta);
    grupo.add(cilindro(THREE, origem, fim.toArray(), raio, material));
    const cone = new THREE.Mesh(new THREE.ConeBufferGeometry(raio * 3, ponta, 14), material);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    cone.position.copy(fim).addScaledVector(dir, ponta / 2);
    grupo.add(cone);
    return grupo;
  }

  // Passo "redondo" para as marcas dos eixos: 0,5, 1, 2, 5, 10...
  function passoDasMarcas(alcance, quantas = 3) {
    const bruto = alcance / quantas;
    const potencia = 10 ** Math.floor(Math.log10(bruto));
    const r = bruto / potencia;
    return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * potencia;
  }

  function textoMarca(valor) {
    const arredondado = Math.round(valor * 1e6) / 1e6;
    return String(arredondado).replace('.', ',').replace('-', '−');
  }

  // Linhas espaçadas no plano xy preservam a referência sem cobrir o desenho.
  function gradeDoPiso(THREE, centro, raio, passoMarcas, fundo) {
    const passo = Math.max(passoMarcas, passoDasMarcas(raio, 8));
    const posicoes = [];
    const cores = [];
    const papel = new THREE.Color(fundo ?? 0xf5f8fb);
    const linha = new THREE.Color(0xa6b6c8);
    const cor = new THREE.Color();
    const segmentos = 12;

    for (const [eixo, origem] of centro.entries()) {
      const primeiro = Math.ceil((origem - raio) / passo);
      const ultimo = Math.floor((origem + raio) / passo);
      for (let k = primeiro; k <= ultimo; k++) {
        if (k === 0) continue; // Os eixos x e y já estão desenhados.
        const fixo = k * passo - origem;
        const alcance = Math.sqrt(Math.max(0, raio * raio - fixo * fixo));
        if (alcance === 0) continue;
        for (let i = 0; i < segmentos; i++) {
          for (const extremo of [i, i + 1]) {
            const livre = alcance * (2 * extremo / segmentos - 1);
            const distancia = Math.hypot(fixo, livre) / raio;
            const contraste = Math.max(0, Math.min(1, (1 - distancia) / .32));
            posicoes.push(...(eixo === 0 ? [fixo, livre, 0] : [livre, fixo, 0]));
            cores.push(...cor.copy(papel).lerp(linha, contraste * .62).toArray());
          }
        }
      }
    }
    // A cor já é suavizada contra o fundo. Assim a grade pode ser desenhada antes dos objetos opacos.
    const material = new THREE.LineBasicMaterial({ vertexColors: THREE.VertexColors, depthWrite: false });
    const grade = new THREE.LineSegments(geometria(THREE, posicoes, cores), material);
    grade.position.set(centro[0], centro[1], 0);
    grade.renderOrder = -10;
    grade.name = 'piso';
    return grade;
  }

  // Referencial didático: piso xy, eixos com espessura que atravessam a origem e marcas numeradas.
  function referencial(THREE, _doc, tamanho, centro = [0, 0, 0], opcoes = {}) {
    const grupo = new THREE.Group();
    const rotulos = [];
    const passo = opcoes.passo ?? passoDasMarcas(tamanho);
    const raio = tamanho * .0075;
    const faixas = EIXOS.map((_e, i) => {
      const c = centro[i] ?? 0;
      return [Math.min(-.45 * tamanho, c - tamanho), Math.max(.45 * tamanho, c + tamanho)];
    });
    if (opcoes.piso !== false) {
      let metade = 1.4 * Math.max(faixas[0][1] - faixas[0][0], faixas[1][1] - faixas[1][0]) / 2;
      const meio = [(faixas[0][0] + faixas[0][1]) / 2, (faixas[1][0] + faixas[1][1]) / 2];
      // pisoCobre: [[xmin, xmax], [ymin, ymax]] da figura. O piso passa da sombra da figura com folga,
      // para não ficar escondido sob superfícies largas (um cilindro visto de cima, por exemplo).
      const cobre = opcoes.pisoCobre;
      if (cobre && cobre.flat().every(Number.isFinite)) {
        const alcance = Math.max(...cobre[0].map(v => Math.abs(v - meio[0])), ...cobre[1].map(v => Math.abs(v - meio[1])));
        metade = Math.max(metade, 1.55 * alcance);
      }
      grupo.add(gradeDoPiso(THREE, meio, metade, passo, opcoes.fundo));
    }
    EIXOS.forEach(({ nome, direcao, cor }, i) => {
      const [lo, hi] = faixas[i];
      const ponto = t => direcao.map(d => d * t);
      const material = new THREE.MeshBasicMaterial({ color: cor });
      const ponta = raio * 9;
      if (i === 2) {
        // Parte negativa de z tracejada, como abaixo do plano xy.
        const traco = tamanho * .045;
        for (let t = lo; t < 0; t += 2 * traco) grupo.add(cilindro(THREE, ponto(t), ponto(Math.min(0, t + traco)), raio * .8, material));
        grupo.add(cilindro(THREE, ponto(0), ponto(hi - ponta), raio, material));
      } else {
        grupo.add(cilindro(THREE, ponto(lo), ponto(hi - ponta), raio, material));
      }
      const cone = new THREE.Mesh(new THREE.ConeBufferGeometry(raio * 3, ponta, 14), material);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...direcao));
      cone.position.set(...ponto(hi - ponta / 2));
      grupo.add(cone);
      rotulos.push({ texto: nome, cor, posicao: new THREE.Vector3(...ponto(hi + ponta * .6)), tipo: 'nome' });
      if (opcoes.marcas === false) return;
      const marca = new THREE.SphereBufferGeometry(raio * 1.9, 10, 8);
      for (let k = Math.ceil(lo / passo); k * passo <= hi - 1.6 * ponta; k++) {
        if (k === 0) continue;
        const t = k * passo;
        const bolinha = new THREE.Mesh(marca, material);
        bolinha.position.set(...ponto(t));
        grupo.add(bolinha);
        rotulos.push({ texto: textoMarca(t), cor, posicao: bolinha.position.clone(), tipo: nome });
      }
    });
    return { grupo, rotulos, passo };
  }

  function curvasProjetadas(THREE, f, x, y, z0, quantos = 10) {
    const niveis = AulaCurvasNivel.calcular(f, { x, y, n: 60, quantos });
    const pos = [];
    const cores = [];
    for (const [i, nivel] of niveis.entries()) {
      const rgb = mapaDeCor(niveis.length > 1 ? i / (niveis.length - 1) : 0.5);
      for (const [a, b] of nivel.segmentos) {
        pos.push(...a, z0, ...b, z0);
        cores.push(...rgb, ...rgb);
      }
    }
    return new THREE.LineSegments(geometria(THREE, pos, cores),
      new THREE.LineBasicMaterial({ vertexColors: THREE.VertexColors }));
  }

  function vetor(THREE, origem, componentes, cor = 0xdc2626) {
    if (!pontoFinito(origem) || !pontoFinito(componentes)) throw new Error('Informe três coordenadas finitas.');
    const dir = new THREE.Vector3(...componentes);
    const comprimento = dir.length();
    const seta = new THREE.ArrowHelper(
      comprimento ? dir.normalize() : new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(...origem), comprimento, cor, 0.18 * comprimento, 0.11 * comprimento
    );
    seta.visible = comprimento > 0;
    return seta;
  }

  function eixos(THREE, tamanho) {
    const grupo = new THREE.Group();
    for (const { direcao, cor } of EIXOS) {
      const seta = vetor(THREE, [0, 0, 0], direcao.map(v => v * tamanho), cor);
      seta.setLength(tamanho, 0.06 * tamanho, 0.04 * tamanho);
      grupo.add(seta);
    }
    return grupo;
  }

  function componentes(funcoes, variaveis) {
    if (typeof funcoes === 'function') return funcoes;
    if (!Array.isArray(funcoes) || funcoes.length !== 3) throw new Error('Informe três expressões de coordenadas.');
    const partes = funcoes.map(f => typeof f === 'function' ? f : AulaExpr.compilar(f, variaveis));
    return (...valores) => partes.map(f => f(...valores));
  }

  function curva(THREE, expressoes, t, opcoes = {}) {
    intervalo(t);
    const n = opcoes.n ?? 250;
    divisoes(n, 2, 5000);
    const r = componentes(expressoes, ['t']);
    const pos = [];
    let anterior = null;
    for (let i = 0; i <= n; i++) {
      const p = r(t[0] + (t[1] - t[0]) * i / n);
      if (!pontoFinito(p)) {
        anterior = null;
        continue;
      }
      if (anterior) pos.push(...anterior, ...p);
      anterior = p;
    }
    return new THREE.LineSegments(geometria(THREE, pos),
      new THREE.LineBasicMaterial({ color: opcoes.cor ?? 0xc0266b }));
  }

  function plano(THREE, origem, u, v, opcoes = {}) {
    if (![origem, u, v].every(pontoFinito)) throw new Error('Informe a origem e duas direções finitas.');
    const a = new THREE.Vector3(...u);
    const b = new THREE.Vector3(...v);
    if (a.clone().cross(b).length() <= a.length() * b.length() * 1e-10) {
      throw new Error('As direções do plano precisam ser independentes.');
    }
    const grade = malhaParametrica((s, t) => origem.map((p, i) => p + s * u[i] + t * v[i]),
      opcoes.u ?? [-1, 1], opcoes.v ?? [-1, 1], opcoes.nu ?? 8, opcoes.nv ?? 8);
    return paraThree(THREE, grade, { cor: 0x5b76b9, opacidade: .45, ...opcoes });
  }

  function marcador(THREE, posicao, opcoes = {}) {
    if (!pontoFinito(posicao)) throw new Error('Informe três coordenadas finitas.');
    const raio = opcoes.raio ?? 0.045;
    if (!Number.isFinite(raio) || raio <= 0) throw new Error('Informe um raio positivo.');
    const ponto = new THREE.Mesh(new THREE.SphereBufferGeometry(raio, 16, 12),
      new THREE.MeshBasicMaterial({ color: opcoes.cor ?? 0x212b47 }));
    ponto.position.set(...posicao);
    return ponto;
  }

  function compilarEscalar(expressao, variaveis) {
    return typeof expressao === 'function' ? expressao : AulaExpr.compilar(expressao, variaveis);
  }

  // Ax² + By² + Cz² + Dxy + Exz + Fyz + Gx + Hy + Iz + J.
  function quadrica(coeficientes) {
    if (coeficientes?.length !== 10 || !coeficientes.every(Number.isFinite)) {
      throw new Error('Informe os dez coeficientes da quádrica.');
    }
    const [A, B, C, D, E, F, G, H, I, J] = coeficientes;
    return (x, y, z) => x * (A * x + D * y + E * z + G) + y * (B * y + F * z + H) + z * (C * z + I) + J;
  }

  function malhaImplicita(expressao, o) {
    if (!MarchingCubes) throw new Error('Carregue malha-implicita.js para construir superfícies implícitas.');
    const f = compilarEscalar(expressao, ['x', 'y', 'z']);
    const malha = MarchingCubes.montar(f, o, o.n, o.nivel);
    const cores = new Float32Array(malha.posicoes.length);
    const altura = malha.zmax - malha.zmin;
    for (let i = 0; i < cores.length; i += 3) {
      const t = altura > 0 ? (malha.posicoes[i + 2] - malha.zmin) / altura : .5;
      cores.set(mapaDeCor(t), i);
    }
    return { ...malha, cores };
  }

  function secaoImplicita(THREE, expressao, origem, u, v, opcoes = {}) {
    if (![origem, u, v].every(pontoFinito)) throw new Error('Informe a origem e duas direções finitas.');
    if (!new THREE.Vector3(...u).cross(new THREE.Vector3(...v)).length()) {
      throw new Error('As direções do plano precisam ser independentes.');
    }
    const f = compilarEscalar(expressao, ['x', 'y', 'z']);
    const ponto = (s, t) => origem.map((p, i) => p + s * u[i] + t * v[i]);
    const [contorno] = AulaCurvasNivel.calcular((s, t) => f(...ponto(s, t)), {
      x: opcoes.u ?? [-2, 2], y: opcoes.v ?? [-2, 2], n: opcoes.n ?? 90, niveis: [opcoes.nivel ?? 0]
    });
    const pos = [];
    for (const [a, b] of contorno.segmentos) pos.push(...ponto(...a), ...ponto(...b));
    const sobrepor = opcoes.sobrepor === true;
    const linha = new THREE.LineSegments(geometria(THREE, pos), new THREE.LineBasicMaterial({
      color: opcoes.cor ?? 0xc2550b, depthTest: !sobrepor, depthWrite: !sobrepor,
      transparent: sobrepor, linewidth: sobrepor ? 2 : 1
    }));
    linha.renderOrder = sobrepor ? 10 : 0;
    return linha;
  }

  function solidoRevolucao(THREE, externo, limites, opcoes = {}) {
    intervalo(limites);
    const eixo = opcoes.eixo ?? 'x';
    if (!['x', 'y', 'z'].includes(eixo)) throw new Error('Escolha o eixo x, y ou z.');
    const montarRaio = valor => compilarEscalar(valor, [eixo]);
    const outer = montarRaio(externo);
    const inner = opcoes.interno == null ? () => 0 : montarRaio(opcoes.interno);
    const n = opcoes.n ?? 32;
    const giros = opcoes.giros ?? 40;
    divisoes(n, 2, 120);
    divisoes(giros, 3, 160);
    const [a, b] = limites;
    const passo = (b - a) / (4 * n);
    const raios = t => {
      const R = outer(t), r = inner(t);
      if (![R, r].every(Number.isFinite) || r < 0 || R < r) {
        throw new Error('Use raios finitos com 0 ≤ raio interno ≤ raio externo em todo o intervalo.');
      }
      return [R, r];
    };
    let volume = 0;
    let temInterior = false;
    for (let i = 0; i <= 4 * n; i++) {
      const [R, r] = raios(i === 4 * n ? b : a + i * passo);
      const fator = i === 0 || i === 4 * n ? 1 : i % 2 ? 4 : 2;
      volume += fator * (R * R - r * r);
      if (r > 0) temInterior = true;
    }
    volume *= Math.PI * passo / 3;
    if (!Number.isFinite(volume)) throw new Error('O volume excede a faixa numérica.');
    const circular = (t, raio, angulo) => {
      const p = raio * Math.cos(angulo), q = raio * Math.sin(angulo);
      if (eixo === 'x') return [t, p, q];
      if (eixo === 'y') return [q, t, p];
      return [p, q, t];
    };
    const volta = [0, 2 * Math.PI];
    const grupo = new THREE.Group();
    const estilo = { malha: false, ...opcoes };
    const casca = (r, sentido) => malhaParametrica((t, ang) => circular(t, r(t), sentido * ang), limites, volta, n, giros);
    grupo.add(paraThree(THREE, casca(outer, -1), estilo));
    if (temInterior) grupo.add(paraThree(THREE, casca(inner, 1), estilo));
    for (const [t, sentido] of [[a, -1], [b, 1]]) {
      const [R, r] = raios(t);
      if (R === r) continue;
      const tampa = malhaParametrica((raio, ang) => circular(t, raio, sentido * ang), [r, R], volta, 1, giros);
      grupo.add(paraThree(THREE, tampa, estilo));
    }
    return { grupo, volume };
  }

  function particaoRiemann3d(expressao, x, y, opcoes = {}) {
    intervalo(x);
    intervalo(y);
    const f = compilarEscalar(expressao, ['x', 'y']);
    const n = opcoes.n ?? 8;
    const m = opcoes.m ?? n;
    const regras = opcoes.regras ?? ['menor-vertice', 'maior-vertice'];
    const aceitas = ['meio', 'canto-inferior', 'canto-superior', 'menor-vertice', 'maior-vertice'];
    divisoes(n, 1, 26);
    divisoes(m, 1, 26);
    if (!regras.length || new Set(regras).size !== regras.length || !regras.every(regra => aceitas.includes(regra))) {
      throw new Error('Escolha regras de amostragem válidas.');
    }
    const dx = (x[1] - x[0]) / n, dy = (y[1] - y[0]) / m;
    const area = dx * dy;
    if (!(area > 0) || !Number.isFinite(area)) throw new Error('A área da base está fora da faixa numérica.');
    const somas = Object.fromEntries(regras.map(regra => [regra, 0]));
    const celulas = [];
    const ponto = (faixa, i, total) => i === total ? faixa[1] : faixa[0] + (faixa[1] - faixa[0]) * i / total;
    function avaliar(px, py) {
      const h = f(px, py);
      if (!Number.isFinite(Math.fround(h))) throw new Error('A função tem valor inválido em um dos pontos da partição.');
      return h;
    }
    const vertices = new Map();
    function vertice(i, j) {
      const chave = j * (n + 1) + i;
      if (!vertices.has(chave)) vertices.set(chave, avaliar(ponto(x, i, n), ponto(y, j, m)));
      return vertices.get(chave);
    }
    const medir = Object.fromEntries(regras.map(regra => {
      if (regra === 'meio') return [regra, (_i, _j, cx, cy) => avaliar(cx, cy)];
      if (regra === 'canto-inferior') return [regra, vertice];
      if (regra === 'canto-superior') return [regra, (i, j) => vertice(i + 1, j + 1)];
      const extremo = regra === 'menor-vertice' ? Math.min : Math.max;
      return [regra, (i, j) => extremo(vertice(i, j), vertice(i + 1, j), vertice(i, j + 1), vertice(i + 1, j + 1))];
    }));
    for (let j = 0; j < m; j++) {
      for (let i = 0; i < n; i++) {
        const cx = x[0] + (i + .5) * dx;
        const cy = y[0] + (j + .5) * dy;
        const alturas = {};
        for (const regra of regras) {
          alturas[regra] = medir[regra](i, j, cx, cy);
          somas[regra] += alturas[regra] * area;
        }
        celulas.push({ cx, cy, alturas });
      }
    }
    if (!Object.values(somas).every(Number.isFinite)) throw new Error('A soma excede a faixa numérica.');
    return { celulas, somas, dx, dy, n, m };
  }

  function prismasRiemann3d(THREE, particao, regra, opcoes = {}) {
    if (!Object.hasOwn(particao.somas, regra)) throw new Error('A regra escolhida não foi calculada.');
    const grupo = new THREE.Group();
    for (const { cx, cy, alturas } of particao.celulas) {
      const altura = alturas[regra];
      if (altura === 0) continue;
      const material = new THREE.MeshPhongMaterial({
        color: altura > 0 ? (opcoes.cor ?? 0x167f89) : (opcoes.corNegativa ?? 0xb24d5b), flatShading: true
      });
      const prisma = new THREE.Mesh(new THREE.BoxBufferGeometry(.95 * particao.dx, .95 * particao.dy, Math.abs(altura)), material);
      prisma.position.set(cx, cy, altura / 2);
      grupo.add(prisma);
    }
    return grupo;
  }

  function riemann3d(THREE, expressao, x, y, opcoes = {}) {
    const regra = opcoes.regra ?? 'meio';
    const particao = particaoRiemann3d(expressao, x, y, { ...opcoes, regras: [regra] });
    return { grupo: prismasRiemann3d(THREE, particao, regra, opcoes), soma: particao.somas[regra] };
  }

  function projetarRaio(THREE, raycaster, suporte, planoArraste) {
    if (suporte) {
      const raiz = Array.isArray(suporte) ? suporte : [suporte];
      const malhas = [];
      for (const objeto of raiz) objeto.traverseVisible(filho => { if (filho.isMesh) malhas.push(filho); });
      return raycaster.intersectObjects(malhas, false)[0]?.point ?? null;
    }
    return planoArraste ? raycaster.ray.intersectPlane(planoArraste, new THREE.Vector3()) : null;
  }

  function superficie(conteiner, THREE, expressao, opcoes = {}) {
    const x = opcoes.x ?? [-2, 2];
    const y = opcoes.y ?? [-2, 2];
    intervalo(x);
    intervalo(y);
    const f = expressao == null ? null
      : typeof expressao === 'function' ? expressao : AulaExpr.compilar(expressao, ['x', 'y']);
    const malha = f && malhaGrafico(f, x, y, opcoes.n);
    if (malha && !malha.indices.length) throw new Error('A superfície não tem uma região finita para desenhar.');
    const largura = Math.max(x[1] - x[0], y[1] - y[0], malha ? malha.zmax - malha.zmin : 0);
    const tamanhoEixos = opcoes.tamanhoEixos ?? .7 * largura;
    const raioInicial = opcoes.distancia ?? 1.95 * largura;
    const centro = opcoes.alvo ?? [(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, malha ? (malha.zmin + malha.zmax) / 2 : 0];
    const alvo = new THREE.Vector3(...centro);
    const doc = conteiner.ownerDocument;
    const ambiente = doc.defaultView;
    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, raioInicial / 200, raioInicial * 100);
    camera.up.set(0, 0, 1);
    const renderer = opcoes.criarRenderer?.(THREE) ?? new THREE.WebGLRenderer({ antialias: true });
    const canvas = renderer.domElement;
    renderer.setPixelRatio?.(Math.min(2, ambiente.devicePixelRatio || 1));
    renderer.setClearColor(opcoes.fundo ?? 0xf5f8fb);
    canvas.classList.add('aulagraph-espaco-canvas');
    canvas.tabIndex = 0;
    canvas.dataset.aulaKeyboardPlot = '3d';
    canvas.dataset.renderizador = renderer instanceof THREE.WebGLRenderer ? 'webgl' : 'canvas';
    canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;cursor:grab';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', opcoes.rotulo ?? 'Gráfico tridimensional interativo');
    conteiner.append(canvas);

    cena.add(new THREE.AmbientLight(0xffffff, .7));
    const luz = new THREE.DirectionalLight(0xffffff, .65);
    luz.position.set(4, -5, 8);
    cena.add(luz);
    const superficieInicial = malha ? paraThree(THREE, malha, opcoes) : null;
    if (superficieInicial) cena.add(superficieInicial);
    const projecao = f && opcoes.curvasNivel
      ? curvasProjetadas(THREE, f, x, y, malha.zmin - .09 * largura, opcoes.quantosNiveis) : null;
    if (projecao) cena.add(projecao);
    const ref = opcoes.eixos === false ? null : referencial(THREE, doc, tamanhoEixos, centro, {
      piso: opcoes.piso, marcas: opcoes.marcas, passo: opcoes.passoMarcas,
      pisoCobre: opcoes.pisoCobre ?? [x, y], fundo: opcoes.fundo
    });
    const grupoEixos = ref?.grupo ?? null;
    if (grupoEixos) cena.add(grupoEixos);

    if (ambiente.getComputedStyle(conteiner).position === 'static') conteiner.style.position = 'relative';
    const deslocamentos = {
      nome: 'translate(-50%, -60%)', x: 'translate(-50%, 5px)', y: 'translate(-50%, 5px)',
      z: 'translate(9px, -50%)', origem: 'translate(-130%, 3px)'
    };
    const marcas = (ref?.rotulos ?? []).map(({ texto, cor, posicao, tipo }) => {
      const elemento = doc.createElement('span');
      elemento.textContent = texto;
      elemento.setAttribute('aria-hidden', 'true');
      elemento.className = tipo === 'nome' ? 'aulagraph-eixo-nome' : 'aulagraph-eixo-marca';
      elemento.style.cssText = tipo === 'nome'
        ? 'position:absolute;pointer-events:none;font:700 15px system-ui;font-style:italic;background:rgba(255,255,255,.85);border-radius:4px;padding:0 4px'
        : 'position:absolute;pointer-events:none;font:600 11px system-ui;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 2px #fff;white-space:nowrap';
      elemento.style.color = new THREE.Color(cor).multiplyScalar(tipo === 'nome' ? 1 : .8).getStyle();
      elemento.style.transform = deslocamentos[tipo] ?? deslocamentos.nome;
      conteiner.append(elemento);
      return { elemento, extremo: posicao, tipo };
    });

    const pontos = new Map();
    const raycaster = new THREE.Raycaster();
    function atualizarRaio(e) {
      const area = canvas.getBoundingClientRect();
      const tela = new THREE.Vector2(
        2 * (e.clientX - area.left) / area.width - 1,
        1 - 2 * (e.clientY - area.top) / area.height
      );
      camera.updateMatrixWorld();
      cena.updateMatrixWorld(true);
      raycaster.setFromCamera(tela, camera);
    }

    function alvoDoPonteiro() {
      const visiveis = [...pontos].filter(([objeto, dados]) => objeto.visible && dados.arrastavel)
        .map(([objeto]) => objeto);
      return raycaster.intersectObjects(visiveis, false)[0]?.object;
    }

    function rotuloPonto(texto, cor) {
      if (!texto) return null;
      const el = doc.createElement('span');
      el.textContent = texto;
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:absolute;pointer-events:none;font:700 14px system-ui;background:#fff;border-radius:4px;padding:1px 4px';
      el.style.color = new THREE.Color(cor).getStyle();
      conteiner.append(el);
      return el;
    }

    let teta = opcoes.azimute ?? -Math.PI / 4;
    let fi = opcoes.inclinacao ?? Math.PI / 3.1;
    let raio = raioInicial;
    let quadro = null;
    let ajuste = null;
    let ultimoTempo = null;
    let girando = false;
    let arraste = null;
    let ativo = true;
    let W = 0;
    let H = 0;
    const listeners = new AbortController();
    const eventos = { signal: listeners.signal };

    function desenhar(tempo) {
      quadro = null;
      if (!ativo) return;
      if (girando && ultimoTempo !== null && !arraste) teta += .32 * Math.min(.05, (tempo - ultimoTempo) / 1000);
      ultimoTempo = girando ? tempo : null;
      const horizontal = raio * Math.sin(fi);
      camera.position.set(alvo.x + horizontal * Math.cos(teta), alvo.y + horizontal * Math.sin(teta), alvo.z + raio * Math.cos(fi));
      camera.lookAt(alvo);
      renderer.render(cena, camera);
      for (const { elemento, extremo, tipo } of marcas) {
        const p = extremo.clone().project(camera);
        const fora = Math.abs(p.x) > 1 || Math.abs(p.y) > 1;
        elemento.hidden = Math.abs(p.z) > 1 || (tipo !== 'nome' && fora);
        elemento.style.left = Math.max(10, Math.min(W - 10, (p.x + 1) * W / 2)) + 'px';
        elemento.style.top = Math.max(10, Math.min(H - 10, (1 - p.y) * H / 2)) + 'px';
      }
      for (const [objeto, dados] of pontos) {
        const el = dados.rotulo;
        if (!el) continue;
        const p = objeto.position.clone().project(camera);
        el.hidden = !objeto.visible || Math.abs(p.x) > .99 || Math.abs(p.y) > .99 || Math.abs(p.z) > 1;
        el.style.left = (p.x + 1) * W / 2 + 10 + 'px';
        el.style.top = (1 - p.y) * H / 2 - 19 + 'px';
      }
      if (girando) atualizar();
    }

    function atualizar() {
      if (ativo && quadro === null) quadro = ambiente.requestAnimationFrame(desenhar);
    }

    function redimensionar() {
      const width = conteiner.clientWidth;
      const height = conteiner.clientHeight;
      if (!(width > 0 && height > 0)) return;
      if (width !== W || height !== H) {
        W = width;
        H = height;
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
      }
      atualizar();
    }

    function zoom(fator) {
      if (!(fator > 0) || !Number.isFinite(fator)) return;
      raio = Math.min(raioInicial * 8, Math.max(raioInicial / 8, raio / fator));
      atualizar();
    }

    function orbitar(dx, dy) {
      teta -= dx;
      fi = Math.max(.06, Math.min(Math.PI - .06, fi - dy));
      atualizar();
    }

    function restaurar() {
      teta = opcoes.azimute ?? -Math.PI / 4;
      fi = opcoes.inclinacao ?? Math.PI / 3.1;
      raio = raioInicial;
      atualizar();
    }

    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0 || arraste) return;
      atualizarRaio(e);
      const ponto = alvoDoPonteiro();
      arraste = { id: e.pointerId, x: e.clientX, y: e.clientY, ponto };
      if (ponto) {
        const config = pontos.get(ponto);
        if (!config.superficie) {
          const normal = config.normal ? new THREE.Vector3(...config.normal).normalize()
            : camera.getWorldDirection(new THREE.Vector3());
          arraste.plano = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, ponto.position);
          const clique = projetarRaio(THREE, raycaster, null, arraste.plano);
          arraste.offset = clique ? ponto.position.clone().sub(clique) : new THREE.Vector3();
        }
      }
      canvas.focus({ preventScroll: true });
      canvas.setPointerCapture?.(e.pointerId);
      canvas.style.cursor = 'grabbing';
    }, eventos);
    canvas.addEventListener('pointermove', e => {
      if (!arraste) {
        if (pontos.size) {
          atualizarRaio(e);
          canvas.style.cursor = alvoDoPonteiro() ? 'move' : 'grab';
        }
        return;
      }
      if (arraste.id !== e.pointerId) return;
      if (!arraste.ponto) {
        orbitar((e.clientX - arraste.x) * .009, (e.clientY - arraste.y) * .009);
        arraste.x = e.clientX;
        arraste.y = e.clientY;
        return;
      }
      const config = pontos.get(arraste.ponto);
      if (!config) return;
      atualizarRaio(e);
      const encontro = projetarRaio(THREE, raycaster, config.superficie, arraste.plano);
      if (!encontro) return;
      if (arraste.offset) encontro.add(arraste.offset);
      const bruto = encontro.toArray();
      const posicao = config.restringir ? config.restringir(bruto) : bruto;
      if (!pontoFinito(posicao)) return;
      arraste.ponto.position.set(...posicao);
      config.aoMover?.(posicao.slice(), arraste.ponto);
      atualizar();
    }, eventos);
    for (const nome of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      canvas.addEventListener(nome, e => {
        if (arraste?.id !== e.pointerId) return;
        const ponto = arraste.ponto;
        arraste = null;
        canvas.style.cursor = 'grab';
        if (ponto) pontos.get(ponto)?.aoSoltar?.(ponto.position.toArray(), ponto);
      }, eventos);
    }
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      if (e.deltaY && !arraste?.ponto) zoom(e.deltaY < 0 ? 1.14 : 1 / 1.14);
    }, { ...eventos, passive: false });
    canvas.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') orbitar(-.13, 0);
      else if (e.key === 'ArrowRight') orbitar(.13, 0);
      else if (e.key === 'ArrowUp') orbitar(0, .13);
      else if (e.key === 'ArrowDown') orbitar(0, -.13);
      else if (e.key === '+' || e.key === '=') zoom(1.25);
      else if (e.key === '-') zoom(.8);
      else if (e.key === '0') restaurar();
      else return;
      e.preventDefault();
    }, eventos);

    function adicionar(objeto) {
      cena.add(objeto);
      atualizar();
      return objeto;
    }

    function liberar(objeto) {
      objeto.traverse(filho => {
        // A r88 compartilha as duas geometrias de todos os ArrowHelper.
        if (!filho.parent?.isArrowHelper && filho.parent?.type !== 'ArrowHelper') filho.geometry?.dispose();
        filho.material?.dispose();
      });
    }

    const api = {
      cena, camera, renderer, superficieInicial, projecao, zoom, restaurar, atualizar,
      rotacao(ativa) { girando = Boolean(ativa); atualizar(); },
      mostrar(objeto, visivel) { objeto.visible = Boolean(visivel); atualizar(); },
      remover(objeto) {
        pontos.get(objeto)?.rotulo?.remove();
        pontos.delete(objeto);
        cena.remove(objeto);
        liberar(objeto);
        atualizar();
      },
      adicionarVetor(origem, v, cor) { return adicionar(vetor(THREE, origem, v, cor)); },
      adicionarSeta(origem, v, cor, raio = tamanhoEixos * .012) { return adicionar(setaGrossa(THREE, origem, v, cor, raio)); },
      adicionarParametrica(expressoes, u, v, o = {}) {
        const modelo = malhaParametrica(componentes(expressoes, ['u', 'v']), u, v, o.nu ?? o.n, o.nv ?? o.n);
        if (!modelo.indices.length) throw new Error('A superfície paramétrica não tem uma região finita para desenhar.');
        return adicionar(paraThree(THREE, modelo, o));
      },
      adicionarCurva(expressoes, t, o) { return adicionar(curva(THREE, expressoes, t, o)); },
      adicionarPlano(origem, u, v, o) { return adicionar(plano(THREE, origem, u, v, o)); },
      adicionarImplicita(expressao, o) {
        const modelo = malhaImplicita(expressao, o);
        if (!modelo.indices.length) throw new Error('Nenhuma superfície foi encontrada nos limites e no nível escolhidos.');
        return adicionar(paraThree(THREE, modelo, { malha: false, ...o }));
      },
      adicionarQuadrica(coeficientes, o) { return api.adicionarImplicita(quadrica(coeficientes), o); },
      adicionarSecao(expressao, origem, u, v, o) { return adicionar(secaoImplicita(THREE, expressao, origem, u, v, o)); },
      adicionarRevolucao(externo, limites, o) {
        const resultado = solidoRevolucao(THREE, externo, limites, o);
        adicionar(resultado.grupo);
        return resultado;
      },
      adicionarPrismasRiemann(particao, regra, o) { return adicionar(prismasRiemann3d(THREE, particao, regra, o)); },
      adicionarRiemann(expressao, x, y, o) {
        const resultado = riemann3d(THREE, expressao, x, y, o);
        adicionar(resultado.grupo);
        return resultado;
      },
      adicionarPonto(posicao, o = {}) {
        if (o.normal && (!pontoFinito(o.normal) || o.normal.every(v => v === 0))) {
          throw new Error('Informe uma normal válida ao plano de arraste.');
        }
        const objeto = adicionar(marcador(THREE, posicao, o));
        if (o.arrastavel || o.rotulo) {
          pontos.set(objeto, { ...o, rotulo: rotuloPonto(o.rotulo, o.cor ?? 0x212b47) });
        }
        return objeto;
      },
      pontoNaSuperficie(suporte, perto, o = {}) {
        if (!pontoFinito(perto)) throw new Error('Informe uma posição inicial finita.');
        let menor = Infinity;
        let escolhido = null;
        suporte.updateMatrixWorld(true);
        suporte.traverseVisible(objeto => {
          if (!objeto.isMesh) return;
          const posicoes = objeto.geometry.attributes.position;
          const indices = objeto.geometry.index;
          const candidato = new THREE.Vector3();
          for (let i = 0; i < (indices?.count ?? posicoes.count); i++) {
            candidato.fromBufferAttribute(posicoes, indices ? indices.getX(i) : i).applyMatrix4(objeto.matrixWorld);
            const d = (candidato.x - perto[0]) ** 2 + (candidato.y - perto[1]) ** 2 + (candidato.z - perto[2]) ** 2;
            if (d < menor) { menor = d; escolhido = candidato.toArray(); }
          }
        });
        if (!escolhido) throw new Error('O suporte não tem uma malha para prender o ponto.');
        const ponto = api.adicionarPonto(escolhido, { ...o, arrastavel: true, superficie: suporte });
        return { ponto, posicao: escolhido };
      },
      adicionarGradiente(x0, y0, cor = 0x111827) {
        if (!f) throw new Error('Defina z = f(x, y) para calcular o gradiente.');
        const [dx, dy] = AulaCurvasNivel.gradiente(f, x0, y0);
        return api.adicionarVetor([x0, y0, f(x0, y0)], [dx, dy, 0], cor);
      },
      destruir() {
        if (!ativo) return;
        ativo = false;
        listeners.abort();
        ajuste?.disconnect();
        if (quadro !== null) ambiente.cancelAnimationFrame(quadro);
        liberar(cena);
        renderer.dispose?.();
        renderer.forceContextLoss?.();
        canvas.remove();
        marcas.forEach(({ elemento }) => elemento.remove());
        pontos.forEach(({ rotulo }) => rotulo?.remove());
        pontos.clear();
        if (conteiner.aulaZoom === zoom) delete conteiner.aulaZoom;
      }
    };
    conteiner.aulaZoom = zoom;
    if (typeof ambiente.ResizeObserver === 'function') {
      ajuste = new ambiente.ResizeObserver(redimensionar);
      ajuste.observe(conteiner);
    }
    ambiente.addEventListener('resize', redimensionar, eventos);
    redimensionar();
    ambiente.dispatchEvent(new ambiente.CustomEvent('aula:graph-ready', { detail: { tipo: '3d', api } }));
    return api;
  }

  return { malhaParametrica, malhaGrafico, mapaDeCor, paraThree, curvasProjetadas, vetor, eixos, referencial, setaGrossa,
    passoDasMarcas, linhasDeGrade,
    superficie, curva, plano, marcador, quadrica, malhaImplicita, secaoImplicita, solidoRevolucao, particaoRiemann3d, prismasRiemann3d, riemann3d, projetarRaio };
});

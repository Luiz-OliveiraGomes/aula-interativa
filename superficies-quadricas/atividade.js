/* Aula Interativa (prévia 8081): Superfícies quádricas.
   Seis quádricas da tabela de Cálculo III com parâmetros a, b, c, cortes horizontais (z = k)
   e verticais (x = k ou y = k), cena 3D em three.js (r88) e classificação de cada corte. */
(function () {
  'use strict';
  var A = window.AulaAtv, $ = A.$;
  var LIM = 4; // a cena mostra a caixa |x|, |y|, |z| ≤ 4

  // ---------- Superfícies ----------
  // f(x,y,z) = 0 descreve a superfície; usada para desenhar os cortes por marching squares.
  var SUP = {
    'cilindro-eliptico': { nome: 'Cilindro elíptico', a: 1.5, b: 1, c: 1,
      geral: "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1", f: function(x,y,z,p) { return x*x/(p.a*p.a)+y*y/(p.b*p.b)-1; },
      tex: function(p) { return this.geral.replace(/a\^2/g,q(p.a)).replace(/b\^2/g,q(p.b)).replace(/y=b/g,'y='+fmt(p.b)); },
      resumo: 'Geratrizes paralelas ao eixo z. Todo corte horizontal tem a mesma elipse.' },
    'cilindro-hiperbolico': { nome: 'Cilindro hiperbólico', a: 1.5, b: 1, c: 1,
      geral: "\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1", f: function(x,y,z,p) { return x*x/(p.a*p.a)-y*y/(p.b*p.b)-1; },
      tex: function(p) { return this.geral.replace(/a\^2/g,q(p.a)).replace(/b\^2/g,q(p.b)).replace(/y=b/g,'y='+fmt(p.b)); },
      resumo: 'Geratrizes paralelas ao eixo z. Todo corte horizontal tem a mesma hipérbole.' },
    'cilindro-parabolico': { nome: 'Cilindro parabólico', a: 1.5, b: 1, c: 1,
      geral: "y=b\\frac{x^2}{a^2}", f: function(x,y,z,p) { return y-p.b*x*x/(p.a*p.a); },
      tex: function(p) { return this.geral.replace(/a\^2/g,q(p.a)).replace(/b\^2/g,q(p.b)).replace(/y=b/g,'y='+fmt(p.b)); },
      resumo: 'Geratrizes paralelas ao eixo z. Todo corte horizontal tem a mesma parábola.' },
    elipsoide: {
      nome: 'Elipsoide', a: 3, b: 2, c: 1.5,
      tex: function (p) { return '\\frac{x^2}{' + q(p.a) + '}+\\frac{y^2}{' + q(p.b) + '}+\\frac{z^2}{' + q(p.c) + '}=1'; },
      geral: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1',
      f: function (x, y, z, p) { return x * x / (p.a * p.a) + y * y / (p.b * p.b) + z * z / (p.c * p.c) - 1; },
      resumo: 'Cortes paralelos aos planos coordenados podem ser elipses, pontos ou vazios. Se \\(a=b=c\\), o elipsoide é uma esfera.'
    },
    cone: {
      nome: 'Cone elíptico', a: 1, b: 1, c: 1.5,
      tex: function (p) { return '\\frac{z^2}{' + q(p.c) + '}=\\frac{x^2}{' + q(p.a) + '}+\\frac{y^2}{' + q(p.b) + '}'; },
      geral: '\\frac{z^2}{c^2}=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}',
      f: function (x, y, z, p) { return x * x / (p.a * p.a) + y * y / (p.b * p.b) - z * z / (p.c * p.c); },
      resumo: 'Cortes horizontais são elipses. Cortes verticais em \\(x=k\\) e \\(y=k\\) são hipérboles se \\(k\\neq0\\), mas um par de retas quando \\(k=0\\).'
    },
    'paraboloide-eliptico': {
      nome: 'Paraboloide elíptico', a: 1, b: 1.5, c: 1,
      tex: function (p) { return '\\frac{z}{' + num(p.c) + '}=\\frac{x^2}{' + q(p.a) + '}+\\frac{y^2}{' + q(p.b) + '}'; },
      geral: '\\frac{z}{c}=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}',
      f: function (x, y, z, p) { return x * x / (p.a * p.a) + y * y / (p.b * p.b) - z / p.c; },
      resumo: 'Cortes horizontais são elipses; cortes verticais são parábolas. A variável elevada à primeira potência indica o eixo do paraboloide.',
      cNegativo: true
    },
    'hiperboloide-uma-folha': {
      nome: 'Hiperboloide de uma folha', a: 1, b: 1, c: 1.5,
      tex: function (p) { return '\\frac{x^2}{' + q(p.a) + '}+\\frac{y^2}{' + q(p.b) + '}-\\frac{z^2}{' + q(p.c) + '}=1'; },
      geral: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1',
      f: function (x, y, z, p) { return x * x / (p.a * p.a) + y * y / (p.b * p.b) - z * z / (p.c * p.c) - 1; },
      resumo: 'Cortes horizontais são elipses; cortes verticais são hipérboles. O eixo de simetria corresponde à variável cujo coeficiente é negativo.'
    },
    'paraboloide-hiperbolico': {
      nome: 'Paraboloide hiperbólico', a: 1.5, b: 1.5, c: -1,
      tex: function (p) { return '\\frac{z}{' + num(p.c) + '}=\\frac{x^2}{' + q(p.a) + '}-\\frac{y^2}{' + q(p.b) + '}'; },
      geral: '\\frac{z}{c}=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}',
      f: function (x, y, z, p) { return x * x / (p.a * p.a) - y * y / (p.b * p.b) - z / p.c; },
      resumo: 'Cortes horizontais são hipérboles; cortes verticais são parábolas. A tabela ilustra o caso \\(c<0\\) (a “sela”).',
      cNegativo: true
    },
    'hiperboloide-duas-folhas': {
      nome: 'Hiperboloide de duas folhas', a: 1, b: 1, c: 1,
      tex: function (p) { return '-\\frac{x^2}{' + q(p.a) + '}-\\frac{y^2}{' + q(p.b) + '}+\\frac{z^2}{' + q(p.c) + '}=1'; },
      geral: '-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1',
      f: function (x, y, z, p) { return -x * x / (p.a * p.a) - y * y / (p.b * p.b) + z * z / (p.c * p.c) - 1; },
      resumo: 'Cortes horizontais em \\(z=k\\) são elipses se \\(k>c\\) ou \\(k<-c\\). Cortes verticais são hipérboles. Os dois sinais de menos indicam duas folhas.'
    }
  };

  function fmt(v) { return A.fmt(v, 3); }
  function num(v) { var s = fmt(v); return s; }
  // a² como número (ex.: 1,5 → 2,25); mantém a leitura da forma geral
  function q(v) { return fmt(v * v); }

  // ---------- Classificação dos cortes ----------
  var EPS = 1e-9;
  function cortaHorizontal(tipo, p, k) {
    var c = p.c, r;
    switch (tipo) {
      case 'cilindro-eliptico': return { nome: 'elipse', eq: SUP[tipo].tex(p) };
      case 'cilindro-hiperbolico': return { nome: 'hipérbole', eq: SUP[tipo].tex(p) };
      case 'cilindro-parabolico': return { nome: 'parábola', eq: SUP[tipo].tex(p) };
      case 'elipsoide':
        r = 1 - k * k / (c * c);
        if (r > EPS) return { nome: 'elipse', eq: 'x^2/' + q(p.a) + '+y^2/' + q(p.b) + '=' + fmt(r) };
        if (Math.abs(r) <= EPS) return { nome: 'um ponto (o polo do elipsoide)' };
        return { nome: 'vazio: o plano não toca a superfície (\\(|k|>c\\))' };
      case 'cone':
        if (Math.abs(k) < EPS) return { nome: 'um ponto (o vértice do cone)' };
        return { nome: 'elipse', eq: 'x^2/' + q(p.a) + '+y^2/' + q(p.b) + '=' + fmt(k * k / (c * c)) };
      case 'paraboloide-eliptico':
        r = k / c;
        if (r > EPS) return { nome: 'elipse', eq: 'x^2/' + q(p.a) + '+y^2/' + q(p.b) + '=' + fmt(r) };
        if (Math.abs(r) <= EPS) return { nome: 'um ponto (o vértice)' };
        return { nome: 'vazio: o paraboloide abre para o outro lado' };
      case 'hiperboloide-uma-folha':
        return { nome: 'elipse', eq: 'x^2/' + q(p.a) + '+y^2/' + q(p.b) + '=' + fmt(1 + k * k / (c * c)) };
      case 'paraboloide-hiperbolico':
        r = k / c;
        if (Math.abs(r) <= EPS) return { nome: 'par de retas concorrentes', eq: 'y=\\pm\\frac{' + fmt(p.b) + '}{' + fmt(p.a) + '}x' };
        return { nome: 'hipérbole', eq: 'x^2/' + q(p.a) + '-y^2/' + q(p.b) + '=' + fmt(r) };
      case 'hiperboloide-duas-folhas':
        r = k * k / (c * c) - 1;
        if (r > EPS) return { nome: 'elipse', eq: 'x^2/' + q(p.a) + '+y^2/' + q(p.b) + '=' + fmt(r) };
        if (Math.abs(r) <= EPS) return { nome: 'um ponto (vértice de uma folha)' };
        return { nome: 'vazio: entre as duas folhas (\\(-c<k<c\\))' };
    }
  }
  // Corte vertical x = k (variáveis y, z) ou y = k (variáveis x, z).
  function cortaVertical(tipo, p, eixo, k) {
    var u = eixo === 'x' ? 'y' : 'x', du = eixo === 'x' ? p.b : p.a, dk = eixo === 'x' ? p.a : p.b, c = p.c, r;
    var sinalSela = eixo === 'x' ? 1 : -1; // no paraboloide hiperbólico, x² entra com + e y² com −
    if (tipo.indexOf('cilindro-') === 0) {
      var d = eixo === 'x' ? k/p.a : k/p.b;
      var r = tipo === 'cilindro-eliptico' ? 1-d*d :
        tipo === 'cilindro-hiperbolico' ? (eixo === 'x' ? d*d-1 : 1+d*d) :
        (eixo === 'x' ? 0 : k/p.b);
      return { nome: r < -EPS ? 'vazio' : Math.abs(r) <= EPS ? 'uma reta paralela a z' : 'duas retas paralelas a z' };
    }
    switch (tipo) {
      case 'elipsoide':
        r = 1 - k * k / (dk * dk);
        if (r > EPS) return { nome: 'elipse', eq: u + '^2/' + q(du) + '+z^2/' + q(c) + '=' + fmt(r) };
        if (Math.abs(r) <= EPS) return { nome: 'um ponto' };
        return { nome: 'vazio: o plano não toca a superfície' };
      case 'cone':
        r = k * k / (dk * dk);
        if (r <= EPS) return { nome: 'par de retas concorrentes', eq: 'z=\\pm\\frac{' + fmt(c) + '}{' + fmt(du) + '}' + u };
        return { nome: 'hipérbole', eq: 'z^2/' + q(c) + '-' + u + '^2/' + q(du) + '=' + fmt(r) };
      case 'paraboloide-eliptico':
        return { nome: 'parábola', eq: 'z=' + fmt(c) + '\\left(' + fmt(k * k / (dk * dk)) + '+' + u + '^2/' + q(du) + '\\right)' };
      case 'hiperboloide-uma-folha':
        r = 1 - k * k / (dk * dk);
        if (Math.abs(r) <= EPS) return { nome: 'par de retas concorrentes', eq: 'z=\\pm\\frac{' + fmt(c) + '}{' + fmt(du) + '}' + u };
        return { nome: 'hipérbole', eq: u + '^2/' + q(du) + '-z^2/' + q(c) + '=' + fmt(r) };
      case 'paraboloide-hiperbolico':
        var termo = sinalSela * k * k / (dk * dk);
        return { nome: 'parábola', eq: 'z=' + fmt(c) + '\\left(' + fmt(termo) + (eixo === 'x' ? '-' : '+') + u + '^2/' + q(du) + '\\right)' };
      case 'hiperboloide-duas-folhas':
        return { nome: 'hipérbole', eq: 'z^2/' + q(c) + '-' + u + '^2/' + q(du) + '=' + fmt(1 + k * k / (dk * dk)) };
    }
  }

  // ---------- Malhas paramétricas ----------
  function malha(tipo, p) {
    var pedacos = [], Z = LIM;
    function grade(nu, nv, fn) { pedacos.push({ nu: nu, nv: nv, fn: fn }); }
    var a = p.a, b = p.b, c = p.c;
    switch (tipo) {
      case 'cilindro-eliptico': grade(48, 24, function(s,t) { var th=2*Math.PI*s; return [a*Math.cos(th), b*Math.sin(th), -Z+2*Z*t]; }); break;
      case 'cilindro-hiperbolico': [1,-1].forEach(function(sg) { grade(48,24,function(s,t) { var u=asinh(LIM/b)*(2*s-1); return [sg*a*Math.cosh(u),b*Math.sinh(u),-Z+2*Z*t]; }); }); break;
      case 'cilindro-parabolico': grade(48,24,function(s,t) { var x=LIM*(2*s-1); return [x,b*x*x/(a*a),-Z+2*Z*t]; }); break;
      case 'elipsoide':
        grade(48, 32, function (s, t) { var th = s * 2 * Math.PI, ph = t * Math.PI; return [a * Math.sin(ph) * Math.cos(th), b * Math.sin(ph) * Math.sin(th), c * Math.cos(ph)]; });
        break;
      case 'cone':
        var T = Z / Math.abs(c);
        grade(48, 40, function (s, t) { var th = s * 2 * Math.PI, r = -T + 2 * T * t; return [a * r * Math.cos(th), b * r * Math.sin(th), c * r]; });
        break;
      case 'paraboloide-eliptico':
        var R = Math.sqrt(Z / Math.abs(c));
        grade(48, 30, function (s, t) { var th = s * 2 * Math.PI, r = R * t; return [a * r * Math.cos(th), b * r * Math.sin(th), c * r * r]; });
        break;
      case 'hiperboloide-uma-folha':
        var U = asinh(Z / c);
        grade(48, 40, function (s, t) { var th = s * 2 * Math.PI, u = -U + 2 * U * t; return [a * Math.cosh(u) * Math.cos(th), b * Math.cosh(u) * Math.sin(th), c * Math.sinh(u)]; });
        break;
      case 'paraboloide-hiperbolico':
        grade(44, 44, function (s, t) { var x = -LIM + 2 * LIM * s, y = -LIM + 2 * LIM * t; return [x, y, c * (x * x / (a * a) - y * y / (b * b))]; });
        break;
      case 'hiperboloide-duas-folhas':
        var V = Z > c ? acosh(Z / c) : 0.5;
        [1, -1].forEach(function (sg) {
          grade(48, 28, function (s, t) { var th = s * 2 * Math.PI, u = V * t; return [a * Math.sinh(u) * Math.cos(th), b * Math.sinh(u) * Math.sin(th), sg * c * Math.cosh(u)]; });
        });
        break;
    }
    return pedacos;
  }
  function asinh(x) { return Math.log(x + Math.sqrt(x * x + 1)); }
  function acosh(x) { return Math.log(x + Math.sqrt(x * x - 1)); }

  // Cor por altura, como nas figuras da tabela (azul no alto, rosa no meio, dourado embaixo).
  function corAltura(z, zmin, zmax) {
    var t = zmax - zmin > 1e-6 ? Math.max(0, Math.min(1, (z - zmin) / (zmax - zmin))) : 0.5;
    var stops = [[0.86, 0.62, 0.20], [0.86, 0.48, 0.62], [0.70, 0.55, 0.86], [0.33, 0.52, 0.90]];
    var f = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)), w = f - i;
    return stops[i].map(function (v, j) { return v + (stops[i + 1][j] - v) * w; });
  }

  function geometria(pedaco, zmin, zmax) {
    var nu = pedaco.nu, nv = pedaco.nv, pos = [], cor = [], idx = [], linhas = [];
    for (var j = 0; j <= nv; j++) for (var i = 0; i <= nu; i++) {
      var P = pedaco.fn(i / nu, j / nv);
      pos.push(P[0], P[2], -P[1]); // three: y para cima → (x, z, −y)
      var cc = corAltura(Math.max(-LIM, Math.min(LIM, P[2])), zmin, zmax); cor.push(cc[0], cc[1], cc[2]);
    }
    var W = nu + 1;
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var A0 = j * W + i, B = A0 + 1, C = A0 + W, D = C + 1;
      idx.push(A0, C, B, B, C, D);
    }
    // Linhas da grade (a cada 4 divisões), como nas figuras da tabela
    for (j = 0; j <= nv; j += 4) for (i = 0; i < nu; i++) linhas.push(j * W + i, j * W + i + 1);
    for (i = 0; i <= nu; i += 4) for (j = 0; j < nv; j++) linhas.push(j * W + i, (j + 1) * W + i);
    var g = new THREE.BufferGeometry();
    g.addAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.addAttribute('color', new THREE.Float32BufferAttribute(cor, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    var gl = new THREE.BufferGeometry();
    gl.addAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    gl.setIndex(linhas);
    return { superficie: g, grade: gl };
  }

  // ---------- Cortes por marching squares no plano ----------
  // plano: 'z' (z = k, variáveis x, y), 'x' (x = k, variáveis y, z) ou 'y' (y = k, variáveis x, z)
  function curvaCorte(tipo, p, plano, k) {
    var N = 220, h = 2 * LIM / N, seg = [], F = SUP[tipo].f;
    function val(u, v) {
      if (plano === 'z') return F(u, v, k, p);
      if (plano === 'x') return F(k, u, v, p);
      return F(u, k, v, p);
    }
    function ponto(u, v) {
      var x, y, z;
      if (plano === 'z') { x = u; y = v; z = k; } else if (plano === 'x') { x = k; y = u; z = v; } else { x = u; y = k; z = v; }
      return [x, z, -y];
    }
    var linha = [], ant = null;
    for (var j = 0; j <= N; j++) {
      var row = []; for (var i = 0; i <= N; i++) row.push(val(-LIM + i * h, -LIM + j * h));
      linha.push(row);
    }
    function interp(u0, v0, f0, u1, v1, f1) { var t = f0 / (f0 - f1); return [u0 + (u1 - u0) * t, v0 + (v1 - v0) * t]; }
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var u = -LIM + i * h, v = -LIM + j * h;
      var f00 = linha[j][i], f10 = linha[j][i + 1], f01 = linha[j + 1][i], f11 = linha[j + 1][i + 1];
      var pts = [];
      if ((f00 > 0) !== (f10 > 0)) pts.push(interp(u, v, f00, u + h, v, f10));
      if ((f10 > 0) !== (f11 > 0)) pts.push(interp(u + h, v, f10, u + h, v + h, f11));
      if ((f11 > 0) !== (f01 > 0)) pts.push(interp(u + h, v + h, f11, u, v + h, f01));
      if ((f01 > 0) !== (f00 > 0)) pts.push(interp(u, v + h, f01, u, v, f00));
      if (pts.length >= 2) { seg.push(ponto(pts[0][0], pts[0][1]), ponto(pts[1][0], pts[1][1])); }
      if (pts.length === 4) { seg.push(ponto(pts[2][0], pts[2][1]), ponto(pts[3][0], pts[3][1])); }
    }
    return seg;
  }

  // ---------- Cena ----------
  var cena, camera, renderer, controles, grupoSup, grupoCortes, host;
  var VISTA0 = { pos: [9, 6, -4.5] }; // ponto (9; 4,5; 6) em coordenadas matemáticas: x para a frente, y para a direita, z para cima
  function texto(txt, cor) {
    var cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
    var g = cv.getContext('2d'); g.font = 'italic 600 40px Georgia, serif'; g.fillStyle = cor; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 32, 34);
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false }));
    sp.scale.set(0.6, 0.6, 0.6); return sp;
  }
  function eixos() {
    var g = new THREE.Group(), L = LIM + 0.8;
    [[[L, 0, 0], 'x'], [[0, 0, -L], 'y'], [[0, L, 0], 'z']].forEach(function (e) {
      var geo = new THREE.Geometry(); geo.vertices.push(new THREE.Vector3(-e[0][0] * 0.0, 0, 0), new THREE.Vector3(e[0][0], e[0][1], e[0][2]));
      geo.vertices[0].set(0, 0, 0);
      g.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x2c2238 })));
      var neg = new THREE.Geometry(); neg.vertices.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(-e[0][0], -e[0][1], -e[0][2]));
      g.add(new THREE.Line(neg, new THREE.LineDashedMaterial({ color: 0x8a7d96, dashSize: 0.15, gapSize: 0.12 })));
      var seta = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 12), new THREE.MeshBasicMaterial({ color: 0x2c2238 }));
      seta.position.set(e[0][0], e[0][1], e[0][2]);
      if (e[1] === 'x') seta.rotation.z = -Math.PI / 2; else if (e[1] === 'y') seta.rotation.x = -Math.PI / 2;
      g.add(seta);
      var t = texto(e[1], '#2c2238'); t.position.set(e[0][0] * 1.08, e[0][1] * 1.08 + (e[1] === 'z' ? 0.1 : 0.25), e[0][2] * 1.08); g.add(t);
    });
    g.traverse(function (o) { if (o.computeLineDistances) o.computeLineDistances(); if (o.geometry && o.geometry.computeLineDistances) o.geometry.computeLineDistances(); });
    return g;
  }
  function iniciarCena() {
    host = $('plot');
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setClearColor(0xffffff, 1);
    renderer.localClippingEnabled = true;
    renderer.domElement.className = 'quad-canvas';
    renderer.domElement.setAttribute('aria-label', 'Superfície quádrica em 3D. Arraste ou use as setas para girar. Use mais e menos para zoom e zero para restaurar a vista.');
    renderer.domElement.setAttribute('role', 'img');
    host.appendChild(renderer.domElement);
    cena = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
    cena.add(new THREE.AmbientLight(0xffffff, 0.55));
    var luz = new THREE.DirectionalLight(0xffffff, 0.55); luz.position.set(6, 10, 8); cena.add(luz);
    var luz2 = new THREE.DirectionalLight(0xffffff, 0.25); luz2.position.set(-6, -4, -6); cena.add(luz2);
    var gradePlano = new THREE.GridHelper(2.65 * LIM, 10, 0xc5ced8, 0xdce3ea);
    gradePlano.renderOrder = -10;
    gradePlano.material.depthWrite = false;
    cena.add(gradePlano);
    $('quad-plano').addEventListener('change', function () { gradePlano.visible = this.checked; });
    cena.add(eixos());
    grupoSup = new THREE.Group(); cena.add(grupoSup);
    grupoCortes = new THREE.Group(); cena.add(grupoCortes);
    controles = new THREE.OrbitControls(camera, renderer.domElement);
    AulaTecladoOrbita(renderer.domElement, camera, controles, restaurarVista);
    controles.enableDamping = true; controles.dampingFactor = 0.12; controles.rotateSpeed = 0.7;
    controles.minDistance = 4; controles.maxDistance = 40;
    restaurarVista();
    renderer.domElement.addEventListener('dblclick', restaurarVista);
    if (window.ResizeObserver) new ResizeObserver(redimensionar).observe(host);
    window.addEventListener('resize', redimensionar);
    redimensionar();
    (function laco() { requestAnimationFrame(laco); controles.update(); renderer.render(cena, camera); })();
  }
  function restaurarVista() {
    camera.position.set(VISTA0.pos[0], VISTA0.pos[1], VISTA0.pos[2]);
    controles.target.set(0, 0, 0); camera.up.set(0, 1, 0); controles.update();
  }
  function redimensionar() {
    var w = host.clientWidth || 600, h = host.clientHeight;
    if (!h || h < 120) h = Math.max(320, Math.min(560, Math.round(w * 0.75)));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  function limpar(gr) { while (gr.children.length) { var o = gr.children.pop(); if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); } }

  var CLIP = [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), LIM + 0.001), new THREE.Plane(new THREE.Vector3(-1, 0, 0), LIM + 0.001),
    new THREE.Plane(new THREE.Vector3(0, 1, 0), LIM + 0.001), new THREE.Plane(new THREE.Vector3(0, -1, 0), LIM + 0.001),
    new THREE.Plane(new THREE.Vector3(0, 0, 1), LIM + 0.001), new THREE.Plane(new THREE.Vector3(0, 0, -1), LIM + 0.001)
  ];
  function desenharSuperficie(tipo, p) {
    limpar(grupoSup);
    var pedacos = malha(tipo, p), zmin = Infinity, zmax = -Infinity;
    // Faixa de alturas da superfície visível (dentro da caixa), para a escala de cores
    pedacos.forEach(function (pd) { for (var j = 0; j <= 12; j++) for (var i = 0; i <= 12; i++) { var z = Math.max(-LIM, Math.min(LIM, pd.fn(i / 12, j / 12)[2])); if (z < zmin) zmin = z; if (z > zmax) zmax = z; } });
    pedacos.forEach(function (pedaco) {
      var g = geometria(pedaco, zmin, zmax);
      var m = new THREE.Mesh(g.superficie, new THREE.MeshPhongMaterial({ vertexColors: THREE.VertexColors, side: THREE.DoubleSide, shininess: 30, transparent: true, opacity: estado.opacidade, clippingPlanes: CLIP, depthWrite: estado.opacidade > 0.95 }));
      var modo = $('quad-modo').value;
      m.visible = modo !== 'malha';
      if (modo === 'macico') {
        m.material.opacity = 1;
        m.material.transparent = false;
        m.material.depthWrite = true;
      } else if (modo === 'sem-malha') {
        m.material.opacity = Math.min(estado.opacidade, 0.65);
        m.material.depthWrite = false;
      }
      grupoSup.add(m);
      var grade = new THREE.LineSegments(g.grade, new THREE.LineBasicMaterial({ color: 0x3d2a4d, transparent: true, opacity: 0.35, clippingPlanes: CLIP }));
      grade.visible = modo === 'original' || modo === 'malha';
      grupoSup.add(grade);
    });
  }
  function plano(eixo, k, cor) {
    var geo = new THREE.PlaneGeometry(2 * LIM, 2 * LIM), m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
    if (eixo === 'z') { m.rotation.x = -Math.PI / 2; m.position.y = k; }
    else if (eixo === 'x') { m.rotation.y = Math.PI / 2; m.position.x = k; }
    else { m.position.z = -k; }
    return m;
  }
  function desenharCortes(tipo, p) {
    limpar(grupoCortes);
    [['z', estado.corteH, estado.kH, 0xd1243f], [estado.eixoV, estado.corteV, estado.kV, 0x0d7a5f]].forEach(function (c) {
      if (!c[1]) return;
      grupoCortes.add(plano(c[0], c[2], c[3]));
      var seg = curvaCorte(tipo, p, c[0], c[2]);
      if (!seg.length) return;
      var pos = []; seg.forEach(function (P) { pos.push(P[0], P[1], P[2]); });
      var g = new THREE.BufferGeometry(); g.addAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      // Desenhada por cima da superfície (depois dela) e engrossada com pontos, pois o WebGL ignora linewidth.
      var l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: c[3], transparent: true, depthTest: false }));
      l.renderOrder = 10; grupoCortes.add(l);
      var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: c[3], size: 4, sizeAttenuation: false, transparent: true, depthTest: false }));
      pts.renderOrder = 11; grupoCortes.add(pts);
    });
  }

  // Limpa a equação exibida: "x^2/1" vira "x^2" e "z=1(...)" vira "z=(...)".
  function limpa(eq) {
    if (!eq) return eq;
    return eq.replace(/\/1(?![0-9,])/g, '').replace(/=1\\left\(/g, '=\\left(').replace(/=[−-]1\\left\(/g, '=-\\left(');
  }

  // ---------- Estado e controles ----------
  var estado = { tipo: 'elipsoide', a: 3, b: 2, c: 1.5, corteH: true, kH: 0.5, corteV: false, eixoV: 'x', kV: 0.5, opacidade: 0.85 };
  var sA, sB, sC, sKH, sKV, sOp;

  function atualizar() {
    var t = SUP[estado.tipo], p = { a: estado.a, b: estado.b, c: estado.c };
    if (!(p.a > 0) || !(p.b > 0) || !(Math.abs(p.c) > 0.05)) { A.error('Use a > 0, b > 0 e c diferente de 0.'); return; }
    if (!t.cNegativo && p.c <= 0) { A.error('Para esta superfície, use c > 0 (o sinal já está na equação).'); return; }
    A.error('');
    desenharSuperficie(estado.tipo, p);
    desenharCortes(estado.tipo, p);
    A.html('act-formula', '\\[' + t.tex(p) + '\\]');
    A.html('act-description', 'Forma geral: \\(' + t.geral + '\\). ' + t.resumo);
    var linhas = [];
    if (estado.corteH) {
      var h = cortaHorizontal(estado.tipo, p, estado.kH);
      linhas.push('<span class="quad-tag quad-h">z = ' + fmt(estado.kH) + '</span> <strong>' + h.nome + '</strong>' + (h.eq ? ': \\(' + limpa(h.eq) + '\\)' : ''));
    }
    if (estado.corteV) {
      var v = cortaVertical(estado.tipo, p, estado.eixoV, estado.kV);
      linhas.push('<span class="quad-tag quad-v">' + estado.eixoV + ' = ' + fmt(estado.kV) + '</span> <strong>' + v.nome + '</strong>' + (v.eq ? ': \\(' + limpa(v.eq) + '\\)' : ''));
    }
    A.html('act-meaning', linhas.length ? linhas.join('<br>') : 'Ligue um corte para ver a curva de interseção com o plano.');
    $('act-result').textContent = t.nome;
  }

  function trocarTipo() {
    var t = SUP[estado.tipo];
    estado.a = t.a; estado.b = t.b; estado.c = t.c;
    var rc = $('cr'); rc.min = t.cNegativo ? -3 : 0.2;
    sA.set(t.a); sB.set(t.b); sC.set(t.c);
    var dica = $('c-dica');
    dica.textContent = t.cNegativo ? 'Aqui c pode ser negativo: o sinal de c decide para que lado a superfície abre.' : 'Nesta superfície, c > 0.';
    atualizar();
  }

  function iniciar() {
    if (!window.THREE || !THREE.OrbitControls) { A.error('Não foi possível carregar a biblioteca 3D.'); return; }
    var sel = $('tipo');
    Object.keys(SUP).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = SUP[k].nome; sel.appendChild(o); });
    var inicial = (location.hash || '').slice(1); if (SUP[inicial]) estado.tipo = inicial;
    sel.value = estado.tipo;
    sA = A.slider('ar', 'a', function (v) { estado.a = v; atualizar(); }, 2);
    sB = A.slider('br', 'b', function (v) { estado.b = v; atualizar(); }, 2);
    sC = A.slider('cr', 'c', function (v) { estado.c = v; atualizar(); }, 2);
    sKH = A.slider('khr', 'kh', function (v) { estado.kH = v; atualizar(); }, 2);
    sKV = A.slider('kvr', 'kv', function (v) { estado.kV = v; atualizar(); }, 2);
    sOp = A.slider('opr', 'op', function (v) { estado.opacidade = v; atualizar(); }, 2);
    sKH.set(estado.kH); sKV.set(estado.kV); sOp.set(estado.opacidade);
    $('corte-h').checked = estado.corteH; $('corte-v').checked = estado.corteV;
    $('corte-h').addEventListener('change', function () { estado.corteH = this.checked; atualizar(); });
    $('corte-v').addEventListener('change', function () { estado.corteV = this.checked; atualizar(); });
    $('eixo-v').addEventListener('change', function () { estado.eixoV = this.value; atualizar(); });
    sel.addEventListener('change', function () { estado.tipo = sel.value; history.replaceState(null, '', '#' + sel.value); trocarTipo(); });
    $('quad-modo').addEventListener('change', atualizar);
    document.querySelectorAll('[data-quad-exemplo]').forEach(function (botao) {
      botao.addEventListener('click', function () {
        var altura = Number(botao.dataset.altura);
        sel.value = botao.dataset.quadExemplo;
        estado.kH = altura;
        estado.corteH = true;
        estado.corteV = false;
        $('corte-h').checked = true;
        $('corte-v').checked = false;
        sKH.set(altura);
        sel.dispatchEvent(new Event('change'));
        $('act-controls').scrollIntoView({block:'start'});
      });
    });
    iniciarCena();
    // Barra de ferramentas do painel (tela cheia, zoom e "Restaurar vista"), a mesma das outras atividades
    AulaPlot.attachPanel($('canvas-container'), [{
      zoom: function (f) { camera.position.multiplyScalar(1 / f); controles.update(); },
      reset: restaurarVista
    }]);
    trocarTipo();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();

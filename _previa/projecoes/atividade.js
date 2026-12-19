(function () {
  'use strict';
  const $ = id => document.getElementById('proj-' + id);
  const planos = { xy: [0, 1, 2], xz: [0, 2, 1], yz: [1, 2, 0] };
  const estilo = getComputedStyle(document.body);
  const cores = Object.fromEntries(Object.keys(planos).map(nome => [
    nome, estilo.getPropertyValue('--proj-' + nome).trim() || '#6931a7'
  ]));
  const caixa = '-3,3,-3,3,-1,6';
  const explicita = (f, dominio = '', limites = caixa) => ['z', f, '', '', limites, dominio];
  const implicita = (f, limites) => ['F', f, '', '', limites, ''];
  const presets = {
    paraboloide: [explicita('4-x^2-y^2', 'x^2+y^2<=4'), explicita('0', 'x^2+y^2<=4')],
    esfera: [implicita('x^2+y^2+z^2=4', '-3,3,-3,3,-3,3')],
    cilindro: [implicita('x^2+y^2=4', '-3,3,-3,3,0,4'), explicita('0', 'x^2+y^2<=4'), explicita('4', 'x^2+y^2<=4')],
    cone: [implicita('x^2+y^2=(2-z)^2', '-3,3,-3,3,0,2'), explicita('0', 'x^2+y^2<=4')],
    elipsoide: [implicita('x^2/9+y^2/4+z^2=1', '-4,4,-3,3,-2,2')],
    dois: [explicita('x^2+y^2', 'x^2+y^2<=4', '-3,3,-3,3,0,8'), explicita('8-x^2-y^2', 'x^2+y^2<=4', '-3,3,-3,3,0,8')]
  };
  let plano = 'xy', exemplo, triangulos, limites, paredes = [];
  let cena, renderer, camera, controles;
  function campo(texto, valor) {
    const label = document.createElement('label');
    label.textContent = texto;
    const input = document.createElement('input');
    input.value = valor;
    label.append(input);
    return label;
  }
  function adicionar([tipo, a, b, c, range, dominio] = explicita('x^2-y^2')) {
    const secao = document.createElement('fieldset');
    secao.className = 'proj-parte';
    secao.innerHTML = '<legend>Superfície</legend><label>Modo <select><option value="z">z = f(x,y)</option><option value="y">y = f(x,z)</option><option value="x">x = f(y,z)</option><option value="F">F(x,y,z) = 0</option><option value="P">Paramétrica (u,v)</option></select></label>';
    const modo = secao.querySelector('select');
    modo.value = tipo;
    const campos = [campo('Expressão', a), campo('y(u,v)', b), campo('z(u,v)', c), campo('Limites separados por vírgula', range), campo('Condição (opcional)', dominio)];
    const grade = document.createElement('div');
    grade.className = 'proj-campos';
    campos[0].className = 'proj-expressao';
    grade.append(...campos);
    secao.append(grade);
    const ajustar = () => {
      const param = modo.value === 'P';
      campos[1].hidden = campos[2].hidden = !param;
      campos[3].firstChild.textContent = param ? 'u mín, u máx, v mín, v máx' : 'x mín, x máx, y mín, y máx, z mín, z máx';
      campos[4].hidden = modo.value === 'F';
    };
    modo.addEventListener('change', ajustar);
    ajustar();
    const remover = document.createElement('button');
    remover.type = 'button';
    remover.textContent = 'Remover superfície';
    remover.onclick = () => { if ($('partes').children.length > 1) secao.remove(); };
    secao.append(remover);
    $('partes').append(secao);
  }
  function compilar(expr, vars) {
    const resultado = AulaExpr.tryCompile(expr, vars);
    if (!resultado.fn) throw Error('Expressão inválida: ' + expr);
    return resultado.fn;
  }
  function malha(grupo) {
    const tipo = grupo.querySelector('select').value;
    const [a, b, c, faixa, cond] = [...grupo.querySelectorAll('input')].map(e => e.value.trim());
    const box = faixa.split(/\s*,\s*/).map(Number);
    if (box.length !== (tipo === 'P' ? 4 : 6) || box.some((x, i) => !Number.isFinite(x) || (i % 2 && x <= box[i - 1]))) {
      throw Error('Informe limites numéricos crescentes para cada eixo ou parâmetro.');
    }
    const xyz = ['x', 'y', 'z'];
    if (tipo === 'F') {
      const lados = a.split('=');
      const f = compilar(lados.length === 2 ? '(' + lados[0] + ')-(' + lados[1] + ')' : a, xyz);
      const g = (...p) => p.map((_, i) => {
        const q = p.slice(), h = 0.0001;
        q[i] += h;
        const mais = f(...q);
        q[i] -= 2 * h;
        return (mais - f(...q)) / (2 * h);
      });
      return AulaFluxoCartesiano.superficieImplicita(f, g, box, 25);
    }
    const eixo = xyz.indexOf(tipo);
    const livres = tipo === 'P' ? [0, 1] : [0, 1, 2].filter(i => i !== eixo);
    const vars = tipo === 'P' ? ['u', 'v'] : livres.map(i => xyz[i]);
    const f = [a, ...(tipo === 'P' ? [b, c] : [])].map(expr => compilar(expr, vars));
    const dentro = cond ? compilar(cond, vars) : () => true;
    const n = 80;
    const sample = args => {
      const valores=f.map(fn=>fn(...args));
      const p=tipo==='P'?valores:xyz.map((_,k)=>k===eixo?valores[0]:args[livres.indexOf(k)]);
      return p.every(Number.isFinite)?p:null;
    };
    const grid=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>{
      const args=[i,j].map((v,k)=>{const l=2*livres[k];return box[l]+(box[l+1]-box[l])*v/n;});
      return {args,inside:!!dentro(...args)};
    }));
    // Recorta cada triângulo na fronteira do domínio, em vez de descartar vértices.
    function boundary(a,b){let left=a.args.slice(),right=b.args.slice();for(let k=0;k<24;k++){
      const mid=left.map((v,i)=>(v+right[i])/2);
      if(!!dentro(...mid)===a.inside)left=mid;else right=mid;
    }return left.map((v,i)=>(v+right[i])/2);}
    const tris=[];
    function clip(vertices){const polygon=[];vertices.forEach((v,k)=>{const prev=vertices[(k+2)%3];
      if(prev.inside!==v.inside)polygon.push(boundary(prev,v));if(v.inside)polygon.push(v.args);
    });const points=polygon.map(sample);if(points.some(p=>!p))return;
      for(let k=1;k+1<points.length;k++)tris.push([points[0],points[k],points[k+1]]);
    }
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      clip([grid[i][j],grid[i+1][j],grid[i+1][j+1]]);
      clip([grid[i][j],grid[i+1][j+1],grid[i][j+1]]);
    }
    return tris;
  }
  function raster(nome) {
    const [a,b] = planos[nome], c = document.createElement('canvas');
    // Lado em potência de 2: o Three.js r88 reduz texturas de outro tamanho (384 virava 256) e avisa no console.
    const L = 512;
    c.width = c.height = L;
    const ctx = c.getContext('2d');
    const xy = p => [L*(p[a]-limites[a][0])/(limites[a][1]-limites[a][0]), L*(limites[b][1]-p[b])/(limites[b][1]-limites[b][0])];
    ctx.fillStyle = ctx.strokeStyle = cores[nome];
    // Nos exemplos, desenha a região matemática diretamente: não herda a malha 3D.
    if(exemplo){
      const map=(u,v)=>[L*(u-limites[a][0])/(limites[a][1]-limites[a][0]),L*(limites[b][1]-v)/(limites[b][1]-limites[b][0])];
      ctx.beginPath();
      if(exemplo==='esfera'||exemplo==='elipsoide'||nome==='xy'){
        const radii=exemplo==='elipsoide'?[3,2,1]:[2,2,2];
        const center=map(0,0);ctx.ellipse(...center,L*radii[a]/(limites[a][1]-limites[a][0]),L*radii[b]/(limites[b][1]-limites[b][0]),0,0,2*Math.PI);
      }else{
        const low=u=>exemplo==='dois'?u*u:0;
        const high=u=>exemplo==='paraboloide'?4-u*u:exemplo==='cone'?2-Math.abs(u):exemplo==='dois'?8-u*u:4;
        for(let i=0;i<=256;i++){const u=-2+4*i/256;const p=map(u,low(u));i?ctx.lineTo(...p):ctx.moveTo(...p);}
        for(let i=256;i>=0;i--){const u=-2+4*i/256;ctx.lineTo(...map(u,high(u)));}
        ctx.closePath();
      }
      ctx.fill();return c;
    }
    ctx.beginPath();
    triangulos.forEach(tri => {
      const [p,q,r] = tri.map(xy);
      const ordem = (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]) < 0 ? [r,q] : [q,r];
      ctx.moveTo(...p);
      ordem.forEach(v => ctx.lineTo(...v));
      ctx.closePath();
    });
    ctx.fill('nonzero');
    ctx.stroke();
    return c;
  }
  function descricao(nome) {
    const [h,v] = nome;
    const radial = h+'² + '+v+'²';
    if (exemplo === 'esfera' || (nome === 'xy' && exemplo && exemplo !== 'elipsoide')) return ['Disco de raio 2 · '+radial+' ≤ 4', 'Fronteira: '+radial+' = 4.'];
    if (exemplo === 'elipsoide') {
      const coef = {x:'9',y:'4',z:'1'};
      const expr = h+'²/'+coef[h]+' + '+v+'²/'+coef[v];
      return ['Elipse preenchida · '+expr+' ≤ 1','Fronteira: '+expr+' = 1.'];
    }
    if (exemplo === 'paraboloide') return ['−2 ≤ '+h+' ≤ 2 e 0 ≤ z ≤ 4 − '+h+'²','Fronteira: z = 0 e z = 4 − '+h+'².'];
    if (exemplo === 'cilindro') return ['Retângulo · −2 ≤ '+h+' ≤ 2 e 0 ≤ z ≤ 4','Fronteira: '+h+' = ±2, z = 0 e z = 4.'];
    if (exemplo === 'cone') return ['Triângulo · 0 ≤ z ≤ 2 − |'+h+'|','Fronteira: z = 0 e z = 2 ± '+h+' nos respectivos lados.'];
    if (exemplo === 'dois') return ['−2 ≤ '+h+' ≤ 2 e '+h+'² ≤ z ≤ 8 − '+h+'²','Fronteira: z = '+h+'² e z = 8 − '+h+'².'];
    return ['Região aproximada por amostragem','A fronteira estimada é o contorno da região colorida.'];
  }
  function mostrar(nome) {
    plano = nome;
    const [a,b] = planos[nome];
    const c = $('2d'), ctx = c.getContext('2d'), x = 60, y = 18, s = 340;
    ctx.clearRect(0,0,c.width,c.height);
    const mascara = raster(nome);
    const escala = s / Math.max(limites[a][1]-limites[a][0],limites[b][1]-limites[b][0]);
    const w = (limites[a][1]-limites[a][0])*escala, altura=(limites[b][1]-limites[b][0])*escala;
    ctx.strokeStyle = '#eee7f2';
    ctx.beginPath();
    for (let i = 1; i < 4; i++) {
      const h = x + i * w / 4, v = y + i * altura / 4;
      ctx.moveTo(h,y); ctx.lineTo(h,y + altura);
      ctx.moveTo(x,v); ctx.lineTo(x + w,v);
    }
    ctx.stroke();
    ctx.drawImage(mascara,x,y,w,altura);
    ctx.strokeStyle = '#776488'; ctx.strokeRect(x,y,w,altura);
    ctx.fillStyle = '#342148'; ctx.font = '14px sans-serif';
    const fmt = n => n.toLocaleString('pt-BR',{maximumFractionDigits:2});
    ctx.fillText(nome[0],x+w+10,y+altura);
    ctx.fillText(nome[1],x-15,y-4);
    for (let i=0; i<=4; i++) {
      const h = x+i*w/4, v = y+altura-i*altura/4;
      ctx.fillRect(h,y+altura,1,5); ctx.fillRect(x-5,v,5,1);
      ctx.fillText(fmt(limites[a][0]+i*(limites[a][1]-limites[a][0])/4),h-11,y+altura+20);
      ctx.fillText(fmt(limites[b][0]+i*(limites[b][1]-limites[b][0])/4),7,v+4);
    }
    $('2d-titulo').textContent = 'Projeção no plano '+nome;
    c.closest('.proj-mapa').dataset.projPlano = nome;
    paredes.forEach(parede => {
      parede.material.opacity = parede.userData.plano === nome ? 0.63 : 0.38;
    });
    const [regiao,fronteira] = descricao(nome);
    $('regiao').textContent = regiao;
    $('fronteira').textContent = fronteira;
    $('estimativa').textContent = exemplo ? 'O desenho é uma aproximação numérica da região descrita.' : estimarFaixas(mascara, nome, a, b, fmt);
    c.setAttribute('aria-label', regiao + '. ' + fronteira);
    document.querySelectorAll('[data-plano]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.plano === nome)));
  }
  function estimarFaixas(mascara, nome, a, b, fmt) {
    const n=mascara.width;
    const pixels=mascara.getContext('2d').getImageData(0,0,n,n).data;
    const faixas=[];
    for(const coluna of [n/4,n/2,3*n/4]) {
      const coordA=limites[a][0]+(coluna+.5)/n*(limites[a][1]-limites[a][0]);
      const coordB=y=>limites[b][1]-(y+.5)/n*(limites[b][1]-limites[b][0]);
      let inicio=-1;
      for(let y=0;y<=n;y++) {
        const preenchido=y<n&&pixels[4*(y*n+coluna)+3]>127;
        if(preenchido&&inicio===-1) inicio=y;
        if(!preenchido&&inicio!==-1) {
          faixas.push(nome[0]+' ≈ '+fmt(coordA)+': '+fmt(coordB(y-1))+' ≤ '+nome[1]+' ≤ '+fmt(coordB(inicio)));
          inicio=-1;
        }
      }
    }
    return faixas.length?'Fatias aproximadas da região: '+faixas.join(' · ')+'.':'Nenhuma faixa detectada nas três colunas de amostragem.';
  }
  function desenhar() {
    if (!renderer) return;
    while (cena.children.length) {
      const item = cena.children[0]; cena.remove(item);
      if (item.geometry) item.geometry.dispose();
      if (item.material) { if (item.material.map) item.material.map.dispose(); item.material.dispose(); }
    }
    const geom = new THREE.BufferGeometry();
    geom.addAttribute('position', new THREE.BufferAttribute(new Float32Array(triangulos.flat(2)),3));
    geom.computeVertexNormals();
    cena.add(new THREE.Mesh(geom,new THREE.MeshNormalMaterial({side:THREE.DoubleSide,transparent:true,opacity:0.72})));
    paredes = Object.entries(planos).map(([nome,[a,b,c]]) => {
      const vertices = [[0,0],[1,0],[1,1],[0,1]].map(([u,v]) => {
        const p = [];
        p[a] = limites[a][u]; p[b] = limites[b][v]; p[c] = limites[c][0];
        return p;
      });
      const geo = new THREE.BufferGeometry();
      geo.addAttribute('position',new THREE.BufferAttribute(new Float32Array(vertices.flat()),3));
      geo.addAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,1,0,1,1,0,1]),2));
      geo.setIndex([0,1,2,0,2,3]);
      const map = new THREE.CanvasTexture(raster(nome));
      const obj = new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map,transparent:true,opacity:0.55,side:THREE.DoubleSide,depthWrite:false}));
      obj.userData.plano = nome;
      cena.add(obj);
      cena.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({
        color: cores[nome], transparent: true, opacity: 0.48
      })));
      return obj;
    });
  }
  function atualizar(id) {
    try {
      const novos = [...$('partes').children].flatMap(malha);
      if (!novos.length) throw Error('Nenhuma superfície encontrada nesses limites.');
      triangulos = novos;
      limites = [0,1,2].map(i => {
        let min=0,max=0;
        triangulos.forEach(tri => tri.forEach(p => { min=Math.min(min,p[i]); max=Math.max(max,p[i]); }));
        const margem = Math.max(0.35,(max-min)*0.09);
        return [min-margem,max+margem];
      });
      exemplo = id;
      desenhar(); mostrar(plano); restaurar();
      $('status').textContent = 'Projeções atualizadas.';
    } catch (erro) { $('status').textContent = erro.message; }
  }
  function restaurar() {
    if (!camera || !limites) return;
    const centro = limites.map(([min,max]) => (min+max)/2);
    const d = Math.max(...limites.map(([min,max]) => max-min));
    controles.target.set(...centro);
    camera.position.set(centro[0]+d*1.25,centro[1]+d*1.05,centro[2]+d*0.85);
    controles.update();
  }
  try {
    renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
    $('3d').append(renderer.domElement);
    renderer.domElement.setAttribute('aria-label', 'Cena 3D. Use as setas para girar, mais e menos para zoom e zero para restaurar a vista.');
    camera = new THREE.PerspectiveCamera(42,1,0.001,1e7);
    camera.up.set(0,0,1);
    cena = new THREE.Scene();
    controles = new THREE.OrbitControls(camera, renderer.domElement);
    AulaTecladoOrbita(renderer.domElement, camera, controles, restaurar);
    new ResizeObserver(() => {
      const w = $('3d').clientWidth, h = $('3d').clientHeight;
      if (w && h) { camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h); }
    }).observe($('3d'));
    let down;
    renderer.domElement.addEventListener('pointerdown', e => { down=[e.clientX,e.clientY]; });
    renderer.domElement.addEventListener('pointerup', e => {
      if (!down || Math.hypot(e.clientX-down[0],e.clientY-down[1])>5) return;
      const r = renderer.domElement.getBoundingClientRect(), ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
      const hit = ray.intersectObjects(paredes)[0];
      if (hit) mostrar(hit.object.userData.plano);
    });
    function frame() { renderer.render(cena,camera); requestAnimationFrame(frame); }
    requestAnimationFrame(frame);
  } catch (_) { $('3d').textContent = 'O gráfico 3D precisa de WebGL. Use os botões dos planos para visualizar as projeções em 2D.'; renderer = null; }
  function preset() { $('partes').replaceChildren(); presets[$('exemplo').value].forEach(adicionar); atualizar($('exemplo').value); }
  $('exemplo').onchange = preset;
  $('adicionar').onclick = () => adicionar();
  $('form').onsubmit = e => { e.preventDefault(); atualizar(null); };
  $('restaurar').onclick = restaurar;
  $('tela').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else $('3d').closest('.proj-visual').requestFullscreen(); };
  document.querySelectorAll('[data-plano]').forEach(btn => { btn.onclick = () => { if (triangulos) mostrar(btn.dataset.plano); }; });
  preset();
})();

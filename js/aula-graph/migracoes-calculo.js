/* Curvas, campos, limites, integrais de linha e Stokes. */
(function (M) {
  'use strict';
  const G=AulaGraph;
  const {atividades:A,cores:C,num,texto,lista,check,fmt,tupla,vetor,exp,intervalo,escala,soma,sub,cruz,unidade,produto,origem:O,tau,passo}=M;
  const grau=Math.PI/180;
  const deriv=(f,t,h=1e-5)=>escala(sub(f(t+h),f(t-h)),1/(2*h));
  const norm=Math.hypot;
  const funcs=(v,names)=>v.map(text=>exp(text,names));
  const funcV=(v,names)=>{const fs=funcs(v,names); return (...x)=>fs.map(f=>f(...x));};
  const integral=(f,a,b)=>G.atividade2d.integrate(f,a,b,1e-8);
  const campoFluxo=(F,p,h,n)=>G.campoVetorial.linhaDeFluxo(F,p,h,n);
  const azimute=(r,t,z=0)=>[r*Math.cos(t),r*Math.sin(t),z];

  // As setas são reamostradas pelo plano sobre a janela visível: o campo não some ao afastar o zoom.
  function campoSetas(p,F,divisoes=15) {
    p.campo2(F,C.azul,{divisoes,opacidade:.72});
  }
  // Linha de fluxo que segue até sair de um raio grande ou parar numa carga/singularidade.
  const fluxoLongo=(F,s,h,n,raio=80)=>{
    const l=campoFluxo(F,s,h,n),fim=l.findIndex(q=>!q.every(Number.isFinite)||norm(...q)>raio);
    return fim<0?l:l.slice(0,fim);
  };
  const campos={
    rotacional:(x,y)=>[-y,x],expansivo:(x,y)=>[x,y],contratil:(x,y)=>[-x,-y],uniforme:()=>[1,.65]
  };
  A['campo-vetorial']={
    titulo:'Campo vetorial em movimento',dimensao:'2d',escala:()=>6.5,
    campos:[lista('campo','Campo',[['rotacional','Rotacional'],['expansivo','Expansivo'],['contratil','Contrátil'],['uniforme','Uniforme']]),
      num('t','Posição das partículas',18,0,100,1),check('linhas','Mostrar trajetórias',true),num('densidade','Densidade da grade',14,6,22,1)],
    animar:'t',
    desenhar(p,v) {
      const F=campos[v.campo];
      campoSetas(p,F,v.densidade);
      const sementes=Array.from({length:9},(_,i)=>azimute(2.5,i*tau/9).slice(0,2));
      const linhas=sementes.map(s=>fluxoLongo((x,y)=>escala(unidade(F(x,y)),3),s,.035,105,40));
      if(v.linhas)p.linhas2(linhas,C.verde,{opacidade:.53});
      linhas.filter(a=>a.length).forEach(a=>p.ponto2(a[Math.round((a.length-1)*v.t/100)],'',C.rosa,null,null,4));
      return 'Divergência = '+fmt(G.campoVetorial.divergente(F,1,1))+' · rotacional = '+fmt(G.campoVetorial.rotacional(F,1,1));
    }
  };

  A['campo-eletrico']={
    titulo:'Campo elétrico de um dipolo',dimensao:'2d',escala:()=>5.5,
    campos:[lista('sinais','Sinais das cargas',[['pn','Positiva / negativa'],['pp','Positiva / positiva'],['nn','Negativa / negativa']]),
      num('q2','Módulo da segunda carga',1,1,5,.1),texto('p1','Posição de q₁ (x; y)','-1.8; 0'),texto('p2','Posição de q₂ (x; y)','1.8; 0'),
      check('linhas','Linhas de campo',true),check('energia','Linhas equipotenciais'),check('densa','Grade mais densa')],
    desenhar(p,v){
      const [a,b]=[vetor(v.p1,2),vetor(v.p2,2)];
      const q1=v.sinais[0]==='p'?1:-1,q2=v.q2*(v.sinais[1]==='p'?1:-1);
      function componente(pos,q,x,y){
        const d=sub([x,y],pos),r=norm(...d);
        return r<.19?[NaN,NaN]:escala(d,q/r**3);
      }
      const F=(x,y)=>soma(componente(a,q1,x,y),componente(b,q2,x,y));
      campoSetas(p,F,v.densa?22:14);
      if(v.energia){
        const V=(x,y)=>q1/norm(x-a[0],y-a[1])+q2/norm(x-b[0],y-b[1]);
        p.niveis2(V,[-1,-.5,-.25,0,.25,.5,1],C.laranja,{opacidade:.6,n:110});
      }
      if(v.linhas){
        const seed=[...Array(8).keys()];
        for(const [origem,q] of [[a,q1],[b,q2]]){
          const linhas=seed.map((_,i)=>fluxoLongo((x,y)=>escala(unidade(F(x,y)),Math.sign(q)),
            soma(origem,azimute(.24,i*tau/seed.length).slice(0,2)),.10,600));
          p.linhas2(linhas,C.verde,{opacidade:.65});
        }
      }
      for(const [i,pos,q] of [[1,a,q1],[2,b,q2]]){
        p.ponto2(pos,'q'+i+(q>0?'+':'−'),q>0?C.rosa:C.azul,(x,y)=>{
          p.trocar({['p'+i]:x.toFixed(3)+'; '+y.toFixed(3)});p.calcular();
        },null,9);
      }
      return 'q₁ = '+fmt(q1)+' · q₂ = '+fmt(q2)+'\nArraste as cargas para mudar suas posições.';
    }
  };

  A['fluxo']={
    titulo:'Fluxo através de um plano',dimensao:'3d',escala:()=>3.4,
    campos:[num('forca','Módulo do campo',1,0,5,.1),num('area','Área do plano',1,.2,8,.1),num('angulo','Ângulo entre o campo e a normal (graus)',0,0,180,1),check('vetores','Mostrar o campo',true)],
    desenhar(p,v) {
      const t=v.angulo*grau,n=[Math.sin(t),0,Math.cos(t)],u=[Math.cos(t),0,-Math.sin(t)],l=Math.sqrt(v.area)/2;
      p.plano(O,u,[0,1,0],{u:[-l,l],v:[-l,l],cor:C.azul,opacidade:.46,nu:6,nv:6});
      p.vetor3(O,escala(n,1.55),C.rosa);
      if(v.vetores)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)p.vetor3([i*.65,j*.65,-.9],[i*.65,j*.65,-.9+Math.min(2.7,v.forca)*.75],C.verde);
      return 'Φ = |F| A cos(θ) = '+fmt(v.forca*v.area*Math.cos(t))+'\nVetor normal: '+tupla(n);
    }
  };

  function limitePresets(id){
    return ({existe:'x^2+y^2',primeiro:'(x^2-y^2)/(x^2+y^2)',segundo:'(x^2+2y^2)/(x^2-y^2)'})[id];
  }
  A['limite-duas-var']={
    titulo:'Limite de função de duas variáveis',dimensao:'3d',
    campos:[lista('ex','Exemplo',[['existe','Limite igual a 0'],['primeiro','Caminhos com limites 1 e −1'],['segundo','Caminhos com limites 1 e −2'],['custom','Função personalizada']]),
      texto('f','Função f(x, y)','x^2+y^2'),texto('p','Ponto de aproximação (x₀; y₀)','0; 0'),
      num('r','Distância de aproximação',.5,.015,2,.015),num('angulo','Direção (graus)',35,0,360,1),
      lista('traj','Caminho adicional',[['reta','Reta'],['parabola','Parábola']])],
    aoEditar(id,campos){if(id==='f')campos.ex.value='custom';if(id==='ex'){const s=limitePresets(campos.ex.value);if(s)campos.f.value=s;}},
    escala:v=>{const [a,b]=vetor(v.p,2);return {tamanho:3.6,centro:[a,b,0]};},
    desenhar(p,v){
      const f=exp(v.f,['x','y']),[a,b]=vetor(v.p,2),ang=v.angulo*grau;
      const grafico=(x,y)=>{const z=f(x,y);return Number.isFinite(z)&&Math.abs(z)<6?z:NaN;};
      p.superficie(grafico,[a-2.1,a+2.1],[b-2.1,b+2.1],{opacidade:.45,n:40});
      const caminho=(t,modo)=>modo==='parabola'?[a+t*Math.cos(ang),b+t*Math.sin(ang)+t*t]:[a+t*Math.cos(ang),b+t*Math.sin(ang)];
      p.curva3(t=>[a+t,b,grafico(a+t,b)],[.015,2],C.laranja);
      p.curva3(t=>[a,b+t,grafico(a,b+t)],[.015,2],C.verde);
      p.curva3(t=>{const q=caminho(t,v.traj);return [...q,grafico(...q)];},[.015,2],C.rosa);
      const q=caminho(v.r,v.traj),z=grafico(...q);
      if(Number.isFinite(z))p.ponto3([...q,z],{rotulo:'D',raio:.105,cor:C.rosa,arrastavel:true,normal:[0,0,1],
        aoMover(pos){const r=Math.max(.015,Math.min(2,norm(pos[0]-a,pos[1]-b)));p.trocar({r});p.resultado('Distância de D ≈ '+fmt(r));},aoSoltar(){p.calcular();}});
      return 'Aproximação por x: '+fmt(f(a+v.r,b))+' · por y: '+fmt(f(a,b+v.r))+' · caminho escolhido: '+fmt(f(...q));
    }
  };

  const camposTempo=[texto('a','Parâmetro inicial','0'),texto('b','Parâmetro final','2pi'),num('t','Posição na curva (%)',50,0,100,1)];
  A['funcoes-vetoriais']={
    titulo:'Funções vetoriais no espaço',dimensao:'3d',
    campos:[texto('x','x(t)','2cos(t)'),texto('y','y(t)','2sen(t)'),texto('z','z(t)','t/3'),...camposTempo,check('projecao','Mostrar projeção no plano xy',true)],
    animar:'t',
    escala(v){
      // Enquadra a curva: o maior |coordenada| ao longo do intervalo, com folga.
      try{
        const f=funcV([v.x,v.y,v.z],['t']),dom=intervalo(v.a,v.b);let m=1;
        for(let i=0;i<=80;i++){const q=f(passo(...dom,i/80));if(q.every(Number.isFinite))m=Math.max(m,...q.map(Math.abs));}
        return Math.min(60,Math.round(m*1.3*10)/10);
      }catch(e){return 4;}
    },
    desenhar(p,v){
      const f=funcV([v.x,v.y,v.z],['t']),dom=intervalo(v.a,v.b);
      const t=passo(...dom,v.t/100),pt=f(t),d=deriv(f,t);
      p.curva3(f,dom,C.roxo,{n:300});
      if(v.projecao)p.curva3(t=>[...f(t).slice(0,2),0],dom,C.cinza);
      p.ponto3(pt,{rotulo:'P',raio:.11,cor:C.rosa});
      p.vetor3(O,pt,C.azul);
      p.vetor3(pt,soma(pt,escala(unidade(d),1.1)),C.laranja);
      return 't = '+fmt(t)+' · r(t) = '+tupla(pt)+' · r′(t) = '+tupla(d);
    }
  };

  const polares={
    cardioid:['1+cos(t)','sen(t)','0','2pi'],flat:['1+cos(t)','0','0','2pi'],spiral:['1+t/4','t/4','0','6pi'],
    rose:['2cos(3t)','sen(2t)','0','2pi'],surface:['1+cos(t)','0','0','2pi']
  };
  A['polares-3d']={
    titulo:'Curvas polares em 3D',dimensao:'3d',escala:v=>v.ex==='spiral'?6.2:3.5,
    campos:[lista('ex','Exemplo',[['cardioid','Cardioide espacial'],['flat','Cardioide plana'],['spiral','Espiral ascendente'],['rose','Rosácea espacial'],['surface','Superfície de cardioide']]),
      texto('r','Raio r(t)','1+cos(t)'),texto('z','Altura z(t)','sen(t)'),...camposTempo],
    animar:'t',
    aoEditar(id,k){if(id==='ex'){[k.r.value,k.z.value,k.a.value,k.b.value]=polares[k.ex.value];k.z.disabled=k.ex.value==='surface';}},
    desenhar(p,v){
      const r=exp(v.r,['t']),h=exp(v.z,['t']),dom=intervalo(v.a,v.b);
      if(dom[1]-dom[0]>100*Math.PI)throw new Error('Use um intervalo de até 50 voltas.');
      if(v.ex==='surface'){
        const f=(u,w)=>[r(u)*Math.sin(u)*Math.sin(w),r(u)*Math.sin(u)*Math.cos(w),r(u)*Math.cos(u)];
        p.param(f,dom,[0,Math.PI],{opacidade:.58,n:34});
        p.curva3(t=>f(t,0),dom,C.laranja);
        return 'Perfil no plano yz e rotação de 0 a π ao redor de z.';
      }
      const f=t=>azimute(r(t),t,h(t)),t=passo(...dom,v.t/100),pt=f(t);
      p.curva3(f,dom,C.roxo,{n:450});p.curva3(t=>azimute(r(t),t),dom,C.cinza);
      p.ponto3(pt,{rotulo:'P',raio:.1,cor:C.rosa});
      return 't = '+fmt(t)+' · r = '+fmt(r(t))+' · z = '+fmt(h(t))+' · P '+tupla(pt);
    }
  };

  A['integral-linha']={
    titulo:'Integral de linha de campo escalar',dimensao:'3d',
    campos:[texto('x','x(t)','4+3cos(t)'),texto('y','y(t)','4+sen(-t)'),texto('a','t inicial','0'),texto('b','t final','pi'),
      texto('h','Campo escalar h(x, y)','x+y'),num('t','Porção do caminho (%)',100,0,100,1),check('mostrar','Mostrar o campo escalar',true)],
    animar:'t',escala:()=>({tamanho:7,centro:[3,3,4]}),
    desenhar(p,v){
      const q=funcV([v.x,v.y],['t']),h=exp(v.h,['x','y']),dom=intervalo(v.a,v.b);
      const b=passo(...dom,v.t/100);
      const pt=q(b),altura=h(...pt);
      const integralParcial=integral(t=>h(...q(t))*norm(...deriv(q,t)),dom[0],b);
      p.curva3(t=>[...q(t),0],dom,C.roxo);
      if(v.mostrar){
        p.superficie(h,[0,7],[0,7],{cor:C.azul,opacidade:.18,n:18});
        if(b>dom[0])p.param((t,w)=>[...q(t),w*h(...q(t))],[dom[0],b],[0,1],{cor:C.verde,opacidade:.54});
      }
      p.ponto3([...pt,0],{rotulo:'P',raio:.14,cor:C.rosa});
      p.vetor3([...pt,0],[...pt,altura],C.laranja);
      return 't = '+fmt(b)+' · h(P) = '+fmt(altura)+' · ∫ h ds ≈ '+fmt(integralParcial);
    }
  };

  A['superficie-de-revolucao']={
    titulo:'Superfície de revolução',dimensao:'3d',
    campos:[texto('f','Função y = f(x)','raiz(x)'),texto('a','Limite inicial','0'),texto('b','Limite final','4'),
      lista('eixo','Eixo de rotação',[['x','Eixo x'],['y','Eixo y']]),num('angulo','Ângulo de rotação (graus)',360,0,360,1),
      check('regiao','Mostrar a região sob o perfil',true)],
    animar:'angulo',escala:()=>5.5,
    desenhar(p,v){
      const f=exp(v.f,['x']),dom=intervalo(v.a,v.b),ang=v.angulo*grau;
      p.curva3(x=>[x,f(x),0],dom,C.laranja);
      if(v.regiao)p.param((x,t)=>[x,t*f(x),0],dom,[0,1],{cor:C.laranja,opacidade:.24});
      if(!ang)return 'Ângulo de rotação = 0. O perfil original está destacado.';
      const curva=(x,t)=>v.eixo==='x'?[x,f(x)*Math.cos(t),f(x)*Math.sin(t)]:[x*Math.cos(t),f(x),x*Math.sin(t)];
      p.param(curva,dom,[0,ang],{opacidade:.65,n:36,cor:C.roxo});
      let total=0,anterior=[dom[0],f(dom[0])];
      for(let i=1;i<=380;i++){
        const x=passo(...dom,i/380),atual=[x,f(x)],r=v.eixo==='x'?1:0;
        total+=norm(...sub(atual,anterior))*ang*(Math.abs(anterior[r])+Math.abs(atual[r]))/2;
        anterior=atual;
      }
      return 'Rotação em torno de '+v.eixo+' · ângulo = '+fmt(v.angulo)+'° · área da superfície ≈ '+fmt(total);
    }
  };

  // Superfície do Stokes em dois modos: paramétrica (u, v) com curva informada, ou gráfico
  // z = f(x, y) sobre um disco ou um retângulo, com a borda calculada automaticamente.
  const stokesSplit=(s,n)=>{const a=s.split(';').map(s=>s.trim());if(a.length!==n)throw new Error('Separe as componentes com ponto e vírgula.');return a;};
  function stokesSuperficie(v){
    if(v.modo==='param'){
      const s=funcV(stokesSplit(v.s,3),['u','v']),c=funcV(stokesSplit(v.c,3),['t']);
      return {s,u:intervalo(...stokesSplit(v.u,2)),w:intervalo(...stokesSplit(v.v,2)),
        bordas:[{c,t:intervalo(...stokesSplit(v.t,2))}],auto:false};
    }
    const f=exp(v.f,['x','y']);
    const g=(x,y)=>[x,y,f(x,y)];
    if(v.regiao==='retangulo'){
      const [a,b]=intervalo(...stokesSplit(v.rx,2)),[c,d]=intervalo(...stokesSplit(v.ry,2));
      if(!(b>a&&d>c))throw new Error('Use intervalos crescentes para x e para y.');
      // Lados percorridos no sentido anti-horário visto de cima (normal para cima).
      const lado=(p0,p1)=>({c:t=>g(p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t),t:[0,1]});
      return {s:(x,y)=>g(x,y),u:[a,b],w:[c,d],auto:true,
        bordas:[lado([a,c],[b,c]),lado([b,c],[b,d]),lado([b,d],[a,d]),lado([a,d],[a,c])]};
    }
    const [x0,y0]=vetor(v.centro,2),R=Number(String(v.R).replace(',','.'));
    if(!(R>0)||!Number.isFinite(R))throw new Error('O raio do disco precisa ser um número positivo.');
    return {s:(r,th)=>g(x0+r*Math.cos(th),y0+r*Math.sin(th)),u:[0,R],w:[0,tau],auto:true,
      bordas:[{c:t=>g(x0+R*Math.cos(t),y0+R*Math.sin(t)),t:[0,tau]}]};
  }
  function marcaDeOrientacao(p) {
    const THREE = window.THREE;
    const grupo = new THREE.Group();
    for (const [fator, cor, ordem] of [[1.28,0xfff5e8,10],[1,0xc3490b,11]]) {
      const pontos = [[-.43,-.35],[-.2,-.35],[.48,0],[-.2,.35],[-.43,.35],[.18,0]];
      const posicoes = pontos.flatMap(([a,b]) => [a*fator,b*fator,0]);
      const geometria = new THREE.BufferGeometry();
      geometria.addAttribute('position', new THREE.BufferAttribute(new Float32Array(posicoes),3));
      geometria.setIndex([0,1,2,0,2,5,5,2,3,5,3,4]);
      // O contorno claro mantém a indicação legível sobre a malha translúcida.
      const material = new THREE.MeshBasicMaterial({
        color:cor, side:THREE.DoubleSide, depthTest:false, depthWrite:false, transparent:true
      });
      const marca = new THREE.Mesh(geometria,material);
      marca.renderOrder = ordem;
      grupo.add(marca);
    }
    p.cena.cena.add(grupo);
    return p.put(grupo);
  }

  function orientarBorda(p,bordas) {
    const THREE = window.THREE;
    const marcas = Array.from({length:4},()=>marcaDeOrientacao(p));
    const desvio=bordas.length>1 ? .055 : .018;
    function mover(fase) {
      marcas.forEach((marca,i)=>{
        const k=((fase+(i+.5)/4)%1)*bordas.length;
        const {c,t}=bordas[Math.floor(k)];
        const fracao=k%1, amostra=Math.max(desvio,Math.min(1-desvio,fracao));
        const de=c(passo(...t,amostra-desvio)),ate=c(passo(...t,amostra+desvio));
        const delta=sub(ate,de),comprimento=norm(...delta),centro=c(passo(...t,fracao));
        marca.visible=centro.every(Number.isFinite)&&Number.isFinite(comprimento)&&comprimento>0;
        if(!marca.visible)return;
        const x=new THREE.Vector3(...delta).normalize();
        const y=new THREE.Vector3().crossVectors(x,Math.abs(x.z)<.85 ? new THREE.Vector3(0,0,1) : new THREE.Vector3(0,1,0)).normalize();
        const z=new THREE.Vector3().crossVectors(x,y);
        marca.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));
        marca.position.set(...centro);
        marca.scale.setScalar(comprimento);
      });
      p.cena.atualizar();
    }
    mover(0);
    p.aoAnimar(mover);
  }
  const doGrafico=v=>v.modo!=='param',doParam=v=>v.modo==='param';
  A['stokes']={
    titulo:'Teorema de Stokes',dimensao:'3d',animarCena:true,
    escala(v){
      try{
        const {s,u,w,bordas}=stokesSuperficie(v);let m=1;
        for(let i=0;i<=12;i++)for(let j=0;j<=12;j++){const q=s(passo(...u,i/12),passo(...w,j/12));if(q.every(Number.isFinite))m=Math.max(m,...q.map(Math.abs));}
        for(const {c,t} of bordas)for(let i=0;i<=24;i++){const q=c(passo(...t,i/24));if(q.every(Number.isFinite))m=Math.max(m,...q.map(Math.abs));}
        return Math.min(60,Math.max(1.5,Math.round(m*1.25*10)/10));
      }catch(e){return 4.8;}
    },
    campos:[lista('modo','Como descrever a superfície',[['param','Parametrização x(u,v); y(u,v); z(u,v)'],['grafico','Gráfico z = f(x, y), borda automática']]),
      {...texto('s','Superfície x(u,v); y(u,v); z(u,v)','3sen(u)cos(v); 3sen(u)sen(v); 3cos(u)'),mostrarSe:doParam},
      {...texto('u','Intervalo de u (início; fim)','0; pi/2'),mostrarSe:doParam},{...texto('v','Intervalo de v (início; fim)','0; 2pi'),mostrarSe:doParam},
      {...texto('c','Curva x(t); y(t); z(t)','3cos(t); 3sen(t); 0'),mostrarSe:doParam},{...texto('t','Intervalo de t (início; fim)','0; 2pi'),mostrarSe:doParam},
      {...texto('f','Superfície z = f(x, y)','4 - x^2 - y^2'),mostrarSe:doGrafico},
      {...lista('regiao','Região no plano xy',[['disco','Disco de centro e raio dados'],['retangulo','Retângulo [a, b] × [c, d]']]),mostrarSe:doGrafico},
      {...texto('centro','Centro do disco (x; y)','0; 0'),mostrarSe:v=>doGrafico(v)&&v.regiao!=='retangulo'},
      {...texto('R','Raio do disco','2'),mostrarSe:v=>doGrafico(v)&&v.regiao!=='retangulo'},
      {...texto('rx','Intervalo de x (a; b)','-1; 1'),mostrarSe:v=>doGrafico(v)&&v.regiao==='retangulo'},
      {...texto('ry','Intervalo de y (c; d)','-1; 1'),mostrarSe:v=>doGrafico(v)&&v.regiao==='retangulo'},
      texto('F','Campo F₁; F₂; F₃','x*z; y*z; x*y'),check('campo','Mostrar amostras do campo',false)],
    desenhar(p,v){
      const F=funcV(stokesSplit(v.F,3),['x','y','z']);
      const {s,u,w,bordas,auto}=stokesSuperficie(v);
      function rot(q){
        const h=1e-5,d=[];
        for(let i=0;i<3;i++){const a=q.slice(),b=q.slice();a[i]+=h;b[i]-=h;d.push(escala(sub(F(...a),F(...b)),1/(2*h)));}
        return [d[1][2]-d[2][1],d[2][0]-d[0][2],d[0][1]-d[1][0]];
      }
      let circ=0;
      for(const {c,t} of bordas)circ+=integral(x=>produto(F(...c(x)),deriv(c,x)),...t);
      const fluxo=G.riemann.integralDupla((a,b)=>produto(rot(s(a,b)),cruz(deriv(x=>s(x,b),a),deriv(y=>s(a,y),b))),u,w,G.atividade2d.integrate);
      p.param(s,u,w,{opacidade:.52,cor:C.roxo,malha:true,n:24});
      for(const {c,t} of bordas)p.curva3(c,t,C.laranja,{n:bordas.length>1?80:340});
      orientarBorda(p,bordas);
      if(v.campo)for(let i=1;i<6;i++)for(let j=0;j<8;j++){
        const q=s(passo(...u,i/6),passo(...w,j/8));
        p.vetor3(q,soma(q,escala(unidade(F(...q)),.52)),C.verde);
      }
      return 'Circulação ∮ F·dr ≈ '+fmt(circ)+' · fluxo de rot F ≈ '+fmt(fluxo)+'\n'+(auto
        ?'A borda é calculada a partir da região e percorrida no sentido anti-horário visto de cima, com o vetor normal apontando para cima.'
        :'A igualdade pressupõe que a curva seja a borda orientada da superfície.')
        +'\nAs pontas laranja indicam o sentido de percurso da borda.';
    }
  };
})(AulaGraph.migracao);

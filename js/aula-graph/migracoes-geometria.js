/* Coordenadas, cortes de quádricas e projeção de sólidos. */
(function (M) {
  'use strict';
  const { atividades:A, cores:C, num, texto, lista, check, fmt, tupla, vetor, escalar, exp,
    intervalo, escala, soma, sub, cruz, unidade, produto, origem:O, tau, clamp } = M;
  const G = AulaGraph;
  const grau = Math.PI/180;
  const circular = (r,t,z=0)=>[r*Math.cos(t),r*Math.sin(t),z];

  // Tubo fino em volta de uma curva: deixa caminhos e arcos de ângulo visíveis (linhas de 1 px somem no 3D).
  function tubo(p,c,t,cor,raio=.035,amostras=72) {
    const quadro=s=>{
      const h=1e-4*(t[1]-t[0]), T=unidade(sub(c(s+h),c(s-h)));
      const N=unidade(cruz(T,Math.abs(T[2])<.9?[0,0,1]:[1,0,0]));
      return [N,cruz(T,N)];
    };
    return p.param((s,a)=>{ const q=c(s), [N,B]=quadro(s); return q.map((x,i)=>x+raio*(Math.cos(a)*N[i]+Math.sin(a)*B[i])); },
      t,[0,tau],{nu:amostras,nv:8,malha:false,cor,opacidade:1});
  }
  const dourado='#d39b12';
  const graus=a=>fmt(Math.round(a/grau*10)/10)+'°';
  const passo05=x=>Math.round(x*20)/20;

  // Coordenadas esféricas: ao fixar θ o ponto percorre a circunferência horizontal; ao fixar φ, o meridiano.
  A['coordenadas-esfericas'] = {titulo:'Coordenadas esféricas',dimensao:'3d',escala:()=>4.4,
    campos:[num('r','Raio ρ',2,.25,4,.05),num('phi','Ângulo azimutal φ (graus)',38,0,360,1),num('theta','Ângulo polar θ (graus)',57,0,180,1),
      lista('modo','Durante o arraste do ponto',[['livre','Sem fixar'],['theta','Fixar θ'],['phi','Fixar φ']]),
      check('mostrar','Mostrar esfera',true)],
    desenhar(p,v) {
      const M=AulaCoordinates, r=v.r, th=v.theta*grau, ph=v.phi*grau;
      const S=(t,f)=>M.sphere(r,t,f), P=S(th,ph);
      const suporte=p.param((t,s)=>S(s,t),[0,tau],[0,Math.PI],{cor:C.azul,opacidade:.13});
      p.cena.mostrar(suporte,v.mostrar);
      p.curva3(t=>circular(r,t),[0,tau],C.cinza);                       // equador
      if(v.modo==='theta') tubo(p,t=>S(th,t),[0,tau],dourado,.045);      // paralelo de θ fixo
      else if(v.modo==='phi') tubo(p,t=>S(t,ph),[0,Math.PI],dourado,.045); // meridiano de φ fixo
      const ra=Math.max(.5,.36*r);
      let medidas=[],quadro=null;
      function desenharMedidas(pos,polar,azimute) {
        medidas.forEach(obj=>p.remover(obj));
        const [x,y,z]=pos;
        medidas=[
          p.vetor3(O,pos,C.roxo),
          p.curva3(t=>[t*x,t*y,0],[0,1],C.cinza,{n:2}),
          p.curva3(t=>[x,y,t*z],[0,1],C.cinza,{n:2})
        ];
        if(v.modo==='livre') {
          medidas.push(p.curva3(t=>S(polar,t),[0,tau],dourado));
          medidas.push(p.curva3(t=>S(t,azimute),[0,Math.PI],dourado));
        }
        if(azimute>1e-6)medidas.push(tubo(p,t=>circular(ra,t),[0,azimute],C.verde,.035,28));
        medidas.push(p.ponto3(circular(ra*1.25,azimute/2,-.06*r),{rotulo:'φ = '+graus(azimute),raio:.03,cor:C.verde}));
        if(polar>1e-6)medidas.push(tubo(p,t=>M.sphere(ra,t,azimute),[0,polar],C.laranja,.035,28));
        medidas.push(p.ponto3(M.sphere(ra*1.25,polar/2,azimute),{rotulo:'θ = '+graus(polar),raio:.03,cor:C.laranja}));
      }
      desenharMedidas(P,th,ph);
      const projetar=pos=>{
        if(v.modo==='theta') return S(th,M.cylindrical(pos,{phi:ph}).phi);
        if(v.modo==='phi') { const s=pos[0]*Math.cos(ph)+pos[1]*Math.sin(ph); return S(Math.atan2(Math.max(s,0),pos[2]),ph); }
        const s=M.spherical(pos,{theta:th,phi:ph}); return S(s.theta,s.phi);
      };
      p.ponto3(P,{rotulo:'P',raio:.13,cor:C.rosa,arrastavel:true,superficie:v.modo==='livre'&&v.mostrar?suporte:undefined,
        restringir:projetar,
        aoMover(pos) {
          const s=M.spherical(pos,{theta:th,phi:ph});
          p.trocar({phi:Math.round(s.phi/grau)%360,theta:Math.round(s.theta/grau)});
          p.resultado('P = '+tupla(pos)+' · θ = '+graus(s.theta)+' · φ = '+graus(s.phi));
          if(quadro!==null)cancelAnimationFrame(quadro);
          quadro=requestAnimationFrame(()=>{
            quadro=null;
            desenharMedidas(pos,s.theta,s.phi);
          });
        },
        aoSoltar() {
          if(quadro!==null)cancelAnimationFrame(quadro);
          p.calcular();
        }
      });
      const guia=v.modo==='theta'?' · θ fixo: P percorre a circunferência horizontal z = ρ cos θ.'
        :v.modo==='phi'?' · φ fixo: P percorre o meridiano de azimute φ.':'';
      return 'P = '+tupla(P)+' · (ρ, θ, φ) = '+tupla([r,v.theta,v.phi])+guia;
    }
  };

  // Coordenadas cilíndricas: escolhe-se qual coordenada varia ao arrastar (φ na circunferência, z na vertical, r no raio).
  A['coordenadas-cilindricas'] = {titulo:'Coordenadas cilíndricas',dimensao:'3d',escala:()=>4.4,
    campos:[num('r','Distância ao eixo r',2,.25,4,.05),num('phi','Ângulo φ (graus)',38,0,360,1),num('z','Altura z',1.3,-4,4,.05),
      lista('modo','Coordenada que varia ao arrastar',[['phi','Variar φ'],['z','Variar z'],['r','Variar r']]),
      check('mostrar','Mostrar cilindro',true)],
    desenhar(p,v) {
      const M=AulaCoordinates, r=v.r, ph=v.phi*grau, z=v.z;
      const P=M.cylinder(r,ph,z), base=[P[0],P[1],0];
      const suporte=p.param((t,h)=>M.cylinder(r,t,h),[0,tau],[-4.2,4.2],{cor:C.azul,opacidade:.12});
      p.cena.mostrar(suporte,v.mostrar);
      if(v.modo==='phi') tubo(p,t=>M.cylinder(r,t,z),[0,tau],dourado,.045);
      else if(v.modo==='z') tubo(p,t=>[P[0],P[1],t],[-4,4],dourado,.045);
      else tubo(p,t=>M.cylinder(t,ph,z),[0,4],dourado,.045);
      p.vetor3(O,P,C.roxo);
      tubo(p,t=>[t*base[0],t*base[1],0],[0,1],C.azul,.025);            // r: do eixo até a base
      if(Math.abs(z)>1e-6) tubo(p,t=>[base[0],base[1],t*z],[0,1],C.cinza,.025); // z: da base até P
      p.curva3(t=>circular(r,t),[0,tau],C.cinza);                       // circunferência de raio r no plano xy
      const ra=Math.max(.55,.42*r);
      if(ph>1e-6) tubo(p,t=>circular(ra,t),[0,ph],C.verde);
      p.ponto3(circular(ra*1.25,ph/2,-.06*r),{rotulo:'φ',raio:.03,cor:C.verde});
      p.ponto3(circular(r/2,ph,0).map((c,i)=>i===2?-.25:c),{rotulo:'r',raio:.03,cor:C.azul});
      p.ponto3([base[0],base[1],z/2],{rotulo:'z',raio:.03,cor:C.cinza});
      const projetar=pos=>{
        if(v.modo==='phi') return M.cylinder(r,M.cylindrical(pos,{phi:ph}).phi,z);
        if(v.modo==='z') return [P[0],P[1],clamp(pos[2],-4,4)];
        return M.cylinder(clamp(pos[0]*Math.cos(ph)+pos[1]*Math.sin(ph),.25,4),ph,z);
      };
      p.ponto3(P,{rotulo:'P   r = '+fmt(r)+' · φ = '+graus(ph)+' · z = '+fmt(z),raio:.10,cor:C.rosa,arrastavel:true,superficie:v.modo==='phi'&&v.mostrar?suporte:undefined,
        restringir:projetar,
        aoMover(pos) {
          const s=M.cylindrical(pos,{phi:ph});
          p.trocar(v.modo==='phi'?{phi:Math.round(s.phi/grau)%360}:v.modo==='z'?{z:passo05(s.z)}:{r:passo05(s.r)});
          p.resultado('P = '+tupla(pos)+' · (r, φ, z) = '+tupla([s.r,s.phi/grau,s.z]));
        },
        aoSoltar() { p.calcular(); }
      });
      const guia={phi:' · r e z fixos: P percorre a circunferência e só φ muda.',z:' · r e φ fixos: P sobe e desce na vertical; só z muda.',
        r:' · φ e z fixos: P se afasta do eixo z na horizontal; só r muda.'}[v.modo];
      return 'P = '+tupla(P)+' · (r, φ, z) = '+tupla([r,v.phi,z])+guia;
    }
  };

  const quadricas = {
    cone:['Cone duplo',(x,y,z)=>x*x+y*y-z*z,'x² + y² − z² = 0'],
    elipsoide:['Elipsoide',(x,y,z)=>x*x/2.25+y*y/1.44+z*z-1,'x²/2,25 + y²/1,44 + z² = 1'],
    paraboloideEliptico:['Paraboloide elíptico',(x,y,z)=>x*x+y*y/1.5-z,'x² + y²/1,5 = z'],
    paraboloideHiperbolico:['Paraboloide hiperbólico',(x,y,z)=>x*x-y*y-z,'x² − y² = z'],
    paraboloideRevolucao:['Paraboloide de revolução',(x,y,z)=>x*x+y*y-z,'x² + y² = z'],
    hiperboloideUmaFolha:['Hiperboloide de uma folha',(x,y,z)=>x*x+y*y-z*z-1,'x² + y² − z² = 1'],
    hiperboloideDuasFolhas:['Hiperboloide de duas folhas',(x,y,z)=>z*z-x*x-y*y-1,'z² − x² − y² = 1'],
    cilindroEliptico:['Cilindro elíptico',(x,y)=>x*x+y*y/1.5-1,'x² + y²/1,5 = 1'],
    cilindroParabolico:['Cilindro parabólico',(x,y)=>x*x-y,'x² = y'],
    cilindroHiperbolico:['Cilindro hiperbólico',(x,y)=>x*x-y*y-1,'x² − y² = 1']
  };
  const eixos={x:[1,0,0],y:[0,1,0],z:[0,0,1]};
  const coordenadas=[['x','x = k'],['y','y = k'],['z','z = k']];
  const quadricaOpcoes=Object.entries(quadricas).map(([id,d])=>[id,d[0]]);

  function cortes(slug,fixed) {
    const cartesiano=!fixed;
    return {
      titulo:cartesiano?'Interseção de planos cartesianos com quádricas':fixed==='cone'?'Interseção de cone duplo com um plano':'Interseção de planos em hiperboloide de duas folhas',
      dimensao:'3d',escala:()=>2.45,
      campos:[...(cartesiano?[lista('quad','Quádrica',quadricaOpcoes),lista('eixo','Plano perpendicular ao eixo',[coordenadas[2],...coordenadas.slice(0,2)])]
        :[num('angulo','Inclinação do plano (graus)',20,0,88,1),num('giro','Azimute do plano (graus)',0,0,360,5)]),
        num('k','Deslocamento k',.55,-2,2,.05),check('plano','Mostrar plano de corte',true)],
      desenhar(p,v) {
        const [,f,eq]=quadricas[fixed||v.quad];
        p.implicita(f,[-2.25,2.25],{opacidade:.72});
        let normal,u,w;
        if(cartesiano) {
          normal=eixos[v.eixo];
          const rest=Object.keys(eixos).filter(a=>a!==v.eixo);
          [u,w]=rest.map(a=>eixos[a]);
        } else {
          const t=v.angulo*grau,g=v.giro*grau;
          normal=[Math.sin(t)*Math.cos(g),Math.sin(t)*Math.sin(g),Math.cos(t)];
          u=[-Math.sin(g),Math.cos(g),0];
          w=unidade(cruz(normal,u));
        }
        const pos=escala(normal,v.k);
        const o={u:[-2.7,2.7],v:[-2.7,2.7],malha:false};
        if(v.plano)p.plano(pos,u,w,{...o,cor:C.azul,opacidade:.23});
        p.put(p.cena.adicionarSecao((x,y,z)=>Math.max(Math.abs(x),Math.abs(y),Math.abs(z))<=2.25?f(x,y,z):NaN,
          pos,u,w,{...o,cor:C.laranja,sobrepor:true}));
        return eq+'\nPlano: '+tupla(normal)+' · (x; y; z) = '+fmt(v.k)+'. A seção visível está destacada em laranja.';
      }
    };
  }
  A['intersecao-quadricas']=cortes('intersecao-quadricas');
  A['IntersecaoPlano']=cortes('IntersecaoPlano','cone');
  A['interseçao-hiperboloide2']=cortes('interseçao-hiperboloide2','hiperboloideDuasFolhas');

  A['projecao'] = {
    titulo:'Projeção de sólidos nos planos cartesianos',dimensao:'3d',escala:()=>3.7,
    campos:[lista('tipo','Sólido',[['esfera','Esfera'],['cone','Cone'],['cilindro','Cilindro'],['piramide','Pirâmide']]),
      check('xy','Projetar no plano xy',true),check('xz','Projetar no plano xz',true),check('yz','Projetar no plano yz',true)],
    desenhar(p,v) {
      const t=v.tipo, altura=2.4, r=1.2;
      const cor={cor:C.roxo,opacidade:.55};
      if(t==='esfera')p.param((u,s)=>[r*Math.sin(s)*Math.cos(u),r*Math.sin(s)*Math.sin(u),r+r*Math.cos(s)],[0,tau],[0,Math.PI],cor);
      else if(t==='piramide') {
        const base=[[-r,-r],[r,-r],[r,r],[-r,r]];
        base.forEach((a,i)=>{
          const b=base[(i+1)%4];
          p.param((u,s)=>[(a[0]+u*(b[0]-a[0]))*(1-s),(a[1]+u*(b[1]-a[1]))*(1-s),altura*s],[0,1],[0,1],{...cor,n:5});
        });
      } else p.param((u,z)=>circular(t==='cone'?r*(1-z/altura):r,u,z),[0,tau],[0,altura],cor);

      const largura=z=>t==='esfera'?Math.sqrt(Math.max(0,r*r-(z-r)**2)):t==='cilindro'?r:r*(1-z/altura);
      const plano={opacidade:.14,cor:C.cinza,malha:false,u:[-1.6,1.6],v:[-1.6,1.6]};
      if(v.xy) {
        p.plano(O,[1,0,0],[0,1,0],plano);
        if(t==='piramide')p.param((u,s)=>[u,s,.01],[-r,r],[-r,r],{cor:C.verde,opacidade:.4,n:20});
        else p.param((u,s)=>circular(s,u,.01),[0,tau],[0,r],{cor:C.verde,opacidade:.43});
      }
      if(v.xz) {
        p.plano([0,0,1.2],[1,0,0],[0,0,1],plano);
        p.param((u,z)=>[u*largura(z),-.015,z],[-1,1],[0,altura],{cor:C.laranja,opacidade:.43});
      }
      if(v.yz) {
        p.plano([0,0,1.2],[0,1,0],[0,0,1],plano);
        p.param((u,z)=>[-.015,u*largura(z),z],[-1,1],[0,altura],{cor:C.azul,opacidade:.43});
      }
      return 'Projeções: '+[['xy',v.xy],['xz',v.xz],['yz',v.yz]].filter(([,on])=>on).map(([key])=>key).join(', ');
    }
  };

  A['PlanoTangente'] = {
    titulo:'Plano tangente a uma superfície de nível',dimensao:'3d',
    campos:[texto('f','Função F(x, y, z)','x^2+y^2+z^2'),texto('p','Ponto P (x; y; z)','1; 1; 1'),
      num('c','Nível c quando desvinculado',3,-8,12,.1),check('nivel','Usar c = F(P)',true),check('mostrar','Mostrar plano tangente',true)],
    escala:v=>Math.max(2.5,Math.hypot(...vetor(v.p,3))*1.4),
    desenhar(p,v) {
      const f=exp(v.f,['x','y','z']), pt=vetor(v.p,3), c=v.nivel?f(...pt):v.c;
      if(!Number.isFinite(c))throw new Error('A função não está definida no ponto escolhido.');
      const esc=Math.max(2.5,Math.hypot(...pt)*1.4), l=[-esc,esc];
      const suporte=p.implicita(f,l,{nivel:c,opacidade:.54});
      const h=1e-5;
      const grad=pt.map((_,i)=>{const a=pt.slice(),b=pt.slice();a[i]+=h;b[i]-=h;return (f(...a)-f(...b))/(2*h);});
      const norma=Math.hypot(...grad);
      const pertence=Math.abs(f(...pt)-c)<1e-5*Math.max(1,Math.abs(c));
      p.ponto3(pt,{rotulo:'P',raio:.1,cor:C.rosa,arrastavel:pertence,superficie:suporte,
        aoMover(q){p.trocar({p:q.map(z=>z.toFixed(3)).join('; ')});p.resultado('P = '+tupla(q));},
        aoSoltar(){p.calcular();}});
      if(!pertence)return 'P '+tupla(pt)+' está fora do nível escolhido.';
      if(!norma || !Number.isFinite(norma))return 'Gradiente nulo ou indefinido em P. Não há um plano tangente determinado por esta fórmula.';
      const n=unidade(grad);
      const u=unidade(cruz(n,Math.abs(n[2])>.8?[1,0,0]:[0,0,1]));
      if(v.mostrar)p.plano(pt,u,cruz(n,u),{cor:C.azul,opacidade:.37});
      p.vetor3(pt,soma(pt,escala(n,1.25)),C.laranja);
      return '∇F(P) = '+tupla(grad)+' · F(P) = '+fmt(c)+'\nPlano: '+tupla(grad)+' · ((x; y; z) − '+tupla(pt)+') = 0.';
    }
  };
})(AulaGraph.migracao);

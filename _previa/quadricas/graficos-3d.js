
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const cor = { malha:'#8e60bd', corte:'#7412b5', proj:'#087e70', secante:'#236297', tangente:'#b44720' };
  const fmt = new Intl.NumberFormat('pt-BR', {maximumFractionDigits:3});
  const curva = {
    circular: {f:(x,y)=>x*x+y*y, escalaZ:0.5},
    eliptica: {f:(x,y)=>x*x+4*y*y, escalaZ:0.19},
    sela: {f:(x,y)=>x*x-y*y, escalaZ:0.55}
  };
  const campos = {
    saida: {f:([x,y,z])=>[x,y,z], div:3, fluxo:'4πR³'},
    entrada: {f:([x,y,z])=>[-x,-y,-z], div:-3, fluxo:'−4πR³'},
    uniforme: {f:()=>[1,0,0], div:0, fluxo:'0'},
    rotacao: {f:([x,y])=>[-y,x,0], div:0, fluxo:'0'}
  };

  function amostrar(n, fn) {
    return Array.from({length:n+1}, (_,i)=>fn(i/n));
  }
  function circulo(a,b,z) {
    return amostrar(64,t=>[a*Math.cos(2*Math.PI*t),b*Math.sin(2*Math.PI*t),z]);
  }
  function elipsoide(a,b,c,t,u) {
    const az=2*Math.PI*t, pol=Math.PI*u;
    return [a*Math.cos(az)*Math.sin(pol),b*Math.sin(az)*Math.sin(pol),c*Math.cos(pol)];
  }
  function contornos(tipo,k) {
    if (tipo!=='sela') {
      if(k<=0) return [];
      return [circulo(Math.sqrt(k),Math.sqrt(k)/(tipo==='eliptica'?2:1),0)];
    }
    const limite=2.2;
    if(k===0) return [[[-limite,-limite,0],[limite,limite,0]],[[-limite,limite,0],[limite,-limite,0]]];
    const l=Math.sqrt(limite*limite-Math.abs(k));
    return [-1,1].map(sinal=>amostrar(64,t=>{
      const u=l*(2*t-1), v=sinal*Math.sqrt(u*u+Math.abs(k));
      return k>0?[v,u,0]:[u,v,0];
    }));
  }

  document.querySelectorAll('[data-grafico-nivel]').forEach(painel=>{
    const tipo=painel.dataset.graficoNivel;
    const svg=painel.querySelector('svg');
    const saida=painel.querySelector('output');
    const controle=painel.querySelector('[data-valor]');
    const modelo=painel.querySelector('[data-modelo]');
    const corte=painel.querySelector('[data-corte]');
    const passo=painel.querySelector('[data-passo]');
    const modo=painel.querySelector('[data-modo]');
    const plano=painel.querySelector('[data-plano]');
    const reset=painel.querySelector('[data-reset]');
    svg.dataset.aulaKeyboardPlot='3d';
    let vistaCorte=null, eixoCorte=null;
    if (tipo==='curva'||tipo==='superficie') {
      const grade=document.createElement('div');
      grade.className='nivel-vistas';
      svg.before(grade);
      grade.append(svg);
      vistaCorte=document.createElement('section');
      vistaCorte.setAttribute('aria-label','Vista bidimensional do corte');
      vistaCorte.className='nivel-vista-corte';
      grade.append(vistaCorte);
      const label=document.createElement('label');
      label.textContent='Plano do corte ';
      eixoCorte=document.createElement('select');
      eixoCorte.innerHTML='<option value="2">xy (z fixo)</option><option value="1">xz (y fixo)</option><option value="0">yz (x fixo)</option>';
      label.append(eixoCorte);
      controle.closest('.nivel-controles').append(label);
      eixoCorte.addEventListener('change',()=>agendar());
    }
    function corte2d(segmentos, fixo, equacao, classificacao) {
      const eixos=[0,1,2].filter(i=>i!==fixo);
      let raio=3.25;
      segmentos.forEach(trajeto=>trajeto.forEach(p=>eixos.forEach(i=>{raio=Math.max(raio,Math.abs(p[i])*1.07);})));
      const X=p=>160+130*p[eixos[0]]/raio, Y=p=>150-130*p[eixos[1]]/raio;
      vistaCorte.innerHTML='<h3>Corte em 2D</h3><p><strong></strong></p><p></p><svg viewBox="0 0 320 300" role="img"><path d="M24 150H296 M160 20V280" stroke="#887392"/><text x="300" y="154" fill="currentColor"></text><text x="166" y="18" fill="currentColor"></text></svg>';
      vistaCorte.querySelector('strong').textContent=equacao;
      vistaCorte.querySelectorAll('p')[1].textContent=classificacao;
      const grafico=vistaCorte.querySelector('svg');
      grafico.setAttribute('aria-label',equacao+' · '+classificacao);
      grafico.querySelectorAll('text').forEach((e,i)=>{e.textContent='xyz'[eixos[i]];});
      for(const trajeto of segmentos) {
        const ponto=trajeto.length===1;
        const marca=document.createElementNS('http://www.w3.org/2000/svg',ponto?'circle':'polyline');
        const attrs=ponto?{cx:X(trajeto[0]),cy:Y(trajeto[0]),r:4,fill:'#851ec4'}:
          {points:trajeto.map(p=>X(p)+','+Y(p)).join(' '),fill:'none',stroke:'#851ec4','stroke-width':2.5};
        Object.entries(attrs).forEach(([chave,valor])=>marca.setAttribute(chave,valor));
        grafico.append(marca);
      }
    }
    let az=0.73, elev=0.49, zoom=1, arraste=null, quadro=0;
    let personalizada=null;
    const editor=document.createElement('form');
    editor.className='nivel-controles';
    const variaveis=tipo==='curva'||tipo==='parcial'?['x','y']:['x','y','z'];
    const vetorial=tipo==='divergencia';
    const camposEdicao=(vetorial?['P(x,y,z)','Q(x,y,z)','R(x,y,z)']:
      [tipo==='superficie'?'Expressão F(x,y,z)':'Função f(x,y)']).map((nome,i)=>{
      const label=document.createElement('label'), input=document.createElement('input');
      label.textContent=nome;
      input.type='text'; input.required=true; input.spellcheck=false;
      input.placeholder=vetorial?variaveis[i]:variaveis.join('^2 + ')+'^2';
      if(painel.dataset.expressao) input.value=painel.dataset.expressao;
      label.append(input); editor.append(label); return input;
    });
    const aplicar=document.createElement('button');
    aplicar.type='submit'; aplicar.className='btn btn-default'; aplicar.textContent='Aplicar expressão';
    const erro=document.createElement('p');
    erro.setAttribute('role','status');
    editor.append(aplicar); painel.prepend(editor,erro);
    function compilar() {
      const resultado=camposEdicao.map(input=>window.AulaExpr.tryCompile(input.value,variaveis));
      const falha=resultado.find(r=>r.error);
      if(falha) {erro.textContent='Expressão inválida: '+falha.error; return;}
      personalizada=resultado.map(r=>r.fn);
      if(tipo==='superficie') modo.disabled=true;
      erro.textContent='Em uso: '+camposEdicao.map(input=>input.value).join(', ');
      agendar();
    }
    editor.addEventListener('submit',ev=>{ev.preventDefault();compilar();});
    painel.querySelectorAll('[data-modelo],[data-funcao]').forEach(seletor=>{
      if(tipo==='parcial'&&seletor===modelo) return;
      seletor.addEventListener('change',()=>{personalizada=null;modo.disabled=false;erro.textContent='Exemplo predefinido em uso.';agendar();});
    });

    function desenhar() {
      quadro=0;
      svg.replaceChildren();
      const k=Number(controle.value);
      const s=Math.sin(az), c=Math.cos(az), se=Math.sin(elev), ce=Math.cos(elev);
      const escala=zoom*(tipo==='parcial'?40:43);
      const centro=tipo==='curva'?188:174;
      const svgNode=(tag,attrs,txt)=>{
        const el=document.createElementNS(NS,tag);
        for(const [chave,valor] of Object.entries(attrs)) el.setAttribute(chave,valor);
        if(txt) el.textContent=txt;
        svg.append(el);
      };
      function projetar([x,y,z]) {
        const f=x*s+y*c;
        return [320+escala*(x*c-y*s),centro-escala*(ce*z-se*f),ce*f+se*z];
      }
      const pontosSvg=pontos=>pontos.map(p=>projetar(p).slice(0,2).map(v=>v.toFixed(1)).join(',')).join(' ');
      function linha(pontos,tinta,largura=1,tracejado=false) {
        if(!pontos.every(p=>p.every(Number.isFinite))) {
          let trecho=[];
          for(const p of pontos) {
            if(p.every(Number.isFinite)) trecho.push(p);
            else {if(trecho.length>1) linha(trecho,tinta,largura,tracejado); trecho=[];}
          }
          if(trecho.length>1) linha(trecho,tinta,largura,tracejado);
          return;
        }
        const attrs={points:pontosSvg(pontos),fill:'none',stroke:tinta,'stroke-width':largura,'stroke-linecap':'round','stroke-linejoin':'round'};
        if(tracejado) attrs['stroke-dasharray']='5 4';
        svgNode('polyline',attrs);
      }
      function ponto(p,tinta,r=4.5) {
        const [cx,cy]=projetar(p);
        svgNode('circle',{cx,cy,r,fill:tinta,stroke:'#fff','stroke-width':1.3});
      }
      function texto(p,valor) {
        const [x,y]=projetar(p);
        svgNode('text',{x:x+4,y:y-4,fill:'#4b3c57','font-size':13},valor);
      }
      function seta(inicio,vetor,tinta) {
        const fim=inicio.map((u,i)=>u+vetor[i]);
        const [x,y]=projetar(fim), [bx,by]=projetar(inicio);
        if(Math.hypot(x-bx,y-by)<2) return;
        linha([inicio,fim],tinta,2);
        const ang=Math.atan2(y-by,x-bx);
        const lados=[ang-.5,ang+.5].map(t=>[x-8*Math.cos(t),y-8*Math.sin(t)]);
        svgNode('polyline',{points:[lados[0],[x,y],lados[1]].map(p=>p.join(',')).join(' '),fill:'none',stroke:tinta,'stroke-width':2});
      }
      function malha(pontoUV,{fechaU=false,fechaV=false}={}) {
        const n=24,m=16;
        const grade=amostrar(m,v=>amostrar(n,u=>pontoUV(u,v)));
        if(modo.value!=='malha') {
          const faces=[];
          for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
            const p=[grade[j][i],grade[j][i+1],grade[j+1][i+1],grade[j+1][i]];
            if(!p.every(v=>v.every(Number.isFinite))) continue;
            const q=p.map(projetar);
            const area=(q[1][0]-q[0][0])*(q[3][1]-q[0][1])-(q[1][1]-q[0][1])*(q[3][0]-q[0][0]);
            const luz=Math.min(1,Math.abs(area)/(escala*escala*.075));
            faces.push({p,prof:q.reduce((a,b)=>a+b[2],0)/4,luz});
          }
          const opacidade=modo.value==='macico'?1:.45;
          faces.sort((p,q)=>p.prof-q.prof).forEach(({p,luz})=>{
            const cor='hsl(272 50% '+(66+18*luz)+'%)';
            svgNode('polygon',{points:pontosSvg(p),fill:cor,stroke:cor,'stroke-width':.45,opacity:opacidade});
          });
          return;
        }
        for(let j=0;j<=m;j+=2) {
          if(j!==m || !fechaV) linha(grade[j],cor.malha);
        }
        for(let i=0;i<=n;i+=3) {
          if(i!==n || !fechaU) linha(grade.map(v=>v[i]),cor.malha);
        }
      }
      function contornoNumerico(f, nivel, z, altura, tinta, largura, lim=2.8) {
        const segmentos=[];
        const n=30;
        const pontos=amostrar(n,v=>amostrar(n,u=>{
          const x=2*lim*u-lim, y=2*lim*v-lim;
          return [x,y,f(x,y,z)-nivel];
        }));
        for(let j=0;j<n;j++) for(let i=0;i<n;i++) {
          const q=[pontos[j][i],pontos[j][i+1],pontos[j+1][i+1],pontos[j+1][i]];
          if(!q.every(p=>Number.isFinite(p[2]))) continue;
          const cortes=[];
          for(let e=0;e<4;e++) {
            const [x,y,v]=q[e], [X,Y,V]=q[(e+1)%4];
            if((v<0)===(V<0)) continue;
            const t=v/(v-V);
            cortes.push([x+(X-x)*t,y+(Y-y)*t,altura]);
          }
          for(let c=0;c+1<cortes.length;c+=2) {
            const trecho=cortes.slice(c,c+2);
            segmentos.push(trecho);
            if(tinta) linha(trecho,tinta,largura);
          }
        }
        return segmentos;
      }

      if(vistaCorte) {
        const fixo=Number(eixoCorte.value);
        const livres=[0,1,2].filter(i=>i!==fixo);
        const transformar=(u,v,w)=>[0,1,2].map(i=>i===fixo?w:i===livres[0]?u:v);
        const letra='xyz'[fixo];
        if(tipo==='curva') {
          const chave=modelo.value,m=curva[chave],f=personalizada?personalizada[0]:m.f;
          if(fixo===2) {
            const eq=personalizada?camposEdicao[0].value:{circular:'x² + y²',eliptica:'x² + 4y²',sela:'x² − y²'}[chave];
            const segmentos=personalizada?contornoNumerico(f,k,0,0,null,1):contornos(chave,k);
            if(!personalizada&&k===0&&chave!=='sela') segmentos.push([[0,0,0]]);
            const nome=personalizada?(segmentos.length?'Contorno numérico':'Sem contorno detectado'):
              chave==='sela'?(k===0?'Par de retas':'Hipérbole'):k<0?'Vazio':k===0?'Ponto':chave==='eliptica'?'Elipse':'Circunferência de raio '+fmt.format(Math.sqrt(k));
            corte2d(segmentos,fixo,eq+' = '+fmt.format(k),nome);
          } else {
            const segmentos=[amostrar(80,t=>{const u=5.6*t-2.8;const p=transformar(u,0,k);p[2]=f(p[0],p[1]);return p;}).filter(p=>p.every(Number.isFinite))].filter(s=>s.length);
            segmentos.forEach(s=>linha(s.map(([x,y,z])=>[x,y,z*(personalizada?.26:m.escalaZ)]),cor.proj,3));
            const eq=personalizada?camposEdicao[0].value:{circular:'x² + y²',eliptica:'x² + 4y²',sela:'x² − y²'}[chave];
            corte2d(segmentos,fixo,letra+' = '+fmt.format(k)+' · z = '+eq,personalizada?'Curva amostrada':'Parábola');
          }
        } else {
          const w=Number(corte.value), coef=modelo?.value==='elipsoide'?[1,.63,.76]:[1,1,1];
          const resto=k-(w/coef[fixo])**2;
          let segmentos=[],nome='Vazio',eq;
          if(personalizada) {
            segmentos=contornoNumerico((u,v)=>personalizada[0](...transformar(u,v,w)),k,0,0,null,1).map(s=>s.map(([u,v])=>transformar(u,v,w)));
            nome=segmentos.length?'Contorno numérico':'Sem contorno detectado';
            eq=camposEdicao[0].value+' = '+fmt.format(k);
          } else {
            eq=livres.map(i=>'xyz'[i]+'²'+(coef[i]===1?'':'/'+fmt.format(coef[i])+'²')).join(' + ')+' = '+fmt.format(resto);
            if(Math.abs(resto)<1e-8) {segmentos=[[transformar(0,0,w)]];nome='Ponto';}
            if(resto>1e-8) {
              const [a,b]=livres.map(i=>coef[i]*Math.sqrt(resto));
              segmentos=[circulo(a,b,0).map(([u,v])=>transformar(u,v,w))];
              nome=a===b?'Circunferência de raio '+fmt.format(a):'Elipse';
            }
          }
          if(fixo!==2) segmentos.forEach(s=>{if(s.length===1)ponto(s[0],cor.proj);else linha(s,cor.proj,3);});
          corte2d(segmentos,fixo,letra+' = '+fmt.format(w)+' · '+eq,nome);
        }
      }

      if(plano.checked) {
        const lado=3.5;
        const vertices=[[-lado,-lado,0],[lado,-lado,0],[lado,lado,0],[-lado,lado,0]];
        svgNode('polygon',{points:pontosSvg(vertices),fill:'#e9f2f0',stroke:'#a1bcb5','stroke-width':1});
        for(let t=-3;t<=3;t++) {
          linha([[-lado,t,0],[lado,t,0]],'#bed2ce');
          linha([[t,-lado,0],[t,lado,0]],'#bed2ce');
        }
        texto([-lado,-lado,0],'Plano xy');
      }
      [[3.45,0,0],[0,3.45,0],[0,0,3.45]].forEach((v,i)=>{
        linha([v.map(t=>-t),v],'#a999b8');
        texto(v,'xyz'[i]);
      });
      if(tipo==='curva'&&personalizada) {
        const f=personalizada[0], sz=.26;
        malha((u,v)=>{const x=2.8*(2*u-1),y=2.8*(2*v-1);return [x,y,f(x,y)*sz];});
        contornoNumerico(f,k,0,k*sz,cor.corte,2.8);
        contornoNumerico(f,k,0,0,cor.proj,2);
        saida.textContent='Nível '+fmt.format(k)+' · Contorno aproximado na janela de visualização.';
      } else if(tipo==='superficie'&&personalizada) {
        const f=personalizada[0], z=Number(corte.value);
        for(let altura=-2.8;altura<=2.81;altura+=.28)
          contornoNumerico(f,k,altura,altura,cor.malha,1);
        contornoNumerico(f,k,z,z,cor.proj,3);
        saida.textContent='F(x,y,z) = '+fmt.format(k)+' · Superfície aproximada por cortes horizontais; em verde: z = '+fmt.format(z)+'.';
      } else if(tipo==='curva') {
        const chave=modelo.value, m=curva[chave], lim=2.2;
        malha((u,v)=>{
          const x=lim*(2*u-1),y=lim*(2*v-1);
          return [x,y,m.escalaZ*m.f(x,y)];
        });
        const curvas=contornos(chave,k);
        for(const contorno of curvas) {
          const altura=k*m.escalaZ, emCima=contorno.map(([x,y])=>[x,y,altura]);
          linha(emCima,cor.corte,4);
          linha(contorno,cor.proj,2.5,false);
          if(altura!==0) linha([emCima[8]||emCima[0],contorno[8]||contorno[0]],cor.proj,1.5,true);
        }
        const nome=chave==='sela'?(k===0?'duas retas concorrentes':'hipérbole'):
          k<0?'conjunto vazio':k===0?'somente a origem':chave==='eliptica'?'elipse':'círculo';
        if(nome==='somente a origem') ponto([0,0,0],cor.proj);
        saida.textContent='k = '+fmt.format(k)+' · '+nome+
          (k===0&&chave==='sela'?' · Corte e projeção coincidem.':' · Roxo: corte. Verde: projeção no plano xy.');
      } else if(tipo==='superficie') {
        const r=Math.sqrt(Math.max(0,k)), elipse=modelo.value==='elipsoide';
        const a=r,b=r*(elipse?.63:1),c=r*(elipse?.76:1);
        const z=Number(corte.value);
        if(k>0) malha((t,u)=>elipsoide(a,b,c,t,u),{fechaU:true});
        if(k===0) ponto([0,0,0],cor.corte);
        const margem=Math.abs(z)-c;
        let tipoCorte='vazio';
        if(k>=0&&Math.abs(margem)<1e-8) {
          ponto([0,0,z],cor.proj);
          tipoCorte='um ponto';
        } else if(k>0&&margem<0) {
          const fator=Math.sqrt(1-(z/c)**2);
          linha(circulo(a*fator,b*fator,z),cor.proj,3.3);
          tipoCorte=(elipse?'elipse':'círculo')+' com semieixos '+fmt.format(a*fator)+' e '+fmt.format(b*fator);
        }
        saida.textContent='k = '+fmt.format(k)+' · '+(k<0?'conjunto vazio':k===0?'origem':elipse?'elipsoide':'esfera de raio '+fmt.format(r))+
          ' · Corte em z = '+fmt.format(z)+': '+tipoCorte+'.';
      } else if(tipo==='divergencia') {
        const campo=personalizada?{f:p=>personalizada.map(f=>f(...p))}:campos[modelo.value];
        malha((t,u)=>elipsoide(k,k,k,t,u),{fechaU:true});
        const direcoes=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
        const diag=1/Math.sqrt(2);
        direcoes.push([diag,diag,0],[-diag,diag,0],[diag,-diag,0],[-diag,-diag,0]);
        for(const d of direcoes) {
          const p=d.map(n=>n*k), v=campo.f(p), mag=Math.hypot(...v);
          if(Number.isFinite(mag)&&mag>0) seta(p,v.map(n=>n*.61/mag),cor.proj);
        }
        const vol=4*Math.PI*k**3/3;
        if(personalizada) {
          let fluxo=0, valido=true;
          const n=20,m=40;
          for(let i=0;i<n;i++) for(let j=0;j<m;j++) {
            const u=-1+2*(i+.5)/n, a=2*Math.PI*(j+.5)/m, r=Math.sqrt(1-u*u);
            const normal=[r*Math.cos(a),r*Math.sin(a),u];
            const v=campo.f(normal.map(x=>k*x));
            if(!v.every(Number.isFinite)) valido=false;
            fluxo+=v.reduce((acc,x,b)=>acc+x*normal[b],0);
          }
          saida.textContent=valido?'Fluxo exterior estimado na esfera: '+fmt.format(fluxo*4*Math.PI*k*k/(n*m))+'.':
            'O campo não é finito em parte da amostra da esfera.';
        } else {
          saida.textContent='R = '+fmt.format(k)+' · Volume ≈ '+fmt.format(vol)+' · Divergência = '+campo.div+
            ' · Fluxo líquido = '+campo.fluxo+' ≈ '+fmt.format(campo.div*vol)+'.';
        }
      } else {
        const ehX=modelo.value==='x', fixo=Number(corte.value), h=Number(passo.value);
        const funcoes = {
          original: [(x,y)=>x*x*y+3*y, (x,y)=>2*x*y, x=>x*x+3, 0.19],
          paraboloide: [(x,y)=>x*x+y*y, x=>2*x, (x,y)=>2*y, 0.34],
          sela: [(x,y)=>x*x-y*y, x=>2*x, (x,y)=>-2*y, 0.48],
          ondulada: [(x,y)=>Math.sin(x)*Math.cos(y), (x,y)=>Math.cos(x)*Math.cos(y), (x,y)=>-Math.sin(x)*Math.sin(y), 1.25]
        };
        const [exemplo, fx, fy, escalaZ] = funcoes[painel.querySelector('[data-funcao]').value];
        const f=personalizada?personalizada[0]:exemplo;
        const coordenadas=t=>ehX?[t,fixo]:[fixo,t];
        const pontoEm=t=>{const [x,y]=coordenadas(t);return [x,y,escalaZ*f(x,y)];};
        malha((u,v)=>{const x=2.4*(2*u-1),y=2.4*(2*v-1);return [x,y,escalaZ*f(x,y)];});
        const p=pontoEm(k), q=pontoEm(k+h);
        const delta=1e-4;
        const exata=personalizada?(pontoEm(k+delta)[2]-pontoEm(k-delta)[2])/(2*delta*escalaZ):(ehX?fx:fy)(p[0],p[1]);
        const aprox=(q[2]-p[2])/(h*escalaZ);
        linha(amostrar(64,t=>pontoEm(4.8*t-2.4)),cor.corte,3);
        linha([p,q],cor.secante,3,true);
        linha([-.7,.7].map(d=>[p[0]+(ehX?d:0),p[1]+(ehX?0:d),p[2]+d*exata*escalaZ]),cor.tangente,2.8);
        if(p.every(Number.isFinite)) ponto(p,cor.tangente);
        if(q.every(Number.isFinite)) ponto(q,cor.secante);
        saida.textContent='Ponto ('+fmt.format(p[0])+'; '+fmt.format(p[1])+') · h = '+fmt.format(h)+
          ' · Secante: '+fmt.format(aprox)+(personalizada?' · Derivada parcial estimada: ':' · Derivada parcial: ')+fmt.format(exata)+'.';
      }
    }
    function agendar() { if(!quadro) quadro=requestAnimationFrame(desenhar); }
    function mudarZoom(fator) { zoom=Math.max(.55,Math.min(2.3,zoom*fator)); agendar(); }
    function girar(dx,dy) { az+=dx; elev=Math.max(-1.4,Math.min(1.55,elev+dy)); agendar(); }
    painel.querySelectorAll('input,select').forEach(el=>{
      el.addEventListener('input',agendar);
      el.addEventListener('change',agendar);
    });
    const tela = painel.querySelector('[data-tela-cheia]');
    function emTelaCheia() {
      return document.fullscreenElement === painel || painel.classList.contains('nivel-tela-cheia');
    }
    function atualizarTela() {
      tela.textContent = emTelaCheia() ? 'Sair da tela cheia' : 'Tela cheia';
      tela.setAttribute('aria-pressed',String(emTelaCheia()));
    }
    function sairTela() {
      if(document.fullscreenElement === painel) document.exitFullscreen();
      painel.classList.remove('nivel-tela-cheia');
      atualizarTela();
    }
    tela.addEventListener('click',async()=>{
      if(emTelaCheia()) { sairTela(); return; }
      try {
        if(!painel.requestFullscreen) throw new Error();
        await painel.requestFullscreen();
      } catch {
        painel.classList.add('nivel-tela-cheia');
      }
      atualizarTela();
    });
    document.addEventListener('fullscreenchange',atualizarTela);
    document.addEventListener('keydown',ev=>{
      if(ev.key==='Escape' && painel.classList.contains('nivel-tela-cheia')) sairTela();
    });
    function restaurarVista(){az=.73;elev=.49;zoom=1;agendar();}
    reset.addEventListener('click',restaurarVista);
    painel.querySelector('[data-mais]').addEventListener('click',()=>mudarZoom(1.18));
    painel.querySelector('[data-menos]').addEventListener('click',()=>mudarZoom(1/1.18));
    svg.addEventListener('pointerdown',ev=>{
      if(!ev.isPrimary||ev.button!==0) return;
      svg.focus({preventScroll:true});
      svg.setPointerCapture(ev.pointerId);
      arraste={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
      svg.classList.add('arrastando');
    });
    svg.addEventListener('pointermove',ev=>{
      if(!arraste||ev.pointerId!==arraste.id) return;
      girar((ev.clientX-arraste.x)*.012,(ev.clientY-arraste.y)*.012);
      arraste.x=ev.clientX;arraste.y=ev.clientY;
    });
    svg.addEventListener('lostpointercapture',()=>{arraste=null;svg.classList.remove('arrastando');});
    svg.addEventListener('wheel',ev=>{
      if(document.activeElement!==svg) return;
      ev.preventDefault(); mudarZoom(Math.exp(-ev.deltaY*.001));
    },{passive:false});
    svg.addEventListener('keydown',ev=>{
      if(ev.altKey||ev.ctrlKey||ev.metaKey)return;
      const acoes={ArrowLeft:()=>girar(-.13,0),ArrowRight:()=>girar(.13,0),ArrowUp:()=>girar(0,-.13),ArrowDown:()=>girar(0,.13),'+':()=>mudarZoom(1.18),'=':()=>mudarZoom(1.18),'-':()=>mudarZoom(1/1.18),'0':restaurarVista};
      if(acoes[ev.key]) {ev.preventDefault();acoes[ev.key]();}
    });
    if(painel.dataset.expressao) compilar();
    desenhar();
  });
})();

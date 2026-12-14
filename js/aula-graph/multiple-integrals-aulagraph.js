(function(){
 'use strict';
 const M=window.AulaMultipleIntegrals,kind=document.body.dataset.integralKind,$=id=>document.getElementById(id);
 const choice=$('integral-example'),density={value:'one'},functionField=$('integral-function'),dimension=$('integral-size'),outer=$('integral-position'),inner=$('integral-inner-position'),status=$('integral-status');
 const boundFields=Object.fromEntries(['a','b','lower','upper','bottom','top'].map(key=>[key,$('integral-bound-'+key)]).filter(([,input])=>input));
 const customForms={};
 let lastExample={id:Object.keys(M.examples[kind])[0],dimension:''};
 let keepCustomBounds=false;
 const number=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:5});
 const graph=$('applet_container');
 let api=null,r=null,cuts=[],frame=0,lastTime=0,playing=false,order='I',markerSize=.05,caixa={b:{xmin:0,xmax:1,ymin:0,ymax:1,zmin:0,zmax:1},size:1};
 const svgNS='http://www.w3.org/2000/svg';
 function node(tag,attributes={},text){const e=document.createElementNS(svgNS,tag);for(const[k,v]of Object.entries(attributes))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e;}
 function formula(){
  const L=String(r.L),f=r.integrand.tex;
  let a=r.aTex||String(r.a),b=r.bTex||String(r.b),low=r.lo.replaceAll('u',order==='II'?'y':'x'),high=r.hi.replaceAll('u',order==='II'?'y':'x');
  const tex=s=>s.replaceAll('sqrt(',String.raw`\sqrt{`).replaceAll(')', '}').replaceAll('*',String.raw`\cdot `);
  if(kind==='double'){
   const first=order==='I'?'y':'x',second=order==='I'?'x':'y';
   $('integral-formula').textContent=String.raw`\[\iint_D ${f}\,dA=\int_{${a}}^{${b}}\int_{${r.lowerTex||tex(low)}}^{${r.upperTex||tex(high)}}(${f})\,d${first}\,d${second}.\]`;
   $('integral-order-note').textContent=(order==='I'?'Tipo I: fixe x. Integre primeiro em y, de baixo para cima, e depois percorra x da esquerda para a direita.':'Tipo II: fixe y. Integre primeiro em x, da esquerda para a direita, e depois percorra y de baixo para cima.')+(r.customBounds?' Para manter a mesma região ao trocar a ordem, reescreva os limites; a inversão das curvas não é automática.':'');
  }else{
   low=r.lo.replaceAll('u','x');high=r.hi.replaceAll('u','x');
   $('integral-formula').textContent=String.raw`\[\iiint_E ${f}\,dV=\int_{${a}}^{${b}}\int_{${r.lowerTex||tex(low)}}^{${r.upperTex||tex(high)}}\int_{${r.bottomTex||'0'}}^{${r.topTex||r.z}}(${f})\,dz\,dy\,dx.\]`;
   $('integral-order-note').textContent='Primeiro percorra z no segmento violeta; depois, y no corte dourado; por último, desloque o corte em x para percorrer todo o sólido.';
  }
  $('integral-description').textContent=r.description;
  $('integral-value-label').textContent=r.custom?'Aproximação numérica da integral':'Valor da integral';
  $('integral-value').textContent=(r.custom?'≈ ':'')+number.format(r.result);
  $('integral-meaning').textContent=density.value==='one'?(kind==='double'?'Com f = 1, a integral é a área da região D.':'Com f = 1, a integral é o volume do sólido E.'):'Com o integrando variável, cada parte da região recebe um peso diferente; o resultado não é apenas sua área ou seu volume.';
  if(window.MathJax?.Hub)window.MathJax.Hub.Queue(['Typeset',window.MathJax.Hub,$('integral-formula')]);
 }
 function diagram(){
  if(kind!=='double'||!r)return;
  const svg=$('integral-region');svg.replaceChildren();
  const xmin=r.bounds?.xmin??(r.id==='disk'?-r.L:0),xmax=r.bounds?.xmax??r.L,ymin=r.bounds?.ymin??(r.id==='disk'?-r.L:0),ymax=r.bounds?.ymax??r.L,pad=35,W=540,H=300;
  const px=x=>pad+(x-xmin)/Math.max(1e-9,xmax-xmin)*(W-2*pad),py=y=>H-pad-(y-ymin)/Math.max(1e-9,ymax-ymin)*(H-2*pad);
  const points=[];
  for(let i=0;i<=120;i++){const t=r.a+(r.b-r.a)*i/120;const[x,y]=r.xy(t,r.lower(t));points.push([px(x),py(y)]);}
  for(let i=120;i>=0;i--){const t=r.a+(r.b-r.a)*i/120;const[x,y]=r.xy(t,r.upper(t));points.push([px(x),py(y)]);}
  svg.append(node('path',{d:'M'+points.map(p=>p.join(' ')).join('L')+'Z',fill:'#e7d7f7',stroke:'#8b24d3','stroke-width':2}));
  svg.append(node('line',{x1:pad,y1:py(0),x2:W-pad+8,y2:py(0),stroke:'#695077'}),node('line',{x1:px(0),y1:H-pad,x2:px(0),y2:pad-8,stroke:'#695077'}));
  svg.append(node('text',{x:W-pad+12,y:py(0)+5,fill:'#351045'},'x'),node('text',{x:px(0)-5,y:pad-12,fill:'#351045'},'y'));
  const t=Number(outer.value)/100,s=M.sample(r,t),half=(r.b-r.a)*.016,band=[];
  for(let i=0;i<=20;i++){const q=Math.max(r.a,Math.min(r.b,s.outer-half+2*half*i/20));const[x,y]=r.xy(q,r.lower(q));band.push([px(x),py(y)]);}
  for(let i=20;i>=0;i--){const q=Math.max(r.a,Math.min(r.b,s.outer-half+2*half*i/20));const[x,y]=r.xy(q,r.upper(q));band.push([px(x),py(y)]);}
  svg.append(node('path',{d:'M'+band.map(p=>p.join(' ')).join('L')+'Z',fill:'#f0b83f',stroke:'#bc7e0c','stroke-width':1}));
  const p1=r.xy(s.outer,s.low),p2=r.xy(s.outer,s.high);
  svg.append(node('line',{x1:px(p1[0]),y1:py(p1[1]),x2:px(p2[0]),y2:py(p2[1]),stroke:'#a96b00','stroke-width':3}));
  const axis=order==='I'?'x':'y';svg.append(node('text',{x:45,y:20,fill:'#5b226f'},axis+' fixo = '+number.format(s.outer)));
 }

 function view(){api?.restaurar();}
 function xy(r,u,v){const a=r.lower(u),b=r.upper(u);return r.xy(u,a+(b-a)*v);}
 function bottom(x,y){return kind==='double'?0:r.zBottom(x,y);}
 function height(x,y){return kind==='double'?r.integrand.fn(x,y):r.zTop(x,y);}
 // Variável externa (percorrida pelo corte) e interna (integrada primeiro no corte).
 function externa(){return kind==='double'&&order==='II'?'y':'x';}
 function interna(){return externa()==='x'?'y':'x';}
 function corte(){
  if(!api||!r)return;
  cuts.forEach(c=>api.remover(c)); cuts=[];
  const s=M.sample(r,Number(outer.value)/100,Number(inner?.value||50)/100);
  const u=s.outer,ext=externa(),{b:box,size}=caixa;
  const zTopo=Math.max(box.zmax,0)+.12*size,zBase=Math.min(box.zmin,0);
  // Plano-guia translúcido: deixa claro que o corte é o plano x = c (ou y = c).
  const folga=.14*size;
  const guia=ext==='x'?(a,t)=>[u,a,t]:(a,t)=>[a,u,t];
  const faixa=ext==='x'?[box.ymin-folga,box.ymax+folga]:[box.xmin-folga,box.xmax+folga];
  cuts.push(api.adicionarParametrica(guia,faixa,[zBase,zTopo],{cor:0xf2c14e,opacidade:.13,malha:false,nu:1,nv:1}));
  for(const [p,q] of [[[faixa[0],zBase],[faixa[1],zBase]],[[faixa[1],zBase],[faixa[1],zTopo]],[[faixa[1],zTopo],[faixa[0],zTopo]],[[faixa[0],zTopo],[faixa[0],zBase]]]){
   cuts.push(api.adicionarCurva(t=>guia(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t),[0,1],{cor:0xc98a10,n:2}));
  }
  if(s.high>s.low) {
   cuts.push(api.adicionarParametrica((t,w)=>{const [x,y]=xy(r,u,t),a=bottom(x,y),b=height(x,y);return [x,y,a+(b-a)*w];},
    [0,1],[0,1],{cor:0xe7a723,opacidade:.86,malha:true,linhasMalha:8,corMalha:0x7a4b00,nu:24,nv:8}));
   // Seta da integral interna, sobre o piso: de g₁ até g₂.
   const p1=r.xy(u,s.low),p2=r.xy(u,s.high),z0=kind==='double'?.004*size:bottom(...p1);
   cuts.push(api.adicionarSeta([p1[0],p1[1],z0],[p2[0]-p1[0],p2[1]-p1[1],0],0xa15c00));
   cuts.push(api.adicionarPonto([p2[0],p2[1],z0],{cor:0xa15c00,raio:markerSize*.55,rotulo:'d'+interna()}));
  }
  const pe=ext==='x'?[u,faixa[0],0]:[faixa[0],u,0];
  cuts.push(api.adicionarPonto(pe,{cor:0xa15c00,raio:markerSize*.7,rotulo:ext+' = '+number.format(u)}));
  if(kind==='triple'){
   const a=bottom(s.x,s.y),b=height(s.x,s.y);
   if(b>a)cuts.push(api.adicionarSeta([s.x,s.y,a],[0,0,b-a],0x861dcc));
   cuts.push(api.adicionarPonto([s.x,s.y,b],{cor:0x861dcc,raio:markerSize,rotulo:'dz'}));
  }
 }
 function draw(){
  if(!r)return;
  const b=r.bounds||M.validate(r),size=Math.max(.1,b.xmax-b.xmin,b.ymax-b.ymin,b.zmax-b.zmin);
  markerSize=.025*size;
  const centro=[(b.xmin+b.xmax)/2,(b.ymin+b.ymax)/2,(b.zmin+b.zmax)/2];
  const bounds=i=>[centro[i]-.65*size,centro[i]+.65*size];
  const n=novaCena(bounds,centro,size);
  const cor=kind==='double'?0x8250af:0x229e9d;
  const topo={n:28,opacidade:kind==='double'?.3:.4,malha:true,linhasMalha:10,cor};
  const paredes=kind==='double'?{n:20,opacidade:.08,malha:false,cor}:{n:28,opacidade:.17,malha:true,linhasMalha:6,cor,opacidadeMalha:.18};
  const param=(set,op)=>n.adicionarParametrica(set,[r.a,r.b],[0,1],op);
  try {
   // Base: a região D (ou a projeção do sólido) destacada sobre o piso xy.
   param((u,v)=>{const [x,y]=xy(r,u,v);return [x,y,bottom(x,y)];},kind==='double'?{n:28,opacidade:.58,malha:true,linhasMalha:10,cor:0x9d6fd6}:topo);
   param((u,v)=>{const [x,y]=xy(r,u,v);return [x,y,height(x,y)];},topo);
   for(const borda of [0,1])param((u,v)=>{const [x,y]=xy(r,u,borda);const a=bottom(x,y);return [x,y,a+v*(height(x,y)-a)];},paredes);
   for(const t of [r.a,r.b])if(r.upper(t)>r.lower(t)){
    n.adicionarParametrica((u,v)=>{const [x,y]=xy(r,t,u);const a=bottom(x,y);return [x,y,a+v*(height(x,y)-a)];},[0,1],[0,1],paredes);
   }
   // Contorno da região no piso.
   const contorno=0x4c1d95,z0=kind==='double'?.003*size:null;
   const base=(x,y)=>[x,y,z0??bottom(x,y)];
   for(const borda of [0,1])n.adicionarCurva(u=>base(...xy(r,u,borda)),[r.a,r.b],{cor:contorno,n:160});
   for(const t of [r.a,r.b])if(r.upper(t)>r.lower(t))n.adicionarCurva(v=>base(...xy(r,t,v)),[0,1],{cor:contorno,n:40});
   // Seta roxa ao lado da região: o percurso da variável externa (dx no Tipo I, dy no Tipo II).
   const ext=kind==='double'&&order==='II'?'y':'x',afasta=.22*size;
   const inicio=ext==='x'?[b.xmin,b.ymin-afasta,0]:[b.xmin-afasta,b.ymin,0];
   const passo=ext==='x'?[b.xmax-b.xmin+.06*size,0,0]:[0,b.ymax-b.ymin+.06*size,0];
   n.adicionarSeta(inicio,passo,0x6a2c91);
   n.adicionarPonto(inicio.map((v,i)=>v+passo[i]),{cor:0x6a2c91,raio:.012*size,rotulo:'d'+ext});
  } catch(error){
   n.destruir();
   if(api)graph.aulaZoom=api.zoom;
   throw error;
  }
  api?.destruir(); api=n; cuts=[]; caixa={b,size};
  status.textContent=kind==='triple'
   ?'O plano dourado x = constante corta o sólido. A seta violeta mostra z indo da superfície de baixo à de cima (dz), o corte dourado mostra y entre as curvas e a seta roxa mostra x percorrendo o sólido (dx). Arraste para girar e use a roda para ampliar.'
   :order==='I'
    ?'Tipo I: o plano dourado x = constante corta a região. A seta dourada mostra y indo da curva de baixo à de cima (dy); a seta roxa mostra x percorrendo de a até b (dx). Arraste para girar e use a roda para ampliar.'
    :'Tipo II: o plano dourado y = constante corta a região. A seta dourada mostra x indo da curva da esquerda à da direita (dx); a seta roxa mostra y percorrendo de c até d (dy). Arraste para girar e use a roda para ampliar.';
 }
 function novaCena(bounds,centro,size){
  return AulaGraph.espaco.superficie(graph,THREE,null,{x:bounds(0),y:bounds(1),alvo:centro,distancia:2.35*size,
   tamanhoEixos:.7*size,rotulo:kind==='double'?'Região de integração e corte':'Sólido de integração e corte',
   criarRenderer:()=>createLocalRenderer({antialias:true,aulaGraph:true})});
 }
 function update(){
  if(!r)return;const sample=M.sample(r,Number(outer.value)/100,Number(inner?.value||50)/100);
  $('integral-position-value').textContent=(kind==='double'&&order==='II'?'y':'x')+' = '+number.format(sample.outer);
  $('integral-cut-description').textContent=kind==='double'?(order==='I'?'y':'x')+' varia de '+number.format(sample.low)+' a '+number.format(sample.high)+'.':'No corte, y varia de '+number.format(sample.low)+' a '+number.format(sample.high)+'. No segmento selecionado, z varia de '+number.format(sample.bottom)+' a '+number.format(sample.z)+'.';
  corte();diagram();
 }
 function values(){return Object.fromEntries(Object.entries(boundFields).map(([key,input])=>[key,input.value.trim()||input.placeholder]));}
 function presetBounds(preset,resetBounds){
  const variable=kind==='double'&&order==='II'?'y':'x';
  const defaults={a:String(preset.a),b:String(preset.b),lower:preset.lo.replaceAll('u',variable),upper:preset.hi.replaceAll('u',variable),bottom:'0',top:preset.z};
  for(const[key,input]of Object.entries(boundFields)){
   input.placeholder=defaults[key];
   if(kind==='double')input.value=defaults[key];
   else if(resetBounds)input.value='';
  }
  labels();
 }
 function labels(){const variable=kind==='double'&&order==='II'?'y':'x',dependent=variable==='x'?'y':'x';$('integral-bound-variables').textContent='Limites externos de '+variable+'; curvas de '+dependent+' em função de '+variable+'.'+(kind==='triple'?' Os limites de z podem usar x e y.':'');}
 function generate(resetBounds=false){try{
  const preset=choice.value==='custom'?null:M.region(kind,choice.value,dimension.value.trim().replace(',','.')||2,order);
  if(preset){
   lastExample={id:preset.id,dimension:dimension.value};
   presetBounds(preset,resetBounds);
  }
  const f=M.compile(functionField.value.trim()||functionField.placeholder,kind==='double'?['x','y']:['x','y','z']);
  const normalized=f.expression.replace(/\s+/g,'');density.value=normalized==='1'?'one':normalized===(kind==='double'?'1+x^2+y^2':'1+x^2+y^2+z^2')?'weighted':'custom';
  const candidate=preset??M.custom(kind,order,{...values(),f:f.expression});
  candidate.integrand=f;
  if(density.value==='custom'){candidate.custom=true;candidate.bounds=M.validate(candidate);}
  const result=M.exact(candidate,density.value);if(!Number.isFinite(result))throw Error('A integral não é finita nos limites escolhidos.');candidate.result=result;
  const anterior=r;
  r=candidate;
  try { draw(); } catch(error) { r=anterior; throw error; }
  $('integral-error').textContent='';formula();update();
 }catch(error){$('integral-error').textContent=error.message;}}
 function pause(){playing=false;cancelAnimationFrame(frame);$('integral-animate').textContent='Animar corte';lastTime=0;}
 function animate(time){if(!playing)return;if(time-lastTime>60){outer.value=String((Number(outer.value)+1)%101);update();lastTime=time;}frame=requestAnimationFrame(animate);}
 for(const[id,item]of Object.entries(M.examples[kind])){const option=document.createElement('option');option.value=id;option.textContent=item.name;choice.append(option);}
 {const option=document.createElement('option');option.value='custom';option.textContent='Região personalizada';choice.append(option);}
 choice.addEventListener('change',()=>{
  pause();
  keepCustomBounds=choice.value==='custom';
  dimension.disabled=keepCustomBounds;
  labels();
  generate(true);
 });
 Object.values(boundFields).forEach(input=>input.addEventListener('input',()=>{
  choice.value='custom';
  keepCustomBounds=true;
  dimension.disabled=true;
 }));
 $('integral-form').addEventListener('submit',e=>{e.preventDefault();pause();generate();});outer.addEventListener('input',update);inner?.addEventListener('input',update);
 document.querySelectorAll('[data-integral-order]').forEach(button=>button.addEventListener('click',()=>{
  if(order===button.dataset.integralOrder)return;
  pause();
  if(choice.value==='custom'){
   customForms[order]=Object.fromEntries(Object.entries(boundFields).map(([key,input])=>[
    key,{value:input.value,placeholder:input.placeholder}
   ]));
  }
  order=button.dataset.integralOrder;
  document.querySelectorAll('[data-integral-order]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));

  const draft=keepCustomBounds&&customForms[order];
  if(draft){
   choice.value='custom';
   dimension.disabled=true;
   for(const[key,input]of Object.entries(boundFields)){
    input.value=draft[key].value;
    input.placeholder=draft[key].placeholder;
   }
  }else if(keepCustomBounds){
   choice.value=lastExample.id;
   dimension.value=lastExample.dimension;
   dimension.disabled=false;
  }
  labels();
  generate();
 }));
 $('integral-animate').addEventListener('click',()=>{if(!r)return;if(playing)pause();else{playing=true;$('integral-animate').textContent='Pausar corte';frame=requestAnimationFrame(animate);}});
 $('integral-reset').addEventListener('click',()=>{pause();outer.value=50;if(inner)inner.value=50;update();view();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
 generate();
})();

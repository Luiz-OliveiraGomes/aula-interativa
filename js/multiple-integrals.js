(function(){
 'use strict';
 const M=window.AulaMultipleIntegrals,kind=document.body.dataset.integralKind,$=id=>document.getElementById(id);
 const choice=$('integral-example'),density={value:'one'},functionField=$('integral-function'),dimension=$('integral-size'),outer=$('integral-position'),inner=$('integral-inner-position'),status=$('integral-status');
 const boundFields=Object.fromEntries(['a','b','lower','upper','bottom','top'].map(key=>[key,$('integral-bound-'+key)]).filter(([,input])=>input));
 const customForms={};
 const number=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:5});
 let api=null,r=null,objects=[],frame=0,lastTime=0,playing=false,order='I';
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
 function style(name,color,opacity){objects.push(name);api.setColor(name,...color);api.setFilling(name,opacity);api.setLabelVisible(name,false);api.setFixed(name,true,false);}
 function command(text,color,opacity){if(!api.evalCommand(text))throw Error('Não foi possível desenhar a região. Tente outro exemplo.');style(text.split('=')[0],color,opacity);}
 function view(){
  if(!api||!r)return;
  if(r.bounds){const b=r.bounds,dx=Math.max(1,b.xmax-b.xmin)*.2,dy=Math.max(1,b.ymax-b.ymin)*.2,dz=Math.max(1,b.zmax-b.zmin)*.2;api.setCoordSystem(b.xmin-dx,b.xmax+dx,b.ymin-dy,b.ymax+dy,b.zmin-dz,b.zmax+dz);api.setMode(540);return;}
  const lower=r.id==='disk'||r.id==='cylinder'?-1.4*r.L:-.4*r.L,upper=1.4*r.L;
  const zmax=kind==='double'?(density.value==='weighted'?1+(r.id==='parabola'?2:1)*r.L*r.L:1):r.L;
  api.setCoordSystem(lower,upper,lower,upper,-.15*zmax,1.4*zmax);api.setMode(540);
 }
 function draw(){
  if(!api||!r)return;
  try{
   objects.forEach(name=>{if(api.exists(name))api.deleteObject(name);});objects=[];
   const lo=r.lo,hi=r.hi,Y='('+lo+'+v*(('+hi+')-('+lo+')))',X=r.order==='II'&&kind==='double'?Y:'u',Y2=r.order==='II'&&kind==='double'?'u':Y;
   api.evalCommand('xxA(u,v)='+X);api.evalCommand('yyA(u,v)='+Y2);
   if(kind==='double')api.evalCommand('ffA(x,y)='+r.integrand.expression);
   api.evalCommand('bbA(x,y)='+r.zlo);api.evalCommand('hhA(x,y)='+r.z);api.evalCommand('cutA='+M.sample(r,Number(outer.value)/100).outer);api.evalCommand('innerA='+Number(inner?.value||50)/100);
   const a=r.a,b=r.b;
   if(kind==='double'){
    command('baseA=Surface(xxA(u,v),yyA(u,v),0,u,'+a+','+b+',v,0,1)',[139,36,211],.3);
    command('topA=Surface(xxA(u,v),yyA(u,v),ffA(xxA(u,v),yyA(u,v)),u,'+a+','+b+',v,0,1)',[113,63,173],.4);
    command('sliceA=Surface(xxA(cutA,u),yyA(cutA,u),v*ffA(xxA(cutA,u),yyA(cutA,u)),u,0,1,v,0,1)',[233,171,36],.8);
   }else{
    command('bottomA=Surface(xxA(u,v),yyA(u,v),bbA(xxA(u,v),yyA(u,v)),u,'+a+','+b+',v,0,1)',[37,155,154],.3);
    command('roofA=Surface(xxA(u,v),yyA(u,v),hhA(xxA(u,v),yyA(u,v)),u,'+a+','+b+',v,0,1)',[37,155,154],.32);
    const height=(x,y,v)=>'bbA('+x+','+y+')+'+v+'*(hhA('+x+','+y+')-bbA('+x+','+y+'))';
    for(const side of [0,1])command('wall'+side+'A=Surface(xxA(u,'+side+'),yyA(u,'+side+'),'+height('xxA(u,'+side+')','yyA(u,'+side+')','v')+',u,'+a+','+b+',v,0,1)',[37,155,154],.25);
    for(const[end,t]of [['left',a],['right',b]])if(r.upper(t)-r.lower(t)>1e-8)command(end+'A=Surface(xxA('+t+',u),yyA('+t+',u),'+height('xxA('+t+',u)','yyA('+t+',u)','v')+',u,0,1,v,0,1)',[37,155,154],.25);
    command('sliceA=Surface(xxA(cutA,u),yyA(cutA,u),'+height('xxA(cutA,u)','yyA(cutA,u)','v')+',u,0,1,v,0,1)',[233,171,36],.65);
    command('columnA=Segment((xxA(cutA,innerA),yyA(cutA,innerA),bbA(xxA(cutA,innerA),yyA(cutA,innerA))),(xxA(cutA,innerA),yyA(cutA,innerA),hhA(xxA(cutA,innerA),yyA(cutA,innerA))))',[136,25,209],1);api.setLineThickness('columnA',8);
   }
   for(const name of ['xxA','yyA','ffA','bbA','hhA','cutA','innerA'])if(api.exists(name))api.setVisible(name,false);
   status.textContent='Arraste para girar a vista; use a roda do mouse para zoom. O corte dourado acompanha os controles.';
   view();
  }catch(error){status.textContent=error.message;}
 }
 function update(){
  if(!r)return;const sample=M.sample(r,Number(outer.value)/100,Number(inner?.value||50)/100);
  $('integral-position-value').textContent=(kind==='double'&&order==='II'?'y':'x')+' = '+number.format(sample.outer);
  $('integral-cut-description').textContent=kind==='double'?(order==='I'?'y':'x')+' varia de '+number.format(sample.low)+' a '+number.format(sample.high)+'.':'No corte, y varia de '+number.format(sample.low)+' a '+number.format(sample.high)+'. No segmento selecionado, z varia de '+number.format(sample.bottom)+' a '+number.format(sample.z)+'.';
  if(api){api.setValue('cutA',sample.outer);if(inner)api.setValue('innerA',Number(inner.value)/100);}diagram();
 }
 function values(){return Object.fromEntries(Object.entries(boundFields).map(([key,input])=>[key,input.value.trim()||input.placeholder]));}
 function presetBounds(clear=false){
  if(choice.value==='custom')return;const preset=M.region(kind,choice.value,dimension.value.trim().replace(',','.')||2,order),variable=kind==='double'&&order==='II'?'y':'x';
  const defaults={a:String(preset.a),b:String(preset.b),lower:preset.lo.replaceAll('u',variable),upper:preset.hi.replaceAll('u',variable),bottom:'0',top:preset.z};
  for(const[key,input]of Object.entries(boundFields)){if(clear)input.value='';input.placeholder=defaults[key];}
  labels();
 }
 function labels(){const variable=kind==='double'&&order==='II'?'y':'x',dependent=variable==='x'?'y':'x';$('integral-bound-variables').textContent='Limites externos de '+variable+'; curvas de '+dependent+' em função de '+variable+'.'+(kind==='triple'?' Os limites de z podem usar x e y.':'');}
 function generate(){try{
  presetBounds();const fields=values(),f=M.compile(functionField.value.trim()||functionField.placeholder,kind==='double'?['x','y']:['x','y','z']);
  const normalized=f.expression.replace(/\s+/g,'');density.value=normalized==='1'?'one':normalized===(kind==='double'?'1+x^2+y^2':'1+x^2+y^2+z^2')?'weighted':'custom';
  const candidate=choice.value==='custom'?M.custom(kind,order,{...fields,f:f.expression}):M.region(kind,choice.value,dimension.value.trim().replace(',','.')||2,order);
  candidate.integrand=f;
  if(density.value==='custom'){candidate.custom=true;candidate.bounds=M.validate(candidate);}
  const result=M.exact(candidate,density.value);if(!Number.isFinite(result))throw Error('A integral não é finita nos limites escolhidos.');candidate.result=result;
  r=candidate;$('integral-error').textContent='';formula();draw();update();
 }catch(error){$('integral-error').textContent=error.message;}}
 function pause(){playing=false;cancelAnimationFrame(frame);$('integral-animate').textContent='Animar corte';lastTime=0;}
 function animate(time){if(!playing)return;if(time-lastTime>60){outer.value=String((Number(outer.value)+1)%101);update();lastTime=time;}frame=requestAnimationFrame(animate);}
 for(const[id,item]of Object.entries(M.examples[kind])){const option=document.createElement('option');option.value=id;option.textContent=item.name;choice.append(option);}
 {const option=document.createElement('option');option.value='custom';option.textContent='Região personalizada';choice.append(option);}
 choice.addEventListener('change',()=>{pause();dimension.disabled=choice.value==='custom';if(choice.value!=='custom')presetBounds(true);labels();generate();});
 Object.values(boundFields).forEach(input=>input.addEventListener('input',()=>{choice.value='custom';dimension.disabled=true;}));
 $('integral-form').addEventListener('submit',e=>{e.preventDefault();pause();generate();});outer.addEventListener('input',update);inner?.addEventListener('input',update);
 document.querySelectorAll('[data-integral-order]').forEach(button=>button.addEventListener('click',()=>{
  if(order===button.dataset.integralOrder)return;pause();const custom=choice.value==='custom';if(custom)customForms[order]=values();order=button.dataset.integralOrder;
  document.querySelectorAll('[data-integral-order]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));labels();
  if(custom){for(const[key,input]of Object.entries(boundFields)){input.value=customForms[order]?.[key]||'';input.placeholder='';}
   if(!customForms[order]){r=null;$('integral-error').textContent='Digite os limites desta ordem e clique em Atualizar região. A inversão das curvas não é automática.';$('integral-formula').textContent='Informe os limites da nova ordem para atualizar a integral.';$('integral-order-note').textContent='O gráfico anterior serve apenas como referência até a atualização.';$('integral-value').textContent='—';$('integral-position-value').textContent='Aguardando limites';$('integral-cut-description').textContent='Atualize os limites para explorar os cortes nesta ordem.';return;}
  }else presetBounds(true);generate();
 }));
 $('integral-animate').addEventListener('click',()=>{if(!r)return;if(playing)pause();else{playing=true;$('integral-animate').textContent='Pausar corte';frame=requestAnimationFrame(animate);}});
 $('integral-reset').addEventListener('click',()=>{pause();outer.value=50;if(inner)inner.value=50;update();view();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
 presetBounds();generate();
 const graph=$('applet_container');graph.dataset.aulaGraph3d='true';
 const applet=new GGBApplet({id:'multipleIntegralApplet',appName:'3d',width:800,height:560,showToolBar:false,showMenuBar:false,showAlgebraInput:false,errorDialogsActive:false,appletOnLoad:function(a){
  api=a;api.setPerspective('T');draw();update();
  const equation=graph.closest('.integral-stage').querySelector('.integral-equation');
  equation.classList.add('graph-live-controls');graph.before(equation);
  const toolbar=graph.parentElement.querySelector('.local-graph-toolbar');
  if(toolbar){const rotate=document.createElement('button');rotate.type='button';rotate.textContent='Girar vista';rotate.addEventListener('click',()=>api.setMode(540));toolbar.prepend(rotate);}
  window.dispatchEvent(new CustomEvent('aula:parameters-change'));
 }},true);
 applet.inject('applet_container');
})();

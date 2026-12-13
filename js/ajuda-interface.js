/* Interface local da Ajuda. Não depende de bibliotecas nem de rede. */
window.AulaAjudaIniciar=function(AJUDA_CONTATO){
 'use strict';if(window.AulaAjuda)return;
 const D=window.AULA_AJUDA_DADOS;if(!D)return;
 const activity=document.body.classList.contains('activity-page');
 const slug=decodeURIComponent(location.pathname.split('/').filter(Boolean)[0]||'');
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const query=s=>{try{return document.querySelector(s);}catch(_){return null;}};
 const visible=e=>e&&e.getClientRects().length&&!e.hidden;
 const focusables=e=>[...e.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex="0"]')].filter(x=>visible(x)&&!x.disabled);
 let active=null,returnFocus=null,tour=null;
 const button=make('button','?');button.id='ajuda-toggle';button.type='button';button.setAttribute('aria-label','Ajuda');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','ajuda-painel');
 const panel=make('section',undefined,'ajuda-surface');panel.id='ajuda-painel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','ajuda-titulo');
 function closeButton(label,fn){const b=make('button','×','ajuda-close');b.type='button';b.setAttribute('aria-label',label);b.onclick=fn;return b;}
 panel.append(make('h2','Ajuda do Aula Interativa'));panel.firstChild.id='ajuda-titulo';panel.append(closeButton('Fechar ajuda',()=>close()));
 const tourGrid=make('div',undefined,'ajuda-tours');panel.append(make('h3','Fazer um tour'),tourGrid);
 const thumb=(i)=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 120 62');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',i%3===0?'M8 49H112M24 54V8M24 45Q60 48 106 12':i%3===1?'M16 40L58 12L104 34L62 54ZM58 12V37L62 54M16 40L58 37L104 34':'M13 18H107M13 43H107M41 11V25M83 36V50');path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','3');svg.append(path);return svg;};
 function card(id,title,index){const b=make('button',undefined,'ajuda-tour-card');b.type='button';b.append(thumb(index),make('span',title));b.dataset.tour=id;b.onclick=()=>startTour(id);tourGrid.append(b);}
 if(activity)card('atividade','Como usar esta atividade',0);
 ['sintaxe','grafico','parametros','quiz'].forEach((id,i)=>card(id,D.tours[id].title,i+1));
 const resources=make('div',undefined,'ajuda-grade');panel.append(make('h3','Explorar recursos'),resources);
 const guide=make('a','Guia do usuário');guide.href='/ajuda/';if(activity){const params=new URLSearchParams({origem:location.pathname+location.search+location.hash,atividade:query('h1')?.textContent.trim()||document.title});guide.href+='?'+params.toString();}resources.append(guide);
 [['functions','Funções suportadas'],['keys','Atalhos do teclado'],['faq','Perguntas frequentes']].forEach(([id,title])=>{const b=make('button',title);b.type='button';b.dataset.resource=id;b.onclick=()=>resource(id);resources.append(b);});
 const contact=make('details'),summary=make('summary','Fale conosco');contact.append(summary,make('p','Encontrou um erro ou tem uma sugestão?'));
 const link=make('a','Abrir formulário de exemplo');link.href=AJUDA_CONTATO;link.target='_blank';link.rel='noopener';contact.append(link,make('p','Este endereço é um exemplo; o formulário definitivo será configurado pelo responsável pelo site.'));
 const context=make('textarea');context.readOnly=true;context.rows=3;context.setAttribute('aria-label','Página e atividade para copiar');context.value='Página: '+location.href+'\nAtividade: '+(query('h1')?.textContent||document.title);
 const copy=make('button','Copiar página e atividade');copy.type='button';const copied=make('p');copied.setAttribute('role','status');copy.onclick=async()=>{try{await navigator.clipboard.writeText(context.value);copied.textContent='Copiado.';}catch(_){context.focus();context.select();copied.textContent='Texto selecionado. Use Ctrl+C para copiar.';}};contact.append(context,copy,copied);panel.append(contact);
 const modal=make('section',undefined,'ajuda-modal ajuda-surface');modal.hidden=true;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','ajuda-modal-titulo');
 const shade=make('div',undefined,'ajuda-shade');shade.hidden=true;shade.onclick=()=>close();
 const ring=make('div',undefined,'ajuda-spotlight');ring.hidden=true;ring.setAttribute('aria-hidden','true');
 const balloon=make('section',undefined,'ajuda-balloon ajuda-surface');balloon.hidden=true;balloon.setAttribute('role','dialog');balloon.setAttribute('aria-modal','true');balloon.setAttribute('aria-labelledby','ajuda-tour-title');
 const tourBlocker=make('div',undefined,'ajuda-tour-blocker');tourBlocker.hidden=true;
 document.body.append(panel,shade,modal,tourBlocker,ring,balloon);
 function dock(){if(!activity)return;let d=query('#ajuda-dock');if(!d){d=make('div');d.id='ajuda-dock';document.body.append(d);}if(!d.contains(button))d.prepend(button);const theme=query('.tema-toggle');if(theme&&!d.contains(theme))d.append(theme);}
 dock();window.addEventListener('load',dock);
 function close(restore=true){
  if(tour){endTour(restore);return;}
  panel.hidden=true;modal.hidden=true;shade.hidden=true;active=null;button.setAttribute('aria-expanded','false');
  if(restore){const target=returnFocus?.isConnected?returnFocus:button.isConnected?button:null;target?.focus();}
 }
 function openPanel(){if(active===panel){close();return;}close(false);returnFocus=button;panel.hidden=false;active=panel;button.setAttribute('aria-expanded','true');positionPanel();focusables(panel)[0]?.focus();}
 button.onclick=openPanel;
 function positionPanel(){if(panel.hidden)return;const r=button.getBoundingClientRect();panel.style.right=Math.max(12,innerWidth-r.right)+'px';panel.style.bottom=Math.max(74,innerHeight-r.top+12)+'px';}
 function table(headers,rows){const wrap=make('div',undefined,'ajuda-table-wrap'),t=make('table'),head=make('thead'),tr=make('tr');headers.forEach(h=>{const th=make('th',h);th.scope='col';tr.append(th);});head.append(tr);const body=make('tbody');rows.forEach(row=>{const line=make('tr');row.forEach(v=>line.append(make('td',String(v))));body.append(line);});t.append(head,body);wrap.append(t);return wrap;}
 function resource(id){
  const titles={functions:'Funções suportadas',keys:'Atalhos do teclado',faq:'Perguntas frequentes'};if(!titles[id])return;
  const origin=active===panel?button:document.activeElement;close(false);returnFocus=origin;modal.replaceChildren();const title=make('h2',titles[id]);title.id='ajuda-modal-titulo';modal.append(title,closeButton('Fechar '+titles[id],()=>close()));
  if(id==='functions'){
   modal.append(make('p','Exemplos testados nos leitores locais. AulaExpr é usado em Cálculo I, EDT e nos gráficos de nível; Nerdamer é usado no fluxo e em superfícies paramétricas. Consulte a sintaxe indicada em cada campo. “Não” significa que esse exemplo não passou nesse leitor, não que exista uma função equivalente com o mesmo nome.'));
   const groups=make('div',undefined,'ajuda-function-columns');modal.append(groups);[...new Set(D.funcoes.map(r=>r.grupo))].forEach(group=>{const section=make('section');section.append(make('h3',group),table(['Operação ou função','Exemplo','AulaExpr','Nerdamer'],D.funcoes.filter(r=>r.grupo===group).map(r=>[r.nome,r.exemplo,r.aula?'Sim':'Não',r.nerdamer?'Sim':'Não'])));groups.append(section);});
   modal.append(make('h3','Coordenadas: fórmulas, não nomes de funções'),table(['Sistema','Conversão'],[['Polares','x=r*cos(θ); y=r*sin(θ)'],['Cilíndricas','x=r*cos(φ); y=r*sin(φ); z=z'],['Esféricas da atividade','x=r*sin(θ)*cos(φ); y=r*sin(θ)*sin(φ); z=r*cos(θ)']]),make('p','Nas atividades de coordenadas, os controles angulares usam graus. Nas expressões sin/cos dos leitores, use radianos. Em coordenadas esféricas, θ é polar e φ é azimutal nesta atividade.'));
  }else if(id==='keys'){
   modal.append(make('p','Feche esta janela antes de usar os atalhos da atividade. Clique no campo, no slider ou no gráfico indicado (ou chegue até ele com Tab). Sem foco nesse elemento, a tecla pode rolar a página ou acionar outro controle.'));
   const shortcuts={
    Geral:D.atalhos.Geral.filter(r=>activity||!r[0].includes('Abrir Ajuda')),
    'Campos e sliders':[['Copiar texto selecionado em um campo','Ctrl+C'],['Colar em um campo de texto','Ctrl+V'],['Selecionar todo o texto do campo em foco','Ctrl+A']]
   };
   if([...document.querySelectorAll('input[type=range]:not(:disabled)')].some(visible))shortcuts['Campos e sliders'].push(['Ajustar o slider em foco (use Tab até ele)','← / →']);
   const enterFields=[...document.querySelectorAll('[data-aula-enter-applies]')];
   if(enterFields.length)shortcuts['Campos e sliders'].push(['Aplicar somente nos campos: '+enterFields.map(e=>e.labels?.[0]?.textContent.trim()||e.getAttribute('aria-label')||e.id).join(', '),'Enter']);
   const plot2d=query('[data-aula-keyboard-plot="2d"]');
   if(plot2d)shortcuts['Gráfico 2D desta página']=[['Deslocar a janela do gráfico com foco','← / ↑ / → / ↓'],['Aproximar o gráfico com foco','+ / ='],['Afastar o gráfico com foco','-'],['Restaurar a vista do gráfico com foco','0']];
   const plot3d=query('[data-aula-keyboard-plot="3d"]');
   if(plot3d)shortcuts['Cena 3D desta página']=[['Girar a cena com foco','← / ↑ / → / ↓'],['Aproximar a cena com foco','+ / ='],['Afastar a cena com foco','-'],['Restaurar a vista da cena com foco','0']];
   if(query('.local-fullscreen-button,[data-tela-cheia]'))shortcuts.Geral.push(['Sair da tela cheia do gráfico (feche primeiro a Ajuda, se estiver aberta)','Esc']);
   shortcuts['Durante um tour']=[['Próxima etapa / etapa anterior (tour aberto)','→ / ←'],['Encerrar o tour','Esc']];
   if(query('.quiz-list'))shortcuts.Quiz=D.atalhos.Quiz;
   for(const [graphTarget,label] of [[plot2d,'gráfico 2D'],[plot3d,'cena 3D']]){
    if(!graphTarget)continue;
    const go=make('button','Fechar ajuda e focar '+label);go.type='button';
    go.onclick=()=>{close(false);graphTarget.scrollIntoView({block:'center'});graphTarget.focus({preventScroll:true});};
    modal.append(go);
   }
   const tabs=make('div',undefined,'ajuda-tabs ajuda-platforms');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Sistema operacional');const body=make('div',undefined,'ajuda-key-columns');body.id='ajuda-key-body';body.setAttribute('role','tabpanel');modal.append(tabs,body);
   function renderKeys(mac){body.replaceChildren();Object.entries(shortcuts).forEach(([name,rows])=>{const section=make('section');section.append(make('h3',name));const t=table(['Função','Atalho do '+(mac?'Mac':'Windows / ChromeOS')],rows.map(([label,keys])=>[label,mac?keys.replaceAll('Ctrl','⌘'):keys]));t.querySelectorAll('tbody tr').forEach(row=>{const cell=row.children[1],value=cell.textContent;cell.replaceChildren();value.split(/( \/ | ou | no campo)/).forEach(part=>{if([' / ',' ou ',' no campo'].includes(part)){cell.append(document.createTextNode(part));return;}if(!part.trim())return;if(part.trim()==='+'){cell.append(make('kbd','+'));return;}part.split('+').forEach((key,i)=>{if(i)cell.append(document.createTextNode(' + '));cell.append(make('kbd',key.trim()));});});});section.append(t);body.append(section);});}
   ['Windows / ChromeOS','Mac'].forEach((name,i)=>{const tab=make('button','Atalhos do '+name);tab.type='button';tab.id='ajuda-platform-'+i;tab.setAttribute('role','tab');tab.setAttribute('aria-controls',body.id);tab.onclick=()=>{[...tabs.children].forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1;});body.setAttribute('aria-labelledby',tab.id);renderKeys(i===1);};tab.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?1:1-i;tabs.children[n].click();tabs.children[n].focus();}};tabs.append(tab);});tabs.children[/Mac|iPhone|iPad/.test(navigator.platform)?1:0].click();
   modal.append(make('p','Esta lista mostra os comandos identificados nesta página. Enter não calcula em todos os campos. Outros gráficos 3D, como os do GeoGebra, têm controles próprios; use os botões da cena quando não houver atalho listado.'));
  }else D.faq.forEach(([q,a])=>{const d=make('details');d.append(make('summary',q),make('p',a));modal.append(d);});
  shade.hidden=false;modal.hidden=false;active=modal;focusables(modal)[0]?.focus();
 }
 function stateSnapshot(){return [...document.querySelectorAll('input,select,textarea')].filter(e=>!e.closest('#ajuda-painel,.ajuda-modal,.ajuda-balloon')).map(e=>({el:e,value:e.value,checked:e.checked,placeholder:e.getAttribute('placeholder'),min:e.getAttribute('min'),max:e.getAttribute('max'),step:e.getAttribute('step')}));}
 function startTour(id){
  let def=id==='atividade'?{title:'Como usar esta atividade',steps:D.atividades[slug]||D.tours.atividade.steps}:D.tours[id];if(!def)return;
  if(activity&&['grafico','parametros','quiz'].includes(id)){
   if(id==='quiz'){const link=query('.aula-quiz-go');if(link)def={...def,url:link.href};else def={...def,url:null,steps:[{selector:'#manual-da-atividade>summary',text:'Consulte o manual desta atividade. Quando houver quiz disponível, o link Teste-se aparece no final da página.'}]};}
   if(id==='grafico')def={...def,url:null,steps:[{selector:'.local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas',text:'Esta é a cena da atividade atual. Consulte o manual para saber se ela permite mover pontos, girar a câmera ou deslocar o plano.'},{selector:'.local-graph-toolbar,.nivel-toolbar,.nivel-controles',text:'Use os controles disponíveis para aproximar, afastar ou restaurar a vista. Essas ações mudam o enquadramento.'},{selector:'#manual-da-atividade>summary',text:'O manual explica os gestos e os controles próprios deste gráfico, inclusive no celular.'}]};
   if(id==='parametros')def={...def,url:null,steps:(D.atividades[slug]||D.tours.atividade.steps).filter(s=>!s.selector.includes('quiz')&&!s.selector.includes('calculo'))};
  }
  if(def.url&&new URL(def.url,location.origin).pathname!==location.pathname){try{sessionStorage.setItem('aula-ajuda-tour',id);}catch(_){}location.href=def.url;return;}
  close(false);returnFocus=activity?button:document.activeElement;
  const steps=def.steps.filter(s=>query(s.selector));if(!steps.length){resource('faq');return;}
  tour={id,title:def.title,steps,index:0,snapshot:stateSnapshot(),details:new Map(),example:false,scrollX,scrollY};
  active=balloon;tourBlocker.hidden=false;balloon.hidden=false;ring.hidden=false;showStep();
 }
 function ensureVisible(target){for(let n=target.parentElement;n;n=n.parentElement)if(n.tagName==='DETAILS'&&!n.open){if(!tour.details.has(n))tour.details.set(n,false);n.open=true;}target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});}
 function showStep(){
  if(!tour)return;let step=tour.steps[tour.index],target=query(step.selector);
  if(!target){tour.steps.splice(tour.index,1);if(!tour.steps.length){endTour();return;}tour.index=Math.min(tour.index,tour.steps.length-1);showStep();return;}
  ensureVisible(target);
  if(step.example&&!step.applied){const e=query(step.example.selector);if(e){e.value=step.example.value;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));query(step.example.apply)?.click();tour.example=true;}step={...step,applied:true};tour.steps[tour.index]=step;}
  balloon.replaceChildren();const title=make('h2',tour.title);title.id='ajuda-tour-title';const count=make('p',(tour.index+1)+' de '+tour.steps.length,'ajuda-count');count.setAttribute('aria-live','polite');const p=make('p',step.text);const controls=make('div',undefined,'ajuda-tour-actions');
  const back=make('button','Anterior');back.type='button';back.disabled=tour.index===0;back.onclick=()=>move(-1);
  const next=make('button',tour.index===tour.steps.length-1?'Concluir':'Próximo');next.type='button';next.onclick=()=>move(1);
  const exit=make('button','Sair do tour');exit.type='button';exit.onclick=()=>endTour();controls.append(back,next,exit);balloon.append(title,count,p,controls);positionTour(target);next.focus({preventScroll:true});
 }
 function move(delta){if(!tour)return;const n=tour.index+delta;if(n>=tour.steps.length){endTour();return;}tour.index=Math.max(0,n);showStep();}
 function positionTour(target){
  if(!tour||!target)return;const r=target.getBoundingClientRect(),pad=5,left=Math.max(5,r.left-pad),top=Math.max(5,r.top-pad),right=Math.min(innerWidth-5,r.right+pad),bottom=Math.min(innerHeight-5,r.bottom+pad);
  Object.assign(ring.style,{left:left+'px',top:top+'px',width:Math.max(10,right-left)+'px',height:Math.max(10,bottom-top)+'px'});
  const w=Math.min(380,innerWidth-24);balloon.style.width=w+'px';let x=Math.max(12,Math.min(innerWidth-w-12,r.left));let y=bottom+17;const height=balloon.offsetHeight;if(y+height>innerHeight-12)y=Math.max(12,top-height-17);if(y+height>innerHeight-12)y=Math.max(12,innerHeight-height-12);balloon.style.left=x+'px';balloon.style.top=y+'px';balloon.dataset.side=y<top?'above':'below';balloon.style.setProperty('--tour-arrow-x',Math.max(24,Math.min(w-24,(left+right)/2-x))+'px');
 }
 function endTour(restore=true){
  if(!tour)return;const finished=tour;tour=null;balloon.hidden=true;ring.hidden=true;tourBlocker.hidden=true;active=null;
  if(finished.example){
   // Restore selections first because their handlers may populate default fields.
   const saved=finished.snapshot.filter(s=>s.el.isConnected);saved.filter(s=>s.el.tagName==='SELECT').forEach(s=>{s.el.value=s.value;s.el.dispatchEvent(new Event('change',{bubbles:true}));});
   saved.filter(s=>s.el.tagName!=='SELECT').forEach(s=>{s.el.value=s.value;s.el.checked=s.checked;for(const a of ['placeholder','min','max','step'])s[a]===null?s.el.removeAttribute(a):s.el.setAttribute(a,s[a]);s.el.dispatchEvent(new Event('input',{bubbles:true}));s.el.dispatchEvent(new Event('change',{bubbles:true}));});query('#apply')?.click();
  }
  finished.details.forEach((open,e)=>{if(e.isConnected)e.open=open;});window.scrollTo(finished.scrollX,finished.scrollY);button.setAttribute('aria-expanded','false');if(restore)(returnFocus?.isConnected?returnFocus:query('h1'))?.focus({preventScroll:true});
 }
 document.addEventListener('keydown',e=>{
  const editing=e.target.matches?.('input,textarea,select,[contenteditable="true"]');
  if(!active&&activity&&e.key==='?'&&!editing){e.preventDefault();openPanel();return;}
  if(!active)return;
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return;}
  if(tour&&!editing&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();e.stopImmediatePropagation();move(e.key==='ArrowRight'?1:-1);return;}
  if(e.key==='Tab'){const list=focusables(active),first=list[0],last=list.at(-1);if(!list.length)return;if(!active.contains(document.activeElement)){e.preventDefault();first.focus();}else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
 },true);
 document.addEventListener('focusin',e=>{if(active&&!active.contains(e.target)&&e.target!==button)focusables(active)[0]?.focus();});
 document.addEventListener('click',e=>{if(active===panel&&!panel.contains(e.target)&&!button.contains(e.target)){e.preventDefault();e.stopPropagation();close();}},true);
 document.addEventListener('click',e=>{const resourceButton=e.target.closest('[data-ajuda-recurso]');if(resourceButton){e.preventDefault();resource(resourceButton.dataset.ajudaRecurso);}});
 window.addEventListener('resize',()=>{positionPanel();if(tour)positionTour(query(tour.steps[tour.index].selector));});
 window.addEventListener('scroll',()=>{if(tour)positionTour(query(tour.steps[tour.index].selector));},{passive:true});
 function firstVisit(){if(!activity)return;const key='aula-ajuda-visita:'+slug;try{if(localStorage.getItem(key))return;localStorage.setItem(key,'1');}catch(_){}
  const notice=make('aside',undefined,'ajuda-first');notice.setAttribute('aria-label','Sugestão de tour');const go=make('button','Primeira vez aqui? Faça o tour');go.type='button';go.onclick=()=>{notice.remove();startTour('atividade');};notice.append(go,closeButton('Dispensar sugestão',()=>notice.remove()));const manual=query('#manual-da-atividade');if(manual)manual.before(notice);else query('main,body>.container')?.prepend(notice);
 }
 window.AulaAjuda={abrirRecurso:resource,iniciarTour:startTour,fechar:close};
 firstVisit();let pending;try{pending=sessionStorage.getItem('aula-ajuda-tour');sessionStorage.removeItem('aula-ajuda-tour');}catch(_){}if(pending)setTimeout(()=>startTour(pending),180);
};

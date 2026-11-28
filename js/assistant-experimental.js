(function(){
 'use strict';if(document.getElementById('aula-assistant-launcher'))return;
 const css=document.createElement('link');css.rel='stylesheet';css.href='/css/assistant-experimental.css';document.head.append(css);
 const button=document.createElement('button');button.id='aula-assistant-launcher';button.type='button';button.textContent='Assistente · experimental';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','aula-assistant-panel');
 const panel=document.createElement('section');panel.id='aula-assistant-panel';panel.hidden=true;panel.setAttribute('aria-label','Assistente experimental de estudo');
 const top=document.createElement('div');const title=document.createElement('strong');title.textContent='Teste opcional de IA';const close=document.createElement('button');close.type='button';close.textContent='✕';close.setAttribute('aria-label','Fechar assistente');top.append(title,close);
 const frame=document.createElement('iframe');frame.title='Assistente experimental — fontes das anotações';frame.referrerPolicy='no-referrer';panel.append(top,frame);
 function toggle(open){panel.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open&&!frame.src)frame.src='http://127.0.0.1:8081/assistant.html';if(!open)button.focus();}
 button.addEventListener('click',()=>toggle(panel.hidden));close.addEventListener('click',()=>toggle(false));panel.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);});document.body.append(button,panel);
})();

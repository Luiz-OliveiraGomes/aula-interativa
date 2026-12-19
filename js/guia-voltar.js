/* Retorno do guia à atividade que o abriu, inclusive na versão de testes. */
(()=>{
 const link=document.getElementById('guia-voltar');if(!link)return;
 const params=new URLSearchParams(location.search);
 const candidate=params.get('origem')||document.referrer;if(!candidate)return;
 try{
  const url=new URL(candidate,location.href);
  const parts=decodeURIComponent(url.pathname).split('/').filter(Boolean);
  const base=location.pathname.startsWith('/versao-teste/')?'/versao-teste/':'/';
  if(url.origin!==location.origin||!url.pathname.startsWith(base))return;
  const slug=parts.filter(p=>p!=='versao-teste')[0];
  if(!Object.hasOwn(window.AULA_AJUDA_DADOS?.atividades||{},slug))return;
  const title=params.get('atividade')?.trim();
  link.href=url.pathname+url.search+url.hash;
  link.textContent='← Voltar a '+(title||slug.replaceAll('-',' '));
  // Sem o título na URL (ex.: chegou pelo histórico), busca o <h1> da própria atividade para mostrar o nome com acentos.
  if(!title)fetch(url.pathname,{credentials:'same-origin'}).then(r=>r.ok?r.text():'').then(html=>{
   const h1=new DOMParser().parseFromString(html,'text/html').querySelector('main h1, h1');
   const nome=h1?.textContent.replace(/\s+/g,' ').trim();
   if(nome)link.textContent='← Voltar a '+nome;
  }).catch(()=>{});
 }catch(_){}
})();

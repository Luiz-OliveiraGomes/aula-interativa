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
  const title=params.get('atividade')?.trim()||slug.replaceAll('-',' ');
  link.href=url.pathname+url.search+url.hash;
  link.textContent='← Voltar a '+title;
 }catch(_){}
})();

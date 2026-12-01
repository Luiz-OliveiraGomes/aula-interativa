// Teste dos quizzes: node tests/check-quiz.cjs
// 1) monta milhares de questões de cada gerador e confere a estrutura;
// 2) recalcula respostas por integração numérica, de forma independente.
const path=require('path'); const J=f=>path.join(__dirname,'..','js',f);
global.window={}; global.document={readyState:'loading',addEventListener(){}}; global.location={search:''};
require(J('quiz-generators.js')); require(J('quiz-page.js'));
const G=window.AULA_QUIZ_GENERATORS, ev=window.AulaQuizEvaluate;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let total=0,bad=0,gens=0; const seen={};
for(const [slug,list] of Object.entries(G)){ list.forEach((gen,gi)=>{ gens++; const texts=new Set();
 for(let s=1;s<=1500;s++){ total++; let q; try{q=gen(mulberry(s*7919+gi))}catch(e){bad++; if(bad<15)console.log('EXCEÇÃO',slug,gi,e.message); continue}
  const all=[q.text,...(q.options||[]),...(q.steps||[]),q.tex||''].join(' ');
  const errs=[];
  if(!q.text) errs.push('sem texto'); if(!q.steps||!q.steps.length) errs.push('sem passos');
  if(/undefined|NaN|\[object|Infinity/.test(all)) errs.push('lixo: '+all.match(/undefined|NaN|\[object|Infinity/)[0]);
  if((all.match(/\\\(/g)||[]).length!==(all.match(/\\\)/g)||[]).length) errs.push('delimitador');
  if(q.options){ if(q.answer!==0||q.options.length<2) errs.push('mc'); if(new Set(q.options).size!==q.options.length) errs.push('opções repetidas');}
  else { try{ const v=ev(q.num); if(!isFinite(v)) errs.push('num infinito') }catch(e){errs.push('num inválido '+q.num)} }
  if(errs.length){bad++; if(bad<25) console.log(slug,gi,errs.join(';'),'|',q.text.slice(0,90))}
  texts.add(q.text);
 }
 seen[slug+'#'+gi]=texts.size;
});}
console.log('geradores',gens,'instâncias',total,'problemas',bad);
if(bad)process.exitCode=1;
console.log('variedade (enunciados distintos em 1500):',Object.entries(seen).filter(([k,v])=>v<10).map(([k,v])=>k+'='+v).join(', ')||'todos ≥ 10');

// ---- conferência independente ----
{

function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TR=[[3,4,5],[6,8,10],[5,12,13],[8,6,10],[4,3,5],[12,5,13],[9,12,15],[8,15,17]];
function D(r){const R=(a,b)=>a+Math.floor(r()*(b-a+1));return{R,N:(a,b)=>{let v;do{v=R(a,b)}while(v===0);return v},P:l=>l[Math.floor(r()*l.length)]}}
function simp(f,a,b,n=400){const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3}
function simp2(f,a,b,g,h){return simp(x=>simp(y=>f(x,y),g(x),h(x),200),a,b,200)}
const PI=Math.PI;
const checks={
 'integral-dupla#0':d=>{const a=d.R(-1,1),b=a+d.R(1,3),c=d.R(0,1),dd=c+d.R(1,3),m=d.R(0,2),n=d.R(0,2),k=d.N(1,4);return simp2((x,y)=>k*x**m*y**n,a,b,()=>c,()=>dd)},
 'integral-dupla#1':d=>{const A=d.R(1,3),k=d.R(1,3),i=d.R(0,2),j=d.R(0,2);return simp2((x,y)=>x**i*y**j,0,A,()=>0,x=>k*x)},
 'integral-dupla#2':d=>{const c=d.R(1,10);return simp(x=>c*x-x*x,0,c)},
 'integral-tripla#0':d=>{const a=d.R(1,3),b=d.R(1,3),c=d.R(1,3),i=d.R(0,2),j=d.R(0,1),k=d.R(0,2);return simp(x=>x**i,0,a)*simp(y=>y**j,0,b)*simp(z=>z**k,0,c)},
 'integral-tripla#1':d=>{const a=d.R(1,6),b=d.R(1,6),c=d.R(1,6);return simp2((x,y)=>Math.max(0,c*(1-x/a-y/b)),0,a,()=>0,x=>b*(1-x/a))},
 'integral-tripla#2':d=>{const a=d.R(1,3),b=d.R(1,3);d.R(1,3);return simp2((x,y)=>x+y,0,a,()=>0,()=>b)},
 'riemann-3d#0':d=>{const A=d.R(1,3)*2,B=d.R(1,3)*2,a=d.R(1,3),b=d.R(1,3);let s=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)s+=a*i*A/2+b*j*B/2;return s*A*B/4},
 'riemann-3d#1':d=>{const a=d.R(1,6),b=d.R(0,3),c=d.R(0,3),p=d.R(1,4),q=d.R(1,4);return simp2((x,y)=>a+b*x+c*y,0,p,()=>0,()=>q)},
 'riemann#0':d=>{const a=d.R(1,3),n=d.P([2,3,4]),b=n*d.P([1,2]),side=d.P(['e','d']),dx=b/n;let s=0;for(let i=0;i<n;i++){const x=side==='e'?i*dx:(i+1)*dx;s+=a*x*x}return s*dx},
 'riemann#1':d=>{const a=d.R(1,5),m=d.R(1,3),b=d.R(1,3);return simp(x=>a*x**m,0,b)},
 'coordenadas-cilindricas#2':d=>{const R0=d.R(1,4),H=d.R(1,5),k=d.R(1,2);return H*2*PI*simp(r=>r**k*r,0,R0)},
 'coordenadas-esfericas#2':d=>{const R0=d.R(1,4),k=d.R(0,2);return 4*PI*simp(r=>r**(k+2),0,R0)},
 'limite-duas-var#0':d=>{const a=d.N(-3,3),b=d.R(-3,3),c=d.N(-4,4),p=d.R(-3,3),q=d.R(-3,3);const x=p+1e-7,y=q-1e-7;return a*x*x+b*x*y+c*y},
 'limite-duas-var#1':d=>{const k=d.R(1,4),q=d.N(-3,3),p=k*q;const x=p+1e-6,y=q+3e-7;return (x*x-k*k*y*y)/(x-k*y)},
 'limite-duas-var#2':d=>{const c=d.R(1,12);const s=1e-6;return s/(Math.sqrt(s+c*c)-c)},
 'PlanoTangente#1':d=>{const a=d.N(-3,3),b=d.N(-3,3),p=d.N(-2,2),q=d.N(-2,2),dx=d.P([.1,-.1,.2]),dy=d.P([.1,-.1,0]);const z0=a*p*q+b*q;return z0+a*q*dx+(a*p+b)*dy},
 'serie-geometrica#0':d=>{const a=d.N(-4,6),q=d.P([1/2,1/3,-1/2,-1/3,2/3,1/4,-1/4,3/4]);let s=0,t=a;for(let i=0;i<400;i++){s+=t;t*=q}return s},
 'integral-linha#0':d=>{const t=d.P(TR),c=d.R(0,3);return simp(u=>(t[0]*u+t[1]*u+c)*t[2],0,1)},
 'fluxo-parametrico#1':d=>{const a=d.R(1,4),b=d.R(0,4),R0=d.R(1,3),H=d.R(1,4);return H*simp(th=>a*R0*R0*Math.cos(th)**2+b*R0*R0*Math.sin(th)**2,0,2*PI)},
 'stokes#0':d=>{const a=d.R(1,4),b=d.R(0,4),R0=d.R(1,3);return simp(t=>{const x=R0*Math.cos(t),y=R0*Math.sin(t);return -a*y*(-R0*Math.sin(t))+b*x*(R0*Math.cos(t))},0,2*PI)},
 'campo-eletrico#0':d=>{const a=d.R(1,4),b=d.R(1,4);const dd=1;return a/(dd/2)**2+b/(dd/2)**2},
 'cinematica#0':d=>{const t=d.P(TR);return Math.hypot(t[0],t[1])},
 'super-parametrica#1':d=>{const ab=d.P([[2,2],[4,8],[8,4],[2,-2],[-4,8]]),p=d.R(1,4),q=d.R(1,4);d.R(-3,3);return Math.sqrt(1+ab[0]**2+ab[1]**2)*p*q},
 'superficie-de-revolucao#1':d=>{const R0=d.R(1,6),a=d.R(-R0,R0-1),b=d.R(a+1,R0);return 2*PI*simp(x=>{const y=Math.sqrt(Math.max(1e-12,R0*R0-x*x));return R0},a,b)},
 'serie-potencia#1':d=>{const c=d.R(2,6),n=d.R(2,4),sg=d.P([1,-1]);return (sg/c)**n},
};
let ok=0,bad=0;
for(const [key,fn] of Object.entries(checks)){const [slug,gi]=key.split('#');let worst=0;
 for(let s=1;s<=300;s++){const seed=s*104729+Number(gi);const q=G[slug][gi](mulberry(seed));const exp=fn(D(mulberry(seed)));const got=ev(q.num);const err=Math.abs(got-exp)/Math.max(1,Math.abs(exp));worst=Math.max(worst,err);if(err>1e-4){bad++;if(bad<10)console.log('DIVERGE',key,q.num,got,exp,q.text.slice(0,80))}else ok++}
 console.log((worst<1e-4?'OK ':'XX ')+key+'  maior erro relativo '+worst.toExponential(1));}
console.log('conferidas',ok,'divergentes',bad); if(bad)process.exitCode=1;

}

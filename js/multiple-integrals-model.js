(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.AulaMultipleIntegrals=model;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const examples={
  double:{triangle:{name:'Triângulo',description:'A região é limitada por x = 0, y = 0 e x + y = L.'},parabola:{name:'Região sob uma parábola',description:'A região fica entre y = 0 e y = x²/L, com 0 ≤ x ≤ L.'},disk:{name:'Disco',description:'A região é o disco x² + y² ≤ L².'}},
  triple:{box:{name:'Caixa',description:'O sólido é a caixa 0 ≤ x, y, z ≤ L.'},tetrahedron:{name:'Tetraedro',description:'O sólido fica no primeiro octante, abaixo do plano x + y + z = L.'},cylinder:{name:'Cilindro',description:'O sólido satisfaz x² + y² ≤ L² e 0 ≤ z ≤ L.'}}
 };
 function size(value){const n=Number(value);if(!Number.isFinite(n)||n<.25||n>5)throw Error('Use uma dimensão L entre 0,25 e 5.');return n;}
 function compile(source,variables=['x','y','z']){
  const expression=String(source).trim().replaceAll('π','pi').replaceAll('²','^2').replaceAll('³','^3').replace(/(\d),(\d)/g,'$1.$2').replace(/\blog\b/g,'ln');
  if(!expression||expression.length>200)throw Error('Preencha a expressão com até 200 caracteres.');
  const tokens=[];let rest=expression,index=0,depth=0;
  while(rest.trim()){
   rest=rest.trimStart();const match=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|^[a-zA-Z]+|^[+\-*/^()]/.exec(rest);
   if(!match||tokens.length>=256)throw Error('Use números, x, y, z, operações e as funções indicadas.');
   tokens.push(match[0]);rest=rest.slice(match[0].length);
  }
  const functions={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sqrt:Math.sqrt,abs:Math.abs,exp:Math.exp,log:Math.log,ln:Math.log};
  function primary(){
   if(++depth>40)throw Error('Simplifique a expressão: há parênteses demais.');
   const token=tokens[index++];let result;
   if(token==='('){result=sum();if(tokens[index++]!==')')throw Error('Confira o fechamento dos parênteses.');}
   else if(token!==undefined&&!Number.isNaN(Number(token))){const n=Number(token);result={fn:()=>n,tex:token};}
   else if(token==='pi'||token==='e'){result={fn:()=>token==='pi'?Math.PI:Math.E,tex:token==='pi'?'\\pi':'e'};}
   else if(variables.includes(token)){result={fn:(x,y,z)=>token==='x'?x:token==='y'?y:z,tex:token};}
   else if(Object.hasOwn(functions,token)){
    if(tokens[index++]!=='(')throw Error('Escreva '+token+'(...), com parênteses.');const arg=sum();if(tokens[index++]!==')')throw Error('Confira os parênteses da função.');
    const fn=functions[token];result={fn:(x,y,z)=>fn(arg.fn(x,y,z)),tex:token==='sqrt'?'\\sqrt{'+arg.tex+'}':token==='abs'?'\\left|'+arg.tex+'\\right|':(token==='exp'?'e^{'+arg.tex+'}':'\\'+(token==='log'?'ln':token)+'\\left('+arg.tex+'\\right)')};
   }else throw Error('Use apenas '+(variables.join(', ')||'constantes')+' e as funções indicadas nesta expressão.');
   depth--;return result;
  }
  function power(){const left=primary();if(tokens[index]==='^'){index++;const right=unary();return{fn:(x,y,z)=>left.fn(x,y,z)**right.fn(x,y,z),tex:'{'+left.tex+'}^{'+right.tex+'}'};}return left;}
  function unary(){if(tokens[index]==='+'||tokens[index]==='-'){const sign=tokens[index++],arg=unary();return{fn:(x,y,z)=>(sign==='-'?-1:1)*arg.fn(x,y,z),tex:sign+'\\left('+arg.tex+'\\right)'};}return power();}
  function product(){let value=unary();while(tokens[index]==='*'||tokens[index]==='/'){const op=tokens[index++],left=value,right=unary();value={fn:(x,y,z)=>op==='*'?left.fn(x,y,z)*right.fn(x,y,z):left.fn(x,y,z)/right.fn(x,y,z),tex:op==='/'?'\\frac{'+left.tex+'}{'+right.tex+'}':left.tex+'\\cdot '+right.tex};}return value;}
  function sum(){let value=product();while(tokens[index]==='+'||tokens[index]==='-'){const op=tokens[index++],left=value,right=product();value={fn:(x,y,z)=>op==='+'?left.fn(x,y,z)+right.fn(x,y,z):left.fn(x,y,z)-right.fn(x,y,z),tex:'\\left('+left.tex+op+right.tex+'\\right)'};}return value;}
  const parsed=sum();if(index!==tokens.length)throw Error('Use * para multiplicar, por exemplo 2*x, e confira os parênteses.');
  return{expression,tex:parsed.tex,fn:parsed.fn};
 }
 function region(kind,id,L,order='I'){
  L=size(L);if(!examples[kind]?.[id])throw Error('Escolha uma região da lista.');
  const round=(n)=>String(Number(n.toFixed(8))),l=round(L),circle=id==='disk'||id==='cylinder',a=circle?-L:0,b=L;
  let lower=()=>0,upper,lo='0',hi;
  if(circle){lower=t=>-Math.sqrt(Math.max(0,L*L-t*t));upper=t=>-lower(t);lo='-sqrt('+l+'^2-u^2)';hi='sqrt('+l+'^2-u^2)';}
  else if(id==='parabola'&&order==='II'){lower=t=>Math.sqrt(L*t);upper=()=>L;lo='sqrt('+l+'*u)';hi=l;}
  else if(id==='parabola'){upper=t=>t*t/L;hi='u^2/'+l;}
  else if(id==='triangle'||id==='tetrahedron'){upper=t=>L-t;hi=l+'-u';}
  else{upper=()=>L;hi=l;}
  const swap=kind==='double'&&order==='II',xy=(outer,inner)=>swap?[inner,outer]:[outer,inner];
  const zTop=(x,y)=>id==='tetrahedron'?Math.max(0,L-x-y):L;
  return{kind,id,L,order,a,b,lower,upper,xy,zTop,zBottom:()=>0,zlo:'0',lo,hi,x:swap?'v':'u',y:swap?'u':'v',z:id==='tetrahedron'?l+'-x-y':l,...examples[kind][id]};
 }
 function custom(kind,order,fields){
  const variable=kind==='double'&&order==='II'?'y':'x',a=compile(fields.a,[]).fn(),b=compile(fields.b,[]).fn();
  if(!Number.isFinite(a)||!Number.isFinite(b)||b<=a||b-a>1000||Math.max(Math.abs(a),Math.abs(b))>1000)throw Error('Os limites externos devem ser finitos, crescentes e ficar entre −1000 e 1000.');
  const lower=compile(fields.lower,[variable]),upper=compile(fields.upper,[variable]);
  const bottom=compile(fields.bottom||'0',['x','y']),top=compile(fields.top||'1',['x','y']);
  const integrand=compile(fields.f,kind==='double'?['x','y']:['x','y','z']);
  const evalBound=(curve,t)=>variable==='x'?curve.fn(t,0):curve.fn(0,t),swap=variable==='y';
  const r={kind,id:'custom',customBounds:true,custom:true,L:Math.max(1,Math.abs(a),Math.abs(b)),order,a,b,lower:t=>evalBound(lower,t),upper:t=>evalBound(upper,t),xy:(u,v)=>swap?[v,u]:[u,v],zBottom:bottom.fn,zTop:top.fn,lo:lower.expression.replace(new RegExp('\\b'+variable+'\\b','g'),'u'),hi:upper.expression.replace(new RegExp('\\b'+variable+'\\b','g'),'u'),zlo:bottom.expression,z:top.expression,lowerTex:lower.tex,upperTex:upper.tex,bottomTex:bottom.tex,topTex:top.tex,aTex:compile(fields.a,[]).tex,bTex:compile(fields.b,[]).tex,integrand,description:'Região personalizada: confira os limites digitados e acompanhe o corte.'};
  r.bounds=validate(r);return r;
 }
 function validate(r){
  const bounds={xmin:Infinity,xmax:-Infinity,ymin:Infinity,ymax:-Infinity,zmin:0,zmax:0};
  for(let i=0;i<=80;i++){const u=r.a+(r.b-r.a)*i/80,lo=r.lower(u),hi=r.upper(u);
   if(!Number.isFinite(lo)||!Number.isFinite(hi)||hi<lo||Math.max(Math.abs(lo),Math.abs(hi))>1000)throw Error('As curvas precisam ser reais e o limite inferior não pode ultrapassar o superior. Confira o intervalo.');
   for(let j=0;j<=16;j++){const[x,y]=r.xy(u,lo+(hi-lo)*j/16),bottom=r.kind==='double'?0:r.zBottom(x,y),top=r.kind==='double'?r.integrand.fn(x,y):r.zTop(x,y);
    if(!Number.isFinite(bottom)||!Number.isFinite(top)||Math.max(Math.abs(bottom),Math.abs(top))>1000000||(r.kind==='triple'&&top<bottom))throw Error('Confira o domínio das funções e os limites inferior e superior de z.');
    if(r.kind==='triple'&&![bottom,(bottom+top)/2,top].every(z=>Number.isFinite(r.integrand.fn(x,y,z))))throw Error('O integrando precisa ser real e finito no sólido.');
    bounds.xmin=Math.min(bounds.xmin,x);bounds.xmax=Math.max(bounds.xmax,x);bounds.ymin=Math.min(bounds.ymin,y);bounds.ymax=Math.max(bounds.ymax,y);bounds.zmin=Math.min(bounds.zmin,bottom,top);bounds.zmax=Math.max(bounds.zmax,bottom,top);
   }
  }return bounds;
 }
 function value(density,x,y,z=0){return density==='weighted'?1+x*x+y*y+z*z:1;}
 function exact(r,density){if(r.custom)return integrate(r,density,80);const L=r.L,w=density==='weighted';
  if(r.kind==='double'){
   if(r.id==='triangle')return L*L/2+(w?L**4/6:0);
   if(r.id==='parabola')return L*L/3+(w?26*L**4/105:0);
   return Math.PI*L*L+(w?Math.PI*L**4/2:0);
  }
  if(r.id==='box')return L**3+(w?L**5:0);
  if(r.id==='tetrahedron')return L**3/6+(w?L**5/20:0);
  return Math.PI*L**3+(w?5*Math.PI*L**5/6:0);
 }
 function integrate(r,density,n=80){let sum=0;const da=(r.b-r.a)/n;
  for(let i=0;i<n;i++){const outer=r.a+(i+.5)*da,lo=r.lower(outer),db=(r.upper(outer)-lo)/n;
   if(!Number.isFinite(db)||db<0)throw Error('As curvas se cruzam ou não são reais dentro do intervalo. Ajuste os limites.');
   for(let j=0;j<n;j++){const inner=lo+(j+.5)*db,[x,y]=r.xy(outer,inner);
    if(r.kind==='double'){const f=r.integrand?r.integrand.fn(x,y):value(density,x,y);if(!Number.isFinite(f))throw Error('O integrando não é finito no interior da região.');sum+=f*da*db;}
    else if(r.custom){const low=r.zBottom(x,y),high=r.zTop(x,y),dz=(high-low)/n;if(!Number.isFinite(dz)||dz<0)throw Error('Limites de z inválidos no interior do sólido.');if(density==='one'||density==='weighted'){sum+=(density==='one'?high-low:(1+x*x+y*y)*(high-low)+(high**3-low**3)/3)*da*db;}else for(let k=0;k<n;k++){const f=r.integrand.fn(x,y,low+(k+.5)*dz);if(!Number.isFinite(f))throw Error('O integrando não é finito no interior do sólido.');sum+=f*da*db*dz;}}
    else{const h=r.zTop(x,y);sum+=((density==='weighted'?(1+x*x+y*y)*h+h**3/3:h))*da*db;}
   }
  }return sum;
 }
 function sample(r,outerFraction,innerFraction=.5){const outer=r.a+outerFraction*(r.b-r.a),low=r.lower(outer),high=r.upper(outer),inner=low+(high-low)*innerFraction,[x,y]=r.xy(outer,inner);return{outer,low,high,inner,x,y,z:r.zTop(x,y),bottom:r.zBottom(x,y)};}
 return{examples,size,compile,custom,validate,region,value,exact,integrate,sample};
});

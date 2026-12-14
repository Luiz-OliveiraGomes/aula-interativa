/* Atividades de Álgebra Linear e séries. */
(function (M) {
  'use strict';
  const { atividades:A, cores:C, fmt, tupla, num, texto, lista, check, vetor, tau } = M;
  // As contas de álgebra linear vêm do módulo da AulaGraph (algebra-linear.js, carregado antes deste arquivo).
  const AL = globalThis.AulaGraph?.algebraLinear;
  if (!AL) throw new Error('Carregue js/aula-graph/algebra-linear.js antes de migracoes-algebra.js.');
  const { soma, sub, escala } = AL;
  const origem2 = [0,0], origem3 = [0,0,0];
  const graus = Math.PI/180;
  const giro = (x,y,t) => AL.multiplicar(AL.rotacao2(t), [x,y]);

  A['LILD'] = {
    titulo:'Dependência e independência linear em ℝⁿ', dimensao:'nenhuma',
    campos:[{id:'matriz',label:'Matriz A (cada coluna é um vetor)', tipo:'textarea',value:'1; 2; 3\n0; 1; 1\n0; 0; 1'}],
    desenhar(_p,v) {
      const rows=v.matriz.trim().split(/\r?\n/).filter(l=>l.trim());
      if (!rows.length || rows.length>16) throw new Error('Informe de 1 a 16 linhas e use ponto e vírgula entre entradas.');
      const colunas=rows[0].split(';').length;
      if (colunas>16) throw new Error('Use até 16 colunas.');
      const matriz = rows.map(linha => vetor(linha, colunas));
      const { forma, pivos, posto: postoA } = AL.escalonar(matriz);
      const livres = colunas - postoA;
      const formato = new Intl.NumberFormat('pt-BR', { maximumSignificantDigits: 6 });
      const numeros = lista => lista.map(valor => formato.format(valor)).join('; ');
      const conclusao = livres
        ? 'Linearmente dependentes (L.D.). Há ' + livres + (livres === 1 ? ' variável livre.' : ' variáveis livres.')
        : 'Linearmente independentes (L.I.). A única solução de Aλ = 0 é λ = 0.';
      const relacao = livres
        ? '\nExemplo de solução não nula de Aλ = 0: λ ≈ (' + numeros(AL.nucleo(matriz)[0]) + ').'
        : '';
      return conclusao + '\n\nPosto de A: ' + postoA + ' de ' + colunas +
        ' colunas. Dimensão do espaço gerado: ' + postoA + '.\n' +
        'Colunas com pivô: ' + (pivos.length ? pivos.map(i => i + 1).join(', ') : 'nenhuma') + '.\n\n' +
        'Forma escalonada reduzida:\n' + forma.map(linha => '[' + numeros(linha) + ']').join('\n') + relacao;
    }
  };

  A['independencia-linear'] = {
    titulo:'Independência linear', dimensao:'2d',
    campos:[texto('u','Vetor u (x; y)','1; 0'),texto('v','Vetor v (x; y)','1; 2'),texto('w','Terceiro vetor opcional (x; y)','')],
    desenhar(p,v) {
      const items=[vetor(v.u,2),vetor(v.v,2)];
      if(v.w.trim()) items.push(vetor(v.w,2));
      const nomes=['u','v','w'], cores=[C.roxo,C.verde,C.laranja];
      items.forEach((a,i)=>{
        p.vetor2(origem2,a,cores[i]);
        p.ponto2(a,nomes[i],cores[i],(x,y)=>{p.trocar({[nomes[i]]:x.toFixed(3)+'; '+y.toFixed(3)});p.calcular();});
      });
      const r = AL.dimensaoGerada(items);
      const independentes = r === items.length;
      const gerado = ['somente a origem', 'uma reta pela origem', 'todo o plano'][r];
      const nota = items.length === 3 ? '\nTrês vetores no plano são sempre L.D. O determinante abaixo considera apenas u e v.' : '';
      return (independentes ? 'Vetores L.I.' : 'Vetores L.D.') + ' · dimensão do espaço gerado = ' + r +
        '\nOs vetores geram ' + gerado + '.' + nota +
        '\ndet(u, v) = ' + fmt(AL.det(AL.deColunas([items[0], items[1]])));
    }
  };

  const operacoes=[['refX','Reflexão no eixo x'],['refY','Reflexão no eixo y'],['dil','Dilatação/contração'],
    ['rot','Rotação em graus'],['cisX','Cisalhamento horizontal'],['cisY','Cisalhamento vertical'],['trans','Translação']];
  // Matriz de cada operador linear; a translação é afim e fica à parte.
  function matrizOperador(op,a) {
    if(op==='refX')return AL.reflexao2(0);
    if(op==='refY')return AL.reflexao2(Math.PI/2);
    if(op==='dil')return AL.dilatacao2(a);
    if(op==='rot')return AL.rotacao2(a*graus);
    if(op==='cisX')return AL.cisalhamento2(a,0);
    return AL.cisalhamento2(0,a);
  }
  function transformacao(op,valor) {
    if(op==='nenhuma')return p=>p;
    if(op==='trans'){const a=vetor(valor.includes(';')?valor:valor+';0',2);return p=>soma(p,a);}
    const T=matrizOperador(op,op==='refX'||op==='refY'?0:M.escalar(valor));
    return p=>AL.multiplicar(T,p);
  }
  A['operadores-lineares'] = {
    titulo:'Operadores lineares e translação', dimensao:'2d',
    campos:[lista('figura','Figura',[['2','Vetor'],['3','Triângulo'],['4','Retângulo'],['5','Pentágono'],['6','Hexágono']]),texto('p','Vértice inicial (x; y)','2; 1'),
      ...[1,2,3].flatMap(i=>[lista('op'+i,'Operação '+i,i===1?operacoes:[['nenhuma','Nenhuma'],...operacoes]),texto('k'+i,'Parâmetro '+i+' (translação: x; y)',i===1?'2':'1')])],
    desenhar(p,v) {
      const n=Number(v.figura);
      const a=vetor(v.p,2);
      const figura=n===2?[origem2,a]:n===4?[a,soma(a,[-2.5,0]),soma(a,[-2.5,-1.2]),soma(a,[0,-1.2])]
        :Array.from({length:n},(_,i)=>giro(...a,i*tau/n));
      const oper=[1,2,3].map(i=>transformacao(v['op'+i],v['k'+i]));
      const imagem=figura.map(a=>oper.reduce((q,T)=>T(q),a));
      function poligono(w,cor) {
        if(n===2) {p.vetor2(w[0],w[1],cor);return;}
        w.forEach((q,i)=>p.segmento2(q,w[(i+1)%w.length],cor));
      }
      poligono(figura,C.roxo);poligono(imagem,C.verde);
      p.ponto2(a,'A',C.roxo,(x,y)=>{p.trocar({p:x.toFixed(3)+'; '+y.toFixed(3)});p.calcular();});
      p.ponto2(n===2?imagem[1]:imagem[0],"A′",C.verde);
      return 'Roxo: figura original · Verde: imagem após aplicar as operações na ordem indicada.';
    }
  };

  A['rotacao-de-vetores'] = {
    titulo:'Rotação de vetores em torno dos eixos', dimensao:'3d',
    campos:[texto('v','Vetor (x; y; z)','1; 1; 1'),num('az','Rotação em z (graus)',45,-180,180,1),
      num('ay','Rotação em y (graus)',0,-180,180,1),num('ax','Rotação em x (graus)',0,-180,180,1),num('t','Etapa',100,0,100,1)],
    animar:'t',
    escala:v=>Math.max(2,Math.hypot(...vetor(v.v,3))*1.2),
    desenhar(p,v) {
      const inicio=vetor(v.v,3); const t=v.t/100;
      // Gira em z, depois em y, depois em x: v′ = Rx Ry Rz v.
      const R=AL.composicao(AL.rotacao3('z',v.az*graus*t),AL.rotacao3('y',v.ay*graus*t),AL.rotacao3('x',v.ax*graus*t));
      const fim=AL.multiplicar(R,inicio);
      p.vetor3(origem3,inicio,C.roxo);p.vetor3(origem3,fim,C.verde);
      p.ponto3(fim,{rotulo:'v′',cor:C.verde});
      return 'v′ = '+tupla(fim)+' · módulo = '+fmt(Math.hypot(...fim))+'\nOrdem das rotações: z → y → x.';
    }
  };

  for (const n of [2,3]) {
    A['SomaDiretaR'+n] = {
      titulo:'Soma direta de espaços vetoriais em ℝ'+(n===2?'²':'³'),dimensao:n===2?'2d':'3d',
      campos:[texto('v','Vetor (coordenadas separadas por ;) ',n===2?'3; 2':'2; 2; 2'),num('t','Etapa da decomposição',100,0,100,1)],
      animar:'t',
      desenhar(p,v) {
        const a=vetor(v.v,n); const t=v.t/100;
        const primeira=n===2?[a[0],0]:[a[0],a[1],0];
        const segunda=sub(a,primeira);
        const b=escala(primeira,Math.min(1,2*t)); const c=soma(b,escala(segunda,Math.max(0,2*t-1)));
        if(n===2) {
          p.vetor2(origem2,b,C.roxo,'u');p.vetor2(b,c,C.verde,'w');p.vetor2(origem2,a,C.laranja,'v');
          p.ponto2(a,'v',C.laranja,(x,y)=>{p.trocar({v:x.toFixed(2)+'; '+y.toFixed(2)});p.calcular();});
        } else {
          p.plano(origem3,[1,0,0],[0,1,0],{u:[-3,3],v:[-3,3],cor:C.azul,opacidade:.14});
          p.vetor3(origem3,b,C.roxo);p.vetor3(b,c,C.verde);p.vetor3(origem3,a,C.laranja);
          p.ponto3(a,{rotulo:'v',raio:.12,cor:C.laranja});
        }
        return 'v = '+tupla(primeira)+' + '+tupla(segunda)+' = '+tupla(a);
      }
    };
  }

  A['secoes-conicas'] = {
    titulo:'Seções cônicas', dimensao:'2d',
    campos:[lista('tipo','Curva',[['elipse','Elipse'],['hiperbole','Hipérbole'],['parabola','Parábola']]),
      num('a','Semieixo a ou parâmetro p',2,.5,4,.1),num('b','Semieixo b',1.3,.5,4,.1),check('eixos','Mostrar diretrizes e assíntotas',true)],
    desenhar(p,v){
      const {a,b,tipo,eixos}=v; let f,eq;
      if(tipo==='elipse') {
        f=Math.sqrt(Math.abs(a*a-b*b));
        p.curva2(t=>a*Math.cos(t),t=>b*Math.sin(t),[0,tau]);
        [-f,f].forEach((c,i)=>p.ponto2(a>=b?[c,0]:[0,c],'F'+(i+1),C.laranja));
        eq='x²/'+fmt(a*a)+' + y²/'+fmt(b*b)+' = 1 · c = '+fmt(f);
      } else if(tipo==='hiperbole') {
        f=Math.hypot(a,b);
        [-1,1].forEach((s,i)=>{p.curva2(t=>s*a*Math.cosh(t),t=>b*Math.sinh(t),[-2,2]);p.ponto2([s*f,0],'F'+(i+1),C.laranja);});
        if(eixos){p.funcao2(x=>b*x/a,C.cinza,{tracejado:true});p.funcao2(x=>-b*x/a,C.cinza,{tracejado:true});}
        eq='x²/'+fmt(a*a)+' − y²/'+fmt(b*b)+' = 1 · c = '+fmt(f);
      } else {
        p.curva2(t=>t,t=>t*t/(4*a),[-9,9]);p.ponto2([0,a],'F',C.laranja);p.ponto2([0,0],'V',C.verde);
        if(eixos)p.funcao2(()=>-a,C.cinza,{tracejado:true});
        eq='x² = '+fmt(4*a)+'y · diretriz y = −'+fmt(a);
      }
      return eq;
    }
  };

  A['serie-potencia'] = {
    titulo:'Série de potência', dimensao:'2d',escala:()=>6,
    campos:[num('n','Grau da soma parcial',1,0,22,1),check('termos','Mostrar os quatro primeiros termos'),check('manter','Comparar com as três somas anteriores'),num('x','Ponto de avaliação x',2,-6,10,.1)],
    animar:'n',
    desenhar(p,v) {
      const termo=(x,n)=>((2-x)/4)**n;
      function parcial(x,n){let s=0;for(let i=0;i<=n;i++)s+=termo(x,i);return s;}
      if(v.manter)for(let i=Math.max(0,v.n-3);i<v.n;i++)p.funcao2(x=>parcial(x,i),C.cinza,{espessura:1.1});
      if(v.termos)for(let i=0;i<4;i++)p.funcao2(x=>termo(x,i),[C.laranja,C.rosa,C.azul,C.cinza][i],{tracejado:true});
      p.funcao2(x=>Math.abs((2-x)/4)<1?4/(x+2):NaN,C.verde,{tracejado:true});
      p.funcao2(x=>parcial(x,v.n),C.roxo);p.ponto2([v.x,parcial(v.x,v.n)],'Sₙ',C.roxo);
      return 'Sₙ('+fmt(v.x)+') = '+fmt(parcial(v.x,v.n))+' · intervalo de convergência: −2 < x < 6.';
    }
  };
})(AulaGraph.migracao);

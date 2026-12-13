(function () {
  'use strict';
  const value = id => document.getElementById(id).value;
  const tex = expr => nerdamer(String(expr)).toTeX();
  const vector = parts => '\\left(' + parts.map(tex).join(',\\;') + '\\right)';
  function dotTex(a,b,substitutions) {
    if (substitutions) { a=a.map(e=>nerdamer(e,substitutions).toString()); b=b.map(e=>nerdamer(e,substitutions).toString()); }
    const fallback=()=>a.map((e,i)=>'\\left('+tex(e)+'\\right)\\left('+tex(b[i])+'\\right)').join('+');
    try {
      const expr=nerdamer(a.map((e,i)=>'('+e+')*('+b[i]+')').reverse().join('+')).toString();
      const vars=['x','y','z','u','v','r','theta'];
      const fn=e=>nerdamer(e).buildFunction(vars);
      const result=fn(expr), af=a.map(fn), bf=b.map(fn);
      let valid=0;
      for(const sample of [[.31,.47,.83,.61,.29,.73,.41],[1.2,-.4,.9,.8,1.1,1.3,.7],[-.6,.8,-.2,1.4,.6,.9,1.2]]) {
        const expected=af.reduce((sum,f,i)=>sum+f(...sample)*bf[i](...sample),0), actual=result(...sample);
        if (!Number.isFinite(expected)||!Number.isFinite(actual)) continue;
        if(Math.abs(expected-actual)>1e-8*Math.max(1,Math.abs(expected)))return fallback();
        valid++;
      }
      return valid?tex(expr):fallback();
    } catch (_) { return fallback(); }
  }
  function panel() {
    let box = document.getElementById('fluxo-contas');
    if (box) return box;
    box = document.createElement('details'); box.id = 'fluxo-contas'; box.className = 'fluxo-contas';
    box.addEventListener('toggle',()=>{if(box.open&&window.MathJax?.Hub)MathJax.Hub.Queue(['Typeset',MathJax.Hub,box]);});
    box.setAttribute('aria-label', 'Cálculo do fluxo passo a passo');
    const stage = document.getElementById('canvas-container').closest('.col-sm-7');
    stage.append(box);
    return box;
  }
  function render(steps, note) {
    const box = panel(); const result = document.getElementById('fluxo'); box.hidden = false; box.replaceChildren();
    const title = document.createElement('summary'); title.textContent = 'Como chegar ao resultado'; box.append(title);
    steps.forEach(([heading, formula, explanation]) => {
      const h = document.createElement('h3'); h.textContent = heading;
      const eq = document.createElement('div'); eq.className = 'fluxo-conta-formula';
      eq.textContent = '\\[' + formula + '\\]'; box.append(h, eq);
      if (explanation) { const p = document.createElement('p'); p.textContent = explanation; box.append(p); }
    });
    const info = document.createElement('p'); info.className = 'fluxo-conta-nota'; info.textContent = note; box.append(info);
    let output=document.getElementById('fluxo-resumo');
    if(!output){output=document.createElement('div');output.id='fluxo-resumo';const label=document.createElement('h3');label.textContent='Resultado numérico';output.append(label);box.after(output);}
    output.hidden=false;output.append(result);
    if (window.MathJax?.Hub) MathJax.Hub.Queue(['Typeset', MathJax.Hub, box]);
  }
  function parametrica() {
    const r = ['xFuncText','yFuncText','zFuncText'].map(value);
    const E = ['xFieldFuncText','yFieldFuncText','zFieldFuncText'].map(value);
    const ru = r.map(e => nerdamer.diff(e, 'u').toString());
    const rv = r.map(e => nerdamer.diff(e, 'v').toString());
    const N = [0,1,2].map(i => nerdamer('(' + ru[(i+1)%3] + ')*(' + rv[(i+2)%3] + ')-(' + ru[(i+2)%3] + ')*(' + rv[(i+1)%3] + ')').toString());
    const pulled = E.map(e => nerdamer(e, {x:r[0],y:r[1],z:r[2]}).toString());
    const integrand = dotTex(pulled,N);
    const bounds = ['uMin','uMax','vMin','vMax'].map(value);
    const orientation = Number(nerdamer(bounds[0]).evaluate()) > Number(nerdamer(bounds[1]).evaluate())
      ? 'O intervalo de u foi invertido para atender à orientação solicitada: isso troca o sinal da integral. O vetor abaixo é rᵤ × rᵥ, antes dessa troca de sinal.'
      : 'A ordem rᵤ × rᵥ determina a orientação. Inverter a orientação troca o sinal do fluxo. N é o vetor de área, não uma normal unitária: n dS = N du dv.';
    render([
      ['1. Superfície e campo', '\\mathbf r(u,v)=' + vector(r) + ',\\qquad \\mathbf E(x,y,z)=' + vector(E)],
      ['2. Vetores tangentes', '\\mathbf r_u=' + vector(ru) + ',\\qquad\\mathbf r_v=' + vector(rv)],
      ['3. Normal orientada e elemento de área', '\\mathbf N=\\mathbf r_u\\times\\mathbf r_v=' + vector(N) + ',\\qquad\\mathbf n\\,dS=\\mathbf N\\,du\\,dv', orientation],
      ['4. Substituição do campo na superfície', '\\mathbf E(\\mathbf r(u,v))=' + vector(pulled)],
      ['5. Produto escalar e integral com limites', '\\mathbf E(\\mathbf r)\\cdot\\mathbf N=' + integrand + '\\qquad\\Longrightarrow\\qquad\\Phi=\\int_{' + tex(bounds[0]) + '}^{' + tex(bounds[1]) + '}\\int_{' + tex(bounds[2]) + '}^{' + tex(bounds[3]) + '}\\left(' + integrand + '\\right)\\,dv\\,du', 'Estes são os parâmetros e limites usados no cálculo. Quando a região original tem limites curvos, a parametrização incorpora a mudança de variáveis e seu fator de área.']
    ], 'A integral montada acima é avaliada numericamente pela regra de Boole em uma divisão de 25 × 25 sub-regiões. O número abaixo é uma aproximação. A fórmula supõe uma parametrização regular e orientável; uma fita de Möbius completa não admite normal contínua global.');
  }
  function grafico() {
    const iso=value('fx-iso'), names={x:['y','z'],y:['x','z'],z:['x','y']}[iso], [p,q]=names;
    const f=value('fx-f'), sign=Number(value('fx-ori')), r=['x','y','z'].map(v=>v===iso?f:v);
    const N=['x','y','z'].map(v=>v===iso?String(sign):nerdamer('('+nerdamer.diff(f,v).toString()+')*('+(-sign)+')').toString());
    const E=['xFieldFuncText','yFieldFuncText','zFieldFuncText'].map(value);
    const pulled=E.map(e=>nerdamer(e,{[iso]:f}).toString());
    const H=dotTex(pulled,N);
    const integral=(a,b,c,d,term,inner,outer)=>'\\int_{'+tex(a)+'}^{'+tex(b)+'}\\int_{'+tex(c)+'}^{'+tex(d)+'}'+term+'\\,d'+inner+'\\,d'+outer;
    let eq,domain,note;
    if(value('fx-reg')==='polar') {
      domain=tex(value('fx-r1'))+'\\le r\\le '+tex(value('fx-r2'))+',\\quad '+tex(value('fx-t1'))+'\\le\\theta\\le '+tex(value('fx-t2'));
      const transformed=dotTex(pulled,N,{[p]:'r*cos(theta)',[q]:'r*sin(theta)'});
      eq=integral(value('fx-t1'),value('fx-t2'),value('fx-r1'),value('fx-r2'),'\\left('+transformed+'\\right)\\,r','r','\\theta');
      note='Aqui '+p+' = r cos θ e '+q+' = r sen θ. O fator r é o jacobiano da mudança para coordenadas polares.';
    } else {
      const curves=value('fx-reg')==='curvas';
      const a=value(curves?'fx-pa':'fx-a'),b=value(curves?'fx-pb':'fx-b'),c=value(curves?'fx-g1':'fx-c'),d=value(curves?'fx-g2':'fx-d');
      domain=tex(a)+'\\le '+p+'\\le '+tex(b)+',\\quad '+tex(c)+'\\le '+q+'\\le '+tex(d);
      eq=integral(a,b,c,d,'\\left('+H+'\\right)',q,p);
      note='A integral interna percorre '+q+'; a externa percorre '+p+'. Os limites são os definidos para a região D.';
    }
    render([
      ['1. Parametrização do gráfico e região', '\\mathbf r('+p+','+q+')='+vector(r)+',\\qquad D:\\;'+domain],
      ['2. Normal orientada', '\\mathbf r_{'+p+'}='+vector(r.map(e=>nerdamer.diff(e,p).toString()))+',\\qquad\\mathbf r_{'+q+'}='+vector(r.map(e=>nerdamer.diff(e,q).toString()))+'\\qquad\\mathbf n\\,dS='+vector(N)+'\\,d'+p+'\\,d'+q, 'O vetor de área foi escolhido no sentido '+(sign>0?'+':'−')+iso+'. Ele já inclui o fator de área da superfície; não se multiplica novamente pelo módulo da normal.'],
      ['3. Campo na superfície', '\\mathbf E(\\mathbf r)='+vector(pulled)],
      ['4. Produto escalar', 'H('+p+','+q+')=\\mathbf E(\\mathbf r)\\cdot\\mathbf N='+H],
      ['5. Integral montada', '\\Phi='+eq,note]
    ], 'A integral é avaliada numericamente por Boole em 25 × 25 sub-regiões após transformar a região em um retângulo de parâmetros. O resultado abaixo é aproximado.');
  }
  function implicita(res) {
    const eq = value('fx-eq').split('=');
    const F = eq.length === 2 ? '(' + eq[0] + ')-(' + eq[1] + ')' : eq[0];
    const gradient = ['x','y','z'].map(v => nerdamer.diff(F,v).toString());
    const sign = value('fx-ori-c') === '-1' ? '-' : '';
    const E = ['xFieldFuncText','yFieldFuncText','zFieldFuncText'].map(value);
    const domain = ['x','y','z'].map(v => tex(value('fx-'+v+'min')) + '\\le ' + v + '\\le ' + tex(value('fx-'+v+'max'))).join(',\\quad ');
    render([
      ['1. Superfície, campo e limites', 'S:\\;' + tex(F) + '=0,\\quad ' + domain + ',\\qquad\\mathbf E=' + vector(E)],
      ['2. Orientação da normal', '\\nabla F=' + vector(gradient) + ',\\qquad\\mathbf n=' + sign + '\\frac{\\nabla F}{\\lVert\\nabla F\\rVert}', 'A normal está definida nos pontos regulares, onde o gradiente não é nulo. A superfície considerada é somente a parte dentro da caixa; as faces da caixa não são acrescentadas como tampas.'],
      ['3. Integral de fluxo', '\\Phi=\\iint_{S}\\mathbf E\\cdot\\left(' + sign + '\\frac{\\nabla F}{\\lVert\\nabla F\\rVert}\\right)\\,dS'],
      ['4. Parametrização local e soma numérica', '\\mathbf r_i(s,t)=\\mathbf a_i+s(\\mathbf b_i-\\mathbf a_i)+t(\\mathbf c_i-\\mathbf a_i),\\quad 0\\le s\\le1,\\;0\\le t\\le1-s', 'Cada triângulo recebe uma parametrização local. A ordem dos vértices é ajustada para a orientação escolhida.'],
      ['5. Contribuição de cada triângulo', '\\mathbf A_i=\\tfrac12(\\mathbf b_i-\\mathbf a_i)\\times(\\mathbf c_i-\\mathbf a_i),\\qquad \\mathbf m_i=\\tfrac13(\\mathbf a_i+\\mathbf b_i+\\mathbf c_i),\\qquad\\Phi\\approx\\sum_i\\mathbf E(\\mathbf m_i)\\cdot\\mathbf A_i', 'São somadas as contribuições de ' + res.tris.length + ' triângulos, usando o campo no centro de cada um.']
    ], 'Neste modo a integral é aproximada por uma malha, sem uma parametrização global. Aumente a resolução para avaliar a estabilidade do resultado.');
  }
  window.AulaContasFluxo = {parametrica, grafico, implicita};
})();

(function () {
 'use strict';
 const slug=decodeURIComponent(location.pathname.split('/').filter(Boolean)[0]||'');
 const $=id=>document.getElementById(id);
 const val=id=>{const e=$(id);return e?(e.value.trim()||e.placeholder||''):'';};
 const fmt=n=>Number.isFinite(n)?new Intl.NumberFormat('pt-BR',{maximumSignificantDigits:7}).format(n):'não definido';
 const math=e=>{if(!e)return '';const scripts=[...e.querySelectorAll('script[type^="math/tex"]')];return scripts.length?scripts.map(s=>s.textContent).join('\n'):e.textContent.trim();};
 const step=(title,formula,note)=>({title,formula,note});
 const recipes={
 'calc1-limites':()=>[
  step('1. Aproximações laterais',String.raw`x_-=a-h,\quad x_+=a+h,\quad f(x_-),\ f(x_+)`,'Use o ponto a e a distância h dos controles. Calcule separadamente os valores pela esquerda e pela direita.'),
  step('2. Compare os dois lados',String.raw`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`,'Diminua h e acompanhe a tabela. Alguns valores próximos não provam a existência do limite.'),
  step('3. Verifique a continuidade',String.raw`f(a)=L`,'A continuidade também exige que f(a) esteja definida. Nos modos de infinito, compare os valores para x cada vez maior em módulo, no sentido escolhido, em vez de usar aproximações laterais a um ponto finito.')],
 'calc1-derivada':()=>[
  step('1. Avalie os dois pontos',String.raw`P=(a,f(a)),\quad Q=(a+h,f(a+h))`),
  step('2. Calcule a inclinação da secante',String.raw`m_h=\frac{f(a+h)-f(a)}{h},\quad h\ne0`),
  step('3. Passe ao limite e monte a tangente',String.raw`f'(a)=\lim_{h\to0}m_h,\qquad y=f(a)+f'(a)(x-a)`,'O limite deve existir pelos dois lados. A substituição numérica atual aparece abaixo.')],
 'calc1-taylor':()=>[
  step('1. Centro, grau e coeficientes',String.raw`c_k=\frac{f^{(k)}(x_0)}{k!},\quad k=0,\ldots,n`),
  step('2. Monte o polinômio',String.raw`P_n(x)=\sum_{k=0}^{n}c_k(x-x_0)^k`),
  step('3. Substitua o ponto de avaliação',String.raw`E(x_e)=f(x_e)-P_n(x_e),\qquad |E(x_e)|=|f(x_e)-P_n(x_e)|`,'O erro exibido é a diferença no ponto escolhido; não é um limite uniforme de erro no intervalo.')],
 'calc1-otimizacao':()=>{
  const c=val('tipo')==='fechada'?2:1,V=val('V');return [
   step('1. Elimine a altura',String.raw`V=x^2h\ \Longrightarrow\ h=\frac{V}{x^2},\quad x>0`,'Volume escolhido: '+V+'.'),
   step('2. Escreva a área e derive',`A(x)=${c}x^2+\\frac{4V}{x},\\qquad A'(x)=${2*c}x-\\frac{4V}{x^2}`),
   step('3. Resolva e classifique o ponto crítico',`A'(x)=0\\ \Longrightarrow\ x^3=\\frac{2V}{${c}},\\quad A''(x)=${2*c}+\\frac{8V}{x^3}>0`,'Substitua o lado ótimo em h=V/x² e depois em A(x). Para V>0, a área tende a infinito nas extremidades x→0⁺ e x→∞: esse mínimo é global.')];},
 'calc1-area-entre-curvas':()=>[
  step('1. Ache as interseções',String.raw`f(x)=g(x),\quad a\le x\le b`,'Separe o intervalo nos cruzamentos: a curva superior pode mudar.'),
  step('2. Integre a diferença de alturas',String.raw`A=\int_a^b|f(x)-g(x)|\,dx=\sum_i\int_{c_i}^{c_{i+1}}(f_{sup}-f_{inf})\,dx`),
  step('3. Centroide, se selecionado',String.raw`\bar x=\frac{\int_a^b x|f-g|\,dx}{A},\qquad\bar y=\frac{\int_a^b(f_{sup}^2-f_{inf}^2)/2\,dx}{A}`,'Estas expressões supõem densidade uniforme e A>0. Os cruzamentos e as integrais são aproximados numericamente.')],
 'calc1-volume-revolucao':()=>[
  step('1. Identifique os raios',String.raw`R(x)=f(x),\qquad r(x)=g(x)`,'Neste modelo as curvas são os raios em relação ao eixo x. Use R≥r≥0 no intervalo; se a região cruzar o eixo ou trocar de ordem, separe-a antes.'),
  step('2. Área da seção e integral',String.raw`A(x)=\pi(R(x)^2-r(x)^2),\qquad V=\pi\int_a^b(R^2-r^2)\,dx`),
  step('3. Compare com os discos finitos',String.raw`\Delta x=\frac{b-a}{n},\qquad V_n=\sum_{i=1}^{n}\pi(R(x_i^*)^2-r(x_i^*)^2)\Delta x`,'Aumente n para refinar a soma. A integral e a soma de discos são quantidades diferentes até a passagem ao limite.')],
 'calc1-comprimento-arco':()=>[
  step('1. Derive a função',String.raw`\mathbf r(x)=(x,f(x)),\qquad \|\mathbf r'(x)\|=\sqrt{1+f'(x)^2}`),
  step('2. Monte a integral do comprimento',String.raw`L=\int_a^b\sqrt{1+f'(x)^2}\,dx`),
  step('3. Compare com a linha poligonal',String.raw`L_n=\sum_{i=1}^{n}\sqrt{(x_i-x_{i-1})^2+(f(x_i)-f(x_{i-1}))^2}`,'A soma usa n segmentos. A integral requer regularidade da curva e é calculada numericamente nesta atividade.')],
 'calc1-integrais-improprias':()=>{
  const type=val('tipo');return [step('1. Substitua a extremidade imprópria',type==='inf'?String.raw`I=\lim_{t\to\infty}\int_a^t f(x)\,dx`:type==='esq'?String.raw`I=\lim_{t\to a^+}\int_t^b f(x)\,dx`:String.raw`I=\lim_{t\to b^-}\int_a^t f(x)\,dx`),
  step('2. Calcule a integral parcial',String.raw`I(t)=\int_{\alpha(t)}^{\beta(t)}f(x)\,dx`,'O controle t define uma integral própria com limites finitos. O número exibido corresponde a essa integral parcial.'),
  step('3. Analise o limite',String.raw`I\text{ converge}\iff\lim I(t)\in\mathbb R`,'Estabilização numérica é uma indicação, não uma prova. Use uma primitiva ou um teste de comparação para justificar a convergência ou divergência.')];},
 'riemann':()=>[
  step('1. Divida o intervalo',String.raw`\Delta x=\frac{b-a}{n},\quad x_i=a+i\Delta x`),
  step('2. Calcule as alturas e some as áreas',String.raw`S_n=\sum_{i=1}^{n} f(x_i^*)\Delta x`,'Use os pontos de amostragem da construção. Na soma inferior use o ínfimo em cada subintervalo; na superior, o supremo.'),
  step('3. Passe ao limite',String.raw`\int_a^b f(x)\,dx=\lim_{n\to\infty}S_n`,'O limite vale quando a função é integrável. Partes abaixo do eixo contribuem com sinal negativo.')],
 'riemann-3d':()=>[
  step('1. Particione a base',String.raw`\Delta x=\frac{b-a}{n},\quad\Delta y=\frac{d-c}{m},\quad\Delta A=\Delta x\Delta y`),
  step('2. Some os prismas',String.raw`S_{n,m}=\sum_{i=1}^n\sum_{j=1}^m f(x_{ij}^*,y_{ij}^*)\Delta A`,'Os controles escolhem a resolução e a soma inferior ou superior. Cada contribuição é a altura multiplicada pela área da base.'),
  step('3. Relacione a soma e a integral',String.raw`\iint_D f\,dA=\lim_{n,m\to\infty}S_{n,m}`)],
 'integral-dupla':()=>[
  step('1. Descreva a região',String.raw`D_I=\{(x,y):a\le x\le b,\ g_1(x)\le y\le g_2(x)\}`,'Na ordem tipo II, descreva x entre curvas em função de y. Os limites atuais estão na integral montada abaixo.'),
  step('2. Integre a variável interna',String.raw`G(x)=\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy`,'Mantenha a variável externa fixa. Se houver primitiva H em y, G(x)=H(x,g₂(x))−H(x,g₁(x)). Na ordem tipo II, troque x e y.'),
  step('3. Integre a variável externa',String.raw`I=\int_a^b G(x)\,dx`,'O cálculo se refere ao integrando escolhido; com f=1 mede área. Quando a atividade usa quadratura, o resultado é uma aproximação.')],
 'integral-tripla':()=>[
  step('1. Escreva a base e as alturas',String.raw`a\le x\le b,\quad g_1(x)\le y\le g_2(x),\quad h_1(x,y)\le z\le h_2(x,y)`),
  step('2. Integre primeiro em z',String.raw`G(x,y)=\int_{h_1(x,y)}^{h_2(x,y)}f(x,y,z)\,dz`,'Fixe x e y. Se F_z=f, substitua os limites: G=F(x,y,h₂)−F(x,y,h₁).'),
  step('3. Integre em y e depois em x',String.raw`I=\int_a^b\left[\int_{g_1(x)}^{g_2(x)}G(x,y)\,dy\right]dx`,'Com f=1, o resultado mede volume; com outro integrando, é uma integral ponderada.')],
 'integral-linha':()=>[
  step('1. Parametrize a curva',String.raw`\mathbf r(t)=(x(t),y(t)),\quad a\le t\le b`),
  step('2. Substitua a função e o elemento de arco',String.raw`h(\mathbf r(t))=h(x(t),y(t)),\qquad ds=\sqrt{x'(t)^2+y'(t)^2}\,dt`),
  step('3. Monte a integral escalar',String.raw`\int_C h\,ds=\int_a^b h(x(t),y(t))\sqrt{x'(t)^2+y'(t)^2}\,dt`,'Observe o limite de percurso atual no controle t. Esta integral escalar usa comprimento de arco, não produto escalar com r′.')],
 'stokes':()=>[
  step('1. Calcule o rotacional do campo',String.raw`\nabla\times(P,Q,R)=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)`),
  step('2. Monte o fluxo pela superfície',String.raw`I_S=\int_{u_i}^{u_f}\int_{v_i}^{v_f}(\nabla\times\mathbf F)(\mathbf r(u,v))\cdot(\mathbf r_u\times\mathbf r_v)\,dv\,du`),
  step('3. Monte a circulação pela borda',String.raw`I_C=\int_{t_i}^{t_f}\mathbf F(\mathbf c(t))\cdot\mathbf c'(t)\,dt`),
  step('4. Confira as hipóteses antes de comparar',String.raw`\oint_{\partial S}\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS`,'A curva informada precisa ser a borda da superfície, com orientação compatível pela regra da mão direita. Curvas e superfícies digitadas independentemente não garantem essa condição.')],
 'super-parametrica':()=>[
  step('1. Substitua os parâmetros',String.raw`\mathbf r(u,v)=(x(u,v),y(u,v),z(u,v))`,'Percorra os intervalos u e v definidos nos controles para construir a superfície.'),
  step('2. Derive nas duas direções',String.raw`\mathbf r_u=(x_u,y_u,z_u),\quad\mathbf r_v=(x_v,y_v,z_v)`),
  step('3. Obtenha normal e área local',String.raw`\mathbf N=\mathbf r_u\times\mathbf r_v,\qquad dS=\|\mathbf N\|\,du\,dv`,'Onde N≠0, o plano tangente é gerado por rᵤ e rᵥ. A área é a integral de ‖N‖ sobre o domínio dos parâmetros.')],
 'funcoes-vetoriais':()=>[
  step('1. Substitua o parâmetro atual',String.raw`\mathbf r(t)=(x(t),y(t),z(t))`),
  step('2. Derive componente a componente',String.raw`\mathbf r'(t)=(x'(t),y'(t),z'(t)),\quad\mathbf T(t)=\frac{\mathbf r'(t)}{\|\mathbf r'(t)\|}`,'O vetor tangente unitário exige velocidade diferente de zero.'),
  step('3. Construa a reta tangente',String.raw`\ell(s)=\mathbf r(t_0)+s\mathbf r'(t_0)`,'Avalie r e r′ no mesmo t₀ para obter o ponto e a direção da reta.')],
 'cinematica':()=>[
  step('1. Posição e velocidade',String.raw`\mathbf r(t)=(x(t),y(t),z(t)),\quad\mathbf v(t)=\mathbf r'(t)`),
  step('2. Aceleração e rapidez',String.raw`\mathbf a(t)=\mathbf r''(t),\qquad v(t)=\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}`),
  step('3. Distância percorrida',String.raw`L=\int_{t_i}^{t_f}\|\mathbf v(t)\|\,dt`,'Distância percorrida é diferente do módulo do deslocamento ‖r(t_f)−r(t_i)‖.')],
 'PlanoTangente':()=>[
  step('1. Verifique o ponto na superfície',String.raw`z_0=f(x_0,y_0)\quad\text{ou}\quad F(x_0,y_0,z_0)=0`),
  step('2. Calcule as derivadas no ponto',String.raw`\mathbf N=(-f_x,-f_y,1)\quad\text{ou}\quad\mathbf N=\nabla F`,'Use a forma de superfície selecionada. O gradiente precisa ser não nulo no caso implícito.'),
  step('3. Monte o plano tangente',String.raw`\mathbf N(x_0,y_0,z_0)\cdot(x-x_0,y-y_0,z-z_0)=0`,'No gráfico z=f(x,y), isso equivale a z−z₀=fₓ(x₀,y₀)(x−x₀)+fᵧ(x₀,y₀)(y−y₀).')],
 'limite-duas-var':()=>[
  step('1. Desloque o ponto de aproximação',String.raw`x=x_0+h,\quad y=y_0+k`),
  step('2. Compare caminhos distintos',String.raw`f(x_0+t,y_0),\quad f(x_0,y_0+t),\quad f(x_0+t,y_0+mt)`,'Limites diferentes em dois caminhos já provam que o limite não existe.'),
  step('3. Para provar existência, controle todos os caminhos',String.raw`h=r\cos\theta,\quad k=r\sin\theta,\quad r\to0`,'Obter o mesmo valor em alguns caminhos não prova existência. Procure uma estimativa uniforme em θ, por exemplo |f−L|≤g(r), com g(r)→0.')],
 'coordenadas-cilindricas':()=>[
  step('1. Converta para o plano xy',String.raw`x=r\cos\theta,\qquad y=r\sin\theta,\qquad z=z`),
  step('2. Volte às coordenadas cilíndricas',String.raw`r=\sqrt{x^2+y^2},\quad\theta=\operatorname{atan2}(y,x)`,'O ângulo precisa respeitar o quadrante. No eixo z, r=0 e θ é indeterminado.'),
  step('3. Inclua o jacobiano em integrais',String.raw`dV=r\,dr\,d\theta\,dz`,'Transforme também a região e os limites; substituir apenas x e y no integrando não basta.')],
 'coordenadas-esfericas':()=>[
  step('1. Fixe a convenção angular',String.raw`\rho\ge0,\quad0\le\phi\le\pi,\quad0\le\theta<2\pi`,'φ é medido a partir do eixo z positivo e θ é o ângulo no plano xy.'),
  step('2. Converta as coordenadas',String.raw`x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi`),
  step('3. Obtenha a distância e o jacobiano',String.raw`\rho=\sqrt{x^2+y^2+z^2},\qquad dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`)],
 'curvasPlanas':()=>[
  step('1. Avalie o raio no ângulo',String.raw`r=r(\theta),\qquad\theta_i\le\theta\le\theta_f`,'Use a expressão e o intervalo da curva selecionada. O raio pode ser negativo.'),
  step('2. Converta cada ponto',String.raw`x(\theta)=r(\theta)\cos\theta,\quad y(\theta)=r(\theta)\sin\theta`),
  step('3. Una os pontos na ordem angular',String.raw`\theta_{j+1}=\theta_j+\Delta\theta`,'O passo angular controla a amostragem do desenho. Diminuí-lo melhora a aproximação das curvas.')],
 'polares-3d':()=>[
  step('1. Leia raio, ângulo e altura',String.raw`r=r(t),\quad\theta=t,\quad z=z(t)`),
  step('2. Monte a curva espacial',String.raw`\mathbf r(t)=(r(t)\cos t,r(t)\sin t,z(t))`),
  step('3. Distinga curva e superfície',String.raw`\mathbf R(t,\alpha)=(q(t)\sin\alpha,q(t)\cos\alpha,p(t))`,'No modo de revolução, (0,q(t),p(t)) é o perfil no plano yz. O gráfico usa os intervalos indicados na atividade. Uma curva tem um parâmetro; uma superfície tem dois.')],
 'superficie-de-revolucao':()=>[
  step('1. Identifique o perfil e o eixo',String.raw`\gamma(t)\ \longmapsto\ \mathbf R(t,\alpha)=\mathcal R_{eixo}(\alpha)\gamma(t)`,'Use o eixo indicado pela atividade: a rotação mantém a coordenada desse eixo e gira as outras duas.'),
  step('2. Percorra os dois intervalos',String.raw`t\in[a,b],\quad\alpha\in[0,\alpha_{atual}]`,'A primeira faixa percorre o perfil; a segunda percorre o ângulo de rotação escolhido.'),
  step('3. Para calcular área, use o elemento de superfície',String.raw`dS=\|\mathbf R_t\times\mathbf R_\alpha\|\,dt\,d\alpha`,'Esta expressão monta a área da superfície gerada, não o volume do sólido.')],
 'serie-potencia':()=>[
  step('1. Reescreva a função como série geométrica',String.raw`\frac4{x+2}=\frac1{1+(x-2)/4}=\frac1{1-q},\qquad q=-\frac{x-2}{4}`),
  step('2. Monte a soma parcial',String.raw`S_N(x)=\sum_{k=0}^N\left(-\frac14\right)^k(x-2)^k=\frac{1-q^{N+1}}{1-q}`),
  step('3. Teste a convergência e os extremos',String.raw`|q|<1\iff |x-2|<4\iff -2<x<6`,'Em x=−2 os termos valem 1 e em x=6 alternam ±1; em ambos os casos os termos não tendem a zero, então a série diverge.')],
 'serie-geometrica':()=>[
  step('1. Identifique a razão entre as áreas acrescentadas',String.raw`a=1,\qquad q=\frac13,\qquad A_n=\sum_{j=0}^{n}\left(\frac13\right)^j`),
  step('2. Some a progressão da construção',String.raw`A_n=\frac{1-(1/3)^{n+1}}{1-1/3}=\frac{3-3^{-n}}2`,'Índice atual n = '+val('nIndex')+'. Substitua esse valor na expressão antes de calcular a área.'),
  step('3. Analise área e perímetro separadamente',String.raw`\lim_{n\to\infty}A_n=\frac32,\qquad P_n=4+2n\ \longrightarrow\ +\infty`,'Nesta construção a área converge para 1,5 cm² e o perímetro cresce sem limite.')],
 'campo-vetorial':()=>[
  step('1. Leia as componentes do campo',String.raw`\mathbf F(x,y)=(P(x,y),Q(x,y))`,'Em cada ponto, a seta tem a direção e o sentido do vetor do campo selecionado; os exemplos animam essa distribuição.'),
  step('2. Calcule a divergência',String.raw`\operatorname{div}\mathbf F=P_x+Q_y`,'Sinal positivo indica expansão local; negativo indica contração local.'),
  step('3. Calcule a componente normal do rotacional',String.raw`(\nabla\times\mathbf F)_z=Q_x-P_y`,'Rotacional mede a tendência local de circulação. Movimento de partículas e derivadas espaciais do campo são conceitos distintos.')],
 'campo-eletrico':()=>[
  step('1. Calcule o vetor de cada carga até o ponto',String.raw`\mathbf R_i=\mathbf r-\mathbf r_i`),
  step('2. Campo produzido por uma carga pontual',String.raw`\mathbf E_i(\mathbf r)=kq_i\frac{\mathbf R_i}{\|\mathbf R_i\|^3}`,'O sinal da carga define atração ou repulsão. O campo é singular na própria carga.'),
  step('3. Some os campos vetorialmente',String.raw`\mathbf E(\mathbf r)=\sum_i\mathbf E_i(\mathbf r)`,'Some componente a componente. Alterar a densidade de setas muda a visualização, não a lei de superposição.')],
 'cicloides':()=>[
  step('1. Escolha o tipo de rolamento',String.raw`\text{ciclóide:}\quad x(t)=r(t-\sin t),\quad y(t)=r(1-\cos t)`,'Estas são as equações do rolamento sobre uma reta; os modos epi e hipociclóide usam os raios externo e interno escolhidos.'),
  step('2. Combine os dois movimentos',String.raw`\mathbf r(t)=\mathbf c(t)+\mathbf d(t)`,'Calcule a posição do centro móvel c(t) e some o vetor d(t) que vai do centro ao ponto da roda.'),
  step('3. Percorra o intervalo angular',String.raw`t\in[t_i,t_f]`,'As componentes calculadas geram a curva ponto a ponto. A rotação relativa depende da razão dos raios; consulte a fórmula do modo escolhido na atividade.')],
 'conchas-raup':()=>[
  step('1. Escolha o modelo e os intervalos',String.raw`(\theta,\varphi)\in[\theta_i,\theta_f]\times[\varphi_i,\varphi_f]`,'No modelo de Raup, D,T,W controlam a abertura, a translação axial e o crescimento. No modelo de evolução, λ e a curva inicial são os dados.'),
  step('2. Aplique a regra de geração',String.raw`\mathbf y(t,x)=\lambda^t R_z(t)\mathbf y_0(x)`,'Esta é a regra do modo evolução: primeiro gire a curva inicial e depois aplique o fator de escala λᵗ. No modo Raup, substitua D,T,W nas três equações exibidas em “Modelos da superfície”.'),
  step('3. Faça rotação e escala por componentes',String.raw`R_z(t)(a,b,c)=(a\cos t-b\sin t,\ a\sin t+b\cos t,\ c)`,'No modelo evolução, multiplique as três componentes por λᵗ. Na equivalência com Raup, λ=W^(1/(2π)); os parâmetros e limites atuais aparecem nos dados deste cálculo.')],
 'superficies-quadricas':()=>[
  step('1. Substitua os parâmetros na equação',String.raw`F(x,y,z)=0`,'Use a equação da superfície selecionada e os valores de a,b,c. A equação atual está reproduzida abaixo.'),
  step('2. Fixe a coordenada do corte',String.raw`z=k\ \Longrightarrow\ F(x,y,k)=0,\quad x=k\ \Longrightarrow\ F(k,y,z)=0`,'Para um corte y=k, substitua y por k. A equação resultante tem duas variáveis.'),
  step('3. Classifique a curva resultante',String.raw`\frac{x^2}{a^2}+\frac{y^2}{b^2}=C`,'Neste exemplo elíptico: C>0 dá elipse, C=0 dá ponto e C<0 dá vazio. Nas demais quádricas, os sinais e termos determinam hipérbole, parábola, retas ou outros casos.')],
 'curvas-de-nivel':()=>[
  step('1. Fixe a altura escolhida',String.raw`z=f(x,y),\quad z=k\ \Longrightarrow\ f(x,y)=k`),
  step('2. Resolva a equação no plano',String.raw`f(x,y)-k=0`,'A curva é o conjunto dos pares (x,y) que satisfazem essa equação; substitua a função e k dos controles.'),
  step('3. Relacione corte e projeção',String.raw`(x,y,k)\mapsto(x,y)`,'A vista 2D mostra a curva no plano coordenado. Em expressões livres o contorno é aproximado por amostragem, não uma solução algébrica exata.')],
 'superficies-de-nivel':()=>[
  step('1. Fixe o nível da função',String.raw`F(x,y,z)=k`),
  step('2. Aplique o plano de corte',String.raw`z=c\ \Longrightarrow\ F(x,y,c)=k`,'Se selecionar xz, fixe y; se selecionar yz, fixe x. Use a altura e o nível como parâmetros distintos.'),
  step('3. Analise existência e tipo de curva',String.raw`x^2+y^2=k-c^2`,'Para o exemplo esférico: k−c²>0 dá circunferência de raio √(k−c²); zero dá um ponto; negativo dá vazio. A equação e a classificação da seleção atual aparecem na vista 2D.')],
 'derivadas-parciais':()=>[
  step('1. Fixe a outra variável',String.raw`g(x)=f(x,y_0)\quad\text{ou}\quad h(y)=f(x_0,y)`),
  step('2. Monte o quociente de diferenças',String.raw`f_x(x_0,y_0)=\lim_{h\to0}\frac{f(x_0+h,y_0)-f(x_0,y_0)}h`,'Para a derivada em y, varie y e mantenha x fixo. A aproximação numérica usa o incremento do controle.'),
  step('3. Monte a tangente ao corte',String.raw`z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)`,'Na direção y, use fᵧ e (y−y₀). A reta é tangente ao corte vertical, e não um plano tangente completo.')],
 'teorema-da-divergencia':()=>[
  step('1. Derive e some as componentes',String.raw`\mathbf F=(P,Q,R),\qquad\nabla\cdot\mathbf F=P_x+Q_y+R_z`),
  step('2. Descreva o sólido e sua fronteira',String.raw`S=\partial\Omega,\qquad\mathbf n\text{ exterior}`,'A superfície deve ser fechada; inclua todas as partes da fronteira e confira a regularidade do campo.'),
  step('3. Monte a integral de volume',String.raw`\mathop{\unicode{x222F}}_S\mathbf F\cdot\mathbf n\,dS=\iiint_\Omega(P_x+Q_y+R_z)\,dV`,'Para uma esfera de raio R, podem-se usar ρ∈[0,R], φ∈[0,π], θ∈[0,2π], com jacobiano ρ²senφ. Para campo livre, a atividade aproxima as derivadas e o fluxo numericamente.')],
 'projecao':()=>[
  step('1. Escreva as condições do sólido',String.raw`E=\{(x,y,z):\text{condições do sólido escolhido}\}`),
  step('2. Elimine a coordenada perpendicular',String.raw`D_{xy}=\{(x,y):\exists z\text{ com }(x,y,z)\in E\}`,'Para xz, elimine y; para yz, elimine x. A coordenada eliminada precisa ter pelo menos um valor admissível.'),
  step('3. Use a sombra como base de integração',String.raw`V=\iint_{D_{xy}}\big(z_{sup}(x,y)-z_{inf}(x,y)\big)\,dx\,dy`,'A projeção determina a base, enquanto a diferença de alturas determina a espessura do sólido.')],
 'projecoes-de-superficies':()=>[
  step('1. Descreva cada superfície e seus limites',String.raw`z=f(x,y),\quad F(x,y,z)=0,\quad\text{ou}\quad\mathbf r(u,v)`,'Use as expressões e restrições de cada parte no editor; combine as partes por união para obter a sombra total.'),
  step('2. Projete preservando duas coordenadas',String.raw`\pi_{xy}(x,y,z)=(x,y),\quad\pi_{xz}(x,y,z)=(x,z),\quad\pi_{yz}(x,y,z)=(y,z)`),
  step('3. Determine a região e sua fronteira',String.raw`D_{xy}=\{(x,y):\exists z\text{ admissível na superfície}\}`,'Selecione uma sombra. O painel 2D exibe a região, suas equações de fronteira e a indicação de aproximação numérica quando aplicável.')]
 };
 if(!recipes[slug])return;
 const fields={
  'calc1-limites':['f','a','h'],'calc1-derivada':['f','a','h'],'calc1-taylor':['f','x0','n','xe'],'calc1-otimizacao':['V','tipo','x'],
  'calc1-area-entre-curvas':['f','g','a','b'],'calc1-volume-revolucao':['f','g','a','b','n'],'calc1-comprimento-arco':['f','a','b','n'],'calc1-integrais-improprias':['f','tipo','a','b','t'],
  'riemann':['funcao','xmin','xmax','n','rangeN'],'riemann-3d':['funcao','xmin','xmax','ymin','ymax','n2','m2'],
  'integral-dupla':['integral-function','integral-bound-a','integral-bound-b','integral-bound-lower','integral-bound-upper'],
  'integral-tripla':['integral-function','integral-bound-a','integral-bound-b','integral-bound-lower','integral-bound-upper','integral-bound-bottom','integral-bound-top'],
  'integral-linha':['xt','yt','hxy','a','b','t'],'stokes':['xuv','yuv','zuv','ui','uf','vi','vf','xt','yt','zt','ti','tf','fx','fy','fz'],
  'super-parametrica':['xFuncText','yFuncText','zFuncText','uMin','uMax','vMin','vMax'],
  'funcoes-vetoriais':['funcaoX','funcaoY','funcaoZ','valor-inicio','valor-fim','deslizante'],
  'cinematica':['fx','fy','fz','minDomain','maxDomain','tValue'],'PlanoTangente':['funcao','constante','ponto'],'limite-duas-var':['funcao','ponto'],
  'polares-3d':['polar3d-r','polar3d-z','polar3d-min','polar3d-max'],'superficie-de-revolucao':['funcao','valor-a','valor-b','radianos'],
  'serie-geometrica':['nIndex'],'campo-eletrico':['sizeq2'],'cicloides':['typeCyc','r1Cyc','r2Cyc','minAngleCyc','maxAngleCyc','rStr','wStr','minAngleStr','maxAngleStr'],
  'conchas-raup':['raup-model','shape-d','shape-t','shape-w','evolution-lambda','seed-a','seed-b','seed-c','theta-min','theta-max','phi-min','phi-max'],
  'superficies-quadricas':['tipo','a','b','c','kh','eixo-v','kv'],'projecao':['solido']
 };
 const labels={f:'f(x)',g:'g(x)',a:'a',b:'b',h:'h',x0:'Centro x₀',xe:'Ponto xₑ',n:'n',V:'Volume V',tipo:'Modelo',funcao:'Função',ponto:'Ponto',xt:'x(t)',yt:'y(t)',zt:'z(t)',hxy:'h(x,y)',xuv:'x(u,v)',yuv:'y(u,v)',zuv:'z(u,v)',ui:'u inicial',uf:'u final',vi:'v inicial',vf:'v final',ti:'t inicial',tf:'t final',fx:'Componente x',fy:'Componente y',fz:'Componente z','integral-function':'Integrando','integral-bound-a':'Limite externo inferior','integral-bound-b':'Limite externo superior','integral-bound-lower':'Limite interno inferior','integral-bound-upper':'Limite interno superior','integral-bound-bottom':'Limite inferior de z','integral-bound-top':'Limite superior de z'};
 let panel,lastSignature='',timer;
 function data(){return (fields[slug]||[]).filter(id=>$(id)).map(id=>{const e=$(id);return [labels[id]||e.getAttribute('aria-label')||document.querySelector('label[for="'+id+'"]')?.textContent.trim()||id,e.tagName==='SELECT'?e.selectedOptions[0]?.textContent:val(id)];});}
 const sources=['#act-formula','#integral-formula','#act-description','#act-meaning','.learning-result','.nivel-lab output','.nivel-lab form+[role=status]','.nivel-vista-corte strong','.nivel-vista-corte p','#proj-regiao','#proj-fronteira','#proj-estimativa','#textoCampo','#area','#perimeter'];
 const results=['#act-result','#integral-value','#resultado','#resultadox'];
 function start(){
  panel=document.createElement('details');panel.id='calculo-passo-a-passo';panel.className='contas-calculo';panel.setAttribute('aria-label','Cálculo passo a passo');
  panel.addEventListener('toggle',()=>{if(panel.open&&window.MathJax?.Hub)MathJax.Hub.Queue(['Typeset',MathJax.Hub,panel]);});
  const result=document.querySelector('.act-result,.integral-result,#resultadoBox,#resultadox,#resultado,#area.featured,#perimeter.featured');
  if(result&&!result.closest('canvas,svg'))result.before(panel);
  else {const main=document.querySelector('main,body>.container');const extra=document.querySelector('.aula-extras');if(main)main.append(panel);else if(extra)extra.before(panel);else document.querySelector('footer')?.before(panel);}
  update();
  document.addEventListener('click',()=>schedule());document.addEventListener('submit',()=>schedule());
  document.addEventListener('pointerup',()=>schedule());
  document.addEventListener('change',()=>schedule());
  document.addEventListener('input',e=>{if(e.target.type==='range')schedule();else if(!panel.contains(e.target)){panel.dataset.pending='true';}});
  const observer=new MutationObserver(records=>{if(records.some(r=>{const el=r.target.nodeType===1?r.target:r.target.parentElement;return el&&!el.closest('#calculo-passo-a-passo')&&sources.concat(results).some(s=>el.closest?.(s));}))schedule();});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  window.addEventListener('aula:graph-ready',()=>schedule());
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(update,120);}
 function update(){
  if(!panel)return;
  const error=document.querySelector('#act-error,#integral-error');
  if(error?.textContent.trim()){panel.hidden=true;return;}
  const current=data(), existing=sources.flatMap(s=>[...document.querySelectorAll(s)]).filter(e=>!panel.contains(e)).map(math).filter(Boolean);
  const level=[...document.querySelectorAll('.nivel-lab input,.nivel-lab select,.proj-editor input,.proj-editor select,.proj-editor textarea')].filter(e=>!['checkbox','radio'].includes(e.type)).map(e=>[(e.closest('label')?.childNodes[0]?.textContent||e.getAttribute('aria-label')||e.placeholder||'Parâmetro').trim(),e.tagName==='SELECT'?e.selectedOptions[0]?.textContent:e.value]);
  const api=document.querySelector('#applet_container,#geogebra,#geogebra1')?.aulaGraphApi;
  if(api&&typeof api.getAllObjectNames==='function'&&typeof api.getValueString==='function'){
   try{api.getAllObjectNames().filter(n=>/^(P|A|B|r|rho|theta|phi|p|q|R|t|xp|yp|zp|ptg|a|b|c|d)$/.test(n)).slice(0,12).forEach(n=>level.push(['Construção · '+n,api.getValueString(n)]));}catch(_){}
  }
  const signature=JSON.stringify([current,existing,level]);if(signature===lastSignature&&!panel.hidden)return;lastSignature=signature;panel.hidden=false;delete panel.dataset.pending;
  const title=document.createElement('summary');title.textContent='Como chegar ao resultado';panel.replaceChildren(title);
  const inputList=document.createElement('dl');inputList.className='contas-dados';
  current.concat(level).forEach(([label,value])=>{if(!value)return;const row=document.createElement('div');row.className='contas-dado';const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;row.append(dt,dd);inputList.append(row);});
  if(inputList.children.length){const h=document.createElement('h3');h.textContent='Dados do cálculo';panel.append(h,inputList);}
  recipes[slug]().forEach((s,i)=>{const h=document.createElement('h3');h.textContent=s.title;const formula=document.createElement('div');formula.className='contas-equacao';formula.textContent='\\['+s.formula+'\\]';panel.append(h,formula);if(s.note){const p=document.createElement('p');p.textContent=s.note;panel.append(p);}});
  numericSteps();symbolicSteps();
  if(existing.length){const h=document.createElement('h3');h.textContent='Substituição e leitura da configuração atual';panel.append(h);const nodes=sources.flatMap(s=>[...document.querySelectorAll(s)]).filter(e=>!panel.contains(e));[...new Set(nodes)].forEach(node=>{const source=math(node);if(!source)return;const p=document.createElement('div');p.className='contas-equacao';const isMath=node.querySelector('script[type^="math/tex"]')||/^\\[\[(]/.test(source);p.textContent=isMath?'\\['+source.replace(/^\\\(|\\\)$/g,'').replace(/^\\\[|\\\]$/g,'')+'\\]':source;panel.append(p);});}
  const note=document.createElement('p');note.className='contas-nota';note.textContent='As etapas acompanham a configuração aplicada. Use o botão de atualizar ou gerar da atividade depois de editar uma expressão. Resultados numéricos e contornos amostrados são aproximações; a montagem acima indica a operação matemática.';panel.append(note);
  if(window.MathJax?.Hub)MathJax.Hub.Queue(['Typeset',MathJax.Hub,panel]);
 }
 function numericSteps(){
  if(!window.AulaExpr)return;
  function append(text){const p=document.createElement('p');p.className='contas-substituicao';p.textContent=text;panel.append(p);}
  try{
   const f=()=>AulaExpr.compile(val('f'),['x']);const number=id=>{const t=val(id);return AulaExpr.compile(t,['x'])(0);};
   if(slug==='calc1-derivada'){const fn=f(),a=number('a'),h=number('h');append('Substituindo: f(a) = '+fmt(fn(a))+'; f(a+h) = '+fmt(fn(a+h))+'; [f(a+h)−f(a)]/h = ['+fmt(fn(a+h))+'−('+fmt(fn(a))+')]/'+fmt(h)+' = '+fmt((fn(a+h)-fn(a))/h)+'.');}
   if(slug==='calc1-taylor'){const fn=f(),x0=number('x0'),n=Math.round(number('n')),xe=number('xe');const co=AulaExpr.taylor(fn,x0,n);append('Coeficientes calculados em x₀ = '+fmt(x0)+': '+co.map((c,k)=>'c'+k+' = '+fmt(c)).join('; ')+'.');append('No ponto xₑ = '+fmt(xe)+': Pₙ(xₑ) = '+fmt(co.reduce((s,c,k)=>s+c*Math.pow(xe-x0,k),0))+'; f(xₑ) = '+fmt(fn(xe))+'.');}
   if(slug==='calc1-otimizacao'){const V=number('V'),c=val('tipo')==='fechada'?2:1,x=Math.cbrt(2*V/c);append('Substituindo V = '+fmt(V)+': x ótimo = ∛('+fmt(2*V/c)+') = '+fmt(x)+'; h = '+fmt(V)+'/'+fmt(x)+'² = '+fmt(V/x**2)+'; área mínima = '+fmt(c*x*x+4*V/x)+'.');}
   if(slug==='calc1-limites'&&Number.isFinite(number('a'))){const fn=f(),a=number('a'),h=number('h');append('Com a = '+fmt(a)+' e h = '+fmt(h)+': f(a−h) = '+fmt(fn(a-h))+'; f(a+h) = '+fmt(fn(a+h))+'; f(a) = '+fmt(fn(a))+'.');}
   if(slug==='calc1-area-entre-curvas'){const fn=f(),g=AulaExpr.compile(val('g')||'0',['x']),a=number('a'),b=number('b'),m=(a+b)/2;append('No ponto médio x = '+fmt(m)+': f(x) = '+fmt(fn(m))+'; g(x) = '+fmt(g(m))+'; altura da faixa = |'+fmt(fn(m))+'−('+fmt(g(m))+')| = '+fmt(Math.abs(fn(m)-g(m)))+'. Repita a operação ao longo do intervalo ['+fmt(a)+'; '+fmt(b)+'] e integre.');}
   if(slug==='calc1-volume-revolucao'){const fn=f(),g=AulaExpr.compile(val('g')||'0',['x']),m=(number('a')+number('b'))/2,R=fn(m),r=g(m);append('Na seção x = '+fmt(m)+': R = '+fmt(R)+', r = '+fmt(r)+'; π(R²−r²) = π('+fmt(R*R)+'−'+fmt(r*r)+') ≈ '+fmt(Math.PI*(R*R-r*r))+'. A integral soma essas áreas ao longo do eixo x.');}
   if(slug==='calc1-comprimento-arco'){const fn=f(),a=number('a'),b=number('b'),m=(a+b)/2,d=AulaExpr.taylor(fn,m,1)[1];append('No ponto x = '+fmt(m)+': f′(x) = '+fmt(d)+'; √(1+f′(x)²) = '+fmt(Math.sqrt(1+d*d))+'. Integre esse fator de comprimento de '+fmt(a)+' a '+fmt(b)+'.');}
  }catch(_){/* A atividade exibe a mensagem de validação da expressão. */}
 }
 function symbolicSteps(){
  if(!window.nerdamer)return;
  const normalize=s=>s.replace(/\bsen\b/g,'sin').replace(/\braiz\b/g,'sqrt');
  const T=s=>nerdamer(normalize(String(s))).toTeX();
  const D=(s,v)=>nerdamer.diff(normalize(s),v).toString();
  const V=a=>'\\left('+a.map(T).join(',\\;')+'\\right)';
  const eq=(title,formula)=>{const h=document.createElement('h3');h.textContent=title;const p=document.createElement('div');p.className='contas-equacao';p.textContent='\\['+formula+'\\]';panel.append(h,p);};
  const cross=(a,b)=>[0,1,2].map(i=>'\\left('+T(a[(i+1)%3])+'\\right)\\left('+T(b[(i+2)%3])+'\\right)-\\left('+T(a[(i+2)%3])+'\\right)\\left('+T(b[(i+1)%3])+'\\right)');
  const dot=(a,b)=>a.map((v,i)=>'\\left('+T(v)+'\\right)\\left('+T(b[i])+'\\right)').join('+');
  try{
   if(slug==='stokes'||slug==='super-parametrica'){
    const isStokes=slug==='stokes',r=(isStokes?['xuv','yuv','zuv']:['xFuncText','yFuncText','zFuncText']).map(val),ru=r.map(s=>D(s,'u')),rv=r.map(s=>D(s,'v'));
    eq('Derivadas da parametrização escolhida','\\mathbf r_u='+V(ru)+',\\qquad\\mathbf r_v='+V(rv));
    eq('Produto vetorial com as componentes substituídas','\\mathbf r_u\\times\\mathbf r_v=\\left('+cross(ru,rv).join(',\\;')+'\\right)');
    if(isStokes){const F=['fx','fy','fz'].map(val),curl=[0,1,2].map(i=>'('+D(F[(i+2)%3],['x','y','z'][(i+1)%3])+')-('+D(F[(i+1)%3],['x','y','z'][(i+2)%3])+')'),c=['xt','yt','zt'].map(val),cp=c.map(s=>D(s,'t')),sub=F.map(s=>nerdamer(normalize(s),{x:c[0],y:c[1],z:c[2]}).toString());
     eq('Rotacional calculado componente a componente','\\nabla\\times\\mathbf F='+V(curl));
     eq('Circulação com a curva e os limites atuais','\\mathbf c\'(t)='+V(cp)+',\\quad I_C=\\int_{'+T(val('ti'))+'}^{'+T(val('tf'))+'}\\left('+dot(sub,cp)+'\\right)\\,dt');
    }
   }
   if(slug==='integral-linha'){
    const x=val('xt'),y=val('yt'),dx=D(x,'t'),dy=D(y,'t'),h=nerdamer(normalize(val('hxy')),{x,y}).toString();
    eq('Substituição das expressões escolhidas','x\'(t)='+T(dx)+',\\quad y\'(t)='+T(dy)+',\\quad h(\\mathbf r(t))='+T(h));
    eq('Integral de linha com os dados atuais','\\int_{'+T(val('a'))+'}^{'+T(val('t')||val('b'))+'}\\left('+T(h)+'\\right)\\sqrt{('+T(dx)+')^2+('+T(dy)+')^2}\\,dt');
   }
   if(slug==='cinematica'||slug==='funcoes-vetoriais'){
    const r=(slug==='cinematica'?['fx','fy','fz']:['funcaoX','funcaoY','funcaoZ']).map(val),v=r.map(s=>D(s,'t')),a=v.map(s=>D(s,'t'));
    eq('Derivadas das componentes atuais','\\mathbf v(t)='+V(v)+',\\qquad\\mathbf a(t)='+V(a));
   }
   if(slug==='PlanoTangente'&&val('funcao'))eq('Derivadas da função digitada','f_x='+T(D(val('funcao'),'x'))+',\\quad f_y='+T(D(val('funcao'),'y')));
   if(slug==='derivadas-parciais'){
    const lab=document.querySelector('.nivel-lab'),status=lab?.querySelector('[role=status]')?.textContent||'',input=lab?.querySelector('form input'),selected=lab?.querySelector('[data-funcao]')?.value;
    const f=status.startsWith('Em uso:')?input.value:{original:'x^2*y+3*y',paraboloide:'x^2+y^2',sela:'x^2-y^2',ondulada:'sin(x)*cos(y)'}[selected];
    if(f)eq('Derivadas da função em uso','f_x='+T(D(f,'x'))+',\\qquad f_y='+T(D(f,'y')));
   }
   if(slug==='teorema-da-divergencia'){
    const lab=document.querySelector('.nivel-lab'),status=lab?.querySelector('[role=status]')?.textContent||'',inputs=[...lab.querySelectorAll('form input')],model=lab.querySelector('[data-modelo]').value;
    const F=status.startsWith('Em uso:')?inputs.map(i=>i.value):{saida:['x','y','z'],entrada:['-x','-y','-z'],uniforme:['1','0','0'],rotacao:['-y','x','0']}[model];
    const derivatives=F.map((s,i)=>D(s,['x','y','z'][i])),R=lab.querySelector('[data-valor]').value;
    eq('Divergência do campo em uso','\\mathbf F='+V(F)+',\\quad\\nabla\\cdot\\mathbf F='+derivatives.map(T).join('+'));
    eq('Integral montada na esfera atual','\\Phi=\\int_0^{2\\pi}\\int_0^\\pi\\int_0^{'+T(R)+'}(\\nabla\\cdot\\mathbf F)(\\rho\\sin\\phi\\cos\\theta,\\rho\\sin\\phi\\sin\\theta,\\rho\\cos\\phi)\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta');
   }
  }catch(_){const p=document.createElement('p');p.textContent='As derivadas simbólicas desta expressão não estão disponíveis. Use a montagem geral e os valores calculados pela atividade.';panel.append(p);}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

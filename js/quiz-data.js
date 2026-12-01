/*
 * Aula Interativa: banco de questões dos quizzes (página /quiz/).
 * Formato, uma linha por item:
 *   @ pasta-da-atividade
 *   ? enunciado
 *   - alternativa errada   /   + alternativa correta      (questão de múltipla escolha)
 *   # resposta numérica || forma em TeX                     (questão de resposta numérica)
 *   > passo da resolução (um por linha)
 *   & fonte
 * Fórmulas em TeX entre \( \), renderizadas pelo MathJax.
 * Exercícios marcados com "Livro" vêm de: D. A. Z. Villanueva e H. L. C. Salazar,
 * "Cálculo III: Funções de Várias Variáveis" (UFRN). As resoluções foram escritas para o site
 * e as respostas numéricas foram conferidas por integração numérica.
 */
window.AULA_QUIZ_SOURCE = String.raw`
@ independencia-linear
? O conjunto \(\{\vec v, \vec u\}\), com \(\vec v = (1,\,2)\) e \(\vec u = (2,\,4)\), é:
- Linearmente independente
+ Linearmente dependente
- Impossível decidir sem um gráfico
> Compare as coordenadas: \(\vec u = (2,\,4) = 2\,(1,\,2) = 2\vec v\).
> Então \(2\vec v - \vec u = \vec 0\) é uma combinação linear nula com coeficientes não nulos.
> Logo, o conjunto é L.D.
& Aula Interativa
? Três vetores quaisquer de \(\mathbb{R}^2\) formam sempre um conjunto:
+ Linearmente dependente
- Linearmente independente
- L.I. se nenhum for nulo
> \(\mathbb{R}^2\) tem dimensão 2: no máximo 2 vetores podem ser L.I.
> Qualquer conjunto com 3 ou mais vetores em \(\mathbb{R}^2\) é, portanto, L.D.
& Aula Interativa
? Para qual valor de \(k\) os vetores \((1,\,k)\) e \((2,\,6)\) são linearmente dependentes?
# 3 || k = 3
> Dois vetores do plano são L.D. quando um é múltiplo do outro, isto é, quando o determinante formado por eles é zero.
> \(\det\begin{pmatrix} 1 & 2 \\ k & 6 \end{pmatrix} = 6 - 2k = 0 \;\Rightarrow\; k = 3\).
> Conferindo: \((2,\,6) = 2\,(1,\,3)\).
& Aula Interativa
? Um conjunto que contém o vetor nulo, como \(\{(3,\,1),\ (0,\,0)\}\), é:
+ sempre L.D.
- sempre L.I.
- L.I. se o outro vetor não for nulo
> Tome \(0\cdot(3,\,1) + 1\cdot(0,\,0) = \vec 0\).
> Essa combinação tem um coeficiente diferente de zero, então o conjunto é L.D.
& Aula Interativa

@ LILD
? Quatro vetores de \(\mathbb{R}^3\) são necessariamente:
- L.I.
+ L.D.
- L.I. se forem distintos
> Em um espaço de dimensão \(n\), qualquer conjunto com \(m > n\) vetores é L.D.
> Aqui \(m = 4 > 3 = n\).
& Aula Interativa
? Com \(n\) vetores de \(\mathbb{R}^n\) nas colunas de uma matriz quadrada \(A\), \(\det(A) = 0\) indica que o conjunto é:
+ L.D.
- L.I.
- Uma base de \(\mathbb{R}^n\)
> \(\det(A) = 0\) equivale a o sistema \(A\vec\lambda = \vec 0\) ter solução não nula.
> Uma solução não nula é uma combinação linear nula com algum coeficiente diferente de zero: o conjunto é L.D.
& Aula Interativa
? O conjunto \(\{\vec v_1, \dots, \vec v_m\}\) é L.D. quando \(\lambda_1 \vec v_1 + \dots + \lambda_m \vec v_m = \vec 0\) admite solução com:
- todos os \(\lambda_i\) iguais a zero
+ pelo menos um \(\lambda_i \neq 0\)
- todos os \(\lambda_i\) diferentes de zero
> A solução com todos os \(\lambda_i = 0\) sempre existe, para qualquer conjunto.
> O conjunto é L.D. quando existe outra solução, com algum \(\lambda_i \neq 0\).
& Aula Interativa
? Calcule o determinante da matriz cujas colunas são \(\vec v_1 = (1,\,3)\) e \(\vec v_2 = (2,\,4)\).
# -2 || \det A = -2
> \(A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\), então \(\det A = 1\cdot 4 - 2\cdot 3 = -2\).
> Como \(\det A \neq 0\), os vetores \(\vec v_1\) e \(\vec v_2\) são L.I.
& Aula Interativa
? Os vetores \((1,\,1,\,0)\), \((0,\,1,\,1)\) e \((1,\,2,\,1)\) são:
- L.I.
+ L.D.
> Observe que \((1,\,1,\,0) + (0,\,1,\,1) = (1,\,2,\,1)\).
> Logo \(\vec v_1 + \vec v_2 - \vec v_3 = \vec 0\), com coeficientes não nulos: o conjunto é L.D.
& Aula Interativa

@ SomaDiretaR2
? Com \(\mathbb{R}^2 = E_1 \oplus E_2\), sendo \(E_1\) o eixo \(x\) e \(E_2\) o eixo \(y\), a decomposição de \((3,\,-2)\) é:
+ \((3,\,0) + (0,\,-2)\)
- \((3,\,-2) + (0,\,0)\)
- \((1,\,-1) + (2,\,-1)\)
> A parcela em \(E_1\) tem a forma \((x,\,0)\) e a parcela em \(E_2\), a forma \((0,\,y)\).
> \((3,\,-2) = (3,\,0) + (0,\,-2)\), e essa decomposição é única porque a soma é direta.
& Aula Interativa
? Se \(E_1\) e \(E_2\) forem a mesma reta passando pela origem, então \(E_1 + E_2\):
- é igual a \(\mathbb{R}^2\)
+ é a própria reta, e a soma não é direta
- é direta, mas não gera \(\mathbb{R}^2\)
> \(E_1 \cap E_2\) é a reta inteira, e não apenas \(\{\vec 0\}\): a soma não é direta.
> Somar vetores da mesma reta só produz vetores dessa reta.
& Aula Interativa
? As retas \(E_1 = \{t(1,\,1)\}\) e \(E_2 = \{s(1,\,-1)\}\) formam \(\mathbb{R}^2 = E_1 \oplus E_2\). Escrevendo \((4,\,2) = t(1,\,1) + s(1,\,-1)\), quanto vale \(t\)?
# 3 || t = 3
> Igualando coordenadas: \(t + s = 4\) e \(t - s = 2\).
> Somando as equações: \(2t = 6\), logo \(t = 3\) e \(s = 1\).
> Conferindo: \(3(1,\,1) + 1(1,\,-1) = (4,\,2)\).
& Aula Interativa
? Qual é a dimensão de \(E_1 \oplus E_2\) quando \(E_1\) e \(E_2\) são duas retas distintas pela origem do plano?
# 2 || \dim = 2
> Retas distintas pela origem só têm a origem em comum, então a soma é direta.
> \(\dim(E_1 \oplus E_2) = 1 + 1 = 2\): a soma é o plano inteiro.
& Aula Interativa

@ SomaDiretaR3
? Se \(E = E_1 \oplus E_2\), com \(\dim E_1 = 2\) e \(\dim E_2 = 1\), então \(\dim E\) é:
- 1
- 2
+ 3
> Em uma soma direta, \(\dim(E_1 \oplus E_2) = \dim E_1 + \dim E_2\).
> \(2 + 1 = 3\).
& Aula Interativa
? O plano \(xy\) e o plano \(xz\) formam uma soma direta em \(\mathbb{R}^3\)?
- Sim, porque juntos geram \(\mathbb{R}^3\)
+ Não, porque a interseção deles é o eixo \(x\)
- Sim, porque são perpendiculares
> Para a soma ser direta, a interseção precisa ser apenas \(\{\vec 0\}\).
> Os dois planos contêm todo o eixo \(x\), então a soma não é direta.
& Aula Interativa
? Em \(\mathbb{R}^3 = (\text{plano } xy) \oplus (\text{eixo } z)\), qual é a coordenada \(z\) da parcela que fica no eixo \(z\) na decomposição de \((2,\,3,\,5)\)?
# 5 || 5
> \((2,\,3,\,5) = (2,\,3,\,0) + (0,\,0,\,5)\).
> A parcela no eixo \(z\) é \((0,\,0,\,5)\).
& Aula Interativa
? O plano \(z = 0\) e a reta gerada por \((1,\,1,\,1)\) formam uma soma direta igual a \(\mathbb{R}^3\)?
+ Sim
- Não, porque a reta não é o eixo \(z\)
> A reta só toca o plano \(z = 0\) na origem, pois \(t(1,\,1,\,1)\) tem \(z = t = 0\) apenas para \(t = 0\).
> As dimensões somam \(2 + 1 = 3\), logo a soma direta é \(\mathbb{R}^3\).
& Aula Interativa

@ rotacao-de-vetores
? Girando \((1,\,0,\,0)\) em \(90^\circ\) em torno do eixo \(z\) (sentido anti-horário visto de cima), obtemos:
+ \((0,\,1,\,0)\)
- \((0,\,0,\,1)\)
- \((-1,\,0,\,0)\)
> \(R_z(\theta)(x,\,y,\,z) = (x\cos\theta - y\sin\theta,\; x\sin\theta + y\cos\theta,\; z)\).
> Com \(\theta = 90^\circ\): \((1\cdot 0 - 0,\; 1\cdot 1 + 0,\; 0) = (0,\,1,\,0)\).
& Aula Interativa
? Uma rotação sempre preserva:
- as coordenadas do vetor
+ o comprimento do vetor
- a direção do vetor
> Rotações mudam a direção, mas mantêm o módulo \(\|\vec v\|\) e os ângulos entre vetores.
& Aula Interativa
? Girando \((0,\,1,\,0)\) em \(90^\circ\) em torno do eixo \(x\) (sentido anti-horário visto do semieixo \(x\) positivo), obtemos:
- \((1,\,0,\,0)\)
+ \((0,\,0,\,1)\)
- \((0,\,-1,\,0)\)
> \(R_x(\theta)(x,\,y,\,z) = (x,\; y\cos\theta - z\sin\theta,\; y\sin\theta + z\cos\theta)\).
> Com \(\theta = 90^\circ\): \((0,\; 0,\; 1)\).
& Aula Interativa
? Quanto vale o determinante de qualquer matriz de rotação?
# 1 || \det R = 1
> Por exemplo, \(\det\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} = \cos^2\theta + \sin^2\theta = 1\).
> Determinante 1 significa que a rotação preserva áreas (e volumes) e a orientação.
& Aula Interativa

@ operadores-lineares
? A reflexão no eixo \(x\) leva o ponto \((2,\,3)\) em:
- \((-2,\,3)\)
+ \((2,\,-3)\)
- \((3,\,2)\)
> \(\mathrm{Ref}_x(x,\,y) = (x,\,-y)\), então \((2,\,3) \mapsto (2,\,-3)\).
& Aula Interativa
? A translação \(T(x,\,y) = (x + 1,\,y)\) é um operador linear?
- Sim
+ Não, porque \(T(0,\,0) \neq (0,\,0)\)
- Só se aplicada a vetores unitários
> Toda transformação linear satisfaz \(T(\vec 0) = \vec 0\).
> Aqui \(T(0,\,0) = (1,\,0)\), então \(T\) não é linear.
& Aula Interativa
? Qual matriz representa a reflexão no eixo \(y\)?
+ \(\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}\)
- \(\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\)
- \(\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\)
> \(\mathrm{Ref}_y(x,\,y) = (-x,\,y)\).
> As colunas são as imagens da base: \((1,\,0) \mapsto (-1,\,0)\) e \((0,\,1) \mapsto (0,\,1)\).
& Aula Interativa
? O cisalhamento horizontal \(\mathrm{Cis}_h(x,\,y) = (x + \alpha y,\,y)\), com \(\alpha = 2\), leva \((1,\,1)\) em:
- \((1,\,3)\)
+ \((3,\,1)\)
- \((2,\,2)\)
> \((1 + 2\cdot 1,\; 1) = (3,\,1)\).
> Só a coordenada \(x\) muda, proporcionalmente à altura \(y\).
& Aula Interativa

@ transformacoes-lineares
? A matriz \(\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}\) transforma o vetor \((1,\,1)\) em:
+ \((2,\,3)\)
- \((3,\,2)\)
- \((5,\,5)\)
> \(\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 3 \end{pmatrix}\).
& Aula Interativa
? As colunas da matriz de uma transformação linear do plano mostram:
+ as imagens de \((1,\,0)\) e \((0,\,1)\)
- os autovalores da matriz
- os pontos fixos da transformação
> A 1ª coluna é \(T(1,\,0)\) e a 2ª coluna é \(T(0,\,1)\).
& Aula Interativa
? A transformação \(f(x,\,y) = (x^2,\,y)\) é linear?
- Sim
+ Não
> Teste a multiplicação por escalar: \(f(2\cdot(1,\,0)) = f(2,\,0) = (4,\,0)\).
> Mas \(2\cdot f(1,\,0) = (2,\,0) \neq (4,\,0)\). Logo \(f\) não é linear.
& Aula Interativa
? A matriz \(\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\) multiplica as áreas das figuras por qual fator?
# 6 || 6
> O fator de área de uma transformação linear é \(|\det A|\).
> \(\det A = 2\cdot 3 - 1\cdot 0 = 6\).
& Aula Interativa
? A matriz \(\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\) transforma o plano:
- em si mesmo, sem perder informação
+ no eixo \(x\) (projeção), reduzindo a dimensão
- girando-o em \(90^\circ\)
> \((x,\,y) \mapsto (x,\,0)\): todo ponto vai para o eixo \(x\).
> \(\det A = 0\), então a imagem tem dimensão menor que 2.
& Aula Interativa

@ secoes-conicas
? Na elipse \(\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1\), os focos estão em:
- \((\pm 3,\,0)\)
+ \((\pm 4,\,0)\)
- \((0,\,\pm 4)\)
> \(a = 5\) (sob \(x^2\)) e \(b = 3\): o eixo maior está sobre o eixo \(x\).
> \(c = \sqrt{a^2 - b^2} = \sqrt{25 - 9} = 4\), então os focos são \((\pm 4,\,0)\).
& Aula Interativa
? A excentricidade \(e = \dfrac{c}{a}\) de uma elipse satisfaz:
+ \(0 \le e < 1\)
- \(e = 1\)
- \(e > 1\)
> Na elipse, \(0 \le c < a\), logo \(0 \le e < 1\).
> \(e = 0\) é a circunferência; \(e = 1\) corresponde à parábola e \(e > 1\), à hipérbole.
& Aula Interativa
? Na hipérbole \(\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1\), quanto vale \(c\) (distância do centro a cada foco)?
# 5 || c = 5
> Na hipérbole, \(c^2 = a^2 + b^2 = 9 + 16 = 25\).
> \(c = 5\): os focos são \((\pm 5,\,0)\).
& Aula Interativa
? O foco da parábola \(y^2 = 8x\) é:
+ \((2,\,0)\)
- \((8,\,0)\)
- \((0,\,2)\)
> A forma padrão é \(y^2 = 4px\), com foco em \((p,\,0)\).
> \(4p = 8 \Rightarrow p = 2\).
& Aula Interativa

@ IntersecaoPlano
? O plano \(z = 1\) corta o cone \(z^2 = x^2 + y^2\) segundo:
+ uma circunferência
- uma parábola
- uma hipérbole
> Substituindo \(z = 1\): \(x^2 + y^2 = 1\), circunferência de raio 1.
& Aula Interativa
? Um plano paralelo a uma geratriz do cone, sem passar pelo vértice, gera:
- uma elipse
+ uma parábola
- duas retas
> Quando o plano tem a mesma inclinação das geratrizes, a curva de corte não se fecha e só tem um ramo: é a parábola.
& Aula Interativa
? O plano \(z = 2x + 1\) corta o cone \(z^2 = x^2 + y^2\) segundo:
- uma elipse
- uma parábola
+ uma hipérbole
> As geratrizes do cone têm inclinação 1 (\(z = \pm x\) no plano \(y = 0\)).
> O plano tem inclinação 2, maior que a das geratrizes, e corta as duas folhas do cone: hipérbole.
> Algebricamente: \((2x + 1)^2 = x^2 + y^2 \Rightarrow 3x^2 + 4x + 1 - y^2 = 0\), uma equação de hipérbole.
& Aula Interativa
? O plano \(z = \tfrac{x}{2} + 1\) corta o cone \(z^2 = x^2 + y^2\) segundo:
+ uma elipse
- uma parábola
- uma hipérbole
> A inclinação do plano é \(\tfrac{1}{2} < 1\): ele corta só uma folha, numa curva fechada.
> Algebricamente: \(\left(\tfrac{x}{2} + 1\right)^2 = x^2 + y^2 \Rightarrow \tfrac{3}{4}x^2 - x + y^2 - 1 = 0\), uma elipse.
& Aula Interativa

@ intersecao-quadricas
? A esfera \(x^2 + y^2 + z^2 = 4\) cortada pelo plano \(z = 1\) gera:
+ uma circunferência de raio \(\sqrt{3}\)
- uma circunferência de raio 1
- um ponto
> Com \(z = 1\): \(x^2 + y^2 = 4 - 1 = 3\), circunferência de raio \(\sqrt 3\).
& Aula Interativa
? O paraboloide \(z = x^2 + y^2\) cortado pelo plano \(x = 0\) gera:
- uma circunferência
+ a parábola \(z = y^2\)
- uma reta
> Substituindo \(x = 0\): \(z = y^2\).
& Aula Interativa
? O elipsoide \(\dfrac{x^2}{4} + \dfrac{y^2}{9} + z^2 = 1\) cortado pelo plano \(z = 0\) gera:
+ uma elipse de semieixos 2 e 3
- uma circunferência de raio 3
- uma hipérbole
> Com \(z = 0\): \(\dfrac{x^2}{4} + \dfrac{y^2}{9} = 1\).
> É uma elipse com semieixo 2 na direção \(x\) e 3 na direção \(y\).
& Aula Interativa
? O hiperboloide de uma folha \(x^2 + y^2 - z^2 = 1\) cortado pelo plano \(x = 0\) gera:
- uma circunferência
+ a hipérbole \(y^2 - z^2 = 1\)
- duas retas
> Substituindo \(x = 0\): \(y^2 - z^2 = 1\).
& Aula Interativa

@ interseçao-hiperboloide2
? Considere o hiperboloide de duas folhas \(z^2 - x^2 - y^2 = 1\). O plano \(z = \tfrac{1}{2}\):
+ não intercepta a superfície
- gera uma circunferência
- gera uma hipérbole
> Na superfície, \(z^2 = 1 + x^2 + y^2 \ge 1\), logo \(|z| \ge 1\).
> Não há pontos com \(z = \tfrac{1}{2}\).
& Aula Interativa
? O plano \(z = 2\) corta o hiperboloide de duas folhas \(z^2 - x^2 - y^2 = 1\) segundo:
+ a circunferência \(x^2 + y^2 = 3\)
- a hipérbole \(x^2 - y^2 = 3\)
- um único ponto
> \(4 - x^2 - y^2 = 1 \Rightarrow x^2 + y^2 = 3\).
& Aula Interativa
? O plano \(x = 0\) corta o hiperboloide de duas folhas \(z^2 - x^2 - y^2 = 1\) segundo:
- uma elipse
+ a hipérbole \(z^2 - y^2 = 1\)
- uma parábola
> Substituindo \(x = 0\): \(z^2 - y^2 = 1\).
& Aula Interativa
? Qual é o raio da circunferência obtida ao cortar \(z^2 - x^2 - y^2 = 1\) pelo plano \(z = \sqrt 2\)?
# 1 || r = 1
> \(2 - x^2 - y^2 = 1 \Rightarrow x^2 + y^2 = 1\).
> Em geral, o plano \(z = k\) com \(|k| > 1\) gera a circunferência de raio \(\sqrt{k^2 - 1}\).
& Aula Interativa

@ curvasPlanas
? A curva \(r = 1 + \cos\theta\), com \(0 \le \theta \le 2\pi\), é:
- uma circunferência
+ uma cardioide
- uma rosácea
> \(r\) vai de 2 (em \(\theta = 0\)) a 0 (em \(\theta = \pi\)) e volta a 2: é a cardioide.
& Aula Interativa
? Quantas pétalas tem a rosácea \(r = \cos(2\theta)\), com \(0 \le \theta \le 2\pi\)?
- 2
+ 4
- 8
> Em \(r = a\cos(n\theta)\) com \(a > 0\): se \(n\) é par, há \(2n\) pétalas; se \(n\) é ímpar, \(n\) pétalas.
> Para \(n = 2\): 4 pétalas.
& Aula Interativa
? Quantas pétalas tem a rosácea \(r = \cos(3\theta)\), com \(0 \le \theta \le 2\pi\)?
# 3 || 3
> \(n = 3\) é ímpar: a rosácea tem \(n = 3\) pétalas (cada uma é percorrida duas vezes em \([0,\,2\pi]\)).
& Aula Interativa
? A curva \(r = 2\cos\theta\) é:
+ a circunferência de centro \((1,\,0)\) e raio 1
- a circunferência de centro na origem e raio 2
- uma cardioide
> Multiplique por \(r\): \(r^2 = 2r\cos\theta \Rightarrow x^2 + y^2 = 2x\).
> Completando quadrado: \((x - 1)^2 + y^2 = 1\).
& Aula Interativa

@ polares-3d
? Quantos parâmetros são necessários para descrever uma curva e uma superfície, respectivamente?
+ 1 e 2
- 2 e 1
- 2 e 3
> Uma curva é percorrida variando um parâmetro; uma superfície precisa de dois.
& Aula Interativa
? A curva \(\vec r(t) = (\cos t,\,\sin t,\,t)\) tem projeção no plano \(xy\) igual a:
- uma reta
+ uma circunferência
- uma espiral que se abre
> Descartando \(z\), sobra \((\cos t,\,\sin t)\): a circunferência de raio 1.
> No espaço, a curva sobe enquanto gira: é uma hélice.
& Aula Interativa
? Na hélice \(\vec r(t) = (\cos t,\,\sin t,\,t)\), quanto a altura \(z\) aumenta em uma volta completa?
# 2*pi || 2\pi
> Uma volta corresponde a \(t\) aumentar \(2\pi\).
> Como \(z = t\), a altura também aumenta \(2\pi\).
& Aula Interativa
? O ponto de coordenadas polares \((r,\,\theta) = (2,\,\tfrac{\pi}{3})\) tem coordenada \(x\) igual a:
# 1 || x = 1
> \(x = r\cos\theta = 2\cos\tfrac{\pi}{3} = 2\cdot\tfrac{1}{2} = 1\).
& Aula Interativa

@ cicloides
? Na ciclóide gerada por um disco de raio \(R\) rolando sobre uma reta, a altura máxima do ponto é:
- \(R\)
+ \(2R\)
- \(\pi R\)
> \(y = R - R\cos(kt)\) atinge o máximo quando \(\cos(kt) = -1\).
> Então \(y_{\max} = R + R = 2R\): o ponto está no topo do disco.
& Aula Interativa
? Uma epiciclóide com \(R = r\) (discos de mesmo raio) é:
- uma astroide
+ uma cardioide
- uma deltoide
> Com \(k = R/r = 1\), a epiciclóide tem uma única cúspide: é a cardioide.
> A deltoide e a astroide são hipociclóides com \(k = 3\) e \(k = 4\).
& Aula Interativa
? Quantas cúspides tem a epiciclóide com \(k = R/r = 4\)?
# 4 || 4
> O disco menor dá \(k\) voltas ao redor do maior; a cada volta o ponto toca o círculo fixo uma vez.
> Com \(k = 4\), são 4 cúspides.
& Aula Interativa
? A hipociclóide com \(k = R/r = 3\) é chamada de:
- astroide
+ deltoide
- cardioide
> Com \(k = 3\), a curva tem 3 cúspides e lembra um triângulo de lados curvos: a deltoide.
& Aula Interativa

@ riemann
? Para \(f\) crescente em \([a,\,b]\), a soma de Riemann com o extremo esquerdo de cada subintervalo:
- superestima a integral
+ subestima a integral (ou é igual a ela)
- é sempre igual à integral
> Em cada subintervalo, o extremo esquerdo dá o menor valor de \(f\).
> Os retângulos ficam abaixo da curva, então a soma é menor ou igual à integral.
& Aula Interativa
? Aproxime \(\displaystyle\int_0^2 x\,dx\) com 2 retângulos de mesma largura, usando o extremo esquerdo de cada subintervalo.
# 1 || 1
> \(\Delta x = \tfrac{2 - 0}{2} = 1\); os extremos esquerdos são \(x = 0\) e \(x = 1\).
> Soma: \(f(0)\cdot 1 + f(1)\cdot 1 = 0 + 1 = 1\).
> O valor exato é \(\tfrac{2^2}{2} = 2\).
& Aula Interativa
? Aproxime \(\displaystyle\int_0^2 x\,dx\) com 2 retângulos de mesma largura, usando o extremo direito de cada subintervalo.
# 3 || 3
> Extremos direitos: \(x = 1\) e \(x = 2\), com \(\Delta x = 1\).
> Soma: \(f(1) + f(2) = 1 + 2 = 3\). A média das duas aproximações, \(\tfrac{1 + 3}{2} = 2\), coincide com o valor exato.
& Aula Interativa
? Calcule o valor exato de \(\displaystyle\int_0^1 x^2\,dx\), o limite das somas de Riemann.
# 1/3 || \dfrac{1}{3}
> \(\displaystyle\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}\).
& Aula Interativa

@ serie-geometrica
? Quanto vale \(\displaystyle 1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots\)?
- 1
+ 2
- Diverge
> É uma série geométrica com \(a = 1\) e \(q = \tfrac{1}{2}\).
> Soma: \(\dfrac{a}{1 - q} = \dfrac{1}{1 - 1/2} = 2\).
& Aula Interativa
? A série \(\displaystyle\sum_{n=0}^{\infty} q^n\) converge quando:
+ \(|q| < 1\)
- \(|q| \le 1\)
- \(q > 0\)
> Se \(|q| \ge 1\), os termos \(q^n\) não tendem a zero e a série diverge.
> Se \(|q| < 1\), a soma vale \(\dfrac{1}{1 - q}\).
& Aula Interativa
? Calcule \(\displaystyle\sum_{n=0}^{\infty} \left(\frac{1}{3}\right)^n\).
# 3/2 || \dfrac{3}{2}
> \(a = 1\), \(q = \tfrac{1}{3}\): \(\dfrac{1}{1 - 1/3} = \dfrac{3}{2}\).
& Aula Interativa
? Calcule \(\displaystyle 2 - 1 + \frac{1}{2} - \frac{1}{4} + \cdots\)
# 4/3 || \dfrac{4}{3}
> \(a = 2\) e \(q = -\tfrac{1}{2}\) (cada termo é o anterior vezes \(-\tfrac{1}{2}\)).
> \(\dfrac{a}{1 - q} = \dfrac{2}{1 + 1/2} = \dfrac{4}{3}\).
& Aula Interativa

@ serie-potencia
? A série de \(f(x) = \dfrac{4}{x + 2}\) centrada em \(x = 2\) converge em:
+ \((-2,\,6)\)
- \((-6,\,2)\)
- \((0,\,4)\)
> \(\dfrac{4}{x + 2} = \dfrac{1}{1 + \frac{x - 2}{4}} = \displaystyle\sum_{n=0}^{\infty} r^n\), com \(r = -\dfrac{x - 2}{4}\).
> \(|r| < 1 \iff |x - 2| < 4 \iff -2 < x < 6\).
& Aula Interativa
? A série de \(f(x) = \dfrac{4}{x + 2}\) centrada em \(x = 2\), no extremo \(x = 6\):
- converge para \(f(6) = \tfrac{1}{2}\)
+ diverge, porque os termos não tendem a zero
- converge para zero
> Com \(x = 6\), \(r = -1\) e os termos são \((-1)^n\).
> Eles não tendem a zero, então a série diverge.
& Aula Interativa
? Na série de \(f(x) = \dfrac{4}{x + 2}\) centrada em \(x = 2\), qual é o coeficiente de \((x - 2)^2\)?
# 1/16 || \dfrac{1}{16}
> Os termos são \(\left(-\tfrac{1}{4}\right)^n (x - 2)^n\).
> Para \(n = 2\): \(\left(-\tfrac{1}{4}\right)^2 = \tfrac{1}{16}\).
& Aula Interativa
? Qual é o raio de convergência de \(\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{2^n}\)?
# 2 || R = 2
> É uma série geométrica de razão \(\tfrac{x}{2}\).
> Converge quando \(\left|\tfrac{x}{2}\right| < 1\), isto é, \(|x| < 2\): o raio é 2.
& Aula Interativa

@ funcoes-vetoriais
? Para \(\vec r(t) = (\cos t,\,\sin t,\,t)\), o vetor \(\vec r\,'(t)\) é:
+ \((-\sin t,\,\cos t,\,1)\)
- \((\sin t,\,-\cos t,\,1)\)
- \((-\sin t,\,\cos t,\,0)\)
> Deriva-se cada coordenada: \((\cos t)' = -\sin t\), \((\sin t)' = \cos t\), \((t)' = 1\).
& Aula Interativa
? Para \(\vec r(t) = (\cos t,\,\sin t,\,t)\), o módulo \(\|\vec r\,'(t)\|\) é:
- 1
+ \(\sqrt{2}\)
- depende de \(t\)
> \(\|\vec r\,'(t)\| = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2}\), constante.
& Aula Interativa
? Calcule o comprimento da hélice \(\vec r(t) = (\cos t,\,\sin t,\,t)\) para \(0 \le t \le 2\pi\).
# 2*pi*sqrt(2) || 2\sqrt{2}\,\pi
> \(L = \displaystyle\int_0^{2\pi} \|\vec r\,'(t)\|\,dt = \int_0^{2\pi} \sqrt{2}\,dt = 2\sqrt{2}\,\pi\).
& Aula Interativa
? Para \(\vec r(t) = (t,\,t^2,\,t^3)\), o vetor tangente \(\vec r\,'(1)\) é:
+ \((1,\,2,\,3)\)
- \((1,\,1,\,1)\)
- \((0,\,2,\,6)\)
> \(\vec r\,'(t) = (1,\,2t,\,3t^2)\); em \(t = 1\): \((1,\,2,\,3)\).
& Aula Interativa

@ cinematica
? Se \(\vec r(t)\) é a posição da partícula, a velocidade é:
- \(\vec r(t)/t\)
+ \(\vec r\,'(t)\)
- \(\vec r\,''(t)\)
> A velocidade é a derivada da posição; a aceleração é a derivada da velocidade, \(\vec r\,''(t)\).
& Aula Interativa
? Em um movimento circular com rapidez constante, a aceleração:
- é nula
+ aponta para o centro da circunferência
- é tangente à trajetória
> A rapidez não muda, mas a direção da velocidade muda continuamente.
> Essa variação gera a aceleração centrípeta, dirigida ao centro.
& Aula Interativa
? Para \(\vec r(t) = (t^2,\,2t,\,1)\), qual é a rapidez \(\|\vec v(1)\|\)?
# 2*sqrt(2) || 2\sqrt{2}
> \(\vec v(t) = \vec r\,'(t) = (2t,\,2,\,0)\), então \(\vec v(1) = (2,\,2,\,0)\).
> \(\|\vec v(1)\| = \sqrt{4 + 4} = 2\sqrt 2\).
& Aula Interativa
? Uma partícula percorre uma circunferência de raio 2 com rapidez constante 3. Qual é o módulo da aceleração?
# 9/2 || \dfrac{9}{2}
> No movimento circular uniforme, \(|\vec a| = \dfrac{v^2}{R}\).
> \(\dfrac{3^2}{2} = \dfrac{9}{2}\).
& Aula Interativa

@ superficie-de-revolucao
? Girar o segmento \(y = 2\), \(0 \le x \le 3\), em torno do eixo \(x\) gera:
- um cone
+ um cilindro de raio 2
- uma esfera
> Todos os pontos ficam à distância 2 do eixo \(x\): cilindro de raio 2 e comprimento 3.
& Aula Interativa
? Girar \(y = x\), \(0 \le x \le 3\), em torno do eixo \(x\) gera:
+ um cone
- um cilindro
- um paraboloide
> O raio de cada seção circular é \(y = x\), que cresce linearmente: é um cone.
& Aula Interativa
? A superfície gerada pela rotação da semicircunferência \(y = \sqrt{R^2 - x^2}\), \(-R \le x \le R\), em torno do eixo \(x\) tem área:
- \(2\pi R^2\)
+ \(4\pi R^2\)
- \(\tfrac{4}{3}\pi R^3\)
> \(A = 2\pi \displaystyle\int_{-R}^{R} y\sqrt{1 + (y')^2}\,dx\), com \(y' = -\dfrac{x}{\sqrt{R^2 - x^2}}\).
> \(y\sqrt{1 + (y')^2} = \sqrt{R^2 - x^2}\cdot\dfrac{R}{\sqrt{R^2 - x^2}} = R\).
> \(A = 2\pi\displaystyle\int_{-R}^{R} R\,dx = 4\pi R^2\): a área da esfera.
& Livro Cálculo III, Exercício 7.26 (a)
? A catenária \(y = a\cosh\dfrac{x}{a}\), \(0 \le x \le a\), girando em torno do eixo \(x\), gera uma superfície (catenoide) de área:
+ \(\pi a^2\left(1 + \dfrac{\sinh 2}{2}\right)\)
- \(2\pi a^2 \sinh 1\)
- \(\pi a^2 \cosh 1\)
> \(y' = \sinh\dfrac{x}{a}\) e \(\sqrt{1 + \sinh^2\frac{x}{a}} = \cosh\dfrac{x}{a}\).
> \(A = 2\pi\displaystyle\int_0^a a\cosh^2\frac{x}{a}\,dx = 2\pi a \int_0^a \frac{1 + \cosh\frac{2x}{a}}{2}\,dx\).
> \(= \pi a\left[x + \dfrac{a}{2}\sinh\dfrac{2x}{a}\right]_0^a = \pi a^2\left(1 + \dfrac{\sinh 2}{2}\right)\).
& Livro Cálculo III, Exercício 7.17
? A circunferência \((x - a)^2 + z^2 = b^2\) (\(a > b > 0\)), no plano \(xz\), girando em torno do eixo \(z\), gera o toro parametrizado por:
+ \(\big((a + b\cos t)\cos\theta,\ (a + b\cos t)\sin\theta,\ b\sin t\big)\)
- \(\big(a\cos\theta + b\cos t,\ a\sin\theta + b\sin t,\ 0\big)\)
- \(\big((a + b)\cos\theta,\ (a + b)\sin\theta,\ b\sin t\big)\)
> Parametrize a circunferência: \(x = a + b\cos t\), \(z = b\sin t\).
> Girar em torno do eixo \(z\) troca \(x\) por \((x\cos\theta,\ x\sin\theta)\) e mantém \(z\).
& Livro Cálculo III, Exercício 7.1 (b)
? A curva \(y = \sinh x\), \(-R \le x \le R\), girando em torno do eixo \(x\), gera uma superfície de área:
+ \(2\pi\sinh^2 R\)
- \(\pi\sinh(2R)\)
- \(4\pi\cosh R\)
> O raio de cada seção é \(|y| = |\sinh x|\) e \(\sqrt{1 + (y')^2} = \cosh x\).
> \(A = 2\pi\displaystyle\int_{-R}^{R} |\sinh x|\cosh x\,dx = 4\pi\int_0^R \sinh x\cosh x\,dx\).
> \(= 4\pi\left[\dfrac{\sinh^2 x}{2}\right]_0^R = 2\pi\sinh^2 R\).
& Livro Cálculo III, Exercício 7.26 (b)

@ limite-duas-var
? Para \(f(x,y) = \dfrac{x^2 - y^2}{x^2 + y^2}\), os limites em \((0,0)\) pelo eixo \(x\) e pelo eixo \(y\) são:
- 1 e 1
+ 1 e −1
- 0 e 0
> Pelo eixo \(x\) (\(y = 0\)): \(\dfrac{x^2}{x^2} = 1\).
> Pelo eixo \(y\) (\(x = 0\)): \(\dfrac{-y^2}{y^2} = -1\).
> Como os valores diferem, o limite não existe.
& Aula Interativa
? Se o limite vale 0 pelo eixo \(x\) e pelo eixo \(y\), podemos concluir que o limite existe?
- Sim
+ Não, outro caminho pode dar outro valor
> Exemplo: \(f(x,y) = \dfrac{xy}{x^2 + y^2}\) vale 0 nos dois eixos.
> Ao longo de \(y = x\): \(\dfrac{x^2}{2x^2} = \dfrac{1}{2}\). O limite não existe.
& Aula Interativa
? Calcule \(\displaystyle\lim_{(x,y)\to(2,2)} \frac{x^2 - y^2}{x - y}\).
# 4 || 4
> Para \(x \neq y\): \(\dfrac{x^2 - y^2}{x - y} = \dfrac{(x - y)(x + y)}{x - y} = x + y\).
> \(\displaystyle\lim_{(x,y)\to(2,2)} (x + y) = 4\).
& Livro Cálculo III, Exercício 2.13 (11)
? Calcule \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{x^2 + y^2}{\sqrt{x^2 + y^2 + 1} - 1}\).
# 2 || 2
> Chame \(s = x^2 + y^2 \to 0\) e multiplique pelo conjugado:
> \(\dfrac{s}{\sqrt{s + 1} - 1}\cdot\dfrac{\sqrt{s + 1} + 1}{\sqrt{s + 1} + 1} = \dfrac{s(\sqrt{s + 1} + 1)}{s} = \sqrt{s + 1} + 1\).
> Quando \(s \to 0\): \(\sqrt{1} + 1 = 2\).
& Livro Cálculo III, Exercício 2.13 (14)
? Calcule \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{x y^2}{x^2 + y^2}\).
# 0 || 0
> Como \(0 \le \dfrac{y^2}{x^2 + y^2} \le 1\), temos \(\left|\dfrac{xy^2}{x^2 + y^2}\right| \le |x|\).
> \(|x| \to 0\), então pelo Teorema do Confronto o limite é 0.
& Livro Cálculo III, Exercício 2.13 (10)
? O limite \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\):
- vale 0
- vale 1
+ não existe
> Em coordenadas polares, \(x = r\cos\theta\), \(y = r\sin\theta\):
> \(\dfrac{2r^2\cos\theta\sin\theta}{r^2} = \sin(2\theta)\), que depende da direção \(\theta\).
> Por exemplo, vale 0 no eixo \(x\) e 1 na reta \(y = x\): o limite não existe.
& Livro Cálculo III, Exercício 2.14
? O limite \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{x^2 y}{x^4 + y^2}\):
- vale 0, porque é 0 ao longo de toda reta \(y = mx\)
+ não existe
- vale \(\tfrac{1}{2}\)
> Ao longo de retas \(y = mx\): \(\dfrac{mx^3}{x^4 + m^2x^2} = \dfrac{mx}{x^2 + m^2} \to 0\).
> Mas ao longo das parábolas \(y = kx^2\): \(\dfrac{kx^4}{x^4 + k^2x^4} = \dfrac{k}{1 + k^2}\), que depende de \(k\).
> Para \(k = 1\) dá \(\tfrac{1}{2}\) e para \(k = 0\) dá 0: o limite não existe. Testar só retas não basta.
& Livro Cálculo III, Exercício 2.13 (17)
? Calcule \(\displaystyle\lim_{(x,y,z)\to(3,4,2)} \sqrt{x^2 + y^2 + z^2 - 5}\).
# sqrt(24) || 2\sqrt{6} = \sqrt{24}
> A função é contínua no ponto (o radicando é positivo), então basta substituir:
> \(\sqrt{9 + 16 + 4 - 5} = \sqrt{24} = 2\sqrt 6\).
& Livro Cálculo III, Exercício 2.13 (2)

@ PlanoTangente
? O plano tangente a \(z = x^2 + y^2\) no ponto \((1,\,1,\,2)\) é:
+ \(z = 2x + 2y - 2\)
- \(z = x + y\)
- \(z = 2\)
> \(z_x = 2x = 2\) e \(z_y = 2y = 2\) em \((1,\,1)\).
> \(z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2\).
& Aula Interativa
? Qual é o plano tangente a \(z = x^2 + y^2\) no ponto \((0,\,0,\,0)\)?
+ \(z = 0\)
- \(z = x + y\)
- não existe
> \(z_x(0,0) = 0\) e \(z_y(0,0) = 0\), então \(z = 0 + 0(x - 0) + 0(y - 0) = 0\).
& Aula Interativa
? O plano tangente a \(z = 1 - x^2 - y^2\) no ponto \((1,\,2,\,-4)\) é:
+ \(z = -2x - 4y + 6\)
- \(z = 2x + 4y - 14\)
- \(z = -4\)
> \(z_x = -2x = -2\) e \(z_y = -2y = -4\) em \((1,\,2)\).
> \(z = -4 - 2(x - 1) - 4(y - 2) = -2x - 4y + 6\).
& Livro Cálculo III, Exercício 7.4 (b)
? O plano tangente a \(z = \ln(xy + 1)\) no ponto \((1,\,0,\,0)\) é:
- \(z = x - 1\)
+ \(z = y\)
- \(z = x + y - 1\)
> \(z_x = \dfrac{y}{xy + 1} = 0\) e \(z_y = \dfrac{x}{xy + 1} = 1\) em \((1,\,0)\).
> \(z = 0 + 0(x - 1) + 1(y - 0) = y\).
& Livro Cálculo III, Exercício 7.4 (d)
? O plano tangente a \(z = x^2 - y^2\) no ponto \((2,\,1,\,3)\) é:
+ \(z = 4x - 2y - 3\)
- \(z = 2x - y\)
- \(z = 4x + 2y - 7\)
> \(z_x = 2x = 4\) e \(z_y = -2y = -2\) em \((2,\,1)\).
> \(z = 3 + 4(x - 2) - 2(y - 1) = 4x - 2y - 3\).
& Livro Cálculo III, Exercício 7.7 (a)
? O plano tangente ao cone \(\dfrac{x^2}{16} + \dfrac{y^2}{9} - \dfrac{z^2}{8} = 0\) no ponto \((4,\,3,\,4)\) é:
+ \(3x + 4y - 6z = 0\)
- \(x + y - z = 3\)
- \(3x + 4y + 6z = 48\)
> Para a superfície de nível \(F = 0\), a normal é \(\nabla F = \left(\dfrac{x}{8},\ \dfrac{2y}{9},\ -\dfrac{z}{4}\right) = \left(\tfrac{1}{2},\ \tfrac{2}{3},\ -1\right)\) no ponto.
> Plano: \(\tfrac{1}{2}(x - 4) + \tfrac{2}{3}(y - 3) - (z - 4) = 0\).
> Multiplicando por 6: \(3x + 4y - 6z = 0\). Como esperado num cone, o plano passa pelo vértice.
& Livro Cálculo III, Exercício 7.2 (2)
? Para \(F(x,y,z) = 3x^2 + y^2\), o plano tangente à superfície de nível que passa por \(P = (1,\,1,\,10)\) é:
+ \(3x + y = 4\)
- \(3x + y + 10z = 104\)
- \(6x + 2y = 10\)
> \(\nabla F = (6x,\ 2y,\ 0) = (6,\ 2,\ 0)\) em \(P\).
> \(6(x - 1) + 2(y - 1) + 0(z - 10) = 0 \Rightarrow 3x + y = 4\).
> A superfície \(3x^2 + y^2 = 4\) é um cilindro elíptico vertical, por isso o plano tangente é vertical.
& Livro Cálculo III, Exercício 7.14 (a)

@ coordenadas-cilindricas
? O ponto de coordenadas cilíndricas \((r,\,\theta,\,z) = (2,\,\tfrac{\pi}{2},\,3)\) em coordenadas cartesianas é:
- \((2,\,0,\,3)\)
+ \((0,\,2,\,3)\)
- \((0,\,3,\,2)\)
> \(x = r\cos\theta = 2\cos\tfrac{\pi}{2} = 0\), \(y = r\sin\theta = 2\) e \(z = 3\).
& Aula Interativa
? Em coordenadas cilíndricas, o cilindro \(x^2 + y^2 = 4\) é descrito por:
+ \(r = 2\)
- \(z = 2\)
- \(\theta = 2\)
> \(x^2 + y^2 = r^2\), então \(r^2 = 4\) e \(r = 2\).
& Aula Interativa
? Em coordenadas cilíndricas, o elemento de volume \(dV\) é:
- \(dr\,d\theta\,dz\)
+ \(r\,dr\,d\theta\,dz\)
- \(r^2\sin\theta\,dr\,d\theta\,dz\)
> O jacobiano da mudança \((r,\theta,z) \mapsto (r\cos\theta,\ r\sin\theta,\ z)\) é \(r\).
> Por isso \(dV = r\,dr\,d\theta\,dz\).
& Aula Interativa
? Calcule \(\displaystyle\int_0^{\pi/2}\!\!\int_0^{4}\!\!\int_2^{4} r z\;dr\,dz\,d\theta\).
# 24*pi || 24\pi
> A integral separa em três fatores: \(\displaystyle\int_2^4 r\,dr = \frac{16 - 4}{2} = 6\), \(\displaystyle\int_0^4 z\,dz = 8\) e \(\displaystyle\int_0^{\pi/2} d\theta = \frac{\pi}{2}\).
> Resultado: \(6 \cdot 8 \cdot \dfrac{\pi}{2} = 24\pi\).
& Livro Cálculo III, Exercício 5.33 (1)
? Calcule \(\displaystyle\int_0^{2\pi}\!\!\int_0^{1}\!\!\int_0^{2-2r} r z\;dz\,dr\,d\theta\).
# pi/3 || \dfrac{\pi}{3}
> Integral em \(z\): \(\displaystyle\int_0^{2-2r} z\,dz = \frac{(2 - 2r)^2}{2} = 2(1 - r)^2\).
> Integral em \(r\): \(\displaystyle\int_0^1 2r(1 - r)^2\,dr = 2\left(\frac{1}{2} - \frac{2}{3} + \frac{1}{4}\right) = \frac{1}{6}\).
> Integral em \(\theta\): \(2\pi \cdot \dfrac{1}{6} = \dfrac{\pi}{3}\).
& Livro Cálculo III, Exercício 5.33 (2)
? Calcule \(\displaystyle\int_0^{\pi/2}\!\!\int_2^{4}\!\!\int_0^{r^2} r z\;dz\,dr\,d\theta\).
# 168*pi || 168\pi
> Em \(z\): \(\displaystyle\int_0^{r^2} r z\,dz = r\cdot\frac{r^4}{2} = \frac{r^5}{2}\).
> Em \(r\): \(\displaystyle\int_2^4 \frac{r^5}{2}\,dr = \frac{4^6 - 2^6}{12} = \frac{4096 - 64}{12} = 336\).
> Em \(\theta\): \(336\cdot\dfrac{\pi}{2} = 168\pi\).
& Livro Cálculo III, Exercício 5.33 (5)
? Calcule o volume do sólido limitado por \(z = 0\), pelo cilindro \(x^2 + y^2 = 1\) e pelo plano \(x + y + z = 3\).
# 3*pi || 3\pi
> \(V = \displaystyle\iint_{x^2 + y^2 \le 1} (3 - x - y)\,dA\).
> Em coordenadas polares: \(\displaystyle\int_0^{2\pi}\!\!\int_0^1 (3 - r\cos\theta - r\sin\theta)\,r\,dr\,d\theta\).
> Os termos com \(\cos\theta\) e \(\sin\theta\) integram a zero em \([0,\,2\pi]\); sobra \(3\cdot\pi\cdot 1^2 = 3\pi\).
& Livro Cálculo III, Exercício 5.38 (1)

@ coordenadas-esfericas
? Com \(\theta\) medido a partir do eixo \(z\) positivo e \(\varphi\) no plano \(xy\), o ponto \((r,\,\theta,\,\varphi) = (2,\,\tfrac{\pi}{2},\,0)\) é:
- \((0,\,0,\,2)\)
+ \((2,\,0,\,0)\)
- \((0,\,2,\,0)\)
> \(x = r\sin\theta\cos\varphi = 2\), \(y = r\sin\theta\sin\varphi = 0\) e \(z = r\cos\theta = 0\).
& Aula Interativa
? A equação \(r = 3\) descreve:
- um cone
+ uma esfera de raio 3
- um plano
> \(r\) é a distância à origem: \(r = 3\) é a esfera de raio 3.
& Aula Interativa
? A equação \(\theta = \tfrac{\pi}{4}\), com \(\theta\) medido a partir do eixo \(z\), descreve:
+ um cone
- um plano
- uma esfera
> Todos os pontos formam o mesmo ângulo \(\tfrac{\pi}{4}\) com o eixo \(z\): é um cone (\(z = \sqrt{x^2 + y^2}\)).
& Aula Interativa
? O volume \(\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^{R} r^2\sin\theta\;dr\,d\theta\,d\varphi\) vale:
- \(2\pi R^3\)
+ \(\dfrac{4}{3}\pi R^3\)
- \(\pi R^3\)
> \(\displaystyle\int_0^R r^2\,dr = \frac{R^3}{3}\), \(\displaystyle\int_0^\pi \sin\theta\,d\theta = 2\) e \(\displaystyle\int_0^{2\pi} d\varphi = 2\pi\).
> Produto: \(\dfrac{R^3}{3}\cdot 2\cdot 2\pi = \dfrac{4}{3}\pi R^3\), o volume da esfera.
& Livro Cálculo III, Exercício 5.36
? Calcule \(\displaystyle\int_0^{2\pi}\!\!\int_0^{\theta_0}\!\!\int_0^{R} r^2\sin\theta\;dr\,d\theta\,d\varphi\) (um "cone de sorvete").
+ \(\dfrac{2\pi R^3}{3}\,(1 - \cos\theta_0)\)
- \(\dfrac{2\pi R^3}{3}\,\sin\theta_0\)
- \(\dfrac{4\pi R^3}{3}\,\theta_0\)
> \(\displaystyle\int_0^R r^2\,dr = \frac{R^3}{3}\) e \(\displaystyle\int_0^{\theta_0}\sin\theta\,d\theta = 1 - \cos\theta_0\).
> Multiplicando por \(2\pi\): \(\dfrac{2\pi R^3}{3}(1 - \cos\theta_0)\). Com \(\theta_0 = \pi\), recupera o volume da esfera.
& Livro Cálculo III, Exercício 5.35 (1)
? Calcule o volume da região \(0 \le z \le \sqrt{4 - x^2 - y^2}\).
# 16*pi/3 || \dfrac{16\pi}{3}
> A região é a semiesfera superior de raio 2: \(0 \le r \le 2\), \(0 \le \theta \le \tfrac{\pi}{2}\), \(0 \le \varphi \le 2\pi\).
> \(V = \displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/2}\!\!\int_0^{2} r^2\sin\theta\,dr\,d\theta\,d\varphi = 2\pi\cdot 1\cdot\frac{8}{3} = \frac{16\pi}{3}\).
& Livro Cálculo III, Exercício 5.31 (1)
? A altura \(\bar z\) do centroide da parte de uma bola de raio \(R\) que fica no primeiro octante é:
+ \(\dfrac{3R}{8}\)
- \(\dfrac{R}{2}\)
- \(\dfrac{4R}{3\pi}\)
> \(V = \dfrac{1}{8}\cdot\dfrac{4}{3}\pi R^3 = \dfrac{\pi R^3}{6}\).
> \(\displaystyle\iiint z\,dV = \int_0^{\pi/2}\!\!\int_0^{\pi/2}\!\!\int_0^R (r\cos\theta)\,r^2\sin\theta\,dr\,d\theta\,d\varphi = \frac{\pi}{2}\cdot\frac{1}{2}\cdot\frac{R^4}{4} = \frac{\pi R^4}{16}\).
> \(\bar z = \dfrac{\pi R^4/16}{\pi R^3/6} = \dfrac{3R}{8}\).
& Livro Cálculo III, Exercício 5.48

@ projecao
? A projeção de um sólido no plano \(xy\) descarta qual coordenada?
- \(x\)
- \(y\)
+ \(z\)
> Cada ponto \((x,\,y,\,z)\) é levado em \((x,\,y,\,0)\).
& Aula Interativa
? A projeção de uma esfera em qualquer plano coordenado é:
+ um disco
- um quadrado
- uma elipse achatada
> A esfera é simétrica: sua "sombra" em qualquer plano coordenado é um disco de mesmo raio.
& Aula Interativa
? O cilindro \(x^2 + y^2 \le 1\), \(0 \le z \le 2\), projetado no plano \(xz\), dá:
- um disco
+ um retângulo \([-1,\,1]\times[0,\,2]\)
- um triângulo
> Descartando \(y\): \(x\) varia em \([-1,\,1]\) e \(z\) em \([0,\,2]\), independentemente.
& Aula Interativa
? Qual é a área da projeção, no plano \(xy\), da bola \(x^2 + y^2 + z^2 \le 9\)?
# 9*pi || 9\pi
> A projeção é o disco \(x^2 + y^2 \le 9\), de raio 3.
> Área: \(\pi\cdot 3^2 = 9\pi\).
& Aula Interativa

@ riemann-3d
? Na soma de Riemann dupla, cada termo \(f(x_i,\,y_j)\,\Delta A\) representa:
- a área de um retângulo
+ o volume de um prisma
- o comprimento de um segmento
> A base do prisma tem área \(\Delta A\) e a altura vale \(f(x_i,\,y_j)\).
& Aula Interativa
? Quanto vale \(\displaystyle\iint_R 3\,dA\) sobre o retângulo \(R = [0,\,2] \times [0,\,1]\)?
- 3
- 5
+ 6
> \(f\) é constante: \(3\cdot\text{área}(R) = 3\cdot 2 = 6\).
& Aula Interativa
? Calcule o volume sob \(f(x,y) = 2 - x\) e sobre o retângulo \(\Omega = [0,\,2]\times[0,\,3]\).
# 6 || 6
> \(V = \displaystyle\int_0^3\!\!\int_0^2 (2 - x)\,dx\,dy\).
> \(\displaystyle\int_0^2 (2 - x)\,dx = 4 - 2 = 2\); multiplicando por \(\int_0^3 dy = 3\): \(V = 6\).
> Geometricamente, é um prisma de seção triangular (área 2) e comprimento 3.
& Livro Cálculo III, Exercício 5.2
? Calcule \(\displaystyle\int_2^4\!\!\int_0^4 (x + 2y)\,dx\,dy\).
# 64 || 64
> Em \(x\): \(\displaystyle\int_0^4 (x + 2y)\,dx = 8 + 8y\).
> Em \(y\): \(\displaystyle\int_2^4 (8 + 8y)\,dy = 16 + 4(16 - 4) = 64\).
& Livro Cálculo III, Exercício 5.3 (1)
? Calcule \(\displaystyle\int_2^4\!\!\int_0^4 (xy + 3y)\,dx\,dy\).
# 120 || 120
> Em \(x\): \(\displaystyle\int_0^4 (xy + 3y)\,dx = 8y + 12y = 20y\).
> Em \(y\): \(\displaystyle\int_2^4 20y\,dy = 10(16 - 4) = 120\).
& Livro Cálculo III, Exercício 5.3 (2)
? Determine o volume sob \(f(x,y) = 3x + 4y + 4\) e sobre o retângulo \([1,\,2]\times[3,\,6]\).
# 159/2 || \dfrac{159}{2}
> \(\displaystyle\int_3^6 (3x + 4y + 4)\,dy = 9x + 2(36 - 9) + 12 = 9x + 66\).
> \(\displaystyle\int_1^2 (9x + 66)\,dx = \frac{9}{2}(4 - 1) + 66 = \frac{27}{2} + 66 = \frac{159}{2}\).
& Livro Cálculo III, Exercício 5.10
? Determine a massa da lâmina \(-1 \le x \le 1\), \(-2 \le y \le 2\), com densidade \(\sigma(x,y) = |\cos x|\,|y|\).
# 8*sin(1) || 8\,\mathrm{sen}\,1
> A integral separa: \(\displaystyle\int_{-1}^{1} |\cos x|\,dx \cdot \int_{-2}^{2} |y|\,dy\).
> Em \([-1,\,1]\), \(\cos x > 0\): \(\displaystyle\int_{-1}^{1}\cos x\,dx = 2\sin 1\). E \(\displaystyle\int_{-2}^{2}|y|\,dy = 4\).
> Massa: \(2\sin 1\cdot 4 = 8\sin 1\).
& Livro Cálculo III, Exercício 5.11

@ integral-dupla
? A região \(0 \le x \le 1\), \(0 \le y \le x\), descrita como Tipo II, fica:
+ \(0 \le y \le 1\) e \(y \le x \le 1\)
- \(0 \le y \le 1\) e \(0 \le x \le y\)
- \(0 \le y \le x\) e \(0 \le x \le 1\)
> A região é o triângulo de vértices \((0,0)\), \((1,0)\) e \((1,1)\).
> Para cada \(y\) entre 0 e 1, \(x\) vai da reta \(x = y\) até \(x = 1\).
& Aula Interativa
? Quanto vale \(\displaystyle\int_0^1\!\!\int_0^x 1\,dy\,dx\)?
- 1
+ \(\dfrac{1}{2}\)
- \(\dfrac{1}{3}\)
> \(\displaystyle\int_0^x dy = x\) e \(\displaystyle\int_0^1 x\,dx = \frac{1}{2}\).
> É a área do triângulo de base 1 e altura 1.
& Aula Interativa
? Calcule \(\displaystyle\int_0^1\!\!\int_1^2 (x^2 + y^2)\,dx\,dy\).
# 8/3 || \dfrac{8}{3}
> Em \(x\): \(\displaystyle\int_1^2 (x^2 + y^2)\,dx = \frac{8 - 1}{3} + y^2 = \frac{7}{3} + y^2\).
> Em \(y\): \(\displaystyle\int_0^1 \left(\frac{7}{3} + y^2\right) dy = \frac{7}{3} + \frac{1}{3} = \frac{8}{3}\).
& Livro Cálculo III, Exercício 5.4 (1)
? Calcule \(\displaystyle\int_3^4\!\!\int_1^2 \frac{dx\,dy}{(x + y)^2}\).
# ln(25/24) || \ln\dfrac{25}{24}
> Em \(x\): \(\displaystyle\int_1^2 \frac{dx}{(x + y)^2} = \left[-\frac{1}{x + y}\right]_1^2 = \frac{1}{1 + y} - \frac{1}{2 + y}\).
> Em \(y\): \(\displaystyle\int_3^4 \left(\frac{1}{1 + y} - \frac{1}{2 + y}\right) dy = \left[\ln\frac{1 + y}{2 + y}\right]_3^4 = \ln\frac{5}{6} - \ln\frac{4}{5} = \ln\frac{25}{24}\).
> Dica: monte essa região como Tipo II na atividade (\(3 \le y \le 4\), \(1 \le x \le 2\)) com \(f = \frac{1}{(x + y)^2}\) e compare com \(\approx 0{,}04082\).
& Livro Cálculo III, Exercício 5.4 (2)
? Calcule \(\displaystyle\iint_\Omega x^3y^2\,dA\), com \(\Omega = [0,\,4]\times[-1,\,1]\).
# 128/3 || \dfrac{128}{3}
> A integral separa: \(\displaystyle\int_0^4 x^3\,dx \cdot \int_{-1}^{1} y^2\,dy = 64\cdot\frac{2}{3} = \frac{128}{3}\).
& Livro Cálculo III, Exercício 5.8 (1)
? Calcule \(\displaystyle\iint_\Omega xy\,dA\), sendo \(\Omega\) o triângulo de vértices \((0,0)\), \((2,0)\) e \((2,1)\).
# 1/2 || \dfrac{1}{2}
> O lado de \((0,0)\) a \((2,1)\) é a reta \(y = \tfrac{x}{2}\). Como Tipo I: \(0 \le x \le 2\), \(0 \le y \le \tfrac{x}{2}\).
> Em \(y\): \(\displaystyle\int_0^{x/2} xy\,dy = x\cdot\frac{x^2}{8} = \frac{x^3}{8}\).
> Em \(x\): \(\displaystyle\int_0^2 \frac{x^3}{8}\,dx = \frac{16}{32} = \frac{1}{2}\).
& Livro Cálculo III, Exercício 5.8 (4)
? Calcule a área da região limitada por \(y = x^2\) e \(y = 4x - x^2\).
# 8/3 || \dfrac{8}{3}
> Interseções: \(x^2 = 4x - x^2 \Rightarrow 2x(x - 2) = 0\), logo \(x = 0\) e \(x = 2\).
> Em \([0,\,2]\), \(4x - x^2 \ge x^2\): \(A = \displaystyle\int_0^2 \big[(4x - x^2) - x^2\big]\,dx = \int_0^2 (4x - 2x^2)\,dx\).
> \(= 8 - \dfrac{16}{3} = \dfrac{8}{3}\).
& Livro Cálculo III, Exercício 5.13
? Ao inverter a ordem de \(\displaystyle\int_0^4\!\!\int_{-\sqrt x}^{\sqrt x} f(x,y)\,dy\,dx\), obtemos:
+ \(\displaystyle\int_{-2}^{2}\!\!\int_{y^2}^{4} f(x,y)\,dx\,dy\)
- \(\displaystyle\int_{0}^{2}\!\!\int_{y^2}^{4} f(x,y)\,dx\,dy\)
- \(\displaystyle\int_{-2}^{2}\!\!\int_{0}^{y^2} f(x,y)\,dx\,dy\)
> A região é \(0 \le x \le 4\), \(-\sqrt x \le y \le \sqrt x\): o interior da parábola \(x = y^2\) até a reta \(x = 4\).
> \(y\) varia de \(-2\) a \(2\) (quando \(x = 4\)), e, para cada \(y\), \(x\) vai da parábola \(x = y^2\) até \(x = 4\).
& Livro Cálculo III, Exercício 5.4 (7b)
? Seja \(f(x,y) = (x + y)^{-2}\) se \(x \le y \le 2x\) e \(f = 0\) nos demais pontos de \(\Omega = [1,\,2]\times[1,\,4]\). Calcule \(\displaystyle\iint_\Omega f\,dA\).
# ln(2)/6 || \dfrac{\ln 2}{6}
> \(f\) só é não nula entre as retas \(y = x\) e \(y = 2x\), com \(1 \le x \le 2\) (lá \(2x \le 4\)).
> Em \(y\): \(\displaystyle\int_x^{2x} \frac{dy}{(x + y)^2} = \frac{1}{2x} - \frac{1}{3x} = \frac{1}{6x}\).
> Em \(x\): \(\displaystyle\int_1^2 \frac{dx}{6x} = \frac{\ln 2}{6}\).
& Livro Cálculo III, Exercício 5.7

@ integral-tripla
? \(\displaystyle\iiint_E 1\,dV\) representa:
- a área da base de \(E\)
+ o volume de \(E\)
- a massa de \(E\) com densidade variável
> Integrar a função constante 1 soma os volumes \(dV\): o resultado é o volume do sólido.
& Aula Interativa
? O volume do tetraedro \(x,\,y,\,z \ge 0\), \(x + y + z \le 1\) é:
- \(\dfrac{1}{2}\)
- \(\dfrac{1}{3}\)
+ \(\dfrac{1}{6}\)
> \(V = \dfrac{1}{3}\cdot\text{área da base}\cdot\text{altura} = \dfrac{1}{3}\cdot\dfrac{1}{2}\cdot 1 = \dfrac{1}{6}\).
& Aula Interativa
? Calcule \(\displaystyle\iiint_D xyz\,dV\), com \(D = [0,\,2]\times[0,\,4]\times[0,\,6]\).
# 288 || 288
> A integral separa: \(\displaystyle\int_0^2 x\,dx\cdot\int_0^4 y\,dy\cdot\int_0^6 z\,dz = 2\cdot 8\cdot 18 = 288\).
& Livro Cálculo III, Exercício 5.30 (1)
? Calcule \(\displaystyle\iiint_D (x + y)z\,dV\), com \(D:\ -1 \le y \le 1,\ y - 1 \le x \le 1 - y,\ 0 \le z \le 3\).
# -6 || -6
> Em \(z\): \(\displaystyle\int_0^3 z\,dz = \frac{9}{2}\).
> Em \(x\): o intervalo \([y - 1,\ 1 - y]\) é simétrico em torno de 0, então \(\displaystyle\int x\,dx = 0\) e \(\displaystyle\int y\,dx = y\cdot 2(1 - y)\).
> Em \(y\): \(\displaystyle\int_{-1}^{1} 2y(1 - y)\,dy = 0 - 2\cdot\frac{2}{3} = -\frac{4}{3}\).
> Resultado: \(\dfrac{9}{2}\cdot\left(-\dfrac{4}{3}\right) = -6\).
& Livro Cálculo III, Exercício 5.30 (3)
? Calcule \(\displaystyle\iiint_D (x^2 + y^2)\,dV\), com \(D:\ x^2 + y^2 \le 4,\ -4 \le z \le 4\).
# 64*pi || 64\pi
> Em coordenadas cilíndricas: \(\displaystyle\int_{-4}^{4}\!\!\int_0^{2\pi}\!\!\int_0^2 r^2\cdot r\,dr\,d\theta\,dz\).
> \(\displaystyle\int_0^2 r^3\,dr = 4\); vezes \(2\pi\) e vezes 8 (altura): \(64\pi\).
& Livro Cálculo III, Exercício 5.30 (4)
? Um plano corta os eixos em \((3,0,0)\), \((0,2,0)\) e \((0,0,1)\). Qual é o volume do tetraedro que ele forma com os planos coordenados?
# 1 || 1
> O plano é \(\dfrac{x}{3} + \dfrac{y}{2} + z = 1\).
> \(V = \dfrac{1}{3}\cdot\underbrace{\dfrac{3\cdot 2}{2}}_{\text{base}}\cdot 1 = 1\). (Pela integral tripla: \(\displaystyle\int_0^3\!\!\int_0^{2(1 - x/3)}\!\!\int_0^{1 - x/3 - y/2} dz\,dy\,dx = 1\).)
& Livro Cálculo III, Exercício 5.43 (1)
? Calcule o volume da região limitada pelo paraboloide \(z = x^2 + 2y^2\) e pelo plano \(z + 4y + 2x = 4\).
# 49*sqrt(2)*pi/4 || \dfrac{49\sqrt2\,\pi}{4}
> A altura do sólido é (plano) − (paraboloide) \(= 4 - 2x - 4y - x^2 - 2y^2 = 7 - (x + 1)^2 - 2(y + 1)^2\).
> A base é a elipse \((x + 1)^2 + 2(y + 1)^2 \le 7\), de semieixos \(\sqrt 7\) e \(\sqrt{7/2}\).
> Com \(x + 1 = \sqrt7\,\rho\cos\theta\), \(y + 1 = \sqrt{7/2}\,\rho\sin\theta\) (jacobiano \(\tfrac{7}{\sqrt2}\rho\)): \(V = \displaystyle\int_0^{2\pi}\!\!\int_0^1 7(1 - \rho^2)\frac{7}{\sqrt 2}\rho\,d\rho\,d\theta\).
> \(= \dfrac{49}{\sqrt 2}\cdot 2\pi\cdot\dfrac{1}{4} = \dfrac{49\pi}{2\sqrt2} = \dfrac{49\sqrt2\,\pi}{4}\).
& Livro Cálculo III, Exercício 5.31 (6)

@ campo-vetorial
? O campo \(\vec F(x,\,y) = (-y,\,x)\) tem setas que:
- apontam para fora da origem
+ circulam em torno da origem
- são todas paralelas
> \(\vec F\cdot(x,\,y) = -xy + xy = 0\): o campo é perpendicular ao vetor posição.
> Por isso as setas giram em torno da origem (sentido anti-horário).
& Aula Interativa
? O campo \(\vec F(x,\,y) = (x,\,y)\) é:
+ expansivo (aponta para fora)
- contrátil (aponta para dentro)
- uniforme
> Cada seta aponta na mesma direção do vetor posição, para longe da origem. Seu divergente é \(1 + 1 = 2 > 0\).
& Aula Interativa
? Para \(\vec F = (y,\,-x)\), o rotacional e o sentido de giro são:
+ \(\nabla\times\vec F = -2\vec k\), giro horário
- \(\nabla\times\vec F = 2\vec k\), giro anti-horário
- \(\nabla\times\vec F = \vec 0\), sem giro
> \(\nabla\times\vec F = \left(\dfrac{\partial(-x)}{\partial x} - \dfrac{\partial y}{\partial y}\right)\vec k = (-1 - 1)\vec k = -2\vec k\).
> Pela regra da mão direita, \(-\vec k\) corresponde a giro horário no plano \(xy\).
& Livro Cálculo III, Exercício 6.4
? Para \(f(x,y,z) = xy + yz + zx\), quanto vale o divergente do gradiente, \(\nabla\cdot(\nabla f)\)?
# 0 || 0
> \(\nabla f = (y + z,\ x + z,\ x + y)\).
> \(\nabla\cdot\nabla f = \dfrac{\partial(y + z)}{\partial x} + \dfrac{\partial(x + z)}{\partial y} + \dfrac{\partial(x + y)}{\partial z} = 0 + 0 + 0 = 0\).
& Livro Cálculo III, Exercício 6.1
? Para \(\vec F = (0,\ 0,\ 4 - x^2 - y^2)\), o rotacional é:
+ \((-2y,\ 2x,\ 0)\)
- \((2y,\ -2x,\ 0)\)
- \(\vec 0\)
> \(\nabla\times\vec F = \left(\dfrac{\partial F_3}{\partial y},\ -\dfrac{\partial F_3}{\partial x},\ 0\right)\) quando só \(F_3\) é não nula.
> \(\dfrac{\partial F_3}{\partial y} = -2y\) e \(-\dfrac{\partial F_3}{\partial x} = 2x\).
& Livro Cálculo III, Exercício 6.5
? O campo \(\vec F = (z + y,\ z,\ y + x)\) é conservativo?
- Sim
+ Não
> \(\nabla\times\vec F = \left(\dfrac{\partial(y + x)}{\partial y} - \dfrac{\partial z}{\partial z},\ \dfrac{\partial(z + y)}{\partial z} - \dfrac{\partial(y + x)}{\partial x},\ \dfrac{\partial z}{\partial x} - \dfrac{\partial(z + y)}{\partial y}\right)\).
> \(= (1 - 1,\ 1 - 1,\ 0 - 1) = (0,\ 0,\ -1) \neq \vec 0\): o campo não é conservativo.
& Livro Cálculo III, Exercício 6.12 (1)
? Uma função potencial de \(\vec F = (2y + 3z,\ 2x + 4z,\ 3x + 4y)\) é:
+ \(f = 2xy + 3xz + 4yz\)
- \(f = y^2 + z^2 + xyz\)
- \(f = 2x + 2y + 3z\)
> Integre \(F_1\) em \(x\): \(f = 2xy + 3xz + g(y,z)\).
> \(f_y = 2x + g_y = 2x + 4z \Rightarrow g = 4yz + h(z)\); e \(f_z = 3x + 4y + h'(z) = 3x + 4y \Rightarrow h\) constante.
& Livro Cálculo III, Exercício 6.13 (2)

@ campo-eletrico
? As linhas de campo elétrico:
- saem das cargas negativas e entram nas positivas
+ saem das cargas positivas e entram nas negativas
- formam círculos fechados em torno das cargas
> O campo aponta na direção da força sobre uma carga de prova positiva: ela é repelida pela carga positiva e atraída pela negativa.
& Aula Interativa
? No ponto médio entre duas cargas \(+q\) e \(-q\), o campo:
- é nulo
+ aponta da carga positiva para a negativa
- aponta da negativa para a positiva
> A carga positiva empurra a carga de prova para longe de si, em direção à negativa; a negativa a puxa para si.
> As duas contribuições têm o mesmo sentido e se somam.
& Aula Interativa
? No ponto médio entre duas cargas iguais \(+q\) e \(+q\), o campo:
+ é nulo
- aponta para cima
- é o dobro do campo de uma carga
> As contribuições têm o mesmo módulo e sentidos opostos, e se cancelam.
& Aula Interativa
? Para o campo de uma carga pontual \(\vec E = K\dfrac{Q}{r^2}\,\vec e_r\), em todo ponto \(r \neq 0\):
+ \(\nabla\cdot\vec E = 0\) e \(\nabla\times\vec E = \vec 0\)
- \(\nabla\cdot\vec E = KQ\) e \(\nabla\times\vec E = \vec 0\)
- \(\nabla\cdot\vec E = 0\) e \(\nabla\times\vec E \neq \vec 0\)
> \(\vec E = KQ\,\dfrac{\vec r}{r^3}\). O rotacional é nulo porque o campo é radial e só depende de \(r\) (é o gradiente de \(-KQ/r\)).
> O divergente é \(KQ\left(\dfrac{3}{r^3} - \dfrac{3r^2}{r^5}\right) = 0\) fora da origem: as "fontes" estão só na carga.
& Livro Cálculo III, Exercício 6.11 (3)
? O fluxo de \(\vec E = K\dfrac{Q}{r^2}\vec e_r\) através de uma esfera de raio \(R\) centrada na carga, com normal para fora, vale:
- \(4\pi KQR^2\)
+ \(4\pi KQ\), qualquer que seja \(R\)
- zero
> Na esfera, \(\vec E\cdot\hat n = \dfrac{KQ}{R^2}\), constante.
> Fluxo \(= \dfrac{KQ}{R^2}\cdot 4\pi R^2 = 4\pi KQ\): não depende do raio (lei de Gauss).
& Aula Interativa

@ integral-linha
? \(\displaystyle\int_C 1\,ds\) representa:
- a área sob a curva \(C\)
+ o comprimento da curva \(C\)
- zero, para qualquer curva
> Somar os comprimentos infinitesimais \(ds\) ao longo da curva fornece o comprimento total.
& Aula Interativa
? Se \(C\) é a circunferência de raio 2, quanto vale \(\displaystyle\int_C 1\,ds\)?
# 4*pi || 4\pi
> É o comprimento da circunferência: \(2\pi\cdot 2 = 4\pi\).
& Aula Interativa
? Invertendo o sentido de percurso de \(C\), a integral \(\displaystyle\int_C f\,ds\) de um campo escalar:
- troca de sinal
+ não muda
- dobra
> Em campo escalar, \(ds = \|\vec r\,'(t)\|\,dt\) é sempre positivo: o sentido não importa.
> Só nas integrais de campos vetoriais, \(\int \vec F\cdot d\vec r\), o sentido troca o sinal.
& Aula Interativa
? Calcule \(\displaystyle\int_\Gamma (x + y)\,ds\), onde \(\Gamma\) é o contorno do triângulo de vértices \((0,0)\), \((1,0)\) e \((0,1)\).
# 1+sqrt(2) || 1 + \sqrt 2
> Lado \(OA\) (\(y = 0\), \(0 \le x \le 1\)): \(\displaystyle\int_0^1 x\,dx = \frac{1}{2}\).
> Lado \(AB\) (\(x + y = 1\), comprimento \(\sqrt2\)): \(f = 1\) em todo ponto, então a integral vale \(\sqrt 2\).
> Lado \(BO\) (\(x = 0\), \(0 \le y \le 1\)): \(\displaystyle\int_0^1 y\,dy = \frac{1}{2}\).
> Total: \(\dfrac{1}{2} + \sqrt 2 + \dfrac{1}{2} = 1 + \sqrt 2\).
& Livro Cálculo III, Exercício 6.17 (1)
? Calcule \(\displaystyle\int_\Gamma y^2\,ds\) num arco da ciclóide \(x = a(t - \sin t),\ y = a(1 - \cos t),\ 0 \le t \le 2\pi\).
+ \(\dfrac{256\,a^3}{15}\)
- \(\dfrac{32\,a^3}{3}\)
- \(8a^3\)
> \(\|\vec r\,'(t)\| = a\sqrt{(1 - \cos t)^2 + \sin^2 t} = a\sqrt{2 - 2\cos t} = 2a\sin\tfrac{t}{2}\).
> \(y^2 = a^2(1 - \cos t)^2 = 4a^2\sin^4\tfrac{t}{2}\).
> \(\displaystyle\int_0^{2\pi} 8a^3\sin^5\tfrac{t}{2}\,dt = 16a^3\int_0^{\pi}\sin^5 u\,du = 16a^3\cdot\frac{16}{15} = \frac{256a^3}{15}\).
& Livro Cálculo III, Exercício 6.17 (2)
? Calcule \(\displaystyle\int_\Gamma x^2\,ds\), onde \(\Gamma\) é a circunferência \(x^2 + y^2 + z^2 = a^2,\ x + y + z = 0\).
+ \(\dfrac{2\pi a^3}{3}\)
- \(2\pi a^3\)
- \(\pi a^3\)
> \(\Gamma\) é uma circunferência de raio \(a\) (o plano passa pelo centro da esfera), com comprimento \(2\pi a\).
> Por simetria entre \(x\), \(y\) e \(z\): \(\int x^2\,ds = \int y^2\,ds = \int z^2\,ds\).
> Somando: \(3\int x^2\,ds = \int (x^2 + y^2 + z^2)\,ds = a^2\cdot 2\pi a\), logo \(\int x^2\,ds = \dfrac{2\pi a^3}{3}\).
& Livro Cálculo III, Exercício 6.17 (4)

@ super-parametrica
? \(\vec S(u,v) = (\cos u,\,\sin u,\,v)\), com \(0 \le u \le 2\pi\) e \(0 \le v \le 1\), descreve:
- uma esfera
+ um cilindro de raio 1 e altura 1
- um cone
> \(x^2 + y^2 = \cos^2 u + \sin^2 u = 1\) em todo ponto, e \(z = v\) varia de 0 a 1.
& Aula Interativa
? Qual é a área da superfície \(\vec S(u,v) = (\cos u,\,\sin u,\,v)\), com \(0 \le u \le 2\pi\) e \(0 \le v \le 1\)?
# 2*pi || 2\pi
> \(\vec S_u = (-\sin u,\,\cos u,\,0)\) e \(\vec S_v = (0,\,0,\,1)\), então \(\vec S_u\times\vec S_v = (\cos u,\,\sin u,\,0)\), de módulo 1.
> \(A = \displaystyle\int_0^1\!\!\int_0^{2\pi} 1\,du\,dv = 2\pi\).
& Aula Interativa
? A superfície \(\vec\varphi(u,v) = (R\cos u,\ R\sin u,\ v + u^2)\), \(0 \le u \le 2\pi\), \(0 \le v \le H\), tem área:
+ \(2\pi RH\)
- \(2\pi R(H + 4\pi^2)\)
- \(\pi R^2 H\)
> \(\vec\varphi_u = (-R\sin u,\ R\cos u,\ 2u)\) e \(\vec\varphi_v = (0,\ 0,\ 1)\).
> \(\vec\varphi_u\times\vec\varphi_v = (R\cos u,\ R\sin u,\ 0)\), de módulo \(R\).
> \(A = \displaystyle\int_0^H\!\!\int_0^{2\pi} R\,du\,dv = 2\pi RH\): o termo \(u^2\) só "torce" o cilindro, sem mudar sua área.
& Livro Cálculo III, Exercício 7.22
? Calcule a área do helicoide \(\vec\varphi(\theta,t) = (t\cos\theta,\ t\sin\theta,\ 2\theta)\), com \(0 \le \theta \le 2\pi\) e \(-5 \le t \le 5\).
# 10*pi*sqrt(29)+8*pi*ln((5+sqrt(29))/2) || 10\pi\sqrt{29} + 8\pi\ln\dfrac{5 + \sqrt{29}}{2} \approx 210{,}58
> \(\vec\varphi_\theta = (-t\sin\theta,\ t\cos\theta,\ 2)\), \(\vec\varphi_t = (\cos\theta,\ \sin\theta,\ 0)\).
> \(\vec\varphi_\theta\times\vec\varphi_t = (-2\sin\theta,\ 2\cos\theta,\ -t)\), de módulo \(\sqrt{4 + t^2}\).
> \(A = 2\pi\displaystyle\int_{-5}^{5}\sqrt{4 + t^2}\,dt = 4\pi\left[\frac{t}{2}\sqrt{t^2 + 4} + 2\ln\big(t + \sqrt{t^2 + 4}\big)\right]_0^5\).
> \(= 10\pi\sqrt{29} + 8\pi\ln\dfrac{5 + \sqrt{29}}{2} \approx 210{,}58\). Pode responder com o valor aproximado.
& Livro Cálculo III, Exercício 7.21 (a)
? Calcule a área da parte do paraboloide \(z = 4 - x^2 - y^2\) com \(1 \le x^2 + y^2 \le 4\).
# pi/6*(17^1.5-5^1.5) || \dfrac{\pi}{6}\left(17\sqrt{17} - 5\sqrt5\right) \approx 30{,}85
> Para \(z = f(x,y)\): \(dS = \sqrt{1 + f_x^2 + f_y^2}\,dA = \sqrt{1 + 4x^2 + 4y^2}\,dA\).
> Em polares: \(A = \displaystyle\int_0^{2\pi}\!\!\int_1^2 \sqrt{1 + 4r^2}\,r\,dr\,d\theta = 2\pi\left[\frac{(1 + 4r^2)^{3/2}}{12}\right]_1^2\).
> \(= \dfrac{\pi}{6}\left(17^{3/2} - 5^{3/2}\right) \approx 30{,}85\).
& Livro Cálculo III, Exercício 7.20
? A área da esfera de raio \(R\), parametrizada por \((R\sin\theta\cos\varphi,\ R\sin\theta\sin\varphi,\ R\cos\theta)\), é:
- \(2\pi R^2\)
+ \(4\pi R^2\)
- \(\pi^2 R^2\)
> \(\|\vec S_\theta\times\vec S_\varphi\| = R^2\sin\theta\).
> \(A = \displaystyle\int_0^{2\pi}\!\!\int_0^{\pi} R^2\sin\theta\,d\theta\,d\varphi = R^2\cdot 2\cdot 2\pi = 4\pi R^2\).
& Livro Cálculo III, Exercício 7.18

@ fluxo
? Se o campo é paralelo ao plano (perpendicular à normal), o fluxo é:
- máximo
+ zero
- negativo
> \(\Phi = |\vec F|\,A\cos\theta\), com \(\theta = 90^\circ\) entre o campo e a normal: \(\cos 90^\circ = 0\).
& Aula Interativa
? Com \(|\vec F| = 2\), \(A = 3\) e ângulo de \(60^\circ\) entre \(\vec F\) e a normal, o fluxo vale:
# 3 || 3
> \(\Phi = |\vec F|\,A\cos\theta = 2\cdot 3\cdot\cos 60^\circ = 6\cdot\tfrac{1}{2} = 3\).
& Aula Interativa
? Calcule o fluxo de \(\vec F = (4 - x^2 - y^2)\,\vec k\) através do disco \(x^2 + y^2 \le 4\) no plano \(z = 4\), com normal \(\vec k\) (para cima).
# 8*pi || 8\pi
> No disco, \(\vec F\cdot\vec k = 4 - x^2 - y^2\).
> Em polares: \(\displaystyle\int_0^{2\pi}\!\!\int_0^2 (4 - r^2)\,r\,dr\,d\theta = 2\pi\left(8 - 4\right) = 8\pi\).
& Livro Cálculo III, Exercício 8.5 (6)
? Calcule o fluxo de \(\vec F = (-xy^3,\ yx^3,\ z^2 + 4)\) através do disco \(x^2 + y^2 \le 9\) no plano \(z = 0\), com normal \(\vec k\).
# 36*pi || 36\pi
> No plano \(z = 0\), \(\vec F\cdot\vec k = z^2 + 4 = 4\).
> Fluxo \(= 4\cdot\text{área} = 4\cdot 9\pi = 36\pi\). As componentes \(x\) e \(y\) do campo não atravessam o disco.
& Livro Cálculo III, Exercício 8.4 (1)
? Para \(\vec F = (e^z xz,\ e^z xz,\ e^z xy)\), calcule o fluxo através da face superior (\(z = 1\), normal \(\vec k\)) do cubo \([0,1]^3\).
# e/4 || \dfrac{e}{4}
> Na face \(z = 1\): \(\vec F\cdot\vec k = e\,xy\).
> \(\displaystyle\int_0^1\!\!\int_0^1 e\,xy\,dx\,dy = e\cdot\frac{1}{2}\cdot\frac{1}{2} = \frac{e}{4}\).
& Livro Cálculo III, Exercício 8.6 (1)
? Verdadeiro ou falso: o fluxo de \(\vec F = (xz,\ axy,\ bz)\) pela face \(x = 1\) do cubo \([0,1]^3\), com normal \(\vec i\), é \(\dfrac{b}{2}\).
- Verdadeiro
+ Falso: o fluxo é \(\dfrac{1}{2}\)
> Na face \(x = 1\): \(\vec F\cdot\vec i = xz = z\).
> \(\displaystyle\int_0^1\!\!\int_0^1 z\,dy\,dz = \frac{1}{2}\), que não depende de \(b\).
& Livro Cálculo III, Exercício 8.13 (c)
? Verdadeiro ou falso: o fluxo de \(\vec F = (0,\ a,\ b)\) pela face superior do triângulo de vértices \((0,0,0)\), \((1,0,0)\) e \((1,1,0)\) é \(\dfrac{b}{2}\).
+ Verdadeiro
- Falso: o fluxo é \(\dfrac{a}{2}\)
> O triângulo está no plano \(z = 0\), com normal \(\vec k\) e área \(\tfrac{1}{2}\).
> \(\vec F\cdot\vec k = b\), constante: fluxo \(= b\cdot\tfrac{1}{2}\).
& Livro Cálculo III, Exercício 8.13 (d)

@ fluxo-parametrico
? Trocar a ordem dos parâmetros \((u,\,v)\) por \((v,\,u)\) na parametrização:
- não muda o fluxo
+ troca o sinal do fluxo
- dobra o fluxo
> \(\vec S_v\times\vec S_u = -(\vec S_u\times\vec S_v)\): a normal se inverte e o fluxo troca de sinal.
& Aula Interativa
? O fluxo de \(\vec F = (0,\,0,\,1)\) pelo disco \(x^2 + y^2 \le 1\) no plano \(xy\), com normal para cima, vale:
- 1
+ \(\pi\)
- \(2\pi\)
> \(\vec F\cdot\hat n = 1\) em todo o disco, então o fluxo é a área: \(\pi\).
& Aula Interativa
? Calcule o fluxo de \(\vec F = (3x,\ -y,\ z)\) através do paraboloide \(z = 9 - x^2 - y^2\), \(z \ge 0\), com normal para fora (para cima).
# 243*pi/2 || \dfrac{243\pi}{2}
> Parametrizando por \((x,\,y)\), a normal para cima é \(\vec N = (-z_x,\ -z_y,\ 1) = (2x,\ 2y,\ 1)\).
> \(\vec F\cdot\vec N = 6x^2 - 2y^2 + (9 - x^2 - y^2) = 5x^2 - 3y^2 + 9\).
> No disco \(r \le 3\): \(\displaystyle\iint x^2\,dA = \iint y^2\,dA = \frac{\pi\cdot 3^4}{4} = \frac{81\pi}{4}\) e \(\displaystyle\iint 9\,dA = 81\pi\).
> Fluxo: \(5\cdot\dfrac{81\pi}{4} - 3\cdot\dfrac{81\pi}{4} + 81\pi = \dfrac{81\pi}{2} + 81\pi = \dfrac{243\pi}{2}\).
& Livro Cálculo III, Exercício 8.5 (2)
? Calcule o fluxo de \(\vec F = (2x,\ 2y,\ -1)\) através de \(z = 4 - x^2 - y^2\), \(z \ge 0\), com normal para fora (para cima).
# 28*pi || 28\pi
> \(\vec N = (2x,\ 2y,\ 1)\), então \(\vec F\cdot\vec N = 4x^2 + 4y^2 - 1\).
> Em polares, no disco \(r \le 2\): \(\displaystyle\int_0^{2\pi}\!\!\int_0^2 (4r^2 - 1)\,r\,dr\,d\theta = 2\pi\left(16 - 2\right) = 28\pi\).
& Livro Cálculo III, Exercício 8.16
? Calcule o fluxo de \(\vec F = (-x,\ -y,\ 0)\) através da semiesfera \(z = \sqrt{1 - x^2 - y^2}\), com normal para fora.
# -4*pi/3 || -\dfrac{4\pi}{3}
> Na esfera unitária, a normal para fora é \(\hat n = (x,\ y,\ z)\), logo \(\vec F\cdot\hat n = -(x^2 + y^2) = -\sin^2\theta\).
> \(\displaystyle\iint_S -\sin^2\theta\,dS = -\int_0^{2\pi}\!\!\int_0^{\pi/2} \sin^2\theta\cdot\sin\theta\,d\theta\,d\varphi = -2\pi\cdot\frac{2}{3} = -\frac{4\pi}{3}\).
> O sinal negativo indica que o campo aponta para dentro (em direção ao eixo \(z\)).
& Livro Cálculo III, Exercício 8.4 (3)
? Calcule \(\displaystyle\iint_S yz\,dS\), onde \(S\) é a parte do plano \(x + y + z = 1\) no primeiro octante.
# sqrt(3)/24 || \dfrac{\sqrt3}{24}
> Com \(z = 1 - x - y\): \(dS = \sqrt{1 + 1 + 1}\,dA = \sqrt3\,dA\), sobre o triângulo \(x,\,y \ge 0,\ x + y \le 1\).
> \(\displaystyle\iint y(1 - x - y)\,dA = \int_0^1\!\!\int_0^{1 - x} y(1 - x - y)\,dy\,dx = \int_0^1 \frac{(1 - x)^3}{6}\,dx = \frac{1}{24}\).
> Resultado: \(\dfrac{\sqrt 3}{24}\).
& Livro Cálculo III, Exercício 8.1 (1)
? Calcule \(\displaystyle\iint_S (x^2 + y^2)\,dS\) na esfera \(x^2 + y^2 + z^2 = R^2\).
+ \(\dfrac{8\pi R^4}{3}\)
- \(4\pi R^4\)
- \(\dfrac{4\pi R^4}{3}\)
> Por simetria, \(\iint x^2 = \iint y^2 = \iint z^2\), e a soma dos três é \(R^2\cdot 4\pi R^2\).
> Então \(\iint x^2\,dS = \dfrac{4\pi R^4}{3}\) e \(\iint (x^2 + y^2)\,dS = \dfrac{8\pi R^4}{3}\).
& Livro Cálculo III, Exercício 8.1 (2)

@ stokes
? Para uma superfície orientada \(S\) com borda \(C\), o Teorema de Stokes iguala a circulação de \(\vec F\) ao longo de \(C\) ao:
+ fluxo do rotacional de \(\vec F\) através de \(S\)
- divergente de \(\vec F\)
- comprimento de \(C\)
> \(\displaystyle\oint_C \vec F\cdot d\vec r = \iint_S (\nabla\times\vec F)\cdot\hat n\,dS\).
& Aula Interativa
? Se \(\vec F = \nabla f\), com \(f\) de classe \(C^2\), a circulação em qualquer curva fechada é:
+ zero
- igual ao comprimento da curva
- dependente da superfície
> \(\nabla\times(\nabla f) = \vec 0\), então o fluxo do rotacional, e portanto a circulação, é nulo.
& Aula Interativa
? A semiesfera \(x^2 + y^2 + z^2 = 1,\ z \ge 0\) e o disco \(x^2 + y^2 \le 1\) no plano \(z = 0\) têm a mesma borda. Para um mesmo campo \(\vec F\), com normais compatíveis com o sentido de percurso da borda, os fluxos do rotacional pelas duas superfícies são:
+ iguais
- opostos
- sem relação
> Pelo teorema, os dois fluxos são iguais à mesma circulação na borda comum.
& Aula Interativa
? Use Stokes para calcular \(\displaystyle\oint_\gamma \vec F\cdot d\vec r\), com \(\vec F = (x + y^2,\ y + z^2,\ z + x^2)\) e \(\gamma\) o triângulo percorrido na ordem \((1,0,0)\to(0,1,0)\to(0,0,1)\).
# -1 || -1
> \(\nabla\times\vec F = (-2z,\ -2x,\ -2y)\).
> Superfície: o triângulo no plano \(x + y + z = 1\). O percurso dado é anti-horário visto de cima, então a normal é \((1,\,1,\,1)\) (na projeção, \(dS\,\hat n = (1,1,1)\,dA\)).
> \(\displaystyle\iint (\nabla\times\vec F)\cdot(1,1,1)\,dA = \iint -2(x + y + z)\,dA = -2\cdot 1\cdot\text{área}\) da projeção \(= -2\cdot\tfrac{1}{2} = -1\).
& Livro Cálculo III, Exercício 8.26
? Use Stokes para calcular \(\displaystyle\oint_\gamma \vec F\cdot d\vec r\), com \(\vec F = (xy,\ 2z,\ 3y)\) e \(\gamma\) a interseção de \(x + z = 5\) com \(x^2 + y^2 = 9\), percorrida no sentido anti-horário visto de cima.
# 9*pi || 9\pi
> \(\nabla\times\vec F = (3 - 2,\ 0 - 0,\ 0 - x) = (1,\ 0,\ -x)\).
> Superfície: \(z = 5 - x\) sobre o disco \(r \le 3\), com normal para cima \(\vec N = (1,\ 0,\ 1)\).
> \((\nabla\times\vec F)\cdot\vec N = 1 - x\); \(\displaystyle\iint_{r \le 3} (1 - x)\,dA = 9\pi - 0 = 9\pi\).
& Livro Cálculo III, Exercício 8.25
? Calcule \(\displaystyle\oint_\gamma (y - z)\,dx + (z - x)\,dy + (x - y)\,dz\), com \(\gamma\) a elipse \(x^2 + y^2 = 1,\ x + z = 1\), percorrida no sentido anti-horário visto de cima.
# -4*pi || -4\pi
> \(\vec F = (y - z,\ z - x,\ x - y)\) e \(\nabla\times\vec F = (-2,\ -2,\ -2)\).
> Superfície: \(z = 1 - x\) sobre o disco unitário, com \(\vec N = (1,\ 0,\ 1)\).
> \((\nabla\times\vec F)\cdot\vec N = -4\), então a circulação é \(-4\cdot\pi = -4\pi\).
& Livro Cálculo III, Exercício 8.27 (1)
? Calcule o fluxo do rotacional de \(\vec F = (-y,\ x,\ z^3)\) pelo cone \(z = \sqrt{x^2 + y^2}\), \(1 \le z \le 2\), com a normal de componente \(z\) negativa.
# -6*pi || -6\pi
> \(\nabla\times\vec F = (0,\ 0,\ 2)\).
> A normal pedida é \(\vec N = \left(\tfrac{x}{r},\ \tfrac{y}{r},\ -1\right)\), então \((\nabla\times\vec F)\cdot\vec N = -2\).
> A projeção é a coroa \(1 \le r \le 2\), de área \(\pi(4 - 1) = 3\pi\). Fluxo: \(-2\cdot 3\pi = -6\pi\).
& Livro Cálculo III, Exercício 8.24
? Calcule \(\displaystyle\iint_S (\nabla\times\vec F)\cdot\hat n\,dA\), com \(\vec F = (x^2z^2,\ y^2z^2,\ xyz)\) e \(S\) a parte de \(z = x^2 + y^2\) dentro do cilindro \(x^2 + y^2 = 4\).
# 0 || 0
> Por Stokes, basta a circulação na borda: a circunferência \(x^2 + y^2 = 4\), \(z = 4\), onde \(dz = 0\).
> Na borda, \(\vec F\cdot d\vec r = 16x^2\,dx + 16y^2\,dy = d\!\left(\tfrac{16}{3}(x^3 + y^3)\right)\), um diferencial exato.
> A integral de um diferencial exato numa curva fechada é zero.
& Livro Cálculo III, Exercício 8.22

@ conchas-raup
? No modelo de Raup, qual parâmetro controla quanto a curva geradora se expande a cada volta?
- \(D\)
- \(T\)
+ \(W\)
> \(W\) é a taxa de expansão por volta; \(D\) é a distância ao eixo e \(T\), a translação ao longo dele.
& Aula Interativa
? Com \(T = 0\) (sem translação ao longo do eixo), a concha fica:
+ enrolada em um único plano
- reta, sem enrolar
- com forma de esfera
> Sem translação, as voltas ficam no mesmo plano, como em muitos amonites.
& Aula Interativa
? Com \(W = 2\), por qual fator a curva geradora é ampliada depois de 3 voltas completas?
# 8 || 8
> A expansão é \(W^{\theta/(2\pi)}\); 3 voltas correspondem a \(\theta = 6\pi\).
> \(2^{6\pi/(2\pi)} = 2^3 = 8\).
& Aula Interativa
? Com \(W = 1\), a concha:
+ não se expande: todas as voltas têm o mesmo tamanho
- cresce muito rapidamente
- não chega a se formar
> \(1^{\theta/(2\pi)} = 1\) para todo \(\theta\): o tubo mantém o tamanho, como uma mola.
& Aula Interativa
`;

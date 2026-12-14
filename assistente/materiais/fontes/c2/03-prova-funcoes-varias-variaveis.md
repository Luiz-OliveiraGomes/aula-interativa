---
id: c2-prova-varias-variaveis
titulo: Cálculo II · Prova resolvida (questões 1 a 4, parâmetros a = b = 6): curvas de nível, derivada implícita, derivada direcional, domínio e imagem, limite e continuidade, plano tangente, diferencial e extremos
disciplina: Cálculo II
assunto: funções de várias variáveis, curvas de nível, derivação implícita, gradiente, derivada direcional, domínio e imagem, limite em duas variáveis, continuidade, plano tangente, diferencial total, máximos e mínimos, ponto de sela, teste da segunda derivada
origem: Anotações "Notes" de 15 páginas com a resolução de uma prova com parâmetros a e b escolhidos pelo aluno (aqui a = 6 e b = 6); a página 15 está em branco
selo: prova resolvida, transcrição não revisada
---

Os enunciados dependem de dois parâmetros \(a\) e \(b\), próprios de cada aluno. A resolução usa \(a = 6\) e \(b = 6\); para outros valores, o método é o mesmo.

## c2-pvv-1a-curvas-nivel | exercicio | Questão 1a: curvas de nível de f(x, y) = √(ax² + by) (família de parábolas)
Páginas: 1-2
Enunciado:
a) Seja \(f(x,y) = \sqrt{ax^2 + by}\). Identifique e faça um esboço das curvas de nível. (1,0 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Fixe o valor da função em \(k\); antes de elevar ao quadrado, lembre que a raiz principal é não negativa.

**Passo 1 —** Substitua os parâmetros: \(f(x,y)=\sqrt{6x^2+6y}\). A igualdade \(f=k\) exige \(k\ge0\). Para esses níveis, elevar ao quadrado dá uma equação equivalente.

**Passo 2 —** Isole \(y\): \(6x^2+6y=k^2\), então \(6y=k^2-6x^2\) e \(y=k^2/6-x^2\). O coeficiente de \(x^2\) é negativo, e o vértice fica em \((0,k^2/6)\).

**Passo 3 —** Para desenhar, use os níveis \(0,1,2\): os vértices ficam nas alturas \(0,1/6,4/6\). Cada gráfico é uma translação vertical de \(y=-x^2\).

**Verificação:** Substitua a expressão de \(y\) na raiz: \(\sqrt{6x^2+6(k^2/6-x^2)}=\sqrt{k^2}=|k|=k\) para \(k\ge0\). Ao quadrar sem essa restrição aparece o nível espúrio \(k=-1\).

O manuscrito também testa \(k = -1\), que dá a mesma parábola de \(k = 1\). [Nota da transcrição: como \(f\) é uma raiz quadrada, \(f \ge 0\); só os níveis \(k \ge 0\) existem, e \(k = -1\) não é curva de nível.] Em geral, \(y = \dfrac{k^2 - a x^2}{b}\), \(k \ge 0\).

**Resposta:** \(y=k^2/6-x^2\), \(k\ge0\). Para os parâmetros originais com \(b\ne0\), \(y=(k^2-ax^2)/b\).

Palavras: curvas de nível raiz quadrada sqrt(ax^2+by) família de parábolas k >= 0 esboço

## c2-pvv-1b-derivada-implicita | exercicio | Questão 1b: dy/dx para (y + b/x³)(x − a) = y² (derivação implícita)
Páginas: 2-3
Enunciado:
b) Se \(\left(y + \frac{b}{x^3}\right)(x - a) = y^2\), determine \(\frac{dy}{dx}\). (1,0 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Passe tudo para \(F(x,y)=0\) e derive ao longo de uma solução \(y=y(x)\) pela regra da cadeia.

**Passo 1 —** Com \(a=b=6\) e \(x\ne0\), distribua: \(F=xy-6y+6x^{-2}-36x^{-3}-y^2\). Os expoentes vêm de \(x/x^3=x^{-2}\) e \(1/x^3=x^{-3}\).

**Passo 2 —** Mantendo \(y\) fixo, \(F_x=y+6(-2)x^{-3}-36(-3)x^{-4}=y-12/x^3+108/x^4\). Mantendo \(x\) fixo, \(F_y=x-6-2y\). A regra da cadeia dá \(0=F_x+F_y y'\).

**Passo 3 —** Distribua \(y'\) na equação anterior e isole-o dividindo por \(x-6-2y\), onde esse fator é diferente de zero.

**Verificação:** Na forma sem expandir, a regra do produto dá \((y'-18x^{-4})(x-6)+(y+6x^{-3})=2yy'\). O termo livre fica \(y+6x^{-3}-18x^{-3}+108x^{-4}\), o mesmo numerador obtido pelas parciais.

[Nota da transcrição: a derivada de \(6x^{-2}\) é \(-12x^{-3}\) e a de \(-36x^{-3}\) é \(+108x^{-4}\). O correto, conferido numericamente, é]

**Resposta:** \(\displaystyle y'=-\frac{y-12/x^3+108/x^4}{x-6-2y}\), onde \(x\ne0\) e \(F_y\ne0\).

Palavras: derivação implícita dy/dx = -F_x/F_y função implícita (y + b/x^3)(x - a) = y^2 regra da potência x^-2 x^-3

## c2-pvv-1c-taxa-tangente-circulo | exercicio | Questão 1c: taxa de crescimento de f = a(x² + y²)² na direção tangente à circunferência centrada na origem (0)
Páginas: 3-5
Enunciado:
c) Considere a função \(z = f(x,y) = a(x^2+y^2)^2\). Determine a taxa de crescimento da função no ponto \(P = (a, b)\) na direção tangente à circunferência que passa pelo ponto \(P\) e centralizada na origem de coordenadas. (1,0 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule o produto escalar do gradiente pelo vetor tangente unitário.

**Passo 1 —** Para \(a=b=6\), expanda \(f=6x^4+12x^2y^2+6y^4\). Pela regra da potência, \(f_x=24x^3+24xy^2\) e \(f_y=24x^2y+24y^3\). Em \((6,6)\), cada parcela é \(24\cdot216=5184\), de modo que \(\nabla f=(10368,10368)\).

**Passo 2 —** A direção tangente deve ser ortogonal ao raio \((6,6)\). Pegue \((-6,6)\) e divida pela norma \(\sqrt{36+36}=\sqrt{72}\).

**Passo 3 —** Multiplique: \(D_{\mathbf u}f=10368(-6/\sqrt{72})+10368(6/\sqrt{72})=0\). Inverter o sentido da tangente mantém a taxa igual a zero.

**Verificação:** Na própria circunferência, \(x^2+y^2=72\) é constante, logo \(f=6\cdot72^2\) também é constante.

O manuscrito obtém \(\nabla f = (10348, 10348)\). [Nota da transcrição: \(24\cdot216 = 5184\), não 5164; o certo é \(\nabla f(6,6) = (10368, 10368)\). O resultado final não muda.]

**Resposta:** A taxa de crescimento na direção tangente vale \(0\), para qualquer \((a,b)\) que determine uma circunferência de raio positivo.

Palavras: derivada direcional gradiente direção tangente circunferência centrada na origem vetor tangente (-b, a) ortogonal ao raio função radial taxa de crescimento zero

## c2-pvv-1d-derivada-direcional | exercicio | Questão 1d: taxa de variação de f = sen(x − y) + z ln(z²) em (2bπ, 0, a) na direção (3, 4, 0) (−1/5)
Páginas: 5-6
Enunciado:
d) Determine a taxa de variação da função \(f(x,y,z) = \operatorname{sen}(x - y) + z\ln(z^2)\) no ponto \((2b\pi, 0, a)\) na direção \((3,4,0)\). (1,0 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — A derivada direcional é a projeção do gradiente sobre a direção, depois de normalizá-la.

**Passo 1 —** Pela cadeia, \(f_x=\cos(x-y)\) e \(f_y=-\cos(x-y)\). Pela regra do produto, \(f_z=\ln(z^2)+z(2z/z^2)=\ln(z^2)+2\), para \(z\ne0\).

**Passo 2 —** Em \((12\pi,0,6)\), use \(\cos(12\pi)=1\) e \(6^2=36\): o gradiente é \((1,-1,2+\ln36)\).

**Passo 3 —** A norma de \((3,4,0)\) é \(\sqrt{9+16}=5\). Assim \(D_{\mathbf u}f=1(3/5)-1(4/5)+(2+\ln36)0=-1/5\).

**Verificação:** Ao caminhar com \(z\) fixo, a fase \(x-y\) muda à taxa \(3/5-4/5=-1/5\). Como o cosseno da fase inicial vale \(1\), a taxa tem esse mesmo sinal e módulo. Sem normalizar, o resultado ficaria cinco vezes maior.

**Resposta:** \(\displaystyle D_{\mathbf u}f(12\pi,0,6)=-\frac15\).

Palavras: derivada direcional taxa de variação gradiente em três variáveis vetor unitário (3,4,0)/5 sen(x-y) + z ln(z^2) -1/5

## c2-pvv-2a1-dominio | exercicio | Questão 2 A a1: domínio de w = 1/√(4b − a(x² + y²)) (cilindro x² + y² < 4)
Páginas: 7
Enunciado:
QUESTÃO 2 (2,5 pontos). A) Seja a função \(w = f(x,y,z) = \dfrac{1}{\sqrt{4b - a(x^2+y^2)}}\). a1) Determine e esboce o domínio da função \(f\). (1,5 p) a2) Determine a imagem da função \(f\). (1,0) B) Calcular o limite da função \(z = f(x,y) = \dfrac{ax^2}{axy + by^2}\) no ponto (0,0); a função é contínua em (1,1)? (1,0 p). Escolha uma questão entre a2) e B).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Exija que o radicando seja estritamente positivo porque a raiz está no denominador.

**Passo 1 —** Substitua \(a=b=6\). O denominador \(\sqrt{24-6(x^2+y^2)}\) é real e diferente de zero exatamente quando \(24-6(x^2+y^2)>0\).

**Passo 2 —** Passe o termo negativo para o outro lado e divida por \(6>0\): \(6(x^2+y^2)<24\) equivale a \(x^2+y^2<4\).

**Passo 3 —** No plano \(xy\), esboce o disco de raio \(2\) com a borda tracejada. Como \(z\) está livre, repita esse disco em toda altura para obter um cilindro infinito.

**Verificação:** Em \((0,0,z)\), o radicando vale \(24\). Em \((2,0,z)\) vale zero, e em \((3,0,z)\) vale \(-30\). Isso distingue interior, borda e exterior.

**Resposta:** \(D(f)=\{(x,y,z)\in\mathbb R^3:x^2+y^2<4\}\).

Palavras: domínio de função de três variáveis raiz no denominador disco aberto raio 2 cilindro infinito em torno do eixo z

## c2-pvv-2a2-imagem | exercicio | Questão 2 A a2: imagem de w = 1/√(24 − 6x² − 6y²) ([1/√24, ∞))
Páginas: 8
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escreva a função em termos de \(s=x^2+y^2\) e examine como o denominador varia no domínio.

**Passo 1 —** Como \(0\le s<4\), o radicando \(24-6s\) varia em \((0,24]\). Consequentemente, \(0<\sqrt{24-6s}\le\sqrt{24}\).

**Passo 2 —** Ao tomar o recíproco, a ordem se inverte. Em \(s=0\), o denominador é máximo e \(f=1/\sqrt{24}\). Quando \(s\to4^{-}\), o denominador é positivo e tende a zero, então \(f\to+\infty\). Pela continuidade, todos os valores intermediários são atingidos.

**Verificação:** Para qualquer \(w\ge 1/\sqrt{24}\), resolva \(w=1/\sqrt{24-6s}\): \(s=(24-w^{-2})/6\in[0,4)\), atingido em \(x=\sqrt{s},y=0\).

[Nota da transcrição: o manuscrito escreve "analisando em \(x^2 + y^2 = 2\)", mas faz a conta com \(x^2 + y^2 = 4\) (raio 2), que é o correto.]

**Resposta:** \(\operatorname{Im}(f)=[1/\sqrt{24},+\infty)\).

Palavras: imagem de função de várias variáveis 1/sqrt(24 - 6(x^2+y^2)) valor mínimo no centro tende ao infinito na borda [1/sqrt 24, infinito)

## c2-pvv-2b-limite-continuidade | exercicio | Questão 2 B: limite de ax²/(axy + by²) em (0, 0) (não existe) e continuidade em (1, 1)
Páginas: 8-10
Enunciado:
B) Calcular o limite da função \(z = f(x,y) = \dfrac{ax^2}{axy + by^2}\) no ponto (0,0); a função é contínua em (1,1)?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use coordenadas polares para comparar direções na origem e a continuidade de um quociente no ponto \((1,1)\).

**Passo 1 —** Com \(a=b=6\), substitua \(x=r\cos\theta\), \(y=r\sin\theta\). O numerador vira \(6r^2\cos^2\theta\), e o denominador vira \(6r^2(\cos\theta\sin\theta+\sin^2\theta)\). Para \(r>0\) e denominador não nulo, cancele \(6r^2\).

**Passo 2 —** Em \(\theta=\pi/2\), o quociente vale \(0/1=0\). Em \(\theta=\pi/4\), vale \((1/2)/(1/2+1/2)=1/2\). Esses resultados distintos em caminhos do domínio impedem um limite comum.

**Passo 3 —** Em \((1,1)\), o denominador vale \(6\cdot1\cdot1+6\cdot1^2=12\ne0\). O quociente de polinômios é contínuo aí e seu limite vale \(6/12=1/2\).

**Verificação:** As duas direções correspondem às retas \(x=0\) e \(y=x\). Substituindo \(y=r\ne0\) na primeira e \(x=y=r\ne0\) na segunda, obtêm-se diretamente \(0\) e \(1/2\).

[Nota da transcrição: o manuscrito escreve \(f(1,1) = \frac{6}{12} = \frac34\); o certo é \(\frac12\).] Como o limite existe e \(f(1,1) = \lim_{(x,y)\to(1,1)}f\), a função é contínua em \((1,1)\).

**Resposta:** O limite na origem não existe. Em \((1,1)\), \(f\) é contínua com valor \(1/2\).

Palavras: limite em duas variáveis não existe coordenadas polares depende de theta caminhos diferentes 0/0 continuidade em (1,1) quociente de polinômios

## c2-pvv-3a-plano-tangente | exercicio | Questão 3 A: plano tangente a z = ayx² − bxy² + x em P = (0, b, z₀) (215x + z = 0)
Páginas: 10-11
Enunciado:
QUESTÃO 3 (2,5 pontos). A) Determine a equação do plano tangente à superfície \(S\) definida por \(z = f(x,y) = ayx^2 - bxy^2 + x\), no ponto \(P = (0, b, z_0)\in S\). (1,0 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a altura do ponto e use as duas derivadas parciais como inclinações do plano tangente ao gráfico.

**Passo 1 —** Com \(a=b=6\), \(f=6yx^2-6xy^2+x\). Então \(z_0=f(0,6)=0\).

**Passo 2 —** Derivando em \(x\) com \(y\) fixo, \(f_x=12xy-6y^2+1\), e \(f_x(0,6)=0-6\cdot36+1=-215\). Em \(y\) com \(x\) fixo, \(f_y=6x^2-12xy\), e \(f_y(0,6)=0\).

**Passo 3 —** Na equação \(z=z_0+f_x(x-x_0)+f_y(y-y_0)\), substitua para obter \(z=0-215(x-0)+0(y-6)=-215x\).

**Verificação:** O plano contém \((0,6,0)\). Na seção \(y=6\), a superfície dá \(f(x,6)=36x^2-215x\); a derivada na origem, \(-215\), coincide com a inclinação do plano.

**Resposta:** \(215x+z=0\).

Palavras: plano tangente à superfície z = f(x,y) derivadas parciais no ponto f_x (x - x0) + f_y (y - y0) - (z - z0) = 0 215x + z = 0

## c2-pvv-3b-erro-volume-cone | exercicio | Questão 3 B: erro percentual no volume de uma pirâmide cônica (R = a, h = b, dh = 0,04, dR = −0,02, π = 3)
Páginas: 11-12
Enunciado:
B) Se deseja construir uma grande pirâmide cônica, base circular de raio \(R = a\) m e altura \(h = b\) m. Se na construção a altura tivesse um erro de 0,04 m, e o raio tivesse um erro de −0,02 m, qual seria o erro no volume total da pirâmide em porcentagem? Utilize o conceito de diferencial exata e considere \(\pi = 3\). (1,5 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Aproxime a variação pelo diferencial do volume, associando cada erro à derivada na mesma variável.

**Passo 1 —** Use \(V=\pi r^2h/3\); com \(\pi=3\), \(V=r^2h\). No ponto nominal \((r,h)=(6,6)\), \(V=216\,\mathrm{m}^3\).

**Passo 2 —** As parciais são \(2rh\) e \(r^2\); no ponto dão \(72\) e \(36\). Substitua \(dr=-0{,}02\) e \(dh=0{,}04\) em \(dV=2rh\,dr+r^2\,dh\): \(dV=-1{,}44+1{,}44=0\,\mathrm{m}^3\).

**Passo 3 —** Divida pelo volume nominal e multiplique por \(100\): \((0/216)100=0\%\).

**Verificação:** Dividindo simbolicamente, \(dV/V=2\,dr/r+dh/h=(-0{,}04+0{,}04)/6=0\). A compensação é de primeira ordem; o volume calculado com as medidas perturbadas é \(5{,}98^2\cdot6{,}04=215{,}992816\,\mathrm{m}^3\).

[Nota da transcrição: os erros foram trocados. O erro de 0,04 é da altura e deve multiplicar \(\frac{\partial V}{\partial h} = 36\); o de −0,02 é do raio e multiplica \(\frac{\partial V}{\partial r} = 72\). Além disso, o erro percentual é \(\frac{dV}{V}\cdot100\), e não \(\frac{dV}{100}\).]

**Resposta:** O erro percentual estimado pelo diferencial é \(0\%\).

Palavras: diferencial total erro percentual volume do cone pirâmide cônica dV = 2rh dr + r^2 dh erro relativo dV/V = 2 dr/r + dh/h pi = 3

## c2-pvv-4-extremos-sela | exercicio | Questão 4: extremos e pontos de sela de f = ay³ + bx² − by² − 2x (sela em (1/6, 0), mínimo em (1/6, 2/3))
Páginas: 12-14
Enunciado:
QUESTÃO 4 (2,0 pontos). Determinar os pontos de mínimo e máximo local ou pontos de sela da função \(z = f(x,y) = ay^3 + bx^2 - by^2 - 2x\). Se houver ponto de sela, demonstre também pela definição que tal ponto é ponto de mínimo local e máximo local. Sugestão: escolha uma vizinhança ao longo dos eixos cartesianos. Utilize um programa para desenhar a superfície e as duas curvas em que tal ponto de sela é mínimo e máximo.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Encontre os pontos críticos pelo gradiente e classifique-os pela Hessiana. Na sela, compare as restrições a duas retas que passam pelo ponto.

**Passo 1 —** Para \(f=6y^3+6x^2-6y^2-2x\), temos \(f_x=12x-2\) e \(f_y=18y^2-12y=6y(3y-2)\). Igualando a zero: \(x=1/6\), e \(y=0\) ou \(y=2/3\).

**Passo 2 —** As segundas derivadas são \(f_{xx}=12\), \(f_{xy}=0\) e \(f_{yy}=36y-12\). Logo \(\Delta=12(36y-12)-0^2\). Em \(y=0\), \(\Delta=-144<0\): sela. Em \(y=2/3\), \(\Delta=144>0\) e \(f_{xx}=12>0\): mínimo local.

**Passo 3 —** Complete o quadrado: \(f(x,0)-f(1/6,0)=6(x-1/6)^2>0\) para \(x\ne1/6\). Na outra reta, \(f(1/6,y)-f(1/6,0)=6y^2(y-1)<0\) para \(0<|y|<1/2\). São mínimo e máximo das restrições, respectivamente.

**Verificação:** As duas retas dão valores acima e abaixo de \(f(1/6,0)=-1/6\) arbitrariamente perto do ponto. A segunda altura é \(6(2/3)^3-6(2/3)^2-1/6=16/9-8/3-1/6=-19/18\).

**Resposta:** Sela em \((1/6,0)\) e mínimo local em \((1/6,2/3)\). Não há máximo local da função de duas variáveis.

Palavras: máximos e mínimos locais ponto de sela pontos críticos gradiente igual a zero teste da segunda derivada hessiano determinante Delta f_xx f_yy f_xy mínimo numa direção máximo na outra

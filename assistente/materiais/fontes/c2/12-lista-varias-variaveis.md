---
id: c2-lista-varias-variaveis
titulo: Cálculo II · Exercícios resolvidos de funções de várias variáveis: superfícies de nível, derivadas parciais, diferenciabilidade, gradiente, derivada direcional, diferencial, derivada implícita e plano tangente
disciplina: Cálculo II
assunto: superfícies de nível, elipsoide, hiperboloide, cone, derivadas parciais, derivadas mistas, diferenciabilidade, gradiente, derivada direcional, direção de maior crescimento, diferencial total, derivada implícita, plano tangente
origem: Anotações "Notes_260305" de 13 páginas (exercícios 2.8, 3.2, 3.6, 3.7, 3.11, 3.14, 3.17, 3.18, 3.23, 3.28 e 7.4 de uma lista; as páginas 12 e 13 estão em branco)
selo: anotações resolvidas, transcrição não revisada
---

## c2-lvv-2-8-superficies-nivel | exercicio | Ex. 2.8: superfícies de nível de x² + y² + z², 4x² + (2/9)y² + 6z² e x² + z² − y²
Páginas: 1-4
Enunciado:
Exercício 2.8 (superfícies de nível). Descreva as superfícies de nível \(f(x,y,z) = k\) de: 1. \(f = x^2 + y^2 + z^2\); 2. \(f = 4x^2 + \frac29y^2 + 6z^2\); 3. \(f = x^2 + z^2 - y^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Iguale cada função a \(k\) e resolva os casos positivo, zero e negativo antes de dividir por \(k\).

**Passo 1 —** Para \(x^2+y^2+z^2=k\), a distância à origem é \(\sqrt{k}\) se \(k>0\); em \(k=0\) sobra a origem, e \(k<0\) é impossível.

**Passo 2 —** Em \(4x^2+\frac29y^2+6z^2=k>0\), divida por \(k\): \(\frac{x^2}{k/4}+\frac{y^2}{9k/2}+\frac{z^2}{k/6}=1\). As raízes dos denominadores são os semieixos. Em \(k=0\) sobra a origem e em \(k<0\) não há pontos.

**Passo 3 —** Na terceira, \(x^2+z^2=y^2+k\). Se \(k>0\), existe seção circular em todo \(y\). Se \(k=0\), a seção tem raio \(|y|\) e forma um cone. Se \(k<0\), só existe seção quando \(|y|\ge\sqrt{-k}\).

**Verificação:** A seção \(y=0\) tem raio \(\sqrt{k}\) no primeiro caso do hiperboloide e fica vazia no caso \(k<0\), confirmando que as duas folhas ficam separadas.

**Resposta:** Primeira: esferas para \(k>0\); segunda: elipsoides para \(k>0\). Terceira: hiperboloide de uma folha, cone e hiperboloide de duas folhas, na ordem \(k>0,k=0,k<0\).

Palavras: superfícies de nível f(x,y,z) = k esfera elipsoide 4x^2 + 2/9 y^2 + 6z^2 semieixos origem sem solução hiperboloide de uma folha cone hiperboloide de duas folhas

## c2-lvv-3-2-derivadas-parciais | exercicio | Ex. 3.2: derivadas parciais e mistas de ln(4x² − y²) e de e^x y³
Páginas: 4-5
Enunciado:
Exercício 3.2. Calcule as derivadas parciais: 2. \(f(x,y) = \ln(4x^2 - y^2)\); 3. \(f(x,y) = e^xy^3\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Derive em uma variável por vez, mantendo a outra constante. Use a cadeia para o logaritmo e o quociente para as mistas.

**Passo 1 —** Para \(\ln q\), \(q=4x^2-y^2>0\), \(q_x=8x\) e \(q_y=-2y\), então \(f_x=8x/q\) e \(f_y=-2y/q\).

**Passo 2 —** Derivando \(8x/q\) em \(y\): \((0\cdot q-8x(-2y))/q^2=16xy/q^2\). Derivando \(-2y/q\) em \(x\): \((0\cdot q-(-2y)(8x))/q^2=16xy/q^2\).

**Passo 3 —** Para \(e^xy^3\), em \(x\) derive só \(e^x\), obtendo \(e^xy^3\); em \(y\) derive só \(y^3\), obtendo \(3e^xy^2\).

**Verificação:** As mistas calculadas coincidem, como prevê Schwarz porque as derivadas de segunda ordem são contínuas onde \(q>0\). Em \(y=0,x\ne0\) ambas dão zero.

**Resposta:** Para o logaritmo: \((f_x,f_y)=(8x/q,-2y/q)\), \(f_{xy}=f_{yx}=16xy/q^2\). Para o produto: \((e^xy^3,3e^xy^2)\).

Palavras: derivadas parciais ln(4x^2 - y^2) 8x/(4x^2 - y^2) -2y/(4x^2 - y^2) derivadas mistas 16xy/(4x^2-y^2)^2 Schwarz e^x y^3 regra da cadeia

## c2-lvv-3-6-diferenciabilidade | exercicio | Ex. 3.6: diferenciabilidade de f(x, y) = x²y + 2y + 1 pela definição (ε₁, ε₂ → 0)
Páginas: 5-6
Enunciado:
Exercício 3.6 (diferenciabilidade). 1. Mostre que \(f(x,y) = x^2y + 2y + 1\) é diferenciável.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a definição: separe \(\Delta f\) em uma parte linear e um resto que fica desprezível em relação ao deslocamento.

**Passo 1 —** Escreva \(h=\Delta x\), \(k=\Delta y\). As parciais são \(2xy\) e \(x^2+2\). Expanda \((x+h)^2(y+k)+2(y+k)+1-[x^2y+2y+1]\), dando \(2xyh+(x^2+2)k+2xhk+h^2y+h^2k\).

**Passo 2 —** O resto é \(h(hy+hk)+k(2xh)\). Para \((h,k)\to(0,0)\), os fatores \(\varepsilon_1=hy+hk\) e \(\varepsilon_2=2xh\) tendem a zero.

**Passo 3 —** Como \(|h|,|k|\le\sqrt{h^2+k^2}\), o módulo do resto dividido pela norma é no máximo \(|hy+hk|+|2xh|\to0\).

**Verificação:** A definição fica satisfeita em todo ponto; por outro caminho, as parciais são polinômios e, portanto, contínuas.

\(\displaystyle\lim_{(\Delta x,\Delta y)\to(0,0)}\varepsilon_1 = \lim(\Delta x\,y + \Delta x\Delta y) = 0\) e \(\displaystyle\lim_{(\Delta x,\Delta y)\to(0,0)}\varepsilon_2 = \lim 2x\Delta x = 0\). Como os dois limites são zero, \(f\) é diferenciável. [Nota da transcrição: no manuscrito as chaves sob os termos trocam os rótulos ε₁ e ε₂ em relação aos limites calculados; o resultado não muda.]

**Resposta:** \(f\) é diferenciável em \(\mathbb R^2\), com diferencial \(df=2xy\,dx+(x^2+2)\,dy\).

Palavras: diferenciabilidade definição Delta f = f_x Delta x + f_y Delta y + epsilon1 Delta x + epsilon2 Delta y epsilon tende a zero x^2 y + 2y + 1

## c2-lvv-3-7-gradiente | exercicio | Ex. 3.7: gradiente de f(x, y) = xy cos(x − y)
Páginas: 6
Enunciado:
Exercício 3.7 (gradiente). 1. \(f(x,y) = xy\cos(x - y)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a regra do produto em \(xy\cos(x-y)\) e acompanhe o sinal na derivação de \(x-y\).

**Passo 1 —** Em \(x\): \((xy)_x=y\) e \((\cos(x-y))_x=-\sin(x-y)\cdot1\). Logo \(f_x=y\cos(x-y)-xy\sin(x-y)\).

**Passo 2 —** Em \(y\): \((xy)_y=x\) e \((\cos(x-y))_y=-\sin(x-y)\cdot(-1)\). Logo \(f_y=x\cos(x-y)+xy\sin(x-y)\).

**Verificação:** Na diagonal \(x=y=t\), as componentes dão \((t,t)\). O produto com a velocidade \((1,1)\) dá \(2t\), a derivada de \(f(t,t)=t^2\).

\(\nabla f = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)\). [Nota da transcrição: o manuscrito escreve também uma componente \(\frac{\partial f}{\partial z}\), que não existe para uma função de duas variáveis.]

**Resposta:** \(\nabla f=(y\cos(x-y)-xy\sin(x-y),\ x\cos(x-y)+xy\sin(x-y))\).

Palavras: gradiente xy cos(x-y) regra do produto regra da cadeia y cos(x-y) - xy sen(x-y) x cos(x-y) + xy sen(x-y)

## c2-lvv-3-11-derivada-direcional | exercicio | Ex. 3.11: derivada direcional de z = xy + x³y + xy³ em (1, 1) na direção (3/5, −4/5): −1
Páginas: 6
Enunciado:
Exercício 3.11 (derivada direcional). \(z = xy + x^3y + xy^3\). 1. No ponto \(P(1,1)\), na direção \(u = \left(\frac35, -\frac45\right)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Combine o gradiente no ponto com a direção unitária via produto escalar.

**Passo 1 —** Derive \(xy+x^3y+xy^3\) em \(x\) e \(y\): \(\nabla f=(y+3x^2y+y^3,\ x+x^3+3xy^2)\). Em \((1,1)\), dá \((1+3+1,1+1+3)=(5,5)\).

**Passo 2 —** Como \((3/5)^2+(-4/5)^2=(9+16)/25=1\), use o próprio vetor. O produto dá \(5\cdot3/5+5(-4/5)=3-4=-1\).

**Verificação:** A linearização para um passo pequeno \(s\) usa deslocamentos \(3s/5,-4s/5\), e a mudança de primeira ordem é \(3s-4s=-s\), confirmando o sinal.

**Resposta:** \(D_{\mathbf u}f(1,1)=-1\).

Palavras: derivada direcional produto escalar gradiente vetor unitário (3/5, -4/5) xy + x^3 y + x y^3 resultado -1

## c2-lvv-3-14-direcional-3d | exercicio | Ex. 3.14: derivada direcional de x² + y² + z² em (1, 0, 1) na direção (3, 4, 0): 6/5
Páginas: 7
Enunciado:
Exercício 3.14. \(f(x,y,z) = x^2 + y^2 + z^2\) no ponto \(P(1,0,1)\), na direção \((3,4,0)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Normalize a direção antes de medir a taxa de mudança por unidade de comprimento.

**Passo 1 —** \(\nabla f=(2x,2y,2z)\), de modo que em \((1,0,1)\) vale \((2,0,2)\).

**Passo 2 —** O vetor \((3,4,0)\) tem norma \(5\), então \(\mathbf u=(3/5,4/5,0)\). Multiplicando, \(2(3/5)+0(4/5)+2\cdot0=6/5\).

**Verificação:** Na trajetória \((1+3s/5,4s/5,1)\), \(f=2+6s/5+s^2\); derivar em \(s=0\) produz o mesmo resultado.

[Nota da transcrição: \((3,4,0)\) não é unitário (\(\|(3,4,0)\| = 5\)). Com \(u = \left(\frac35, \frac45, 0\right)\), a derivada direcional é \(D_uf = \frac{6}{5}\); o valor 6 é \(\nabla f\cdot v\) com o vetor sem normalizar.]

**Resposta:** \(D_{\mathbf u}f(1,0,1)=6/5\).

Palavras: derivada direcional em três variáveis x^2+y^2+z^2 gradiente (2,0,2) normalizar o vetor (3,4,0) unitário (3/5,4/5,0) resultado 6/5

## c2-lvv-3-17-maximo-direcional | explicacao | Ex. 3.17: valor máximo da derivada direcional é ‖∇f‖ (θ = 0), com f = xy + cos(x + y)
Páginas: 7
Resolução:
Para \(f(x,y) = xy + \cos(x + y)\), o manuscrito registra a ideia: \(D_uf = \langle\nabla f, u\rangle = \|\nabla f\|\,\|u\|\cos\theta\), com \(\|u\| = 1\). O máximo ocorre quando \(\cos\theta = 1\), isto é, \(\theta = 0\): \(u\) tem a mesma direção e sentido do gradiente e \(D_uf_{\max} = \|\nabla f\|\).
[Figura: curvas de nível irregulares; num ponto de uma curva, o gradiente sai perpendicular à curva e um vetor \(u\) forma ângulo com ele.]
(Complemento: \(\nabla f = (y - \operatorname{sen}(x + y),\ x - \operatorname{sen}(x + y))\). O ponto pedido no enunciado não aparece no manuscrito.)

**Complemento (passo a passo)**

**Exemplo resolvido.** Em \((1,-1)\), \(x+y=0\) e \(\nabla f=(-1,1)\). A norma é \(\sqrt{1+1}=\sqrt2\). A direção unitária de maior crescimento é \((-1,1)/\sqrt2\), e o produto escalar com o gradiente dá \((1+1)/\sqrt2=\sqrt2\).

Palavras: derivada direcional máxima norma do gradiente cos theta = 1 theta = 0 gradiente perpendicular às curvas de nível xy + cos(x+y)

## c2-lvv-3-18-direcoes-crescimento | exercicio | Ex. 3.18: direções de maior crescimento, maior decrescimento e variação nula de √(6 − x² − y²) em (1, 1)
Páginas: 8-10
Enunciado:
Exercício 3.18. Encontre a direção na qual a função \(f(x,y) = \sqrt{6 - x^2 - y^2}\): 1. cresce mais rapidamente no ponto \((1,1)\); 2. decresce mais rapidamente no ponto \((1,1)\); 3. tem variação nula no ponto \((1,1)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a regra da cadeia para obter o gradiente e compare direções unitárias com ele.

**Passo 1 —** Com \(q=6-x^2-y^2>0\), \(\nabla f=\frac1{2\sqrt q}(-2x,-2y)=(-x,-y)/\sqrt q\). Em \((1,1)\), \(q=4\), logo \(\nabla f=(-1/2,-1/2)\) e sua norma é \(1/\sqrt2\).

**Passo 2 —** Pela fórmula \(D_{\mathbf u}f=\|\nabla f\|\cos\theta\), o máximo ocorre em \(\theta=0\). Dividir o gradiente pela norma dá \((-1,-1)/\sqrt2\); a direção oposta dá o mínimo.

**Passo 3 —** Para taxa zero, imponha \((-1/2,-1/2)\cdot(u_1,u_2)=0\), isto é, \(u_2=-u_1\). Normalizar dá \(\pm(1,-1)/\sqrt2\).

**Verificação:** Os produtos escalares das duas primeiras direções dão \(1/\sqrt2\) e \(-1/\sqrt2\); na última o cancelamento é exato.

**Resposta:** Cresce mais em \((-1,-1)/\sqrt2\), decresce mais em \((1,1)/\sqrt2\) e tem variação nula em \(\pm(1,-1)/\sqrt2\).

Palavras: direção de maior crescimento gradiente sqrt(6-x^2-y^2) (-1/2,-1/2) maior decrescimento menos gradiente variação nula perpendicular (1,-1)/sqrt2

## c2-lvv-3-23-diferencial | exercicio | Ex. 3.23: diferencial total de f(x, y) = x² + xy + y²
Páginas: 10
Enunciado:
Exercício 3.23. 1. Calcule a diferencial de \(f(x,y) = x^2 + xy + y^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Derive separadamente em cada variável para obter os coeficientes da parte linear.

**Passo 1 —** Fixando \(y\), \(f_x=2x+y\). Fixando \(x\), \(f_y=x+2y\).

**Passo 2 —** Multiplique \(f_x\) por \(dx\) e \(f_y\) por \(dy\) e some os termos.

**Verificação:** Ao expandir \(f(x+h,y+k)-f(x,y)\), a parte linear é \((2x+y)h+(x+2y)k\), e sobram \(h^2+hk+k^2\), todos de segunda ordem.

**Resposta:** \(df=(2x+y)\,dx+(x+2y)\,dy\).

Palavras: diferencial total df = f_x dx + f_y dy x^2 + xy + y^2 (2x+y)dx + (x+2y)dy

## c2-lvv-3-28-derivada-implicita | exercicio | Ex. 3.28: derivada implícita dy/dx de x ln y + xy = 3y
Páginas: 10
Enunciado:
Exercício 3.28 (derivada implícita). 1. \(x\ln y + xy = 3y\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escreva \(F(x,y)=0\) para aplicar a regra da cadeia à curva, lembrando que \(\ln y\) exige \(y>0\).

**Passo 1 —** Ponha \(F=x\ln y+xy-3y\). Com \(y\) fixo, \(F_x=\ln y+y\). Com \(x\) fixo, \(F_y=x/y+x-3\).

**Passo 2 —** A regra da cadeia dá \(F_x+F_y y'=0\). Isole \(y'\) onde \(F_y\ne0\) e, se quiser, multiplique numerador e denominador por \(y\).

**Verificação:** O ponto \((3,1)\) satisfaz a equação; nele \(F_x=1\), \(F_y=3\) e \(y'=-1/3\). A equação diferenciada diretamente dá \(1+3y'=0\) nesse ponto.

**Resposta:** \(\displaystyle y'=-\frac{\ln y+y}{x/y+x-3}\) quando \(y>0\) e \(x/y+x-3\ne0\).

Palavras: derivada implícita dy/dx = -F_x/F_y x ln y + xy = 3y ln y + y x/y + x - 3

## c2-lvv-7-4-plano-tangente | exercicio | Ex. 7.4: plano tangente a z = 1 − x² − y² no ponto (0, 0, 1): z = 1
Páginas: 11
Enunciado:
Exercício 7.4 (equação do plano tangente). A) \(z = f(x,y) = 1 - x^2 - y^2\), no ponto \(P(0,0,1)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use o gráfico \(z=f(x,y)\) para montar a linearização no ponto prescrito.

**Passo 1 —** \(f(0,0)=1\), então o ponto pertence ao gráfico. Derivando, \(f_x=-2x\), \(f_y=-2y\); as duas inclinações valem zero em \((0,0)\).

**Passo 2 —** Substitua em \(z=f(0,0)+f_x(0,0)(x-0)+f_y(0,0)(y-0)\): \(z=1+0+0\).

**Verificação:** O gráfico fica abaixo ou sobre o plano porque \(f-1=-x^2-y^2\le0\), com igualdade no ponto de tangência.

**Resposta:** O plano tangente horizontal é \(z=1\).

Palavras: plano tangente z = 1 - x^2 - y^2 ponto (0,0,1) f_x = f_y = 0 plano horizontal z = 1 vértice do paraboloide

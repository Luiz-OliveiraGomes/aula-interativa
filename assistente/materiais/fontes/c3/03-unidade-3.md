---
id: c3-unidade-3
titulo: Cálculo III · Unidade 3: anotações de aula (superfícies parametrizadas, integrais de superfície, fluxo)
disciplina: Cálculo III
assunto: superfícies parametrizadas, área de superfície, integrais de superfície, fluxo, teoremas de Gauss e Stokes
origem: Anotações de aula de Cálculo III, Unidade 3 (arquivo "3 unidade", 9 páginas)
selo: anotações de aula, transcrição não revisada
---

Transcrição fiel das anotações manuscritas. Observações entre colchetes que começam com "Nota da transcrição" não estão no original.

## c3-u3-cilindro-parametrizacao | explicacao | Superfície parametrizada: o cilindro φ(θ, z) = (R cos θ, R sen θ, z)
Páginas: 1
Resolução:
Exemplo: \(\varphi(\theta, z) = (R\cos\theta,\ R\operatorname{sen}\theta,\ z)\), \(0\le z\le H\), \(0\le\theta\le 2\pi\).
[Desenho: no plano \((\theta, z)\), retas verticais \(\theta = \theta_0\) (azuis) e horizontais \(z = z_0\) (vermelhas); a reta \(z = z_0\) é levada numa circunferência do cilindro, no plano \(z = z_0\).]
\(\varphi(\theta, z_0) = (R\cos\theta,\ R\operatorname{sen}\theta,\ z_0)\): \(x = R\cos\theta\), \(y = R\operatorname{sen}\theta\), \(z = z_0\), ou seja, a circunferência \(x^2+y^2 = R^2\) na altura \(z_0\).
\(\varphi(\theta_0, z) = (R\cos\theta_0,\ R\operatorname{sen}\theta_0,\ z)\): \(x_0 = R\cos\theta_0\), \(y_0 = R\operatorname{sen}\theta_0\), \(z = z\), ou seja, uma reta vertical (geratriz) do cilindro.
Palavras: superfície parametrizada cilindro R cos theta R sen theta z curvas coordenadas theta constante z constante x^2+y^2=R^2

## c3-u3-elemento-area | explicacao | Superfície parametrizada σ(u, v) e elemento de área dA = ‖σu × σv‖ du dv
Páginas: 1
Resolução:
[Desenho: região \(D\) no plano \((u,v)\) levada por \(\sigma\) numa superfície no espaço.]
\(\sigma(u,v) = (x(u,v),\ y(u,v),\ z(u,v))\).
Fixando \(v = v_0\): \(\sigma(u, v_0) = (x(u,v_0),\ y(u,v_0),\ z(u,v_0))\) é uma curva na superfície.
\(\sigma_u = (x_u, y_u, z_u)\), \(x_u = \dfrac{\partial x}{\partial u}\); \(\sigma_v = (x_v, y_v, z_v)\), \(x_v = \dfrac{\partial x}{\partial v}\).
\[dA = \|d\sigma_u\times d\sigma_v\| = \left\|\frac{\partial\sigma}{\partial u}du\times\frac{\partial\sigma}{\partial v}dv\right\| \Rightarrow dA = du\,dv\left\|\frac{\partial\sigma}{\partial u}\times\frac{\partial\sigma}{\partial v}\right\|\]
\(dS\approx dA = du\,dv\,\left\|\sigma_u\times\sigma_v\right\|\)
\[A = \iint dA = \iint du\,dv\left\|\frac{\partial\sigma}{\partial u}\times\frac{\partial\sigma}{\partial v}\right\|\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(\sigma(u,v)=(u,v,2u)\) em \([0,1]^2\), \(\sigma_u=(1,0,2)\) e \(\sigma_v=(0,1,0)\). O produto vetorial \((-2,0,1)\) tem norma \(\sqrt5\). Logo \(dS=\sqrt5\,du\,dv\) e a área do trecho é \(\sqrt5\).

Palavras: elemento de área de superfície dS produto vetorial sigma_u x sigma_v norma área de superfície parametrização u v

## c3-u3-area-cilindro | exercicio | Área lateral do cilindro de raio R e altura H pela parametrização
Páginas: 2
Enunciado:
Calcular a área do cilindro \(\varphi(\theta, z) = (R\cos\theta,\ R\operatorname{sen}\theta,\ z)\), \(0\le\theta\le 2\pi\), \(0\le z\le H\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Parametrize a lateral pelo ângulo e pela altura e calcule a norma do produto vetorial.

**Passo 1 — Desenvolvimento da transcrição**

[Desenho: o retângulo \([0,2\pi]\times[0,H]\) no plano \((\theta,z)\) e o cilindro de raio \(R\) com um elemento \(dA\).]
\(dA = dz\,d\theta\left\|\dfrac{\partial\varphi}{\partial z}\times\dfrac{\partial\varphi}{\partial\theta}\right\|\), \(\dfrac{\partial\varphi}{\partial z} = (0,0,1)\), \(\dfrac{\partial\varphi}{\partial\theta} = (-R\operatorname{sen}\theta,\ R\cos\theta,\ 0)\).
\[\varphi_z\times\varphi_\theta = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 0 & 0 & 1\\ -R\operatorname{sen}\theta & R\cos\theta & 0\end{vmatrix} = \hat\imath(-R\cos\theta) - \hat\jmath(R\operatorname{sen}\theta) + \hat k(0) = (-R\cos\theta,\ -R\operatorname{sen}\theta,\ 0)\]
\(\|\varphi_z\times\varphi_\theta\| = R\), \(dA = R\,dz\,d\theta\).
\[A = \iint dA = \int_0^H\int_0^{2\pi}R\,d\theta\,dz = R\int_0^H\theta\Big|_0^{2\pi}dz = R\cdot2\pi\cdot H = 2\pi RH\]

**Passo 2 —** \(\varphi_\theta=(-R\sin\theta,R\cos\theta,0)\), \(\varphi_z=(0,0,1)\). O produto \((R\cos\theta,R\sin\theta,0)\) tem norma \(R\), constante. Integre em uma volta e na altura \(H\).

**Verificação:** Desenrolar a lateral dá um retângulo de largura \(2\pi R\) e altura \(H\), com a mesma área.

**Resposta:** \(A=2\pi RH\).

Palavras: área lateral cilindro 2 pi R H parametrização produto vetorial norma R elemento de área R dz dtheta

## c3-u3-densidade-superficial | explicacao | Massa e carga numa superfície: densidade superficial
Páginas: 2
Resolução:
Parametrização cartesiana. [Desenho: uma superfície condutora com cargas \(+\) distribuídas; \(\sigma(u,v)\) é a densidade.]
\(M_{(\text{sup})} = \iint du\,dv\,\sigma(u,v)\), com \(\sigma\) a densidade superficial de massa.
\[\sigma(u,v) = \frac{dQ}{dA} \Rightarrow dA\,\sigma(u,v) = dQ \Rightarrow \iint dA\,\sigma(u,v) = \iint dQ \Rightarrow Q_{T(\text{sup})} = \iint_{D(\sigma)}\sigma(u,v)\,dA\]
(\(\sigma\): densidade superficial de carga elétrica), com \(D(\sigma) = \{u_0\le u\le u_1,\ v_0\le v\le v_1\}\).

**Complemento (passo a passo)**

**Exemplo resolvido.** Em uma placa no plano \(z=0\) com \(0\le x,y\le1\) e densidade de massa \(1+x\), \(dS=dx\,dy\). A integral é \(\int_0^1\int_0^1(1+x)\,dy\,dx=[x+x^2/2]_0^1=3/2\). A densidade média \(3/2\) multiplicada pela área \(1\) confirma.

Palavras: densidade superficial massa de superfície carga total superfície condutora sigma dQ/dA integral de superfície

## c3-u3-paraboloide-eliptico | exercicio | Elemento de área no paraboloide elíptico z = x² + y²/4 e fórmula para gráficos z = f(x, y)
Páginas: 2
Enunciado:
Exemplo clássico: paraboloide elíptico (\(z = x^2 + \frac{y^2}{4}\)); determine o elemento de área em \(S\) (\(dA\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escreva a superfície como gráfico e use o produto vetorial das tangentes coordenadas.

**Passo 1 — Desenvolvimento da transcrição**

\(\sigma(x,y) = (x,\ y,\ z(x,y)) = \left(x,\ y,\ x^2+\frac{y^2}{4}\right)\), \(dA = dx\,dy\left\|\dfrac{\partial\sigma}{\partial x}\times\dfrac{\partial\sigma}{\partial y}\right\|\).
\(\sigma_x = \dfrac{\partial\sigma}{\partial x} = (1, 0, 2x)\), \(\sigma_y = \left(0, 1, \dfrac{2y}{4}\right) = \left(0,1,\dfrac{y}{2}\right)\).
\[\sigma_x\times\sigma_y = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 1 & 0 & 2x\\ 0 & 1 & \frac{y}{2}\end{vmatrix} = \hat\imath(-2x) - \hat\jmath\left(\frac{y}{2}\right) + \hat k(1)\]
\[\|\sigma_x\times\sigma_y\| = \sqrt{4x^2 + \frac{y^2}{4} + 1},\qquad dA = dx\,dy\,\|\sigma_x\times\sigma_y\| = dx\,dy\sqrt{4x^2+\frac{y^2}{4}+1}\]
Obs.: para \(z = f(x,y)\): \(\sigma(x,y) = (x, y, f(x,y))\), \(\sigma_x = (1, 0, f_x)\), \(\sigma_y = (0, 1, f_y)\):
\[\sigma_x\times\sigma_y = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 1 & 0 & f_x\\ 0 & 1 & f_y\end{vmatrix} = \hat\imath(-f_x) - \hat\jmath(f_y) + \hat k(1) \Rightarrow \|\sigma_x\times\sigma_y\| = \sqrt{1+f_x^2+f_y^2}\]
\[dA = dx\,dy\sqrt{1+f_x^2+f_y^2}\]

**Passo 2 —** Para \(f=x^2+y^2/4\), \(f_x=2x\), \(f_y=y/2\). Então \((1,0,2x)\times(0,1,y/2)=(-2x,-y/2,1)\) e a norma é \(\sqrt{4x^2+y^2/4+1}\).

**Verificação:** No vértice \((0,0)\), o plano tangente é horizontal e o fator de área vale \(1\), como a fórmula prevê.

**Resposta:** \(dS=\sqrt{1+4x^2+y^2/4}\,dx\,dy\).

Palavras: paraboloide elíptico x^2 + y^2/4 elemento de área gráfico z=f(x,y) sqrt(1+fx^2+fy^2) parametrização cartesiana normal (-fx,-fy,1)

## c3-u3-integral-escalar-superficie | explicacao | Integral de um campo escalar numa superfície arbitrária
Páginas: 3
Resolução:
\[\iint_S f(x(u,v),\ y(u,v),\ z(u,v))\cdot\left\|\frac{\partial\varphi}{\partial u}\times\frac{\partial\varphi}{\partial v}\right\|du\,dv\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para integrar \(f=x\) no trecho \((u,v,u)\) com \(0\le u,v\le1\), substitua \(x=u\) e use o fator de área \(\|(1,0,1)\times(0,1,0)\|=\sqrt2\). A integral é \(\sqrt2\int_0^1 u\,du=\sqrt2/2\). Trocar a orientação deixa esse resultado inalterado.

Palavras: integral de superfície de campo escalar f dS parametrização norma do produto vetorial primeiro tipo

## c3-u3-fluxo | explicacao | Integral de superfície de campo vetorial (fluxo)
Páginas: 3
Resolução:
[Desenho: superfície \(S\) com o vetor posição \(\vec\varphi\), um elemento de área, o normal \(\hat n\) e o campo \(\vec F\).]
\(\varphi:\mathbb{R}^2\to S\subset\mathbb{R}^3\), \((u,v)\longmapsto\vec\varphi(x(u,v),\ y(u,v),\ z(u,v))\), \(dA = \|\varphi_u\times\varphi_v\|\,du\,dv\).
\(d\vec A = \hat n\,dA\) (elemento diferencial de área orientado).
\[\Phi_S^F = \iint_S\langle\vec F, \hat n\rangle\,dA,\qquad \hat n = \frac{\vec\varphi_u\times\vec\varphi_v}{\|\vec\varphi_u\times\vec\varphi_v\|}\] (vetor normal unitário à superfície \(S\)).
\[\Phi_S^F = \iint_S\left\langle\vec F, \frac{\vec\varphi_u\times\vec\varphi_v}{\|\vec\varphi_u\times\vec\varphi_v\|}\right\rangle\|\varphi_u\times\varphi_v\|\,du\,dv\]
(as normas se cancelam)
\[\Phi_S^F = \iint_S\langle\vec F, \vec\varphi_u\times\vec\varphi_v\rangle\,du\,dv\]

**Complemento (passo a passo)**

**Exemplo resolvido.** No quadrado \(z=2,\ 0\le x,y\le1\) orientado para cima, \(F=(x,y,z)\) tem produto \(F\cdot(0,0,1)=2\). A área é \(1\), então o fluxo vale \(2\). Para baixo, o produto muda de sinal e o fluxo vale \(-2\).

Palavras: fluxo integral de superfície campo vetorial F . n dS normal unitário phi_u x phi_v segundo tipo orientação

## c3-u3-fluxo-cubo | exercicio | Fluxo de F = (xy, xz, zx) nas faces z = 6 e y = 6 de um cubo de lado 6
Páginas: 3
Enunciado:
Ex.: calcular o fluxo de \(\vec F\) em \(S\) (considere o lado de fora de \(S\)), com \(\vec F = (xy,\ xz,\ zx)\). [Desenho: cubo \([0,6]^3\); \(S\) é a face de cima, \(z = 6\), com \(\hat n = \hat k\); \(S_1\) é a face \(y = 6\), com \(\hat n = (0,1,0)\).]
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Some as contribuições das faces usando a normal exterior de cada uma.

**Passo 1 — Desenvolvimento da transcrição**

\(\Phi_S^F = \iint\langle\vec F, \hat n\rangle\,dS\) (\(dS\): elemento diferencial de área).
Face \(S\): \(0\le x\le 6\), \(0\le y\le 6\), \(z = 6\).
\[\Phi_S^F = \iint_S\langle(xy,\ xz,\ zx), (0,0,1)\rangle\,dS = \iint_S(zx)\,dx\,dy = \int_0^6\int_0^6 6x\,dx\,dy = 6\int_0^6\frac{x^2}{2}\Big|_0^6dy = \frac{6}{2}\cdot36\cdot y\Big|_0^6 = 648\]
Face \(S_1\) (\(y = 6\), \(0\le x\le 6\), \(0\le z\le 6\)):
\[\Phi_{S_1}^F = \iint_{S_1}\langle\vec F, (0,1,0)\rangle\,dx\,dz = \iint_{S_1}\langle(xy,\ xz,\ zx), (0,1,0)\rangle\,dx\,dz = \int_0^6\int_0^6 xz\,dx\,dz = \int_0^6 18z\,dz = 324\]
\(\Phi_{S\cup S_1}^F = \Phi_S^F + \Phi_{S_1}^F = 648 + 324 = 972\).
[Nota da transcrição: o manuscrito para a face \(S\) em "\(\frac{6}{2}\cdot36\cdot y\big|_0^6\)" (\(= 648\)). Para \(S_1\) escreve \(\int_0^6\frac{x^2}{2}\big|_0^6dz = 18\cdot6 = 108\), esquecendo o fator \(z\): o correto é \(\int_0^6 18z\,dz = 324\). Também escreve "\(\Phi_S\cup\Phi_{S_1}\)"; os fluxos se somam.]

**Passo 2 —** Em \(z=6\), \(F\cdot(0,0,1)=6x\), e a integral dá \(\int_0^6 6x\,dx\int_0^6dy=108\cdot6=648\). Em \(y=6\), \(F\cdot(0,1,0)=xz\), e a integral dá \(18\cdot18=324\).

**Verificação:** A face superior tem área \(36\) e \(6x\) tem média \(18\); a outra tem média \(xz=9\). Os produtos confirmam \(648\) e \(324\).

**Resposta:** Fluxo total \(972\).

Palavras: fluxo cubo lado 6 face z=6 face y=6 normal exterior (xy, xz, zx) 648 324 soma dos fluxos

## c3-u3-fluxo-paraboloide | exercicio | Fluxo de F = (0, 0, −2z) através do paraboloide z = x² + y² (normal para fora)
Páginas: 4
Enunciado:
Fluxo do campo \(\vec F(x,y,z) = (0,0,-2z)\) através do paraboloide \(S: z = x^2+y^2\) (até \(z = 1\), projeção no disco unitário), com a normal apontando para fora.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Oriente o paraboloide para fora do sólido que fica acima dele e feche com \(z=1\) apenas na conferência.

**Passo 1 — Desenvolvimento da transcrição**

Interpretação física (quadro do material): o campo \(F = (0,0,-2z)\) aponta verticalmente para baixo (com intensidade proporcional a \(z\)); a normal \(\vec N_{\text{fora}} = (2x, 2y, -1)\) também aponta para baixo; como \(\langle F, \vec N_{\text{fora}}\rangle > 0\), o fluxo líquido sai da superfície (\(\Phi = \pi > 0\)).
\(z = f(x,y) = x^2+y^2\), \(f_x = 2x\), \(f_y = 2y\).
\(\varphi(x,y) = (x,\ y,\ z_{\text{sup}}) = (x,\ y,\ x^2+y^2)\), \(\varphi_x = (1,0,2x)\), \(\varphi_y = (0,1,2y)\).
\(dS = \|\varphi_x\times\varphi_y\|\,dx\,dy = \sqrt{1+f_x^2+f_y^2}\,dx\,dy = \sqrt{1+4x^2+4y^2}\,dx\,dy\).
\(\Phi_S^F = \iint_S\langle\vec F, \hat n\rangle\,dS = \iint\langle\vec F, \varphi_x\times\varphi_y\rangle\,dx\,dy\).
\[\varphi_x\times\varphi_y = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 1 & 0 & 2x\\ 0 & 1 & 2y\end{vmatrix} = \hat\imath(-2x) - \hat\jmath(2y) + \hat k(1) = (-2x,\ -2y,\ 1)\]
Esse vetor aponta para dentro; precisamos de um que aponte para fora: \(\therefore\ \varphi_y\times\varphi_x = (2x,\ 2y,\ -1)\).
\[\Phi_S^F = \iint\langle(0,0,-2z), (2x,2y,-1)\rangle\,dx\,dy = \iint(2z)\,dx\,dy,\quad z = x^2+y^2\ \text{(projeção!)}\]
\[= \int_0^{2\pi}\int_0^1 2(x^2+y^2)\,r\,dr\,d\theta = \int_0^{2\pi}\int_0^1 2r^3\,dr\,d\theta = \pi\]

**Passo 2 —** A normal de área voltada para fora tem componente \(z\) igual a \(-1\). Multiplicar por \(F_z=-2z\) dá \(2z=2r^2\); com o jacobiano, \(\int_0^{2\pi}\int_0^1 2r^3\,dr\,d\theta=2\pi/2\).

**Verificação:** O volume fechado é \(\int_0^{2\pi}\int_0^1(1-r^2)r\,dr\,d\theta=\pi/2\). A divergência é \(-2\); o fluxo fechado é \(-\pi\) e a tampa contribui \(-2\pi\). A diferença é \(+\pi\).

**Resposta:** Fluxo exterior pela lateral curva: \(\pi\).

Palavras: fluxo paraboloide x^2+y^2 campo (0,0,-2z) normal para fora (2x,2y,-1) projeção disco unitário coordenadas polares resultado pi

## c3-u3-campo-uniforme | explicacao | Fluxo de um campo vetorial uniforme através de um plano
Páginas: 4
Resolução:
Campo vetorial uniforme: \(\vec F = \text{cte}\), \(\hat n = \text{cte}\). [Desenho: plano \(S\) inclinado atravessado por vetores verticais paralelos; \(\theta\) é o ângulo entre \(\vec F\) e \(\hat n\).]
\[\Phi_S^F = \iint_S\langle\vec F, \hat n\rangle\,dS = \langle\vec F, \hat n\rangle\iint_S dS = \|\vec F\|\,\|\hat n\|\cos\theta\,A_{\text{plano}}\]
(\(\iint_S dS\) é a área do plano.)

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=(3,0,4)\) e uma placa horizontal de área \(2\) com normal \((0,0,1)\), a componente normal do campo vale \(4\). O fluxo é \(4\cdot2=8\). A componente \(3\) paralela à placa não cruza a superfície.

Palavras: campo uniforme constante fluxo plano F . n área cos theta

## c3-u3-fluxo-esfera | exercicio | Fluxo de F = (x, y, z) através da esfera de raio R
Páginas: 5
Enunciado:
Fluxo em superfície fechada: \(\Phi_S^F = \iint_S\langle\vec F, \hat n\rangle\,dS\). Exemplo: \(\vec F = (x,y,z)\) na esfera \(x^2+y^2+z^2 = R^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Na esfera, o campo posição tem a mesma direção que a normal exterior e módulo constante.

**Passo 1 — Desenvolvimento da transcrição**

[Desenho: esfera de raio \(R\) com \(\vec F\) e \(\hat n\) paralelos num ponto da superfície.]
\[\Phi_{S^2}^F = \iint_{S^2}\langle\vec F, \hat n\rangle\,dS = \iint_{S^2}\|\vec F\|\,\underbrace{\|\hat n\|}_{1}\,\underbrace{\cos\theta}_{1}\,dS = \iint_{S^2}\|\vec F\|\,dS\]
(\(\vec F\) é paralelo a \(\hat n\) em cima da superfície esférica, e lá \(\|\vec F\| = R\).)
\(\vec F = (x,y,z) \to \|\vec F\| = \sqrt{x^2+y^2+z^2} = R\).
Complemento (o manuscrito para aqui): \(\Phi = R\cdot\text{área}(S^2) = R\cdot 4\pi R^2 = 4\pi R^3\). Pelo teorema da divergência: \(\operatorname{div}\vec F = 3\) e \(\iiint_V 3\,dV = 3\cdot\frac{4}{3}\pi R^3 = 4\pi R^3\).

**Passo 2 —** Como \(n=(x,y,z)/R\), o produto escalar dá \((x^2+y^2+z^2)/R=R^2/R=R\). Assim \(\Phi=R(4\pi R^2)\).

**Verificação:** Pela divergência, \(3\) vezes o volume \(4\pi R^3/3\) dá \(4\pi R^3\) também.

**Resposta:** Fluxo \(4\pi R^3\).

Palavras: fluxo superfície fechada esfera raio R campo radial (x,y,z) F paralelo a n 4 pi R^3 teorema da divergência

## c3-u3-teorema-divergencia | explicacao | Teorema da divergência (Gauss)
Páginas: 5
Resolução:
[Desenho: superfície fechada envolvendo o volume \(V\), atravessada por linhas de campo.]
\[\iint_S\langle\vec F, \hat n\rangle\,dS = \iiint_V(\operatorname{div}\vec F)\,dV\]
(lado esquerdo: fluxo do campo \(\vec F\); \(dV\): elemento diferencial de volume.)
Pelo teorema da divergência, o fluxo de \(\vec F\) em \(S\) só pode ser calculado assim:
\[\iint_{S^2}\langle\vec F, \hat n\rangle\,dS = \iiint_V(\operatorname{div}\vec F)\,dV = \iiint_V\left(\frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}\right)dV\]
Ex.: \(\vec F = (0,0,4)\) no tetraedro (fechado pelas faces \(S_1, S_2, S_3, S_4\)) [desenho: tetraedro com vértices na origem e nos três eixos], \(z = f(x,y)\):
\[\Phi_{S_1\cup S_2\cup S_3\cup S_4}^F = \iiint\operatorname{div}\vec F\,dV = 0\] pois \(\operatorname{div}\vec F = 0\).
Palavras: teorema da divergência Gauss fluxo superfície fechada integral tripla div F volume tetraedro campo constante fluxo zero

## c3-u3-ex-8-26 | exercicio | Exemplo 8.26: fluxo de F = (ax, ay, a) pelo paraboloide z = a − x² − y² até z = a/4 (teorema da divergência)
Páginas: 6
Enunciado:
Exemplo 8.26. Seja a superfície \(S_1\) definida como \(z = f(x,y) = a - x^2 - y^2\), \(a>0\). Determine o fluxo do campo \(\vec F = (ax,\ ay,\ a)\) através de \(S_1\) (para fora de \(S_1\)) do seu vértice até a sua borda localizada no plano \(z = \frac{a}{4}\); utilize o teorema da divergência.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Feche a calota parabólica com um disco para aplicar Gauss, depois retire o fluxo da tampa.

**Passo 1 — Desenvolvimento da transcrição**

[Desenho: o paraboloide \(S_1\) (vértice em \(z = a\)), com normal \(\vec n_1\) para fora, fechado embaixo pelo disco \(S_2\) no plano \(z = \frac{a}{4}\), com \(\vec n_2 = (0,0,-1)\).]
Utilizando o teorema da divergência: \(S_1\cup S_2 = S\) → superfície fechada; \(\Phi_S^F = \Phi_{S_1}^F + \Phi_{S_2}^F\).
Começando pela borda: \(\mathcal C: H\cap S_1\): \(z = \frac{a}{4}\) e \(z = a - x^2 - y^2 \Rightarrow \frac{a}{4} = a - x^2-y^2 \Rightarrow x^2+y^2 = \frac{3a}{4}\); \(\therefore R = \dfrac{\sqrt{3a}}{2}\).
Fluxo no disco \(S_2\):
\[\Phi_{S_2}^F = \iint\langle\vec F, \hat n_2\rangle\,dS = \iint\langle(ax,ay,a), (0,0,-1)\rangle\,dS = \iint(-a)\,dS = (-a)\iint dS = -\frac{3\pi a^2}{4}\]
(disco: área \(= \pi R^2 = \pi\frac{3a}{4} = \frac{3\pi a}{4}\)).
Parte II — fluxo de \(\vec F\) em \(S\) (superfície fechada):
\[\iint_{S = S_1\cup S_2}\langle\vec F, \hat n\rangle\,dS = \iiint_V(\operatorname{div}\vec F)\,dV = \iiint_V(a + a + 0)\,dV = 2a\iiint_V dV = 2a\iint_D\int_{a/4}^{a-x^2-y^2}dz\,dx\,dy\]
\[= 2a\iint_D\left(a - x^2-y^2 - \frac{a}{4}\right)dx\,dy = 2a\iint_{\text{disco}}\left(\frac{3a}{4} - r^2\right)r\,dr\,d\theta = 2a\left[\int_0^{2\pi}\int_0^R\frac{3a}{4}r\,dr\,d\theta - \int_0^{2\pi}\int_0^R r^3\,dr\,d\theta\right]\]
\[= 2a\cdot2\pi\left[\frac{3a}{4}\cdot\frac{R^2}{2} - \frac{R^4}{4}\right] = 4\pi a\left[\frac{9a^2}{32} - \frac{9a^2}{64}\right] = 4\pi a\cdot\frac{9a^2}{64} = \frac{9\pi a^3}{16}\]
Como \(\Phi_S^F = \Phi_{S_1}^F + \Phi_{S_2}^F\), temos que
\[\Phi_{S_1}^F = \Phi_S^F - \Phi_{S_2}^F = \frac{9\pi a^3}{16} + \frac{3\pi a^2}{4} = \frac{3\pi a^2}{4}\left(\frac{3a}{4} + 1\right)\]
[Nota da transcrição: numa linha intermediária o manuscrito escreve \(\frac{9\pi a^3}{18}\); o valor certo é \(\frac{9\pi a^3}{16}\), que é o usado no final.]

**Passo 2 —** O raio satisfaz \(R^2=3a/4\); em polares, \(V=2\pi\int_0^R(R^2-r^2)r\,dr=2\pi(R^4/2-R^4/4)=\pi R^4/2=9\pi a^2/32\). A divergência \(2a\) dá \(9\pi a^3/16\).

**Verificação:** O disco inferior tem \(F\cdot n=-a\), logo \(\Phi_{\rm disco}=-a\,\pi R^2=-3\pi a^2/4\). Na superfície curva, o produto com \((2x,2y,1)\) é \(2ar^2+a\), positivo e com integral \(a\pi R^4+a\pi R^2\), o mesmo resultado.

**Resposta:** \(\Phi_{S_1}=9\pi a^3/16+3\pi a^2/4\).

Palavras: exemplo 8.26 teorema da divergência paraboloide a - x^2 - y^2 plano z=a/4 campo (ax, ay, a) fechar a superfície disco fluxo para fora 9 pi a^3/16 3 pi a^2/4

## c3-u3-stokes | explicacao | Teorema de Stokes (enunciado)
Páginas: 6
Resolução:
Teorema de Stokes:
\[\oint_{\partial S}\langle\vec F, d\vec r\rangle = \iint_S\langle\operatorname{rot}\vec F, \hat n\rangle\,dS\]
[Nota da transcrição: no manuscrito está "\(\iint\langle\operatorname{rot}\vec F\rangle\,dS\)", sem o \(\hat n\); a forma completa é a acima, com a borda \(\partial S\) orientada de acordo com \(\hat n\) (regra da mão direita).]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=(-y,x,0)\) no disco unitário em \(z=0\) com normal para cima, \(\nabla\times F=(0,0,2)\); integrar no disco dá \(2\pi\). A borda compatível \(r(t)=(\cos t,\sin t,0)\) tem \(F(r)\cdot r'=1\); integrar de \(0\) a \(2\pi\) confirma \(2\pi\).

Palavras: teorema de Stokes circulação rotacional fluxo do rotacional borda da superfície regra da mão direita

## c3-u3-stokes-esfera | exercicio | Verificar Stokes para F = (y, −x, 0) na parte da esfera x² + y² + z² = 4 abaixo de z = 1
Páginas: 7
Enunciado:
Considere o campo vetorial \(\mathbf F(x,y,z) = (y,\ -x,\ 0)\) definido em \(\mathbb{R}^3\) e seja \(S\) a superfície correspondente (parte de fora) à porção da esfera \(x^2+y^2+z^2 = 4\) situada abaixo do plano \(z = 1\). Sabendo que \(S\) está orientada com o vetor normal apontando para o exterior da esfera, verifique a validade do Teorema de Stokes para este cenário.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Compare a integral do rotacional na calota com a circulação no seu contorno, usando a orientação da normal exterior.

**Passo 1 — Desenvolvimento da transcrição**

\(\vec F(x,y,z) = (y,\ -x,\ 0)\), \(x^2+y^2+z^2 = 4\) (\(R = 2\)). [Figura 3D: a calota inferior da esfera com o campo girando em volta do eixo \(z\) e a normal para fora.]
\[\oint_{\mathcal C}\langle\vec F, d\vec r\rangle = \iint_S\langle\operatorname{rot}\vec F, \hat n\rangle\,dS\]
\[\operatorname{rot}\vec F = \det\begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z}\\ y & -x & 0\end{vmatrix} = \hat\imath(0) - \hat\jmath(0) + \hat k(-1-1) = -2\hat k = (0,0,-2)\]
\(\iint_S\langle\operatorname{rot}\vec F, \hat n\rangle\,dS = \iint_S\langle(0,0,-2), \hat n\rangle\,dS\).
Como o produto escalar é \(\|\operatorname{rot}\vec F\|\,\|\hat n\|\cos(\text{ângulo entre eles})\), e o ângulo entre \(-\hat k\) e a normal exterior \(\hat n\) no ponto de colatitude \(\phi\) é \(\pi - \phi\):
\[\iint_S\|(0,0,-2)\|\,\|\hat n\|\cos(\pi-\phi)\,dS = -\iint_S 2\cdot(1)\cos\phi\,dS,\qquad dS = R^2\operatorname{sen}\phi\,d\phi\,d\theta\]
\[= -2\int_0^{2\pi}\int_{\pi/3}^{\pi}\cos\phi\,R^2\operatorname{sen}\phi\,d\phi\,d\theta = -16\pi\left[\frac{\operatorname{sen}^2\phi}{2}\right]_{\pi/3}^{\pi} = -16\pi\left(0 - \frac{3}{8}\right) = 6\pi\]
(o plano \(z = 1\) corta a esfera em \(\cos\phi = \frac{1}{2}\), ou seja, \(\phi = \frac{\pi}{3}\)).
Complemento (lado da integral de linha): a borda é a circunferência \(z = 1\), \(x^2+y^2 = 3\). Com a normal exterior na calota de baixo, a borda é percorrida no sentido horário visto de cima: \(\vec r(t) = (\sqrt3\cos t,\ -\sqrt3\operatorname{sen}t,\ 1)\), \(\langle\vec F, \vec r\,'\rangle = (-\sqrt3\operatorname{sen}t)(-\sqrt3\operatorname{sen}t) + (-\sqrt3\cos t)(-\sqrt3\cos t) = 3\), e \(\oint = \int_0^{2\pi}3\,dt = 6\pi\). Os dois lados dão \(6\pi\): o teorema de Stokes vale.
[Nota da transcrição: no manuscrito o limite inferior em \(\phi\) aparece borrado e o integrando escrito como "\((1+\operatorname{sen}\theta\operatorname{sen}\theta)\)"; a conta com \(\frac{3}{8} = \frac{\operatorname{sen}^2(\pi/3)}{2}\) confirma o limite \(\frac{\pi}{3}\).]

**Passo 2 —** \(\nabla\times F=(0,0,-2)\). Visto de cima, a borda da calota inferior é horária. Com \(r=(\sqrt3\cos t,-\sqrt3\sin t,1)\), \(F(r)\cdot r'=3\), e a circulação é \(6\pi\).

**Verificação:** Pode-se trocar a calota pelo disco \(x^2+y^2\le3,z=1\) com normal para baixo porque sua borda induz a mesma orientação. A densidade de fluxo \(2\) vezes a área \(3\pi\) confirma \(6\pi\).

**Resposta:** Os dois lados de Stokes valem \(6\pi\).

Palavras: verificar teorema de Stokes esfera raio 2 abaixo do plano z=1 campo (y,-x,0) rotacional (0,0,-2) coordenadas esféricas 6 pi normal exterior orientação da borda

## c3-u3-stokes-cone-truncado | exercicio | Fluxo do rotacional de F = (−y, x, z²) no cone truncado z = √(x² + y²), 1 ≤ z ≤ 2 (Stokes)
Páginas: 7-9
Enunciado:
Seja \(S\) a superfície lateral de um cone truncado definida por \(z = \sqrt{x^2+y^2}\), \(z\in[1,2]\), orientada com o vetor normal apontando para fora (face externa) do cone. Considere o campo vetorial \(\vec F(x,y,z) = (-y,\ x,\ z^2)\). Calcule o fluxo do rotacional de \(\vec F\) através de \(S\), \(\iint_S(\nabla\times\vec F)\cdot d\vec S\), utilizando o Teorema de Stokes.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use Stokes nas duas bordas do tronco, mantendo uma horária e a outra anti-horária.

**Passo 1 — Desenvolvimento da transcrição**

[Desenho: o tronco de cone entre os planos \(z = 1\) e \(z = 2\); \(\mathcal C_1\) é a borda de cima (pontos \(A\), \(B\)) e \(\mathcal C_2\) a de baixo (pontos \(C\), \(D\)).]
\(\vec F = (-y,\ x,\ z^2)\). Calcular o fluxo do "rotacional de \(\vec F\)": \(\iint_S\langle\nabla\times\vec F, \hat n\rangle\,dS = ?\) (\(S\): parte lateral do cone tronco; \(\hat n\): vetor unitário; \(dS\): elemento diferencial de área).
Pelo teorema de Stokes:
\[\iint_S\langle\nabla\times\vec F, \hat n\rangle\,dS = \oint_{\mathcal C = \mathcal C_1\cup\mathcal C_2}\langle\vec F, d\vec r\rangle = \underbrace{\oint_{\mathcal C_1}\langle\vec F, d\vec r\rangle}_{\Delta\ \text{(sentido horário)}} + \underbrace{\oint_{\mathcal C_2}\langle\vec F, d\vec r\rangle}_{\square\ \text{(sentido anti-horário)}}\]
Parte II — \(\mathcal C_1\): \(z = 2\ \cap\ z = \sqrt{x^2+y^2}\). Resolver: \(2 = \sqrt{x^2+y^2} \Rightarrow x^2+y^2 = 4\). \(\mathcal C_1: \{(x,y,z)\in\mathbb{R}^3 : x^2+y^2 = 4,\ z = 2\}\).
Parametrizando (horário): \(\vec r(t) = (2\operatorname{sen}t,\ 2\cos t,\ 2)\), \(d\vec r = (2\cos t,\ -2\operatorname{sen}t,\ 0)\,dt\); \(\vec r(0) = (0,2,2) = A\), \(\vec r(\frac{\pi}{2}) = (2,0,2) = B\), \(\vec r(2\pi) = A\) \(\Rightarrow 0\le t\le 2\pi\).
Parte III:
\[\Delta = \oint\langle(-y,\ x,\ z^2), (2\cos t,\ -2\operatorname{sen}t,\ 0)\rangle\,dt = \int_0^{2\pi}(-4\cos^2t - 4\operatorname{sen}^2t)\,dt = \int_0^{2\pi}(-4)\,dt = [-4t]_0^{2\pi} = -8\pi\]
\(\mathcal C_2\): \(z = 1\ \cap\ z = \sqrt{x^2+y^2} \Rightarrow x^2+y^2 = 1\). \(\mathcal C_2: \{(x,y,z): z = 1,\ x^2+y^2 = 1\}\).
Parametrizando (anti-horário): \(x = \cos t\), \(y = \operatorname{sen}t\), \(z = 1\); \(\vec r(t) = (\cos t, \operatorname{sen}t, 1) \Rightarrow d\vec r = (-\operatorname{sen}t, \cos t, 0)\,dt\); \(\vec r(0) = (1,0,1) = C\), \(\vec r(\frac{\pi}{2}) = (0,1,1) = D\), \(\vec r(2\pi) = C\).
\[\square = \oint\langle(-y,\ x,\ z^2), (-\operatorname{sen}t,\ \cos t,\ 0)\rangle\,dt = \int_0^{2\pi}(\operatorname{sen}^2t + \cos^2t)\,dt = [t]_0^{2\pi} = 2\pi\]
\[\therefore\ \oint_{\mathcal C_1}\langle\vec F, d\vec r\rangle + \oint_{\mathcal C_2}\langle\vec F, d\vec r\rangle = \iint_S\langle\nabla\times\vec F, \hat n\rangle\,dS = -8\pi + 2\pi = -6\pi\]
Outra forma de resolver (integral de superfície direta): [desenho: o anel \(1\le r\le 2\) no plano \(xy\), projeção de \(S\).]
\(P\in S \to P = (x,\ y,\ \sqrt{x^2+y^2})\), \(\varphi(x,y) = (x,\ y,\ \sqrt{x^2+y^2})\), com \((x,y)\) no anel \(D\).
\(\operatorname{Dom}(\vec\varphi) = D\) = anel, \(\vec\varphi(r,\theta) = (r\cos\theta,\ r\operatorname{sen}\theta,\ r)\); \(\vec\varphi_r = (\cos\theta, \operatorname{sen}\theta, 1)\), \(\vec\varphi_\theta = (-r\operatorname{sen}\theta,\ r\cos\theta,\ 0)\).
\(dS = \left\|\dfrac{\partial\vec\varphi}{\partial r}\times\dfrac{\partial\vec\varphi}{\partial\theta}\right\|dr\,d\theta\), \(\hat n = \dfrac{\vec\varphi_r\times\vec\varphi_\theta}{\|\vec\varphi_r\times\vec\varphi_\theta\|}\); \(\operatorname{rot}\vec F = (0,0,2)\).
\[\vec\varphi_r\times\vec\varphi_\theta = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ \cos\theta & \operatorname{sen}\theta & 1\\ -r\operatorname{sen}\theta & r\cos\theta & 0\end{vmatrix} = \hat\imath(-r\cos\theta) - \hat\jmath(r\operatorname{sen}\theta) + \hat k(r\cos^2\theta + r\operatorname{sen}^2\theta) = (-r\cos\theta,\ -r\operatorname{sen}\theta,\ r)\]
Esse vetor aponta para dentro do cone (para o eixo); a normal para fora é o oposto, \((r\cos\theta,\ r\operatorname{sen}\theta,\ -r)\):
\[\iint_{D\,(\text{anel})}\langle(0,0,2), (r\cos\theta,\ r\operatorname{sen}\theta,\ -r)\rangle\,dr\,d\theta = -\int_0^{2\pi}\int_1^2 2r\,dr\,d\theta = -\int_0^{2\pi}r^2\Big|_1^2d\theta = -(3)\int_0^{2\pi}d\theta = -3[\theta]_0^{2\pi} = -6\pi\]
As duas formas dão \(-6\pi\).
[Nota da transcrição: no manuscrito, a 1ª linha da conta direta usa o vetor \((-r\cos\theta, -r\operatorname{sen}\theta, r)\) e põe o sinal de menos sem explicar; o sinal vem de trocar esse vetor pela normal exterior, como escrito acima.]

**Passo 2 —** A contribuição \(z^2\,dz\) zera em cada circunferência porque \(z\) é constante. Para raio \(R\), \(-y\,dx+x\,dy=\pm R^2\,dt\), com sinal positivo no sentido anti-horário. Assim a borda superior dá \(-8\pi\) e a inferior \(2\pi\).

**Verificação:** Diretamente, o rotacional é \((0,0,2)\) e a normal lateral exterior tem componente vertical negativa. Em \(\sigma(r,\theta)=(r\cos\theta,r\sin\theta,r)\), \(d\vec S=(r\cos\theta,r\sin\theta,-r)\,dr\,d\theta\), produzindo \(\int_0^{2\pi}\int_1^2-2r\,dr\,d\theta=-6\pi\).

**Resposta:** Fluxo do rotacional: \(-6\pi\).

Palavras: teorema de Stokes cone truncado sqrt(x^2+y^2) 1<=z<=2 campo (-y, x, z^2) rotacional (0,0,2) duas bordas circunferências raio 2 e raio 1 horário anti-horário -8pi + 2pi = -6pi anel parametrização (r cos, r sen, r)

## c3-u3-fluxo-explicita | explicacao | Cálculo de fluxo via representação explícita ou implícita: n = ∇G/‖∇G‖
Páginas: 9
Resolução:
Cálculo de fluxo via representação explícita. [Desenho: superfície acima de uma região do plano \(xy\), com a normal \(\hat n\).]
A superfície é dada por \(z = f(x,y)\) ou por \(G(x,y,z) = 0\) (forma implícita). Então
\[\hat n = \frac{\nabla G}{\|\nabla G\|} = \frac{(G_x,\ G_y,\ G_z)}{\|\nabla G\|}\]
(para \(z = f(x,y)\), toma-se \(G = z - f(x,y)\), e \(\nabla G = (-f_x, -f_y, 1)\)).

**Complemento (passo a passo)**

**Exemplo resolvido.** No gráfico \(z=2x\), use \(G=z-2x\); \(\nabla G=(-2,0,1)\) orienta para cima. Sobre \(0\le x,y\le1\) e com \(F=(1,0,3)\), o produto com a normal de área é \(-2+3=1\). O fluxo é \(\iint 1\,dx\,dy=1\).

Palavras: fluxo representação explícita forma implícita G(x,y,z)=0 normal unitária gradiente nabla G sobre norma z = f(x,y)

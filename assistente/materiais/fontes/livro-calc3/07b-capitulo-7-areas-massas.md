---
id: livro-c3-cap7b
titulo: Cálculo III · Livro de Cálculo III (Villanueva e Carrion), capítulo 7: áreas de superfície, massa de cascas e parametrizações, exercícios 7.18 a 7.38 resolvidos
disciplina: Cálculo III
assunto: área de superfície paramétrica, integral de superfície escalar, carga e massa de cascas, momento de inércia, parametrização de quádricas, ângulo entre curvas, área em cilindro, octaedro
origem: Exercícios propostos 7.18 a 7.38 do capítulo 7 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 377-381, com o gabarito das pp. 472-474. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c7-ex7-18-20 | exercicio | Exercícios 7.18 a 7.20: área da esfera, integral no paraboloide e área do paraboloide
Páginas: livro, p. 377 (gabarito p. 472)
Enunciado:
7.18: área da esfera de raio R pela integral dupla em superfícies. 7.19: \(\iint_Sg\,dA\) no paraboloide \(z=1+x^2+y^2\), \(x^2+y^2\le4\), com \(g=\sqrt{1+4x^2+4y^2}\). 7.20: área de \(z=4-x^2-y^2\) para \(1\le x^2+y^2\le4\).
Resolução:
**Estratégia:** use \(dS=\sqrt{1+f_x^2+f_y^2}\,dA\) ou \(|\varphi_\theta\times\varphi_\varphi|\).

**Passo 1 (7.18).** \(\varphi(\varphi,\theta)=(R\operatorname{sen}\varphi\cos\theta,R\operatorname{sen}\varphi\operatorname{sen}\theta,R\cos\varphi)\), \(|\varphi_\varphi\times\varphi_\theta|=R^2\operatorname{sen}\varphi\). \(A=\int_0^{2\pi}\int_0^\pi R^2\operatorname{sen}\varphi\,d\varphi\,d\theta=4\pi R^2\).

**Passo 2 (7.19).** \(f_x=2x\), \(f_y=2y\), então \(dS=\sqrt{1+4r^2}\,dA\) e o integrando \(g\,dS=(1+4r^2)dA\). \(\int_0^{2\pi}\int_0^2(1+4r^2)r\,dr\,d\theta=2\pi(2+16)=36\pi\).

**Passo 3 (7.20).** \(dS=\sqrt{1+4r^2}dA\). \(A=2\pi\int_1^2r\sqrt{1+4r^2}dr=2\pi\cdot\frac1{12}\bigl[(1+4r^2)^{3/2}\bigr]_1^2=\frac\pi6\bigl(17^{3/2}-5^{3/2}\bigr)\).

**Resposta:** \(4\pi R^2\); \(36\pi\); \(\frac\pi6(17^{3/2}-5^{3/2})\).
Palavras: exercício 7.18 exercício 7.19 exercício 7.20 área da esfera paraboloide integral de superfície área de superfície

## lv-c7-ex7-21-23 | exercicio | Exercícios 7.21 a 7.23: áreas de superfícies paramétricas
Páginas: livro, p. 378 (gabarito p. 472)
Enunciado:
7.21: áreas de (a) o helicoide \(\varphi(\theta,t)=(t\cos\theta,t\operatorname{sen}\theta,2\theta)\), \(D=[0,2\pi]\times[-5,5]\); (b) o catenoide \(\varphi(\theta,t)=(-\cosh t\operatorname{sen}\theta,\cosh t\cos\theta,2t)\), \(D=[0,2\pi]\times[-2,2]\). 7.22: área de \(\varphi(u,v)=(R\cos u,R\operatorname{sen}u,v+u^2)\), \(0\le u\le2\pi\), \(0\le v\le H\). 7.23: a superfície cônica \(\frac{x^2}{a^2}+\frac{y^2}{a^2}-\frac{z^2}{c^2}=1\), \(z\ge0\): parametrize e ache a área.
Resolução:
**Estratégia:** calcule \(\varphi_u\times\varphi_v\) e integre seu módulo.

**Passo 1 (7.21a).** \(\varphi_\theta=(-t\operatorname{sen}\theta,t\cos\theta,2)\), \(\varphi_t=(\cos\theta,\operatorname{sen}\theta,0)\). O produto vetorial é \((-2\operatorname{sen}\theta,2\cos\theta,-t)\), com módulo \(\sqrt{4+t^2}\). \(A=2\pi\int_{-5}^5\sqrt{4+t^2}dt=2\pi\bigl(5\sqrt{29}+4\operatorname{senh}^{-1}\tfrac52\bigr)\).

**Passo 2 (7.21b).** \(\varphi_\theta=(-\cosh t\cos\theta,-\cosh t\operatorname{sen}\theta,0)\), \(\varphi_t=(-\operatorname{senh}t\operatorname{sen}\theta,\operatorname{senh}t\cos\theta,2)\). Produto vetorial: \((-2\cosh t\operatorname{sen}\theta,\ 2\cosh t\cos\theta,\ -\cosh t\operatorname{senh}t)\), com módulo \(\cosh t\sqrt{4+\operatorname{senh}^2t}\). Com \(u=\operatorname{senh}t\): \(A=2\pi\int_{-s}^{s}\sqrt{4+u^2}\,du=2\pi\bigl(s\sqrt{4+s^2}+4\operatorname{senh}^{-1}\tfrac s2\bigr)\), \(s=\operatorname{senh}2\). Isto é, \(\pi\bigl(2\operatorname{senh}2\sqrt{4+\operatorname{senh}^22}+8\operatorname{senh}^{-1}\tfrac{\operatorname{senh}2}2\bigr)\).

**Passo 3 (7.22).** \(\varphi_u=(-R\operatorname{sen}u,R\cos u,2u)\), \(\varphi_v=(0,0,1)\). Produto: \((R\cos u,R\operatorname{sen}u,0)\), módulo R. \(A=R\cdot2\pi\cdot H=2\pi RH\) (é a mesma área do cilindro, porque o termo \(u^2\) só inclina a superfície sem esticá-la verticalmente).

**Passo 4 (7.23).** A equação com \(=1\) descreve um hiperboloide de uma folha, que vai ficar igual ao cone se o lado direito for 0. Para o cone \(\frac{x^2+y^2}{a^2}=\frac{z^2}{c^2}\), \(0\le z\le l\), o raio na altura \(z\) é \(\frac{az}c\); \(\varphi(\theta,z)=\bigl(\frac{az}c\cos\theta,\frac{az}c\operatorname{sen}\theta,z\bigr)\). A área lateral é \(\pi\cdot\text{raio}\cdot\text{geratriz}=\pi\frac{al}c\cdot\frac{l\sqrt{a^2+c^2}}c=\frac{\pi al^2\sqrt{a^2+c^2}}{c^2}\).

**Resposta:** 7.21) \(2\pi(5\sqrt{29}+4\operatorname{senh}^{-1}\frac52)\) e \(\pi\bigl(2\operatorname{senh}2\sqrt{4+\operatorname{senh}^22}+8\operatorname{senh}^{-1}\frac{\operatorname{senh}2}2\bigr)\); 7.22) \(2\pi RH\); 7.23) para o cone de altura l, \(\frac{\pi al^2\sqrt{a^2+c^2}}{c^2}\).
**Atenção ao gabarito do livro:** o 7.23 está com o enunciado impresso como hiperboloide (\(=1\)) e sem a altura l; o gabarito traz \(\pi l^2a\sqrt{c^2+a^2}\) (sem o \(c^2\) no denominador), que não é dimensionalmente consistente. Para o cone de altura l, o valor correto é o acima.
Palavras: exercício 7.21 exercício 7.22 exercício 7.23 helicoide catenoide área paramétrica produto vetorial fundamental cone hiperboloide

## lv-c7-ex7-24-27 | exercicio | Exercícios 7.24 a 7.27: demonstração da área do gráfico, superfícies de revolução e carga
Páginas: livro, pp. 378-379 (gabarito p. 472)
Enunciado:
7.24: resolva o exemplo 6.34 parametrizando a parede vertical. 7.25: prove que \(\iint_D|\varphi_x\times\varphi_y|\,dx\,dy=\iint_D\sqrt{1+f_x^2+f_y^2}\,dx\,dy\) para \(\varphi(x,y)=(x,y,f(x,y))\). 7.26: área da superfície de revolução em torno do eixo x gerada por (a) \(y=\sqrt{R^2-x^2}\), \(-R\le x\le R\); (b) \(y=\operatorname{senh}x\), \(-R\le x\le R\). 7.27: carga total da casca cônica \(z=4-2\sqrt{x^2+y^2}\), com \(\sigma=x^2+y^2+1\).
Resolução:
**Estratégia:** use as fórmulas de área e de integral de superfície.

**Passo 1 (7.24).** O exemplo 6.34 não está nas fontes consultadas. O método é parametrizar a parede (cilindro ou plano vertical) por \((u,v)\), calcular \(|\varphi_u\times\varphi_v|\) e integrar; para uma parede cilíndrica de raio R e altura h, a área é \(2\pi Rh\).

**Passo 2 (7.25).** \(\varphi_x=(1,0,f_x)\), \(\varphi_y=(0,1,f_y)\). \(\varphi_x\times\varphi_y=(-f_x,-f_y,1)\), com módulo \(\sqrt{1+f_x^2+f_y^2}\). As duas integrais são idênticas.

**Passo 3 (7.26a).** \(y=\sqrt{R^2-x^2}\), \(y\sqrt{1+y'^2}=\sqrt{R^2-x^2}\cdot\frac R{\sqrt{R^2-x^2}}=R\). \(A=2\pi\int_{-R}^RR\,dx=4\pi R^2\). Isto é, a esfera inteira.

**Passo 4 (7.26b).** A curva \(y=\operatorname{senh}x\) é negativa para \(x<0\); a área usa \(|y|\). \(A=2\cdot2\pi\int_0^R\operatorname{senh}x\sqrt{1+\cosh^2x}\,dx\). Com \(u=\cosh x\): \(4\pi\int_1^{\cosh R}\sqrt{1+u^2}\,du=2\pi\Bigl[u\sqrt{1+u^2}+\operatorname{senh}^{-1}u\Bigr]_1^{\cosh R}=2\pi\bigl[\cosh R\sqrt{1+\cosh^2R}+\operatorname{senh}^{-1}(\cosh R)-\sqrt2-\ln(1+\sqrt2)\bigr]\).

**Passo 5 (7.27).** O cone é \(z=4-2r\), \(0\le r\le2\), com \(dS=\sqrt{1+4}\,dA=\sqrt5\,dA\). \(Q=\sqrt5\int_0^{2\pi}\int_0^2(r^2+1)r\,dr\,d\theta=\sqrt5\cdot2\pi(4+2)=12\sqrt5\,\pi\).

**Resposta:** 7.25) demonstrado; 7.26a) \(4\pi R^2\); 7.26b) a expressão acima; 7.27) \(12\sqrt5\,\pi\). O 7.24 depende do exemplo 6.34.
**Atenção ao gabarito do livro:** no 7.26a o gabarito imprime \(2\pi R^2\); a esfera tem área \(4\pi R^2\) (o integrando é constante igual a R em todo o intervalo \([-R,R]\)).
Palavras: exercício 7.24 exercício 7.25 exercício 7.26 exercício 7.27 área do gráfico superfície de revolução esfera seno hiperbólico carga cone

## lv-c7-ex7-28-30 | exercicio | Exercícios 7.28 a 7.30: massa e momento de inércia de cascas
Páginas: livro, p. 379 (gabarito p. 473)
Enunciado:
7.28: massa do toro (raio maior b, menor a, \(b>a\)) com densidade \(\sigma=x^2+y^2+z^2\). 7.29: massa do paraboloide \(z=b-a(x^2+y^2)\), \(0\le r\le b\), \(\sigma=1+4a^2(x^2+y^2)\). 7.30: momento de inércia (a) da esfera homogênea de massa M e raio R em relação a um diâmetro; (b) do paraboloide \(z=x^2+y^2\), \(r\le R\), densidade \(\sigma_0\), em relação ao eixo z.
Resolução:
**Estratégia:** massa \(=\iint\sigma\,dS\); \(I=\iint d^2\sigma\,dS\).

**Passo 1 (7.28).** \(\varphi=((b+a\cos s)\cos\theta,\ (b+a\cos s)\operatorname{sen}\theta,\ a\operatorname{sen}s)\), \(dS=a(b+a\cos s)\,ds\,d\theta\). \(\sigma=(b+a\cos s)^2+a^2\operatorname{sen}^2s=b^2+a^2+2ab\cos s\). \(M=2\pi a\int_0^{2\pi}(b^2+a^2+2ab\cos s)(b+a\cos s)\,ds\). Os termos em \(\cos s\) de potência ímpar se anulam e \(\int\cos^2s=\pi\): \(M=2\pi a\bigl[2\pi b(b^2+a^2)+2a^2b\pi\bigr]=4\pi^2ab(b^2+2a^2)\).

**Passo 2 (7.29).** \(f_x=-2ax\), \(f_y=-2ay\), \(dS=\sqrt{1+4a^2r^2}\,dA\). \(M=2\pi\int_0^b(1+4a^2r^2)^{3/2}r\,dr=2\pi\cdot\frac1{8a^2}\cdot\frac25\bigl[(1+4a^2b^2)^{5/2}-1\bigr]=\frac{\pi}{10a^2}\bigl[(1+4a^2b^2)^{5/2}-1\bigr]\).

**Passo 3 (7.30a).** Para uma esfera, a distância ao diâmetro é \(R\operatorname{sen}\varphi\). \(I=\sigma\int_0^{2\pi}\int_0^\pi R^2\operatorname{sen}^2\varphi\cdot R^2\operatorname{sen}\varphi\,d\varphi\,d\theta=\sigma\,2\pi R^4\cdot\frac43\). Com \(\sigma=\frac M{4\pi R^2}\): \(I=\frac{2MR^2}3\).

**Passo 4 (7.30b).** \(d^2=r^2\), \(dS=\sqrt{1+4r^2}\,dA\). \(I=\sigma_0\cdot2\pi\int_0^Rr^3\sqrt{1+4r^2}\,dr\). Com \(u=1+4r^2\), \(r^2=\frac{u-1}4\), \(r\,dr=\frac{du}8\): \(\int r^3\sqrt{1+4r^2}dr=\frac1{32}\int(u^{3/2}-u^{1/2})du\). Resultado: \(I=\frac{\sigma_0\pi}8\Bigl[\frac{(1+4R^2)^{5/2}}5-\frac{(1+4R^2)^{3/2}}3+\frac2{15}\Bigr]\).

**Resposta:** \(4\pi^2ab(b^2+2a^2)\); \(\frac\pi{10a^2}[(1+4a^2b^2)^{5/2}-1]\); \(\frac{2MR^2}3\); \(\frac{\sigma_0\pi}8\bigl[\frac{(1+4R^2)^{5/2}}5-\frac{(1+4R^2)^{3/2}}3+\frac2{15}\bigr]\).
Palavras: exercício 7.28 exercício 7.29 exercício 7.30 massa de casca toro paraboloide momento de inércia esfera densidade superficial

## lv-c7-ex7-31-33 | exercicio | Exercícios 7.31 a 7.33: parametrizar quádricas, planos tangentes e interseção de superfícies
Páginas: livro, pp. 379-380 (gabarito p. 473)
Enunciado:
7.31: parametrize (a) o cone duplo \(\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=0\); (b) o hiperboloide de duas folhas \(-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\). 7.32: \(z=x^3+3xy\) por \(P=(1,1,z_0)\): (a) plano tangente; (b) curva de nível por P e sua tangente; (c) ângulo entre a curva de nível e a curva \(\beta=S\cap\{\text{plano paralelo a zy por }P\}\). 7.33: \(S_1:x^2+2y^2+z=4\), \(S_2:x+y^2+z=3\), curva \(\alpha\) de interseção por \((1,1,1)\): (a) reta tangente; (b) uma solução \(\alpha(t)\); (c) planos tangentes a \(S_1\) e \(S_2\); (d) ângulo com \(\beta(t)=(t,t^2,z(t))\) em \(S_2\).
Resolução:
**Estratégia:** a tangente de uma curva de interseção é o produto vetorial das normais.

**Passo 1 (7.31a).** \(\varphi(\theta,t)=(at\cos\theta,\ bt\operatorname{sen}\theta,\ ct)\), \(0\le\theta\le2\pi\), \(t\in\mathbb R\).

**Passo 2 (7.31b).** Folha superior: \(\varphi(\theta,\beta)=(a\operatorname{senh}\beta\cos\theta,\ b\operatorname{senh}\beta\operatorname{sen}\theta,\ c\cosh\beta)\). Verifique: \(-\operatorname{senh}^2\beta+\cosh^2\beta=1\). Folha inferior: troque o sinal de \(c\cosh\beta\).

**Passo 3 (7.32a).** \(z_0=1+3=4\); \(f_x=3x^2+3y=6\), \(f_y=3x=3\). Plano: \(z-4=6(x-1)+3(y-1)\Rightarrow6x+3y-z=5\).

**Passo 4 (7.32b).** A curva de nível por P é \(x^3+3xy=4\) (em \(z=4\)). O gradiente \((6,3)\) é normal a ela, e a tangente é \((1,-2)\): \(x=1+s\), \(y=1-2s\), \(z=4\).

**Passo 5 (7.32c).** O plano paralelo a zy por P é \(x=1\), e \(\beta(y)=(1,y,1+3y)\) com tangente \((0,1,3)\). \(\cos\alpha=\frac{(1,-2,0)\cdot(0,1,3)}{\sqrt5\sqrt{10}}=-\frac2{\sqrt{50}}=-\frac{\sqrt2}5\). O ângulo é \(\arccos\bigl(-\frac{\sqrt2}5\bigr)\approx106{,}4^\circ\) (ou \(73{,}6^\circ\), tomando o ângulo agudo entre as retas).

**Passo 6 (7.33a).** \(\nabla F_1=(2x,4y,1)=(2,4,1)\), \(\nabla F_2=(1,2y,1)=(1,2,1)\). \(T=\nabla F_1\times\nabla F_2=(2,-1,0)\). Reta: \((1,1,1)+\lambda(2,-1,0)\).

**Passo 7 (7.33b).** Subtraindo, \(x^2-x+y^2=1\Rightarrow y^2=1+x-x^2\), e \(z=3-x-y^2=x^2-2x+2\). Então \(\alpha(t)=(t,\ \sqrt{1+t-t^2},\ 2-2t+t^2)\) (ramo \(y>0\); o outro ramo tem \(-\sqrt{}\)).

**Passo 8 (7.33c).** \(S_1\): \(2(x-1)+4(y-1)+(z-1)=0\Rightarrow2x+4y+z=7\). \(S_2\): \((x-1)+2(y-1)+(z-1)=0\Rightarrow x+2y+z=4\).

**Passo 9 (7.33d).** Em \(S_2\), \(z=3-x-y^2=3-t-t^4\); \(\beta'(1)=(1,2,-5)\). \(\alpha'(1)=(1,-\frac12,0)\parallel(2,-1,0)\). \((1,-\frac12,0)\cdot(1,2,-5)=1-1=0\): o ângulo é \(\frac\pi2\).

**Resposta:** 7.31) \(\varphi=(at\cos\theta,bt\operatorname{sen}\theta,ct)\) e \(\varphi=(a\operatorname{senh}\beta\cos\theta,b\operatorname{senh}\beta\operatorname{sen}\theta,\pm c\cosh\beta)\). 7.32) \(6x+3y-z=5\); \((1+s,1-2s,4)\); \(\arccos\bigl(-\frac{\sqrt2}5\bigr)\). 7.33) \((1,1,1)+\lambda(2,-1,0)\); \(\alpha(t)\) acima; \(2x+4y+z=7\) e \(x+2y+z=4\); \(\frac\pi2\).
**Atenção ao gabarito do livro:** no 7.32(c) o livro imprime \(\arccos\bigl(\frac{-2\sqrt5}{\sqrt{37}}\bigr)\). Com as tangentes \((1,-2,0)\) e \((0,1,3)\), o cosseno é \(-\frac{2}{\sqrt{50}}\), e o valor impresso não é um cosseno válido (daria \(137^\circ\)).
Palavras: exercício 7.31 exercício 7.32 exercício 7.33 parametrização cone hiperboloide duas folhas curva de nível ângulo entre curvas interseção de superfícies reta tangente

## lv-c7-ex7-34-38 | exercicio | Exercícios 7.34 a 7.38: desafios
Páginas: livro, pp. 380-381 (gabarito pp. 473-474)
Enunciado:
7.34: área na superfície cilíndrica de raio R limitada pelas hélices \(r_1=(R\cos\theta,R\operatorname{sen}\theta,\theta)\), \(r_2=(R\cos\theta,R\operatorname{sen}\theta,\pi-\theta)\) e a curva \(r_3\) em \(z=0\). 7.35: área da superfície de revolução gerada, em torno do eixo z, pela metade de coração \((t,\ t^{2/3}\pm\sqrt{1-t^2})\), \(0\le t\le1\) (integral numérica). 7.36: superfície descrita por uma barra de comprimento 2l que desliza com velocidade v ao longo de \(\vec\eta\) e gira com velocidade angular w em torno dessa reta. 7.37: barra que desliza sobre a circunferência de raio R no plano yz, com velocidade angular \(\Omega\), girando com w. 7.38: área da superfície do octaedro \(|x|+|y|+|z|\le a\).
Resolução:
**Estratégia:** use as fórmulas de área de superfície com parametrizações adequadas.

**Passo 1 (7.34).** Na superfície cilíndrica, \(dS=R\,d\theta\,dz\). Para cada \(\theta\in[0,\pi]\), a região vai de \(z=0\) até \(\min(\theta,\pi-\theta)\) (as hélices se cruzam em \(\theta=\frac\pi2\)). \(A=R\int_0^\pi\min(\theta,\pi-\theta)\,d\theta=R\cdot\frac{\pi^2}4\).

**Passo 2 (7.35).** Cada ramo é uma curva \(z=h(t)\), com raio \(t\) em torno do eixo z. \(A=2\pi\int_0^1t\sqrt{1+h'(t)^2}\,dt\), com \(h'=\frac23t^{-1/3}\mp\frac t{\sqrt{1-t^2}}\) (singularidades integráveis em \(t=0\) e \(t=1\)). Somando os dois ramos e integrando numericamente: \(A\approx13{,}6\).

**Passo 3 (7.36).** Seja \(R_\eta(\alpha)\) a rotação de ângulo \(\alpha=wt\) em torno de \(\vec\eta\) (fórmula de Rodrigues). O ponto \((x_0,0,0)\) da barra vai para \(\Gamma(x_0,t)=R_\eta(wt)(x_0,0,0)+vt\,\vec\eta\), com \(-l\le x_0\le l\), \(0\le t\le T\). Explicitamente, com \(c=\cos wt\), \(s=\operatorname{sen}wt\): \(\Gamma=x_0\bigl(c+\eta_1^2(1-c),\ \eta_3s+\eta_1\eta_2(1-c),\ -\eta_2s+\eta_1\eta_3(1-c)\bigr)+vt(\eta_1,\eta_2,\eta_3)\).

**Passo 4 (7.37).** A barra parte de \((-l..l,\ R,\ 0)\), paralela a x, e acompanha a circunferência (ângulo \(\Omega t\)), girando com w em torno da tangente à circunferência. Resultado do gabarito: \(\varphi(t,r)=\bigl(r\cos wt,\ R\cos\Omega t+r\cos\Omega t\operatorname{sen}wt,\ R\operatorname{sen}\Omega t+r\operatorname{sen}\Omega t\operatorname{sen}wt\bigr)\), \(-l\le r\le l\), para t de 0 até uma volta completa (\(\Omega t=2\pi\)). O livro imprime \(0\le t\le2\pi\), o que só corresponde a uma volta se \(\Omega=1\).

**Passo 5 (7.38).** O octaedro tem 8 faces, cada uma um triângulo equilátero de lado \(a\sqrt2\) (por exemplo, a face \(x+y+z=a\), \(x,y,z\ge0\), tem vértices \((a,0,0)\), \((0,a,0)\), \((0,0,a)\)). Área de cada face: \(\frac{\sqrt3}4(a\sqrt2)^2=\frac{\sqrt3}2a^2\). Total: \(8\cdot\frac{\sqrt3}2a^2=4\sqrt3\,a^2\).

**Resposta:** 7.34) \(\frac{\pi^2R}4\); 7.35) \(\approx13{,}6\); 7.36 e 7.37) as parametrizações acima; 7.38) \(4\sqrt3\,a^2\).
**Atenção ao gabarito do livro:** no 7.35 o gabarito imprime \(A\approx2{,}157\). Cada ramo sozinho, girado, tem área maior que \(\pi\) (porque \(2\pi\int_0^1t\,dt=\pi\) já é o mínimo possível); somando os dois ramos o valor numérico é \(\approx13{,}6\).
Palavras: exercício 7.34 exercício 7.35 exercício 7.36 exercício 7.37 exercício 7.38 desafio helicóide área em cilindro coração superfície de revolução barra deslizante Rodrigues octaedro

---
id: livro-c3-cap8b
titulo: Cálculo III · Livro de Cálculo III (Villanueva e Carrion), capítulo 8: teoremas da divergência e de Stokes, exercícios 8.14 a 8.33 resolvidos
disciplina: Cálculo III
assunto: teorema da divergência, fluxo por superfícies fechadas e abertas, rotacional, teorema de Stokes, circulação, campo magnético e equações de Maxwell
origem: Exercícios propostos 8.14 a 8.33 do capítulo 8 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 430-432, com o gabarito das pp. 476-477. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c8-ex8-14 | exercicio | Exercício 8.14: fluxo pelo teorema da divergência
Páginas: livro, p. 430 (gabarito p. 476)
Enunciado:
Use o teorema da divergência para o fluxo de F pela superfície fechada S: (1) \(F=(x+z,\,x+y,\,y+z)\), S: \(x^2+y^2=R^2\), \(x+y+z=R\), \(z\ge0\); (2) \(F=(2xy,\,-y^2,\,2z)\), S: \(x^2+y^2+z^2=9\), \(x,y,z\ge0\); (3) \(F=(0,\,y^2,\,x^2)\), S: \(x^2=1-y-z\), \(x,y,z\ge0\).
Resolução:
**Estratégia:** fluxo (para fora) \(=\iiint\operatorname{div}F\,dV\).

**Passo 1 (1).** \(\operatorname{div}F=1+1+1=3\). O sólido fica entre \(z=0\) e o plano \(z=R-x-y\), dentro do cilindro de raio R. Se o disco inteiro for usado, \(V=\iint(R-x-y)dA=\pi R^3\) (os termos lineares em x e y se anulam), e o fluxo é \(3\pi R^3\). (Mas, para \(x+y>R\), o plano está abaixo de \(z=0\): respeitando \(z\ge0\), \(V=\bigl(\frac56+\frac{3\pi}4\bigr)R^3\) e o fluxo é \(\bigl(\frac52+\frac{9\pi}4\bigr)R^3\approx9{,}57R^3\).)

**Passo 2 (2).** \(\operatorname{div}F=2y-2y+2=2\). Volume do octante da bola de raio 3: \(\frac18\cdot\frac43\pi\cdot27=\frac{9\pi}2\). Fluxo \(=2\cdot\frac{9\pi}2=9\pi\). (Nas três faces nos planos coordenados o fluxo é 0, então a parte esférica carrega os \(9\pi\).)

**Passo 3 (3).** \(\operatorname{div}F=2y\). O sólido é \(0\le z\le1-y-x^2\), \(0\le y\le1-x^2\), \(0\le x\le1\). Com \(c=1-x^2\): \(\int_0^c2y(c-y)dy=\frac{c^3}3\). \(\frac13\int_0^1(1-x^2)^3dx=\frac13\cdot\frac{16}{35}=\frac{16}{105}\).

**Resposta:** \(3\pi R^3\) (disco inteiro); \(9\pi\); \(\frac{16}{105}\).
**Atenção ao gabarito do livro:** no item 1 o livro imprime \(3\pi R^2\) (o fluxo tem dimensão de comprimento ao cubo, então o expoente certo é 3) e no item 2 imprime \(18\pi\), mas \(2\cdot\frac{9\pi}2=9\pi\).
Palavras: exercício 8.14 teorema da divergência fluxo superfície fechada tetraedro octante esfera plano cilindro

## lv-c8-ex8-15-16 | exercicio | Exercícios 8.15 e 8.16: fluxos por cone e paraboloide
Páginas: livro, p. 430 (gabarito p. 476)
Enunciado:
8.15: fluxo de F por S (fechada, para fora): (1) \(F=(1-4x,3y,4z)\), S o cone \(x^2+y^2=z^2\) (\(z\ge0\)) com o plano \(z=9\); (2) \(F=(y,-2,-z)\), mesma S; (3) \(F=(e^{-y^2-z^2},e^{-z^2-x^2},e^{-x^2-y^2})\), face inferior do paraboloide \(x^2+y^2+z-1=0\) acima de \(z=0\). 8.16: fluxo de \(F=(2x,2y,-1)\) pela superfície \(z=4-x^2-y^2\) (\(z\ge0\)), para fora.
Resolução:
**Estratégia:** divergência para o fluxo total; subtraia as tampas quando a superfície for aberta.

**Passo 1 (8.15.1).** \(\operatorname{div}F=-4+3+4=3\). Volume do cone de altura 9 e raio 9: \(\frac13\pi81\cdot9=243\pi\). Fluxo \(=3\cdot243\pi=729\pi\).

**Passo 2 (8.15.2).** \(\operatorname{div}F=0+0-1=-1\). Fluxo \(=-243\pi\).

**Passo 3 (8.15.3).** \(\operatorname{div}F=0\) (cada componente não depende da própria variável). Feche com o disco \(z=0\), \(r\le1\), normal para baixo. O fluxo total é 0, então o fluxo pelo paraboloide é o oposto do fluxo pelo disco: no disco, \(F\cdot(-\vec k)=-e^{-r^2}\), logo o fluxo pelo paraboloide \(=\iint e^{-r^2}dA=2\pi\int_0^1re^{-r^2}dr=\pi(1-e^{-1})\).

**Passo 4 (8.16).** \(\operatorname{div}F=4\). Volume sob \(z=4-r^2\): \(\iint(4-r^2)dA=8\pi\). Fluxo total \(=32\pi\). Disco \(z=0\), \(r\le2\), normal para baixo: \(F\cdot(-\vec k)=+1\), fluxo \(4\pi\). Fluxo pelo paraboloide: \(32\pi-4\pi=28\pi\).

**Resposta:** \(729\pi\); \(-243\pi\); \(\pi(1-e^{-1})\); \(28\pi\).
Palavras: exercício 8.15 exercício 8.16 teorema da divergência cone paraboloide fluxo disco tampa fechar a superfície

## lv-c8-ex8-17-19 | exercicio | Exercícios 8.17 a 8.19: hemisfério sólido, vazão em cilindro e remissão
Páginas: livro, pp. 430 (gabarito p. 476)
Enunciado:
8.17: fluxo de \(F=(x^3,y^3,z^3)\) pela superfície do hemisfério sólido \(x^2+y^2+z^2\le4\), \(z\ge0\). 8.18: vazão de massa de um fluido de densidade \(1000\) kg/m³ e velocidade \(v=(z,y^2,x^2)\) pelo cilindro fechado \(x^2+y^2=4\), \(0\le z\le1\). 8.19: resolva "o exercício 28" pelo teorema da divergência.
Resolução:
**Estratégia:** divergência e coordenadas esféricas ou cilíndricas.

**Passo 1 (8.17).** \(\operatorname{div}F=3(x^2+y^2+z^2)=3\rho^2\). \(\iiint3\rho^2\cdot\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta=3\cdot\frac{2^5}5\cdot1\cdot2\pi=\frac{192\pi}5\).

**Passo 2 (8.18).** \(\operatorname{div}v=2y\), ímpar em y, e o cilindro é simétrico em y: \(\iiint2y\,dV=0\). A vazão líquida é 0.

**Passo 3 (8.19).** O gabarito remete ao item 8.6, mas o enunciado fala do "exercício 28", que corresponde ao 6.28 (fluxo do rotacional de um campo \(A\) por uma superfície fechada): \(\iint_\Sigma(\nabla\times A)\cdot n\,dS=\iiint\nabla\cdot(\nabla\times A)\,dV=0\), pois \(\operatorname{div}\operatorname{rot}=0\). Veja o 6.28.

**Resposta:** \(\frac{192\pi}5\); 0; o fluxo do rotacional por superfície fechada é 0.
Palavras: exercício 8.17 exercício 8.18 exercício 8.19 teorema da divergência hemisfério vazão cilindro fluido div rot

## lv-c8-ex8-20-21 | exercicio | Exercícios 8.20 e 8.21: fluxo por calota esférica e por cone
Páginas: livro, p. 431 (gabarito p. 476)
Enunciado:
8.20: fluxo de \(F=(x,\,xz,\,x^2+y^2)\) pela calota da esfera \(x^2+y^2+z^2=4\) dentro do cilindro \(x^2+y^2=1\), \(z\ge0\). 8.21: fluxo de \(F=(x\sqrt{x^2+y^2},\,y\sqrt{x^2+y^2},\,xy)\) pelo cone \(z=\sqrt{x^2+y^2}\) (aberto), \(0\le z\le4\): (a) parametrizando; (b) pela divergência.
Resolução:
**Estratégia:** orientação para fora (normal com componente z positiva na calota; normal afastando-se do eixo no cone).

**Passo 1 (8.20, setup).** Na calota, \(z=\sqrt{4-r^2}\) e \(n=\frac{(x,y,z)}2\), \(dS=\frac2z\,dA\). \(F\cdot n\,dS=\frac{F\cdot(x,y,z)}z\,dA=\frac{x^2+xyz+(x^2+y^2)z}z\,dA=\Bigl(\frac{x^2}z+xy+r^2\Bigr)dA\).

**Passo 2 (8.20, integração).** \(\iint xy\,dA=0\); \(\iint r^2dA=\frac\pi2\); \(\iint\frac{x^2}z dA=\pi\int_0^1\frac{r^3}{\sqrt{4-r^2}}dr=\pi\bigl(\frac{16}3-3\sqrt3\bigr)\). Soma: \(\pi\bigl(\frac{35}6-3\sqrt3\bigr)\approx2{,}00\).

**Passo 3 (8.21a).** \(\varphi(r,\theta)=(r\cos\theta,r\operatorname{sen}\theta,r)\), \(0\le r\le4\). \(\varphi_r\times\varphi_\theta=(-r\cos\theta,-r\operatorname{sen}\theta,r)\) aponta para dentro e para cima; a normal para fora é o oposto, \((r\cos\theta,r\operatorname{sen}\theta,-r)\). \(F=(r^2\cos\theta,r^2\operatorname{sen}\theta,r^2\cos\theta\operatorname{sen}\theta)\). \(F\cdot N=r^3-r^3\cos\theta\operatorname{sen}\theta\). \(\Phi=\int_0^4\int_0^{2\pi}(r^3-r^3\cos\theta\operatorname{sen}\theta)d\theta\,dr=2\pi\cdot64=128\pi\).

**Passo 4 (8.21b).** \(\operatorname{div}F=3r\) (\(\partial_x(xr)+\partial_y(yr)=2r+\frac{x^2+y^2}r=3r\)). Cone sólido: \(\iiint3r\,dV=3\cdot2\pi\int_0^4r\cdot r(4-r)dr=6\pi\cdot\frac{64}3=128\pi\). Tampa \(z=4\) (normal para cima): \(F_z=xy\), integral 0. Fluxo pelo cone: \(128\pi\). Os dois métodos concordam.

**Resposta:** 8.20) \(\pi\bigl(\frac{35}6-3\sqrt3\bigr)\approx2{,}00\); 8.21) \(128\pi\) (normal para fora; \(-128\pi\) com a outra orientação).
**Atenção ao gabarito do livro:** o livro imprime \(\pi\sqrt3\) para o 8.20 e \(\frac{\pi(19-9\sqrt3)}3\) para o 8.21. Nenhum dos dois confere com o cálculo acima (a integração numérica direta do 8.20 dá 2,0018; no 8.21 os dois métodos dão \(128\pi\)). Se a figura ou a orientação do livro for outra, os valores podem mudar.
Palavras: exercício 8.20 exercício 8.21 fluxo calota esférica cone parametrização teorema da divergência orientação

## lv-c8-ex8-22-24 | exercicio | Exercícios 8.22 a 8.24: fluxo do rotacional
Páginas: livro, pp. 431 (gabarito pp. 476-477)
Enunciado:
8.22: \(\iint_S\nabla\times F\cdot n\,dA\), \(F=(x^2z^2,y^2z^2,xyz)\), S a parte do paraboloide \(z=x^2+y^2\) dentro de \(x^2+y^2=4\). 8.23: \(F=(xz,yz,xy)\), S a parte da esfera \(x^2+y^2+z^2=4\) dentro do cilindro \(x^2+y^2=1\), \(z\ge0\), orientada para baixo: (1) \(G=\operatorname{rot}F\); (2) \(\iint G\cdot n\,dA\). 8.24: fluxo do rotacional de \(F=(-y,x,z^3)\) pelo cone \(z=\sqrt{x^2+y^2}\), \(1\le z\le2\), com a face de normal \(n_z<0\).
Resolução:
**Estratégia:** Stokes troca o fluxo do rotacional pela circulação na borda (ou por qualquer superfície com a mesma borda).

**Passo 1 (8.22).** A borda é a circunferência \(r=2\), \(z=4\). Lá \(dz=0\) e \(F\cdot dr=16(x^2dx+y^2dy)=d\bigl(\frac{16}3(x^3+y^3)\bigr)\): exata, circulação 0.

**Passo 2 (8.23.1).** \(G=\nabla\times F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=(x-y,\ x-y,\ 0)\).

**Passo 3 (8.23.2).** A borda é a circunferência \(r=1\), \(z=\sqrt3\). Lá \(dz=0\) e \(F\cdot dr=\sqrt3(x\,dx+y\,dy)\) é exata, circulação 0 em qualquer sentido. O fluxo é 0.

**Passo 4 (8.24).** \(\nabla\times F=(0,0,2)\). Para a normal com \(n_z<0\), o fluxo é \(-2\) vezes a área da projeção horizontal da superfície: a coroa \(1\le r\le2\), de área \(3\pi\). \(\Phi=-6\pi\).

**Resposta:** 0; \(G=(x-y,x-y,0)\) e fluxo 0; \(-6\pi\).
**Atenção ao gabarito do livro:** no 8.23.1 o livro imprime \(G=(y-x,y-x,0)\), com o sinal oposto. Pela definição, \(R_y-Q_z=x-y\) e \(P_z-R_x=x-y\). O fluxo, de qualquer forma, é 0.
Palavras: exercício 8.22 exercício 8.23 exercício 8.24 fluxo do rotacional teorema de Stokes paraboloide calota esfera cone circulação borda

## lv-c8-ex8-25-27 | exercicio | Exercícios 8.25 a 8.27: circulação por Stokes
Páginas: livro, pp. 431-432 (gabarito p. 477)
Enunciado:
8.25: circulação de \(F=(xy,\,2z,\,3y)\) na curva \(\gamma\): plano \(x+z=5\) com o cilindro \(x^2+y^2=9\). 8.26: circulação de \(F=(x+y^2,\,y+z^2,\,z+x^2)\) no triângulo de vértices \((1,0,0)\), \((0,1,0)\), \((0,0,1)\). 8.27: use Stokes e confira direto: (1) \(\oint(y-z)dx+(z-x)dy+(x-y)dz\), \(\gamma\): \(x^2+y^2=1\), \(x+z=1\); (2) \(\oint x\,dx+(x+y)dy+(x+y+z)dz\), \(\gamma\): \(x=a\cos t\), \(y=a\operatorname{sen}t\), \(z=a(\operatorname{sen}t+\cos t)\).
Resolução:
**Estratégia:** calcule \(\nabla\times F\), escolha a superfície plana limitada por \(\gamma\) e integre \((\nabla\times F)\cdot n\,dS\).

**Passo 1 (8.25).** \(\nabla\times F=(3-2,\ 0-0,\ 0-x)=(1,0,-x)\). A superfície é o plano \(z=5-x\) sobre o disco \(r\le3\), com \(n\,dS=(1,0,1)\,dA\) (sentido anti-horário visto de cima). \((\nabla\times F)\cdot n\,dS=(1-x)\,dA\). \(\iint(1-x)dA=9\pi\). Confira direto com \(x=3\cos t\), \(y=3\operatorname{sen}t\), \(z=5-3\cos t\): \(\oint=\int_0^{2\pi}(-27\cos t\operatorname{sen}^2t+30\cos t-18\cos^2t+27\operatorname{sen}^2t)dt=-18\pi+27\pi=9\pi\).

**Passo 2 (8.26).** \(\nabla\times F=(0-2z,\ 0-2x,\ 0-2y)=(-2z,-2x,-2y)\). O triângulo está no plano \(x+y+z=1\), com \(n=\frac{(1,1,1)}{\sqrt3}\) (orientação \(A\to B\to C\) anti-horária vista de fora), área \(\frac{\sqrt3}2\). \((\nabla\times F)\cdot n=-\frac2{\sqrt3}(x+y+z)=-\frac2{\sqrt3}\). \(\Phi=-\frac2{\sqrt3}\cdot\frac{\sqrt3}2=-1\).

**Passo 3 (8.27.1).** \(\nabla\times F=(-1-1,-1-1,-1-1)=(-2,-2,-2)\). Plano \(z=1-x\) sobre o disco unitário, \(n\,dS=(1,0,1)dA\): \((-2)(1)+(-2)(0)+(-2)(1)=-4\). \(\iint-4\,dA=-4\pi\). Direto, com \(t\) crescente: \(\int_0^{2\pi}(-2+\operatorname{sen}t+\cos t)dt=-4\pi\).

**Passo 4 (8.27.2).** \(\nabla\times F=(1-0,\ 0-1,\ 1-0)=(1,-1,1)\). A curva está no plano \(z=x+y\) sobre o disco \(r\le a\); \(n\,dS=(-1,-1,1)dA\). \((\nabla\times F)\cdot n=-1+1+1=1\). \(\Phi=\pi a^2\). Direto: \(\oint x\,dx=0\), \(\oint(x+y)dy=\pi a^2\), \(\oint(x+y+z)dz=2a^2\oint(\cos^2t-\operatorname{sen}^2t)dt=0\). Total \(\pi a^2\).

**Resposta:** 8.25) \(9\pi\); 8.26) \(-1\); 8.27) \(-4\pi\) e \(\pi a^2\) (sentido de t crescente, anti-horário visto de cima).
**Atenção ao gabarito do livro:** no 8.25 o livro imprime 0; o cálculo por Stokes e a integral direta dão \(9\pi\). No 8.27 o livro imprime \(4\pi\) e \(-\pi a^2\): os valores têm sinal oposto ao que se obtém com a parametrização dada em sentido anti-horário (o livro deve ter usado o sentido horário).
Palavras: exercício 8.25 exercício 8.26 exercício 8.27 teorema de Stokes circulação integral de linha rotacional plano cilindro triângulo elipse

## lv-c8-ex8-28-29 | exercicio | Exercícios 8.28 e 8.29: Stokes no paraboloide e campo magnético
Páginas: livro, p. 432 (gabarito p. 477)
Enunciado:
8.28: fluxo do rotacional de \(F=(1,1,x-y)\) na parte do paraboloide \(z=x^2+y^2\) limitada pelo plano \(z=x+y\). 8.29: \(\vec B=\frac{\mu_0I}{2\pi r}\vec u\), \(\vec u=\bigl(-\frac yr,\frac xr,0\bigr)\); S o paraboloide \(z=x^2+y^2\) entre \(z=4\) e \(z=9\); verifique Stokes.
Resolução:
**Estratégia:** o rotacional não depende da superfície, só da borda.

**Passo 1 (8.28).** \(\nabla\times F=(R_y-Q_z,P_z-R_x,Q_x-P_y)=(-1,-1,0)\). Trocamos o paraboloide pelo trecho do plano \(z=x+y\) com a mesma borda: o disco \((x-\frac12)^2+(y-\frac12)^2\le\frac12\), de área \(\frac\pi2\). \(n\,dS=(-1,-1,1)dA\) (para cima). \((\nabla\times F)\cdot n\,dS=2\,dA\). Fluxo \(=2\cdot\frac\pi2=\pi\). Confira no próprio paraboloide: \(n\,dS=(-2x,-2y,1)dA\), integrando \(2x+2y\), e \(\iint(2x+2y)dA=2\cdot1\cdot\frac\pi2=\pi\).

**Passo 2 (8.29).** \(\vec B=\frac{\mu_0I}{2\pi}\frac{(-y,x,0)}{x^2+y^2}\). Fora do eixo z, \(\nabla\times\vec B=0\). S não toca o eixo (r vai de 2 a 3), então o fluxo do rotacional é 0. A borda são duas circunferências: a de raio 3 (z = 9), orientada no sentido anti-horário, com \(\oint B\cdot dr=\mu_0I\); e a de raio 2 (z = 4), orientada no sentido oposto, com \(-\mu_0I\). A soma é 0, que confirma Stokes.

**Resposta:** 8.28) \(\pi\) (normal para cima); 8.29) os dois lados valem 0.
**Atenção ao gabarito do livro:** no 8.28 o livro imprime \(2\pi\); o cálculo acima, nos dois modos (plano e paraboloide), dá \(\pi\).
Palavras: exercício 8.28 exercício 8.29 teorema de Stokes paraboloide campo magnético fio duas circunferências verificação circulação nula

## lv-c8-ex8-30-33 | exercicio | Exercícios 8.30 a 8.33: demonstrações com Stokes e Maxwell
Páginas: livro, p. 432 (gabarito: demonstrações)
Enunciado:
8.30: \(F=(x,xy,x^2+y^2)\); S gerada pela rotação de \(z=z(y)\), \(a\le y\le b\), em torno de z: mostre que o fluxo de \(\nabla\times F\) em S é 0. 8.31: o mesmo para o campo magnético \(\vec B\) do fio e a curva \(z=f(y)\), \(0\le y\le l\). 8.32: a partir das equações de Maxwell, deduza a equação de onda para \(\vec E\) e \(\vec B\); proponha uma onda plana e mostre \(c=\frac\omega{\|k\|}\); mostre que as frentes de onda são planos perpendiculares a \(\vec k\). 8.33: deduza a lei de Faraday diferencial a partir da integral.
Resolução:
**Estratégia:** Stokes transforma o fluxo do rotacional na circulação nas bordas.

**Passo 1 (8.30).** S é uma superfície de revolução, e sua borda é formada por circunferências horizontais (r constante, z constante). Em uma delas, \(dz=0\) e \(F\cdot dr=x\,dx+xy\,dy\). \(\oint x\,dx=0\) e, com \(x=\rho\cos t\), \(y=\rho\operatorname{sen}t\): \(\oint xy\,dy=\rho^3\int_0^{2\pi}\cos^2t\operatorname{sen}t\,dt=0\). Cada circulação é 0, então o fluxo é 0.

**Passo 2 (8.31).** A borda de S é formada por circunferências horizontais, e \(\oint B\cdot dr=\mu_0I\) em cada uma que envolve o eixo, com sinais opostos nas duas bordas (orientação induzida). Se a curva \(z=f(y)\) não toca o eixo (\(y>0\) em todo o intervalo), há duas circunferências e as circulações se cancelam; também, \(\nabla\times B=0\) fora do eixo. **Cuidado:** se a curva começa em \(y=0\), a superfície toca o eixo, onde o campo é singular, e a borda é uma só circunferência, com circulação \(\mu_0I\ne0\). A afirmação vale para superfícies que não encontram o eixo.

**Passo 3 (8.32, equação de onda).** No vácuo: \(\nabla\cdot E=0\), \(\nabla\cdot B=0\), \(\nabla\times E=-\partial_tB\), \(\nabla\times B=\mu_0\varepsilon_0\partial_tE\). Aplique o rotacional: \(\nabla\times(\nabla\times E)=\nabla(\nabla\cdot E)-\nabla^2E=-\nabla^2E\). Pelo outro lado, \(\nabla\times(\nabla\times E)=-\partial_t(\nabla\times B)=-\mu_0\varepsilon_0\partial_t^2E\). Logo \(\nabla^2E-\mu_0\varepsilon_0\partial_t^2E=0\). O mesmo cálculo com \(B\) dá \(\nabla^2B-\mu_0\varepsilon_0\partial_t^2B=0\).

**Passo 4 (8.32, onda plana).** Tome \(E=Ae^{i(\vec k\cdot\vec r-\omega t)}\) (a notação do livro omite o i). Então \(\nabla^2E=-\|k\|^2E\) e \(\partial_t^2E=-\omega^2E\). A equação vira \(-\|k\|^2+\mu_0\varepsilon_0\omega^2=0\), isto é, \(\frac\omega{\|k\|}=\frac1{\sqrt{\mu_0\varepsilon_0}}=c\). A fase \(\vec k\cdot\vec r-\omega t=\text{constante}\), em t fixo, é o plano \(\vec k\cdot\vec r=\text{const}\), perpendicular a \(\vec k\): a frente de onda.

**Passo 5 (8.33).** A lei integral é \(\oint_\gamma E\cdot dl=-\frac d{dt}\iint_SB\cdot n\,dS\). Pelo teorema de Stokes, o lado esquerdo é \(\iint_S(\nabla\times E)\cdot n\,dS\). Com S fixa, \(\iint_S\bigl(\nabla\times E+\partial_tB\bigr)\cdot n\,dS=0\) para toda superfície S. Como S é arbitrária e o integrando é contínuo, \(\nabla\times E=-\partial_tB\).

**Resposta:** as demonstrações acima. No 8.31, vale para superfícies que não tocam o eixo do fio.
Palavras: exercício 8.30 exercício 8.31 exercício 8.32 exercício 8.33 teorema de Stokes equações de Maxwell equação de onda onda plana frente de onda lei de Faraday

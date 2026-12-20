---
id: livro-c3-cap5e
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 5: coordenadas cilíndricas e esféricas, exercícios 5.32 a 5.38 resolvidos
disciplina: Cálculo II
assunto: volumes em coordenadas cilíndricas e esféricas, jacobiano elíptico, volume da esfera e do cone por três sistemas, volumes de sólidos limitados por superfícies
origem: Exercícios propostos 5.32 a 5.38 do capítulo 5 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 268-269, com o gabarito das pp. 461-462. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c5-ex5-32 | exercicio | Exercício 5.32: volumes de sólidos com seção elíptica ou hiperbólica
Páginas: livro, p. 268 (gabarito p. 461)
Enunciado:
Calcule \(\iiint_\Omega dx\,dy\,dz\): (1) \(\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1\), \(0\le z\le H\); (2) região interna ao hiperboloide de uma folha \(z=\sqrt{\frac{x^2}{a^2}+\frac{y^2}{b^2}-1}\), entre \(z=-H\) e \(z=H\); (3) sólido limitado por \(z=\cosh y-1\), \(z=2-\cosh y\) e pelos planos \(x=0\), \(x=2\).
Resolução:
**Estratégia:** fatie por seções de área conhecida ou integre a diferença entre as superfícies.

**Passo 1 (1).** Seção elíptica de área \(\pi ab\), altura H: \(\pi abH\).

**Passo 2 (2).** (A superfície é \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1+z^2\).) Em cada altura z, a seção é uma elipse de semieixos \(a\sqrt{1+z^2}\) e \(b\sqrt{1+z^2}\), de área \(\pi ab(1+z^2)\). Volume \(=\int_{-H}^H\pi ab(1+z^2)dz=2\pi ab\bigl(H+\frac{H^3}3\bigr)\).

**Passo 3 (3).** As superfícies se cruzam em \(\cosh y-1=2-\cosh y\), isto é, \(\cosh y=\frac32\), \(y=\pm m\) com \(m=\operatorname{arccosh}\frac32\approx0{,}9624\). A altura entre elas é \((2-\cosh y)-(\cosh y-1)=3-2\cosh y\). Com a largura 2 em x: \(V=2\int_{-m}^m(3-2\cosh y)dy=2(6m-4\operatorname{senh}m)=4(3m-2\operatorname{senh}m)\). Como \(\operatorname{senh}m=\sqrt{\frac94-1}=\frac{\sqrt5}2\), \(V=12m-4\sqrt5\approx2{,}605\).

**Resposta:** \(\pi abH\); \(2\pi ab\bigl(H+\frac{H^3}3\bigr)\); \(4\bigl(3m-2\operatorname{senh}m\bigr)\), \(m=\operatorname{arccosh}\frac32\), isto é, \(12\operatorname{arccosh}\frac32-4\sqrt5\approx2{,}605\).
**Atenção ao gabarito do livro:** o livro imprime \(\frac{4\pi abc}3\) para o item 1 (que é o volume do elipsoide; o cilindro elíptico vale \(\pi abH\)), e, no item 3, "\(4(3m-\operatorname{senh}m)\) com \(m=\frac32\)", que trata \(m\) como \(\cosh m\). O cálculo acima é o que fecha.
Palavras: exercício 5.32 volume cilindro elíptico hiperboloide seção cosseno hiperbólico arco cosseno hiperbólico

## lv-c5-ex5-33-34 | exercicio | Exercícios 5.33 e 5.34: integrais em cilíndricas e jacobiano elíptico
Páginas: livro, p. 268 (gabarito p. 462)
Enunciado:
5.33: calcule \(\iiint_\Omega rz\,dr\,dz\,d\theta\) para (1) \(0\le\theta\le\frac\pi2\), \(2\le r\le4\), \(0\le z\le4\); (2) \(0\le\theta\le2\pi\), \(0\le r\le1\), \(0\le z\le2-2r\); (3) igual ao item 1; (4) \(0\le\theta\le\frac\pi2\), \(0\le z\le2\), \(0\le r\le1-\frac z2\); (5) \(0\le\theta\le\frac\pi2\), \(2\le r\le4\), \(0\le z\le r^2\). 5.34: verifique que \(T:(\theta,r,\tilde z)\mapsto(x,y,z)\), \(x=ar\cos\theta\), \(y=br\operatorname{sen}\theta\), \(z=c\tilde z\), leva \([0,2\pi]\times[0,1]\times[0,2]\) no cilindro elíptico de altura \(2c\).
Resolução:
**Estratégia:** o enunciado pede literalmente \(\iiint rz\,dr\,dz\,d\theta\), sem o fator extra r do volume. Calcule exatamente a integral escrita.

**Passo 1 (5.33.1 e .3).** \(\int_0^{\pi/2}d\theta\int_2^4r\,dr\int_0^4z\,dz=\frac\pi2\cdot6\cdot8=24\pi\).

**Passo 2 (5.33.2).** Em z: \(\frac{(2-2r)^2}2=2(1-r)^2\). Em r: \(\int_0^1r\cdot2(1-r)^2dr=2\cdot\frac1{12}=\frac16\). Em \(\theta\): \(2\pi\cdot\frac16=\frac\pi3\).

**Passo 3 (5.33.4).** Em r: \(\int_0^{1-z/2}r\,dr=\frac{(1-z/2)^2}2\). Em z: \(\frac12\int_0^2z\bigl(1-\frac z2\bigr)^2dz=\frac12\bigl(2-\frac83+1\bigr)=\frac16\). Em \(\theta\): \(\frac\pi2\cdot\frac16=\frac\pi{12}\).

**Passo 4 (5.33.5).** Em z: \(\frac{r^4}2\). Em r: \(\int_2^4r\cdot\frac{r^4}2dr=\frac{4^6-2^6}{12}=336\). Em \(\theta\): \(\frac\pi2\cdot336=168\pi\).

**Passo 5 (5.34).** Se \((\theta,r,\tilde z)\) percorre o paralelepípedo, então \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=r^2\in[0,1]\) e \(z=c\tilde z\in[0,2c]\). Isso é exatamente o cilindro elíptico \(\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1\), \(0\le z\le2c\). O jacobiano é \(abc\,r\) (o determinante de \(\partial(x,y,z)/\partial(r,\theta,\tilde z)\) é \(ab\,r\cdot c\)), positivo, e portanto a correspondência é invertível fora do eixo \(r=0\). O volume resultante é \(\int abc\,r=2\pi\cdot\frac12\cdot2\cdot abc=2\pi abc\), igual a \(\pi ab\cdot2c\).

**Resposta:** 5.33) \(24\pi\); \(\frac\pi3\); \(24\pi\); \(\frac\pi{12}\); \(168\pi\). 5.34) o jacobiano é \(abc\,r\) e a imagem é o cilindro elíptico.
**Atenção ao gabarito do livro:** o item 3 repete o item 1; o livro imprime \(\frac\pi3\) para ele, o que corresponde ao item 2. Calculado como escrito, o item 3 vale \(24\pi\).
Palavras: exercício 5.33 exercício 5.34 coordenadas cilíndricas integral tripla jacobiano abc elíptico cilindro transformação

## lv-c5-ex5-35 | exercicio | Exercício 5.35: integrais em coordenadas esféricas
Páginas: livro, pp. 268-269 (gabarito p. 462)
Enunciado:
Calcule \(\iiint_Df(r,\theta,\phi)\,dr\,d\phi\,d\theta\) com \(f=r^2\operatorname{sen}\theta\) (aqui \(\theta\) é o ângulo a partir do eixo z): (1) \(0\le\theta\le\theta_0\), \(0\le r\le R\), \(0\le\phi\le2\pi\); (2) \(0\le\theta\le\theta_0\), \(0\le r\le\frac H{\cos\theta}\), \(0\le\phi\le2\pi\); (3) a região da figura 5.87, com \(\cos\theta_0=\frac HR\); (4) \(\frac{3\pi}4\le\theta\le\pi\), \(0\le r\le\cos\theta\), \(0\le\phi\le\frac\pi2\).
Resolução:
**Estratégia:** o integrando \(r^2\operatorname{sen}\theta\) já é o elemento de volume esférico, então cada integral é um volume.

**Passo 1 (1).** Calota (cone mais esfera): \(2\pi\int_0^{\theta_0}\operatorname{sen}\theta\,d\theta\int_0^Rr^2dr=\frac{2\pi R^3}3(1-\cos\theta_0)\).

**Passo 2 (2).** Cone \(\theta\le\theta_0\) cortado pelo plano \(z=H\) (o limite \(r=\frac H{\cos\theta}\) é esse plano): \(2\pi\int_0^{\theta_0}\operatorname{sen}\theta\frac{H^3}{3\cos^3\theta}d\theta=\frac{2\pi H^3}3\cdot\frac12\bigl(\sec^2\theta_0-1\bigr)=\frac{\pi H^3\tan^2\theta_0}3\). (É o volume de um cone de altura H e raio \(H\tan\theta_0\), \(\frac13\pi(H\tan\theta_0)^2H\).) O texto do livro mostra o limite sem a fração visível; esta é a leitura coerente com o item 3.

**Passo 3 (3).** Da figura 5.87: o sólido é a fatia da esfera de raio R entre os planos \(z=0\) e \(z=H\). O volume é \(\int_0^H\pi(R^2-z^2)dz=\pi\bigl(R^2H-\frac{H^3}3\bigr)\). Em esféricas, isso é o cone de altura H (item 2) mais a parte esférica fora do cone entre \(\theta_0\) e \(\frac\pi2\): \(\frac{\pi H^3\tan^2\theta_0}3+\frac{2\pi HR^2}3=\pi R^2H-\frac{\pi H^3}3\), pois \(\tan^2\theta_0=\frac{R^2-H^2}{H^2}\).

**Passo 4 (4).** Para \(\theta\in[\frac{3\pi}4,\pi]\), \(\cos\theta<0\); o limite \(r\le\cos\theta\) é negativo, então tome o módulo, \(r\le|\cos\theta|\). \(\int_0^{|\cos\theta|}r^2dr=\frac{|\cos\theta|^3}3\). Faça \(u=|\cos\theta|=-\cos\theta\), então \(\operatorname{sen}\theta\,d\theta=du\) e \(u\) vai de \(\frac{\sqrt2}2\) a 1: \(\int_{3\pi/4}^\pi\operatorname{sen}\theta|\cos\theta|^3d\theta=\int_{\sqrt2/2}^1u^3du=\frac14\bigl(1-\frac14\bigr)=\frac3{16}\). Com o fator \(\frac13\) e a largura em \(\phi\) igual a \(\frac\pi2\): \(\frac\pi2\cdot\frac13\cdot\frac3{16}=\frac\pi{32}\).

**Resposta:** \(\frac{2\pi R^3(1-\cos\theta_0)}3\); \(\frac{\pi H^3\tan^2\theta_0}3\); \(\pi\bigl(R^2H-\frac{H^3}3\bigr)\); \(\frac\pi{32}\).
**Atenção ao gabarito do livro:** o livro imprime \(\frac\pi{48}\) no item 4; com \(r\le|\cos\theta|\) o valor é \(\frac\pi{32}\) (conferido numericamente). Se o enunciado fosse lido com sinal, o resultado seria \(-\frac\pi{32}\). Em outras palavras, nenhuma leitura dá \(\frac\pi{48}\).
Palavras: exercício 5.35 coordenadas esféricas volume calota cone plano fatia da esfera ângulo polar

## lv-c5-ex5-36-37 | exercicio | Exercícios 5.36 e 5.37: volume da esfera e do cone por três métodos
Páginas: livro, p. 269 (gabarito p. 462)
Enunciado:
5.36: mostre que o volume da esfera de raio R é \(\frac{4\pi R^3}3\) por integração cartesiana, cilíndrica e esférica. 5.37: mostre que o volume do cone \(z=\frac HR\sqrt{x^2+y^2}\), \(x^2+y^2\le R^2\) é \(\frac{\pi R^2H}3\), pelos três métodos.
Resolução:
**Estratégia:** escreva o mesmo volume em cada sistema e confira que dá o mesmo número.

**Passo 1 (5.36, cartesianas).** \(V=2\int_{-R}^R\int_{-\sqrt{R^2-x^2}}^{\sqrt{R^2-x^2}}\sqrt{R^2-x^2-y^2}\,dy\,dx\). A integral interna é a área de um semicírculo: \(\int_{-c}^c\sqrt{c^2-y^2}\,dy=\frac{\pi c^2}2\), com \(c^2=R^2-x^2\). Logo \(V=2\int_{-R}^R\frac\pi2(R^2-x^2)dx=\pi\bigl(2R^3-\frac{2R^3}3\bigr)=\frac{4\pi R^3}3\).

**Passo 2 (5.36, cilíndricas).** \(V=\int_0^{2\pi}\int_0^R2\sqrt{R^2-r^2}\,r\,dr\,d\theta=2\pi\cdot\frac{2R^3}3=\frac{4\pi R^3}3\) (pois \(\int_0^R r\sqrt{R^2-r^2}dr=\frac{R^3}3\)).

**Passo 3 (5.36, esféricas).** \(V=\int_0^{2\pi}\int_0^\pi\int_0^R\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac{R^3}3=\frac{4\pi R^3}3\).

**Passo 4 (5.37, cartesianas).** \(V=\iint_{x^2+y^2\le R^2}\bigl(H-\frac HR\sqrt{x^2+y^2}\bigr)dA\) (altura do teto \(z=H\) até o cone). Em cartesianas, a integral é a mesma que em polares, só mais trabalhosa; em polares: \(\int_0^{2\pi}\int_0^RH\bigl(1-\frac rR\bigr)r\,dr\,d\theta=2\pi H\bigl(\frac{R^2}2-\frac{R^2}3\bigr)=\frac{\pi R^2H}3\).

**Passo 5 (5.37, cilíndricas).** Entre o cone \(z=\frac{H}{R}r\) e o plano \(z=H\): \(\int_0^{2\pi}\int_0^R\int_{Hr/R}^Hr\,dz\,dr\,d\theta=\frac{\pi R^2H}3\), como acima.

**Passo 6 (5.37, esféricas).** O ângulo de abertura é \(\tan\varphi_0=\frac RH\). O teto \(z=H\) é \(\rho=\frac H{\cos\varphi}\). \(V=2\pi\int_0^{\varphi_0}\operatorname{sen}\varphi\frac{H^3}{3\cos^3\varphi}d\varphi=\frac{2\pi H^3}3\cdot\frac12(\sec^2\varphi_0-1)=\frac{\pi H^3}3\cdot\frac{R^2}{H^2}=\frac{\pi R^2H}3\).

**Resposta:** os três métodos dão \(\frac{4\pi R^3}3\) para a esfera e \(\frac{\pi R^2H}3\) para o cone.
Palavras: exercício 5.36 exercício 5.37 volume da esfera volume do cone demonstração cartesianas cilíndricas esféricas

## lv-c5-ex5-38 | exercicio | Exercício 5.38: volumes de corpos limitados por superfícies
Páginas: livro, p. 269 (gabarito p. 462)
Enunciado:
Calcule o volume do corpo limitado por: (1) \(z=0\), \(x^2+y^2=1\), \(x+y+z=3\); (2) \(y=x^2\), \(x=y^2\), \(z=0\), \(z=12+y-x^2\); (3) \(x=y^2+z^2\), \(x=y\), \(z=0\); (4) \(z=2-x^2-y^2\), \(z=x^2+y^2\), \(y=1-x^2\), \(y=-1+x^2\).
Resolução:
**Estratégia:** identifique a base no plano xy e as superfícies de cima e de baixo.

**Passo 1 (1).** Base: disco unitário. Altura \(3-x-y\). \(\iint(3-x-y)dA=3\pi\) (os termos \(x\) e \(y\) são ímpares).

**Passo 2 (2).** A base está entre \(y=x^2\) e \(x=y^2\), isto é, \(x^2\le y\le\sqrt x\), \(0\le x\le1\). \(\int_{x^2}^{\sqrt x}(12+y-x^2)dy=12(\sqrt x-x^2)+\frac{x-x^4}2-x^2(\sqrt x-x^2)\). Em x de 0 a 1: \(12\bigl(\frac23-\frac13\bigr)+\frac12\bigl(\frac12-\frac15\bigr)-\bigl(\frac27-\frac15\bigr)=4+\frac3{20}-\frac3{35}=\frac{569}{140}\).

**Passo 3 (3).** Os pontos do sólido satisfazem \(y^2+z^2\le x\le y\) com \(z\ge0\). A projeção no plano yz é o semidisco \((y-\frac12)^2+z^2\le\frac14\), \(z\ge0\). A altura em x é \(y-y^2-z^2=\frac14-\bigl[(y-\frac12)^2+z^2\bigr]\). Com \(s=\) distância ao centro \((\frac12,0)\): \(\int_0^\pi\int_0^{1/2}\bigl(\frac14-s^2\bigr)s\,ds\,d\alpha=\pi\bigl(\frac1{32}-\frac1{64}\bigr)=\frac\pi{64}\).

**Passo 4 (4).** Base: entre \(y=x^2-1\) e \(y=1-x^2\), \(|x|\le1\). A altura é \((2-x^2-y^2)-(x^2+y^2)=2-2x^2-2y^2\), e nessa base ela é \(\ge0\): com \(|y|\le1-x^2\), \(x^2+y^2\le x^2+(1-x^2)^2=1-x^2+x^4\le1\). \(V=\int_{-1}^1\int_{x^2-1}^{1-x^2}(2-2x^2-2y^2)dy\,dx\). Em y: \(2(2-2x^2)(1-x^2)-\frac43(1-x^2)^3=4(1-x^2)^2-\frac43(1-x^2)^3\). Em x: \(4\cdot\frac{16}{15}-\frac43\cdot\frac{32}{35}=\frac{64}{15}-\frac{128}{105}=\frac{320}{105}=\frac{64}{21}\).

**Resposta:** \(3\pi\); \(\frac{569}{140}\); \(\frac\pi{64}\); \(\frac{64}{21}\).
**Atenção ao gabarito do livro:** o gabarito impresso traz uma lista de cinco valores para quatro itens (aparece um \(\frac{321\pi}2\) a mais), e o primeiro valor impresso é \(\pi\) em vez de \(3\pi\). Os valores acima, conferidos numericamente, são: \(3\pi\), \(\frac{569}{140}\), \(\frac\pi{64}\) e \(\frac{64}{21}\).
Palavras: exercício 5.38 volume corpo limitado superfícies cilindro plano paraboloide base projeção

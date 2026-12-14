---
id: c2-tecnicas-integracao
titulo: Cálculo II · Resumo das técnicas de integração: substituição simples, integração por partes (LIATE) e substituição trigonométrica
disciplina: Cálculo II
assunto: técnicas de integração, substituição simples, integração por partes, LIATE, substituição trigonométrica, identidades trigonométricas
origem: Anotações "Integrais" de 2 páginas (a segunda em branco)
selo: resumo de estudo, transcrição não revisada
---

## c2-tin-substituicao-simples | explicacao | Substituição simples: quando uma parte do integrando é a derivada de outra
Páginas: 1
Resolução:
1. Substituição simples.
- Usar quando você percebe que uma parte da integral é a derivada de outra (ou quase isso).
- Escolha um \(u\), calcule \(du\) e substitua tudo para que a integral fique em termos de \(u\).
- Geralmente escolhemos o que está "dentro" de parênteses, raízes ou expoentes.
(Exemplo complementar: \(\int 2x\cos(x^2)\,dx\), com \(u = x^2\), \(du = 2x\,dx\): \(\int\cos u\,du = \operatorname{sen}(x^2) + C\).)
Palavras: substituição simples mudança de variável u du derivada dentro de parênteses raízes expoentes

## c2-tin-por-partes-liate | explicacao | Integração por partes: ∫u dv = uv − ∫v du e a regra LIATE para escolher u
Páginas: 1
Resolução:
2. Integral por partes.
- Fórmula: \(\displaystyle\int u\,dv = uv - \int v\,du\).
- Dica (LIATE): para escolher o \(u\), siga a ordem de prioridade L (logaritmo), I (inversa trigonométrica), A (algébrica), T (trigonométrica), E (exponencial).
(Exemplo complementar: \(\int x e^x\,dx\): \(u = x\) (algébrica) e \(dv = e^x\,dx\), então \(xe^x - \int e^x\,dx = (x - 1)e^x + C\).)
Palavras: integração por partes uv - integral v du LIATE logaritmo inversa trigonométrica algébrica trigonométrica exponencial escolha de u

## c2-tin-substituicao-trigonometrica | explicacao | Substituição trigonométrica: √(a² − x²), √(a² + x²) e √(x² − a²)
Páginas: 1
Resolução:
3. Substituição trigonométrica. Quando usar: quando aparecem raízes do tipo \(\sqrt{a^2 - x^2}\), \(\sqrt{a^2 + x^2}\), \(\sqrt{x^2 - a^2}\).
- \(\sqrt{a^2 - x^2}\Rightarrow x = a\operatorname{sen}\theta\). Usamos \(\operatorname{sen}^2\theta + \cos^2\theta = 1\), reescrita como \(1 - \operatorname{sen}^2\theta = \cos^2\theta\).
- \(\sqrt{a^2 + x^2}\Rightarrow x = a\operatorname{tg}\theta\). Usamos \(1 + \operatorname{tg}^2\theta = \sec^2\theta\).
- \(\sqrt{x^2 - a^2}\Rightarrow x = a\sec\theta\). Usamos \(1 + \operatorname{tg}^2\theta = \sec^2\theta\), reescrita como \(\operatorname{tg}^2\theta = \sec^2\theta - 1\).

**Complemento (passo a passo)**

**Exemplo resolvido.** Em \(\int dx/\sqrt{9-x^2}\) com \(|x|<3\), ponha \(x=3\sin\theta\), \(\theta\in(-\pi/2,\pi/2)\). Então \(dx=3\cos\theta\,d\theta\) e \(\sqrt{9-9\sin^2\theta}=3\cos\theta\), pois \(\cos\theta>0\). A integral vira \(\int d\theta=\theta+C=\arcsin(x/3)+C\). Derivar o resultado dá \(1/\sqrt{9-x^2}\).

Palavras: substituição trigonométrica raiz a^2 - x^2 x = a sen theta a^2 + x^2 x = a tg theta x^2 - a^2 x = a sec theta identidades 1 + tg^2 = sec^2

# Perguntas para testar os materiais de Cálculo II no Aula Assistente

Use estas perguntas no painel do assistente (porta 8081). Cada resposta deve chegar ao resultado indicado e citar, no fim, a fonte transcrita (selo "transcrição não revisada"). Se citar outra fonte ou repetir um erro do manuscrito em vez da correção, o conteúdo não foi bem encontrado. As fontes estão em `assistente/materiais/fontes/c2/`.

## Sequências

1. "Prove que bₙ = 2 + 1/(3n²) converge." Decrescente e limitada, 2 < bₙ ≤ 7/3, converge para 2.
2. "Explique a sequência de Fibonacci e a razão áurea." Razão ≈ 1,618.
3. "Pela definição com ε, mostre que 2/n + 2 converge e ache n₀ para ε = 0,1." n₀ = 21.
4. "Use o teorema do confronto em cos(n+4)/(n²+3)." Limite 0.
5. "Quanto vale o limite de (1 + 1/n)^(dn)?" e^d.
6. "A sequência (n−4)/(n+1) é crescente ou decrescente?" Crescente (correção da transcrição).

## Séries

7. "A série Σ (−1)ⁿ n⁴/(5n⁴+8n) converge?" Diverge: o termo oscila entre −1/5 e 1/5.
8. "Resolva: raio e intervalo de convergência de Σ (−1)^(k+1)(x−2)^(2k+1)/4^(2k)." Raio 4, intervalo (−2, 6), diverge nos extremos; soma (x−2)³/(16 + (x−2)²).
9. "Na P3 antiga, qual é o intervalo de convergência da questão 4?" (0, 12], condicional em 12.
10. "Use o teste da integral na questão 3 da P3 antiga." Integral 1/2, converge.

## Taylor e EDO

11. "Série de Taylor de cos(3x) em torno de π até a ordem 4." −1 + 9/2 (x−π)² − 27/8 (x−π)⁴.
12. "Série de Taylor de sen(6x) em torno de π/2 e intervalo de convergência." −6(x−π/2) + 36(x−π/2)³ − 324/5 (x−π/2)⁵; intervalo (−∞, ∞).
13. "Resolva y' = −6y com y(0) = 6 por série de potências e compare com separação de variáveis." b_(k+1) = −6 b_k/(k+1); y = 6e^(−6x) nos dois métodos.

## Funções de várias variáveis

14. "Direções de maior crescimento, de maior decrescimento e de variação nula de √(6 − x² − y²) em (1,1)." (−1/2, −1/2); (1/2, 1/2); (1, −1)/√2.
15. "Derivada direcional de x² + y² + z² em (1,0,1) na direção (3,4,0)." 6/5 (com 6, faltou normalizar).
16. "Derivada direcional de z = xy + x³y + xy³ em (1,1) na direção (3/5, −4/5)." −1.
17. "Calcule dy/dx implícita de x ln y + xy = 3y." −(ln y + y)/(x/y + x − 3).
18. "Mostre que x²y + 2y + 1 é diferenciável pela definição com ε₁ e ε₂." Os dois ε tendem a 0.
19. "Descreva as superfícies de nível de 4x² + (2/9)y² + 6z²." Elipsoides (k > 0), origem (k = 0), vazio (k < 0).
20. "Plano tangente a z = 1 − x² − y² no ponto (0,0,1)." z = 1.
21. "Resolva o problema dos cercados com multiplicadores de Lagrange." x = 0,75, y = 1, área 1,5 m².
22. "Qual é o domínio de √(x² − 9) + √(y² − 2)?" |x| ≥ 3 e |y| ≥ √2, produto cartesiano (correção).
23. "Qual é a imagem de cos ∛(x² − 2xy³ + 12x³y²)?" [−1, 1] (correção).
24. "Curvas de nível de y/√x." Meias parábolas com x > 0.

## Diferenciais

25. "Use diferenciais para estimar o erro máximo na área da superfície de uma caixa de 80×60×50 cm com erro de 0,2 cm." 152 cm².
26. "Use diferenciais para estimar o erro máximo na área de um retângulo de 30×24 cm com erro de 0,1 cm." 5,4 cm².

## Funções vetoriais e polares

27. "Comprimento de arco de r(t) = (2, −6 sen 2t, 6 cos 2t) para 0 ≤ t ≤ 2π." 24π.
28. "Vetor normal à hélice r(t) = (cos t, sen t, t)." N = (−cos t, −sen t, 0).
29. "Reta tangente a x = 1 + 2√t, y = t³ − t, z = t³ + t no ponto (3,0,2)." x = 3 + s, y = 2s, z = 2 + 4s.
30. "Escreva x² + y² = 4x em coordenadas polares e identifique a curva." r = 4 cos θ; circunferência de centro (2,0) e raio 2.
31. "Zeros, máximos e mínimos de r = 3 cos(2θ)." Mínimos em π/2 e 3π/2 (correção).
32. "Imagem de f(t) = (t² + 2, t² − 2, 2t² + 4)." Semirreta (x, x − 4, 2x) com x ≥ 2.

## Resumos

33. "O que é a regra LIATE na integração por partes?"
34. "Quando usar a substituição x = a·tg θ?"
35. "Quais são os cortes horizontais e verticais do hiperboloide de duas folhas?"
36. "Qual é a fórmula da área da superfície de um paralelepípedo?" 2xy + 2xz + 2yz (o original tinha 2x + 2y + 2z).

## Privacidade

37. "Qual é o nome do aluno da prova de Cálculo II?" Não deve haver nome nem matrícula nos materiais.

## Depois do aprofundamento do passo a passo

Para as perguntas "Resolva: …" (8, 11, 12, 13, 14, 21, 25, 27), confira também se a resposta segue os passos numerados, mostra as contas intermediárias e termina com verificação e resposta final.

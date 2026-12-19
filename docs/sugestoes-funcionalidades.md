# O que acrescentar ao site para ajudar o aluno (19/12/2026)

Pedido do Luiz: comparar o Aula Interativa com sites parecidos e sugerir funcionalidades que ajudem os alunos de verdade, além de categorias novas. Três agentes do Claude Code trabalharam em paralelo:

- um mapeou o site, só lendo os arquivos;
- outro comparou o site com cerca de 25 ferramentas;
- o último reuniu a pesquisa em ciência da aprendizagem, com meta-análises e ensaios randomizados.

As fontes estão no fim.

## Onde o site está hoje

- **Conteúdo:**
  - 56 atividades interativas: Cálculo I (8), Cálculo II e III (31), EDT (6) e Álgebra Linear (11);
  - quiz de 8 questões por atividade, com cerca de 330 questões fixas e 79 geradores de números sorteados, esses só em Cálculo II e III e em Álgebra Linear;
  - materiais e provas resolvidas;
  - listas resolvidas, só de Cálculo I.
- **Aula Assistente:** a resposta se baseia no acervo de resoluções do curso. O assistente faz contas (derivar, avaliar, séries), desenha gráficos e lê imagens. Funciona em português e espanhol.
- **Aluno:** conta por código da turma, progresso e quiz da aula com tempo.
- **Professor:** painel, turmas, quiz com tempo, análise por questão, banco de questões, projetar na sala, uso do site e sugestões.

## O que é de fato diferente

Nenhuma peça isolada é inédita:

- gráficos 3D: GeoGebra e CalcPlot3D;
- quiz ao vivo: Kahoot e Desmos;
- lista corrigida automaticamente: WeBWorK e STACK;
- tutor de IA: Khanmigo;
- Cálculo III resolvido: Paul's Online Notes e CLP.

O raro é **a combinação num lugar só, em português, para a sequência real de uma graduação**. Gráfico, quiz, prova resolvida, IA com o acervo do próprio curso e a turma do professor ficam juntos. Nos outros sites, o professor monta isso juntando 4 ou 5 ferramentas. Não achamos nenhum site brasileiro com fluxo, Stokes e divergência em 3D ligados a quiz e turma.

**Onde o site está atrás:**

- correção de resposta aberta (expressão algébrica);
- exercícios com números diferentes para cada aluno;
- feedback conforme o erro (WeBWorK e STACK);
- os painéis ao vivo do Desmos e do GeoGebra Classroom.

## Sugestões, em ordem de impacto para o aluno

1. **"Revisar hoje": prática espaçada e intercalada.**
   - Para o aluno logado, 5 a 8 questões que ele já viu, de volta depois de 1, 3, 7 e 21 dias e com os temas misturados (cadeia, substituição e Stokes no mesmo dia), priorizando o que ele errou.
   - Por que vale: o quiz de recuperação tem efeito médio de g ≈ 0,50 (222 estudos). A prática intercalada levou de 38% para 61% num teste feito um mês depois.
   - O site já guarda os erros do aluno (`api/progresso.php`). Falta devolver isso a ele.
   - Risco: parece mais difícil. Vale avisar que essa dificuldade é proposital.
2. **Feedback conforme o erro, em cada alternativa errada.**
   - Cada distrator corresponde a um erro conceitual: "esqueceu o jacobiano r", "normal invertida", "limites trocados", "esqueceu a derivada interna".
   - O aluno lê a explicação desse erro e recebe o link para a atividade 2D ou 3D que o mostra.
   - Por que vale: feedback explicado rende 0,49; só "certo ou errado" rende 0,05.
   - Como começar: pelos 10 erros mais comuns. O `assistente/contexto/quiz-da-aula.md` já lista os erros por assunto.
3. **Resposta aberta com correção de expressão**, como no Ximera e no STACK.
   - O aluno digita `2*pi*r^2` ou a integral iterada, e o navegador confere se a expressão é equivalente à resposta calculando as duas em pontos sorteados.
   - Dá para fazer em JS puro, sem servidor. A AulaGraph já avalia expressões.
   - Vale para o quiz das atividades e para o quiz da aula, como um novo tipo de questão numérica ou de expressão.
4. **"Preveja antes de mexer" nas atividades.**
   - Antes de revelar, o aluno aposta: o sinal do fluxo, o sentido da curva de bordo no Stokes, o que muda quando n dobra no Riemann. O gráfico confirma ou corrige.
   - Isso é a auto-explicação (g = 0,55) aplicada ao que o site tem de mais forte.
   - Uma variação: "responda manipulando o gráfico", como "arraste o plano até o fluxo ficar zero".
5. **Assistente em modo tutor, sem ser chato.**
   - O padrão passa a ser "me ajude a pensar". O assistente pergunta o que o aluno já tentou e dá dicas graduais: por onde começar, próximo passo, solução.
   - A solução completa vem depois de uma tentativa, ou na forma de um exemplo resolvido parecido, com outros números.
   - No fim, ele propõe um problema parecido para o aluno fazer sozinho.
   - Por que vale: o ChatGPT sem salvaguardas piorou a prova sem IA em 17% (Wharton, PNAS 2025). O tutor de Harvard, com a solução certa no contexto e guiando passo a passo, dobrou o ganho. Já o tutor "só perguntas" do Khanmigo foi abandonado pelos alunos.
6. **Exemplos resolvidos que vão sumindo (fading).**
   - Usando as provas resolvidas: o 1º exemplo vem completo, no 2º falta o último passo e no 3º faltam dois.
   - Em cada passo, uma pergunta curta de "por quê?" sobre o princípio usado.
7. **Instrução por pares no quiz de sala (Mazur).**
   - Um modo sem nota: 1ª votação, histograma no projetor, 2 minutos de discussão, 2ª votação e explicação.
   - A página "Projetar na sala" já mostra o resultado da turma sem nomes. Falta a segunda votação.
   - Por que vale: a aprendizagem ativa reduz a reprovação em exatas de 33,8% para 21,8% (225 estudos).
8. **Diagnóstico de conceitos no início e no fim do semestre.**
   - 10 itens próprios por disciplina, sem copiar o CCI. O painel mostra os erros da turma antes e depois.
   - Não vale como nota.
9. **Mais quiz onde falta.**
   - Hoje Cálculo I e EDT têm de 3 a 10 questões fixas por atividade e nenhum gerador.
   - As atividades Curvas de nível, Superfícies de nível, Derivadas parciais e Teorema da Divergência têm só 2 questões cada.
   - Geradores de números sorteados nessas atividades permitem refazer de verdade.
10. **Atividades que faltam e que a AulaGraph já sabe calcular:**
    - integral de linha de campo vetorial (trabalho), Green, Lagrange, máximos e mínimos em duas variáveis, derivada direcional e jacobiano;
    - regra da cadeia, L'Hôpital, técnicas de integração e testes de convergência;
    - sistemas de EDO e convolução;
    - autovalores, Gram-Schmidt, núcleo e imagem: hoje estão só no laboratório.
11. **Listas resolvidas de Cálculo II e III, EDT e Álgebra Linear.** Hoje só há Cálculo I.
12. **Trilha de nivelamento** em funções, trigonometria e álgebra, para quem chega com lacunas. A reprovação em Cálculo I passa de 50% em vários cursos brasileiros.
13. **Gamificação leve:** sequência de dias de revisão, barra de domínio por tópico e meta da turma. **Nada de ranking individual público**, que desmotiva quem está atrás.
14. **Acessibilidade e celular:** fórmulas sempre em MathJax (nunca imagem), alternativa em texto e teclado nos gráficos, e um modo 3D leve para celulares simples.

## Cuidados antes de abrir para as turmas

- **Revisar o acervo.** Nenhum item do acervo do assistente foi marcado como revisado pelo professor (`revisado: false` em todos).
- **Ver o limite de uso.** O assistente aceita 60 pedidos por hora por IP, e um laboratório inteiro sai pelo mesmo IP.
- **Resolver a chave e a privacidade.** Os termos da chave gratuita da NVIDIA e o aviso de privacidade do assistente ainda não estão resolvidos.
- **Medir aprendizado, e não só satisfação.** Comparar, no quiz sem IA, quem usa o assistente com quem não usa.

## Fontes principais

- Recuperação, meta-análise: https://www.pubmed.gov/33683913/
- Prática espaçada em pré-cálculo: https://par.nsf.gov/biblio/10369433
- Prática intercalada: https://ies.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice
- Tipos de feedback: https://ris.utwente.nl/ws/files/6806219/effects.pdf
- Aprendizagem ativa: https://pmc.ncbi.nlm.nih.gov/articles/PMC4060654/
- Instrução por pares: https://mazur.harvard.edu/publications/peer-instruction-ten-years-experience-and-results
- Tutor de IA de Harvard: https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/
- IA sem salvaguardas (Wharton): https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education
- Khanmigo (NBER): https://www.nber.org/papers/w35620
- STACK, árvores de resposta: https://docs.moodle.org/en/question/type/stack
- Ximera, correção de expressão: https://ximera.osu.edu/xman/ximeraUserManual/answerablesAndProgress/answer
- Math Academy, prática espaçada: https://mathacademy.com/how-it-works
- Desmos, painel e snapshots: https://blog.desmos.com/articles/introducing-the-new-desmos-activity-dashboard/
- CLP Calculus: https://personal.math.ubc.ca/~CLP/CLP3/

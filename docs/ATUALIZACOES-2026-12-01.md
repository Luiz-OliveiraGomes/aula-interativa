# Atualizações de 01/12/2026

Esta atualização reúne melhorias nas 36 atividades do Aula Interativa, trilhas de estudo, quizzes e materiais de Cálculo II e III. O pacote `aulainterativa-site-completo-20261201.zip` foi comparado com o repositório: seus **4.159 arquivos coincidem byte a byte com a revisão `6c71ec2`**, antes desta ampliação da documentação e das novas capturas de tela.

## Correções de texto por atividade

| Atividade | Correções |
| --- | --- |
| Seções Cônicas | “Semi-eixo maior paralelo ao eixo y” na segunda orientação da elipse. |
| Stokes | Grafia de “móvel”. |
| Transformações Lineares | Grafia de “Transformações” e descrição da atividade na página inicial. |
| Independência Linear e LILD | Títulos “Independência” e “Dependência e Independência Linear em Rn”; “algum λ ≠ 0” e “à coluna”. |
| Operadores Lineares | “arrastando” e “e da translação” no título das definições. |
| Limite de Duas Variáveis | “uma equação” e “a seguir”. |
| Ciclóides | Espaçamento das expressões de seno e cosseno; “sistema de coordenadas”. |

## Melhorias didáticas

- **Limite de Duas Variáveis:** bloco “Ideia central”, valores de L₁ e L₂ e exemplo em que o limite existe, para comparar com situações em que caminhos distintos produzem resultados distintos.
- **Stokes:** hipóteses do teorema e compatibilidade entre a normal da superfície e a orientação da curva, pela regra da mão direita.
- **Série de Potência:** ressalva sobre a representação por Taylor, uso de `r` para a razão da série do exemplo e intervalo de convergência corrigido para **(−2, 6)**, com discussão dos extremos. O parâmetro `r` desse exemplo não deve ser confundido com o raio de convergência.
- **Soma Direta em R² e R³:** relação `dim(E₁ ⊕ E₂) = dim(E₁) + dim(E₂)` e dimensões dos subespaços dos exemplos.

## Navegação entre as 36 atividades

As trilhas sugeridas organizam **11 atividades de Álgebra Linear** e **25 atividades de Cálculo**. O topo informa a posição “n de N” e os **Requisitos para entender**. O final oferece atividade anterior, próxima atividade e retorno ao catálogo.

Na página inicial, cada cartão também apresenta requisitos. O botão **Explorar atividades ↓** leva ao catálogo. Os termos “Antes” foram substituídos por “Requisitos para entender”.

Os arquivos compartilhados `js/activity-extras.js` e `css/activity-extras.css` são carregados nas 36 atividades. O menu recebe o acesso aos materiais, e cada atividade possui um cartão de entrada para seu quiz e, quando disponível, links de apoio relacionados.

## Quizzes em página própria

Cada atividade abre seu quiz em `/quiz/?atividade=<pasta>`:

- **190 questões fixas**, das quais **68 referenciam exercícios do livro** *Cálculo III: Funções de Várias Variáveis*, de David A. Zavaleta Villanueva e Hector L. Carrion Salazar.
- **79 geradores**, que sorteiam parâmetros e montam enunciado, resposta e resolução.
- **8 questões por rodada**, misturando questões fixas e geradas conforme o banco disponível.
- Enunciados com os objetos matemáticos necessários explicitados; fórmulas renderizadas com MathJax local.
- Correção imediata e contagem de questões respondidas e acertos; o aluno pode tentar novamente.
- Opção **Ver resolução**, com os passos e a resposta, nas questões fixas e geradas.
- Respostas numéricas aceitam frações, `pi`, `raiz`, `sqrt`, vírgula decimal, potências e funções admitidas pelo analisador de expressões, sem `eval`.
- A resposta aproximada é comparada usando uma tolerância numérica.

O histórico das questões fixas **respondidas** fica no `localStorage` do navegador. Novas rodadas priorizam as ainda não respondidas. Quando todas forem respondidas, o histórico do ciclo é reiniciado. Os geradores não mantêm um histórico global de todas as combinações e podem repetir valores. Não há conta de aluno nem sincronização de progresso entre dispositivos.

![Quiz de integral dupla em página própria](imagens/quiz-integral-dupla-20261201.png)

## Biblioteca de materiais

A página `/materiais/` reúne **22 arquivos PDF**, incluídos no repositório:

| Grupo | Quantidade | Conteúdo |
| --- | ---: | --- |
| Livro de Cálculo III | 1 | Funções de várias variáveis, integrais e campos vetoriais. |
| Notas de Cálculo II | 6 | Sequências, séries infinitas, séries alternadas, séries de potência, sistemas de coordenadas e funções de várias variáveis. |
| Slides de Cálculo III | 7 | Integral dupla, mudança de coordenadas, integral tripla, Campos Vetoriais 1–3 e superfícies parametrizadas. |
| Provas e gabaritos | 8 | Materiais de 2024.2 e 2025.2, em seção separada. |

Recursos da biblioteca:

- Acesso pelo menu, pelo aviso da página inicial e pelos links das atividades.
- Índice de seções e filtro de notas e slides por disciplina.
- Botões para abrir o PDF no navegador ou baixar o arquivo.
- Descrições dos assuntos e links para atividades e quizzes relacionados.
- Provas e gabaritos organizados em `materiais/provas/`.
- Remoção do link pessoal do OneDrive do rodapé do gabarito da P2 de 2025.2.

![Página de materiais de estudo](imagens/materiais-20261201.png)

Os materiais preservam a autoria indicada em seus documentos. Sua presença no repositório não altera os direitos autorais dos autores.

## Acessibilidade e compartilhamento

- Revisão dos atributos `alt` das imagens.
- Metadados Open Graph e de prévia do Twitter na página inicial, com título, descrição e imagem de compartilhamento.
- Controles dos quizzes com rótulos e mensagens de estado; filtros dos materiais indicam a seleção com `aria-pressed`.

## Verificações realizadas

O teste `tests/check-quiz.cjs` foi executado com sucesso:

- **118.500 instâncias** dos 79 geradores, sem problemas nas verificações de estrutura.
- **7.500 comparações numéricas**, em 25 modelos selecionados, sem divergências acima da tolerância do teste.

O banco fixo contém 190 questões em 36 atividades. As expressões de resposta numérica foram verificadas quanto à leitura pelo analisador, e as alternativas corretas quanto à posição válida. Isso não equivale a uma conferência matemática independente de todas as 190 questões, nem de todos os modelos geradores.

As imagens desta documentação são capturas das páginas reais executadas em uma prévia local. A conferência do pacote e a publicação no GitHub não comprovam uma implantação na hospedagem da UFRN.

```sh
node tests/check-quiz.cjs
```

Os testes anteriores de superfícies, Raup, coordenadas e integrais continuam disponíveis em `tests/`.

## Execução e hospedagem

O site continua usando PHP, JavaScript e as bibliotecas incluídas em `vendor/`. Não é necessário modelo de IA nem chave de API. O teste de IA/RAG permanece desativado.

Para executar a aplicação completa, use um servidor com PHP e PDO SQLite, conforme o README. O GitHub armazena o código, a documentação e os PDFs; o GitHub Pages sozinho não executa as páginas PHP nem o contador de visitantes.

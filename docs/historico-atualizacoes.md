# Histórico de atualizações

Registros por data que ficavam no README, do mais recente para o mais antigo. O que o site oferece hoje está no [README](../README.md).

## 13/12/2026

- A **AulaGraph**, biblioteca própria do projeto, desenha os gráficos das atividades migradas. [Guia da migração](aulagraph-migracao.md)
- Os gráficos 3D usam uma grade XY que deixa visíveis as partes da figura abaixo do plano. Na integral dupla, o corte e as setas mostram a ordem de integração dos Tipos I e II.
- Entraram no catálogo **Superfícies Quádricas, Curvas de Nível, Superfícies de Nível, Derivadas Parciais e Teorema da Divergência**, com questões próprias nos quizzes.
- O catálogo e os quizzes foram ajustados para telas pequenas. Os controles e o gráfico de Curvas Planas se reorganizam em uma coluna no celular.

O código da biblioteca, a demonstração e os testes próprios ficam no [repositório AulaGraph](https://github.com/Luiz-OliveiraGomes/aulagraph).

## 01/12/2026

### Quizzes e resoluções

Cada atividade oferece o botão **Fazer o quiz**, que abre uma página própria em `/quiz/?atividade=<pasta>`. São **190 questões fixas**, incluindo **68 baseadas no livro de Cálculo III do professor**, e **79 geradores** de exercícios com valores sorteados. Os enunciados identificam as curvas, superfícies e demais objetos necessários para resolver cada problema.

As rodadas têm **8 questões**, com correção imediata, contagem de acertos e a opção **Ver resolução**, que mostra os passos e a resposta. As fórmulas usam o MathJax incluído no projeto. Respostas numéricas aceitam frações, vírgula decimal, `pi`, `raiz(2)`, `sqrt(2)` e outras expressões, interpretadas sem `eval`.

O navegador salva quais questões fixas foram respondidas e as próximas rodadas priorizam as que faltam. Depois de esgotar o banco fixo, o ciclo reinicia. Os exercícios gerados podem repetir combinações de valores; o progresso não é compartilhado entre navegadores ou dispositivos.

![Quiz de integral dupla com questões, fórmulas e acesso às resoluções](imagens/quiz-integral-dupla-20261201.png)

### Trilhas e materiais de estudo

- Trilhas de **11 atividades de Álgebra Linear** e **25 de Cálculo**, com a posição “n de N” no topo.
- **Requisitos para entender** nas atividades e nos cartões da página inicial, além de botões de atividade anterior e próxima.
- Botão **Explorar atividades ↓** e descrição atualizada de Transformações Lineares na página inicial.
- Página `/materiais/`, acessível pelo menu, pela página inicial e pelas atividades.
- **22 PDFs incluídos no repositório:** 1 livro de Cálculo III, 6 notas de Cálculo II, 7 slides de Cálculo III e 8 provas ou gabaritos de 2024.2 e 2025.2.
- Filtro por disciplina nas notas e slides, opções para abrir ou baixar os PDFs e links para atividades e quizzes relacionados.
- Removido o link pessoal do OneDrive do rodapé do gabarito da P2 de 2025.2.

![Biblioteca de materiais com livro, notas, slides e acesso às provas](imagens/materiais-20261201.png)

### Conteúdo e apresentação

Foram revisados os textos de Seções Cônicas, Stokes, Transformações Lineares, Independência Linear, LILD, Operadores Lineares, Limite e Ciclóides. As melhorias didáticas incluem a **Ideia central** e exemplos de limites, as hipóteses e a orientação no Teorema de Stokes, a ressalva sobre séries de Taylor, o intervalo **(−2, 6)** da série estudada e a relação entre dimensões na soma direta.

Os arquivos compartilhados `activity-extras.js` e `activity-extras.css` foram incorporados às atividades. Também foram revisados os textos alternativos das imagens e adicionados metadados para a prévia de compartilhamento da página inicial.

O [registro detalhado de 01/12](ATUALIZACOES-2026-12-01.md) lista as correções por atividade, os recursos novos e o alcance das verificações.

## 28/11/2026

- **Integrais duplas:** nova atividade para comparar regiões dos tipos I e II, com faixas verticais e horizontais, representação 3D e limites de integração.
- **Integrais triplas:** nova atividade com caixa, tetraedro e cilindro, cortes móveis e visualização dos limites em z.
- Nas duas atividades, o aluno pode escrever o próprio integrando, curvas e limites. A tripla aceita superfícies inferior e superior de z em função de x e y. Os campos também ficam disponíveis na tela cheia.
- Os exemplos prontos usam valores analíticos; funções e regiões personalizadas usam aproximação numérica, identificada por **≈**. São aceitas funções reais e contínuas no domínio informado. A validação numérica verifica pontos amostrados e não substitui uma análise matemática do domínio.
- Ao trocar a ordem de uma região personalizada na integral dupla, é preciso reescrever os limites; a inversão das curvas não é automática. Cada formulário descreve uma região simples nessa ordem; regiões que exigem decomposição devem ser estudadas por partes.
- Corrigido o redimensionamento do campo elétrico ao trocar as combinações de cargas em tela cheia.
- Ajustados o mapa de visitantes, o tratamento de origens não identificadas, a exibição de acessos locais e o carregamento de fórmulas.
- Biografia de David Raup e contextualização do modelo de evolução incluídas na atividade de conchas; título da integral de linha e contato do projeto atualizados.

## 26/11/2026

A seção de Cálculo agora inclui coordenadas cilíndricas. Nas coordenadas esféricas, **θ é o ângulo medido a partir do eixo z positivo** e **φ é o ângulo no plano xy**:

- **Fixar θ:** arraste o ponto pela circunferência horizontal para variar φ; a altura permanece constante.
- **Fixar φ:** arraste o ponto pelo meridiano para variar θ.
- O painel mostra r, θ, φ e as coordenadas cartesianas do ponto, inclusive na tela cheia.
- Nas coordenadas cilíndricas, escolha **Variar φ**, **Variar z** ou **Variar r** para explorar uma coordenada de cada vez.

Para editar valores sem sair da visualização ampliada, use o botão **Parâmetros**. Ao sair da tela cheia, os controles retornam à posição original.

As conversões, as restrições dos ângulos, os polos e a origem têm testes automatizados. O arraste dos pontos e a edição de parâmetros também foram conferidos no navegador.

# Aula Interativa

Plataforma educacional da ECT/UFRN para explorar **Álgebra Linear, Cálculo e Equações Diferenciais e Transformadas**. O projeto reúne **53 atividades interativas**, com trilhas de estudo, quizzes com resolução e uma biblioteca de materiais em PDF.

## Aula Assistente

Abra o Aula Assistente pelo botão de chat do site ou use **Abrir em nova aba** para conversar em tela inteira.

- Nas atividades, o chat usa a página aberta e os parâmetros exibidos para orientar o uso dos gráficos. Em **Integrais duplas**, por exemplo, “Como uso este gráfico?” explica o corte conforme o Tipo I ou Tipo II selecionado.
- O chat explica conceitos, sugere próximos passos de estudo e resolve exercícios. Ele consulta os guias e exemplos do projeto e mostra as fontes que utilizou quando disponíveis.
- É possível anexar ou colar até três imagens por pergunta. Com a IA ativada, o serviço externo recebe a pergunta, os anexos e os trechos usados para responder. Evite incluir dados pessoais.

A orientação é voltada principalmente a estudantes de Ciências e Tecnologia da UFRN. Os guias e materiais exibem a indicação de revisão quando disponível.

## Atualização de 13/12/2026

- A **AulaGraph**, biblioteca própria do projeto, desenha os gráficos das atividades migradas. [Guia da migração](docs/aulagraph-migracao.md)
- Os gráficos 3D usam uma grade XY que deixa visíveis as partes da figura abaixo do plano. Na integral dupla, o corte e as setas mostram a ordem de integração dos Tipos I e II.
- Entraram no catálogo **Superfícies Quádricas, Curvas de Nível, Superfícies de Nível, Derivadas Parciais e Teorema da Divergência**, com questões próprias nos quizzes.
- O catálogo e os quizzes foram ajustados para telas pequenas. Os controles e o gráfico de Curvas Planas se reorganizam em uma coluna no celular.

O código da biblioteca, a demonstração e os testes próprios ficam no [repositório AulaGraph](https://github.com/Luiz-OliveiraGomes/aulagraph).

## O que já está disponível

- Catálogo de atividades organizado em Álgebra Linear e Cálculo, com busca por assunto.
- Gráficos interativos com AulaGraph, com renderização em Canvas e Three.js.
- Textos introdutórios, exemplos e equações para acompanhar as explorações.
- Controles de zoom e tela cheia, com ajustes de tamanho nas atividades de Cálculo.
- Painel de parâmetros acessível na tela cheia, preservando os campos e controles das atividades.
- Coordenadas esféricas: raio e ângulos editáveis, com opção de fixar θ ou φ durante o arraste e acompanhar as medidas em tempo real.
- Coordenadas cilíndricas: explore a distância ao eixo, o ângulo e a altura mantendo duas coordenadas fixas.
- Campos separados para coordenadas de vetores e preenchimento direto de funções e parâmetros.
- Visualizações de Álgebra Linear, incluindo as animações de soma direta.
- Integração dupla por soma de Riemann com alteração das partições de x e y na tela cheia.
- Conchas de Raup, com parâmetros D, T e W, exemplos e equação de evolução por escala e rotação.
- Curvas polares em 3D: cardioides, espirais, rosáceas e uma superfície de revolução.
- Contador de visitas com mapa de origem aproximada e estimativa de sessões ativas.
- Trilhas sugeridas com requisitos para entender cada assunto e navegação entre atividades.
- Quizzes por atividade, com fórmulas em MathJax, correção imediata e resolução passo a passo.
- Biblioteca de Cálculo II e III com livro, notas de aula, slides e provas com gabarito.

## Atualização de 01/12/2026

### Quizzes e resoluções

Cada atividade oferece o botão **Fazer o quiz**, que abre uma página própria em `/quiz/?atividade=<pasta>`. São **190 questões fixas**, incluindo **68 baseadas no livro de Cálculo III do professor**, e **79 geradores** de exercícios com valores sorteados. Os enunciados identificam as curvas, superfícies e demais objetos necessários para resolver cada problema.

As rodadas têm **8 questões**, com correção imediata, contagem de acertos e a opção **Ver resolução**, que mostra os passos e a resposta. As fórmulas usam o MathJax incluído no projeto. Respostas numéricas aceitam frações, vírgula decimal, `pi`, `raiz(2)`, `sqrt(2)` e outras expressões, interpretadas sem `eval`.

O navegador salva quais questões fixas foram respondidas e as próximas rodadas priorizam as que faltam. Depois de esgotar o banco fixo, o ciclo reinicia. Os exercícios gerados podem repetir combinações de valores; o progresso não é compartilhado entre navegadores ou dispositivos.

![Quiz de integral dupla com questões, fórmulas e acesso às resoluções](docs/imagens/quiz-integral-dupla-20261201.png)

### Trilhas e materiais de estudo

- Trilhas de **11 atividades de Álgebra Linear** e **25 de Cálculo**, com a posição “n de N” no topo.
- **Requisitos para entender** nas atividades e nos cartões da página inicial, além de botões de atividade anterior e próxima.
- Botão **Explorar atividades ↓** e descrição atualizada de Transformações Lineares na página inicial.
- Página `/materiais/`, acessível pelo menu, pela página inicial e pelas atividades.
- **22 PDFs incluídos no repositório:** 1 livro de Cálculo III, 6 notas de Cálculo II, 7 slides de Cálculo III e 8 provas ou gabaritos de 2024.2 e 2025.2.
- Filtro por disciplina nas notas e slides, opções para abrir ou baixar os PDFs e links para atividades e quizzes relacionados.
- Removido o link pessoal do OneDrive do rodapé do gabarito da P2 de 2025.2.

![Biblioteca de materiais com livro, notas, slides e acesso às provas](docs/imagens/materiais-20261201.png)

### Conteúdo e apresentação

Foram revisados os textos de Seções Cônicas, Stokes, Transformações Lineares, Independência Linear, LILD, Operadores Lineares, Limite e Ciclóides. As melhorias didáticas incluem a **Ideia central** e exemplos de limites, as hipóteses e a orientação no Teorema de Stokes, a ressalva sobre séries de Taylor, o intervalo **(−2, 6)** da série estudada e a relação entre dimensões na soma direta.

Os arquivos compartilhados `activity-extras.js` e `activity-extras.css` foram incorporados às atividades. Também foram revisados os textos alternativos das imagens e adicionados metadados para a prévia de compartilhamento da página inicial.

O [registro detalhado de 01/12](docs/ATUALIZACOES-2026-12-01.md) lista as correções por atividade, os recursos novos e o alcance das verificações.

## Atualização de 28/11/2026

- **Integrais duplas:** nova atividade para comparar regiões dos tipos I e II, com faixas verticais e horizontais, representação 3D e limites de integração.
- **Integrais triplas:** nova atividade com caixa, tetraedro e cilindro, cortes móveis e visualização dos limites em z.
- Nas duas atividades, o aluno pode escrever o próprio integrando, curvas e limites. A tripla aceita superfícies inferior e superior de z em função de x e y. Os campos também ficam disponíveis na tela cheia.
- Os exemplos prontos usam valores analíticos; funções e regiões personalizadas usam aproximação numérica, identificada por **≈**. São aceitas funções reais e contínuas no domínio informado. A validação numérica verifica pontos amostrados e não substitui uma análise matemática do domínio.
- Ao trocar a ordem de uma região personalizada na integral dupla, é preciso reescrever os limites; a inversão das curvas não é automática. Cada formulário descreve uma região simples nessa ordem; regiões que exigem decomposição devem ser estudadas por partes.
- Corrigido o redimensionamento do campo elétrico ao trocar as combinações de cargas em tela cheia.
- Ajustados o mapa de visitantes, o tratamento de origens não identificadas, a exibição de acessos locais e o carregamento de fórmulas.
- Biografia de David Raup e contextualização do modelo de evolução incluídas na atividade de conchas; título da integral de linha e contato do projeto atualizados.

## Atualização de 26/11/2026

A seção de Cálculo agora inclui coordenadas cilíndricas. Nas coordenadas esféricas, **θ é o ângulo medido a partir do eixo z positivo** e **φ é o ângulo no plano xy**:

- **Fixar θ:** arraste o ponto pela circunferência horizontal para variar φ; a altura permanece constante.
- **Fixar φ:** arraste o ponto pelo meridiano para variar θ.
- O painel mostra r, θ, φ e as coordenadas cartesianas do ponto, inclusive na tela cheia.
- Nas coordenadas cilíndricas, escolha **Variar φ**, **Variar z** ou **Variar r** para explorar uma coordenada de cada vez.

Para editar valores sem sair da visualização ampliada, use o botão **Parâmetros**. Ao sair da tela cheia, os controles retornam à posição original.

As conversões, as restrições dos ângulos, os polos e a origem têm testes automatizados. O arraste dos pontos e a edição de parâmetros também foram conferidos no navegador.

## Algumas telas

### Coordenadas esféricas: parâmetros na tela cheia

![Coordenadas esféricas com θ fixo e painel de parâmetros na tela cheia](docs/imagens/coordenadas-esfericas-tela-cheia.png)

### Campo vetorial em movimento

![Campo vetorial com controles de movimento, zoom e tela cheia](docs/imagens/campo-vetorial.png)

### Curvas polares em 3D

![Curva polar espacial e painel de parâmetros](docs/imagens/polares-3d.png)

## Executar localmente

Requisitos

- PHP 8 ou superior, com a extensão DOM para o Aula Assistente.
- Extensão PDO SQLite para o contador de visitas.
- Navegador com JavaScript habilitado. Algumas visualizações utilizam WebGL; as superfícies compatíveis possuem alternativa de renderização por Canvas.

Execute na pasta do projeto.

```sh
php -S 127.0.0.1:8080 -t . tools/router.php
```

Depois, acesse **http://127.0.0.1:8080/**.

As bibliotecas principais já estão incluídas no repositório. Vídeos do YouTube, fontes externas e a identificação aproximada da origem dos visitantes dependem de acesso à internet.

O contador cria sua própria base SQLite fora da pasta pública, em `../work/site-data`. É possível definir outro diretório pela variável de ambiente `AULA_ANALYTICS_DATA_DIR`. Nenhum histórico de visitantes acompanha este repositório.

O chat e o contador de visitas precisam de um servidor PHP. O GitHub hospeda o código e o README.

### Ativar as respostas do modelo

O assistente abre em modo de demonstração e busca por termos quando roda sem chave. Para ativar as respostas do Nemotron, defina `NVIDIA_API_KEY` no ambiente do servidor. Também é possível copiar `assistente/config.local.example.php` para `assistente/config.local.php` e preencher a chave nesse arquivo. O Git ignora a configuração local e os índices gerados.

A busca semântica é opcional. Com a chave configurada, gere os índices do acervo e dos materiais com os comandos abaixo. O indexador envia ao provedor de embeddings o texto dos itens selecionados para indexação.

```sh
php tools/assistente-indexar.php calc1-derivada
php tools/assistente-indexar.php materiais
```

## Verificação dos modelos matemáticos

Com Node.js instalado, execute os testes do site e da integração com a AulaGraph.

```sh
node tests/check-surface.cjs
node tests/check-raup.cjs
node tests/check-evolution.cjs
node tests/check-coordinates.cjs
node tests/check-multiple-integrals.cjs
node tests/check-custom-integrals.cjs
node tests/check-quiz.cjs
node tests/check-aulagraph-core.cjs
node tests/check-aulagraph-migracoes.cjs
node tests/check-assistente.cjs
php tests/check-assistente-anexos.php
```

## Organização

| Pasta | Conteúdo |
| --- | --- |
| Pastas das atividades | Páginas, construções e lógica de cada assunto |
| `css/` | Estilos compartilhados e ajustes de layout |
| `js/` | Navegação, integração dos gráficos, renderização e contador |
| `api/` | Registro e consulta das estatísticas de visita |
| `imagens/` | Ilustrações e miniaturas |
| `vendor/` | Bibliotecas e recursos de terceiros |
| `tests/` | Testes dos modelos matemáticos e do Aula Assistente |
| `assistente/` | Chat em página inteira, API PHP e base de consulta |
| `quiz/` | Página de autoavaliação por atividade |
| `materiais/` | Biblioteca, livro, notas, slides e provas em PDF |
| `docs/` | Imagens e planejamento de evolução |

## Créditos

- Projeto do professor **Hector Carrion**, da Escola de Ciências e Tecnologia da UFRN.
- Desenvolvimento original por **Maciel Barbosa**. [Repositório de origem](https://github.com/macielbarbosa/aulainterativa)
- Desenvolvimento e evolução desta versão por [**Luiz Felipe**](https://github.com/Luiz-OliveiraGomes).
- Os créditos dos demais desenvolvedores permanecem nas respectivas atividades, incluindo os links de autoria já existentes.

O projeto integra as atividades de ensino da ECT/UFRN. [Aula Interativa — ECT/UFRN](https://aulainterativa.ect.ufrn.br/)

Os componentes de terceiros mantêm seus próprios termos e avisos de licença. As atividades e os materiais educacionais conservam a autoria indicada.

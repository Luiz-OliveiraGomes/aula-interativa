# Aula Interativa

Plataforma educacional para explorar **Álgebra Linear e Cálculo** com gráficos, animações e atividades interativas.

Esta versão reúne **36 atividades**, uma interface renovada e melhorias de navegação, preenchimento de parâmetros e enquadramento dos gráficos. O projeto continua em desenvolvimento.

## O que já está disponível

- Catálogo de atividades organizado em Álgebra Linear e Cálculo, com busca por assunto.
- Gráficos e construções interativas com GeoGebra, Three.js e Canvas, conforme a atividade.
- Textos introdutórios, exemplos e equações para acompanhar as explorações.
- Controles de zoom e tela cheia, com ajustes de tamanho nas atividades de Cálculo.
- Painel de parâmetros acessível na tela cheia, preservando os campos e controles das atividades.
- Coordenadas esféricas: raio e ângulos editáveis, com opção de fixar θ ou φ durante o arraste e acompanhar as medidas em tempo real.
- Coordenadas cilíndricas: explore a distância ao eixo, o ângulo e a altura mantendo duas coordenadas fixas.
- Campos separados para coordenadas de vetores e preenchimento direto de funções e parâmetros.
- Construções originais de Álgebra Linear preservadas, incluindo as animações de soma direta.
- Integração dupla por soma de Riemann com alteração das partições de x e y na tela cheia.
- Conchas de Raup, com parâmetros D, T e W, exemplos e equação de evolução por escala e rotação.
- Curvas polares em 3D: cardioides, espirais, rosáceas e uma superfície de revolução.
- Contador de visitas com mapa de origem aproximada e estimativa de sessões ativas.

## Atualização de 28/11/2026

- **Integrais duplas:** nova atividade para comparar regiões dos tipos I e II, com faixas verticais e horizontais, representação 3D e limites de integração.
- **Integrais triplas:** nova atividade com caixa, tetraedro e cilindro, cortes móveis e visualização dos limites em z.
- Nas duas atividades, o aluno pode escrever o próprio integrando, curvas e limites. A tripla aceita superfícies inferior e superior de z em função de x e y. Os campos também ficam disponíveis na tela cheia.
- Os exemplos prontos usam valores analíticos; funções e regiões personalizadas usam aproximação numérica, identificada por **≈**. São aceitas funções reais e contínuas no domínio informado. A validação numérica verifica pontos amostrados e não substitui uma análise matemática do domínio.
- Ao trocar a ordem de uma região personalizada na integral dupla, é preciso reescrever os limites; a inversão das curvas não é automática. Cada formulário descreve uma região simples nessa ordem; regiões que exigem decomposição devem ser estudadas por partes.
- Corrigido o redimensionamento do campo elétrico ao trocar as combinações de cargas em tela cheia.
- Ajustados o mapa de visitantes, o tratamento de origens não identificadas, a exibição de acessos locais e o carregamento de fórmulas.
- Biografia de David Raup e contextualização do modelo de evolução incluídas na atividade de conchas; título da integral de linha e contato do projeto atualizados.

O teste do assistente de IA foi encerrado e está desativado. A aplicação funciona sem modelo local nem chave de API. IA e RAG continuam como possibilidades futuras; anotações pessoais, modelos e dados de visitantes não acompanham este repositório.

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

## Possíveis implementações futuras

**Os recursos abaixo são planos para próximas versões e ainda não estão implementados.**

### Assistente de inteligência artificial

Um assistente para apoiar o estudo de Álgebra Linear e Cálculo, explicando conceitos, oferecendo dicas e desenvolvendo resoluções passo a passo. A proposta é que ele considere o assunto da atividade e, quando autorizado, as funções e os parâmetros escolhidos pelo aluno.

### Base de resoluções do professor e RAG

Organizar exercícios, resoluções e explicações revisadas pelo professor em uma base consultável. Com **RAG — Retrieval-Augmented Generation**, o assistente poderá buscar materiais relacionados à pergunta antes de elaborar a resposta, seguindo os métodos e a notação do professor.

O objetivo é apresentar referências ao material utilizado e distinguir uma resolução revisada de uma solução nova gerada pelo assistente. A inclusão de novos documentos atualizará a base de consulta, sem exigir um novo treinamento do modelo a cada atualização.

Também estão previstas a conferência de resultados com ferramentas de cálculo e a avaliação das respostas antes de disponibilizar o assistente aos alunos.

Veja o [planejamento das próximas etapas](docs/ROADMAP.md).

## Executar localmente

Requisitos:

- PHP 8 ou superior.
- Extensão PDO SQLite para o contador de visitas.
- Navegador com JavaScript habilitado. Algumas visualizações utilizam WebGL; as superfícies compatíveis possuem alternativa de renderização por Canvas.

Na pasta do projeto, execute:

```sh
php -S 127.0.0.1:8080 -t . tools/router.php
```

Depois, acesse **http://127.0.0.1:8080/**.

As bibliotecas principais já estão incluídas no repositório. Vídeos do YouTube, fontes externas e a identificação aproximada da origem dos visitantes dependem de acesso à internet.

O contador cria sua própria base SQLite fora da pasta pública, em `../work/site-data`. É possível definir outro diretório pela variável de ambiente `AULA_ANALYTICS_DATA_DIR`. Nenhum histórico de visitantes acompanha este repositório.

Este projeto utiliza PHP: o GitHub armazena o código, mas o GitHub Pages, sozinho, não executa o contador nem as páginas PHP. Para hospedar a aplicação completa, utilize um servidor com suporte a PHP e PDO SQLite.

## Verificação dos modelos matemáticos

Com Node.js instalado, os testes existentes das superfícies podem ser executados assim:

```sh
node tests/check-surface.cjs
node tests/check-raup.cjs
node tests/check-evolution.cjs
node tests/check-coordinates.cjs
node tests/check-multiple-integrals.cjs
node tests/check-custom-integrals.cjs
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
| `tests/` | Testes dos modelos matemáticos |
| `docs/` | Imagens e planejamento de evolução |

## Créditos

- Projeto do professor **Hector Carrion**, da Escola de Ciências e Tecnologia da UFRN.
- Desenvolvimento original por **Maciel Barbosa**: [repositório de origem](https://github.com/macielbarbosa/aulainterativa).
- Desenvolvimento e evolução desta versão por [**Luiz Felipe**](https://github.com/Luiz-OliveiraGomes).
- Os créditos dos demais desenvolvedores permanecem nas respectivas atividades, incluindo os links de autoria já existentes.

Referência do projeto: [Aula Interativa — ECT/UFRN](https://aulainterativa.ect.ufrn.br/).

GeoGebra, Three.js, MathJax, Bootstrap, jQuery e os demais componentes mantêm seus próprios termos e avisos de licença. As construções e os materiais educacionais conservam a autoria indicada em cada atividade.


## Atualizações de 01/12/2026

- **Quiz em página própria** (`/quiz/?atividade=<pasta>`), aberto pelo botão "Fazer o quiz" de cada atividade:
  - 190 questões fixas, 68 delas baseadas em exercícios do livro *Cálculo III: Funções de Várias Variáveis* (D. A. Z. Villanueva e H. L. Carrion Salazar), com a referência de cada exercício;
  - 79 modelos que sorteiam números e geram a questão com a resposta e a resolução passo a passo (`js/quiz-generators.js`), com aritmética exata de frações;
  - rodadas de 8 questões que não repetem as fixas até o aluno ver todas (progresso salvo só no navegador, via `localStorage`);
  - respostas numéricas aceitam expressões como `8/3`, `2pi`, `sqrt(2)` e `ln(2)/6`, avaliadas por um analisador próprio, sem `eval`;
  - fórmulas renderizadas pelo MathJax local.
- **Trilha sugerida** em cada atividade (`js/activity-extras.js`): posição na trilha, "Requisitos para entender" e botões de atividade anterior e próxima. A página inicial mostra os requisitos em cada cartão.
- **Página de materiais** (`/materiais/`): livro, notas de aula, slides e provas anteriores com gabarito de Cálculo II e III. Os PDFs ficam só no servidor do site e não entram neste repositório (`materiais/.gitignore`).
- **Correções de conteúdo:** rótulo da elipse em Seções Cônicas, erros de digitação, exemplos resolvidos em Limite de Duas Variáveis, hipóteses do Teorema de Stokes, ressalva sobre séries de Taylor e relação de dimensões na Soma Direta.
- **Acessibilidade e divulgação:** texto alternativo em todas as imagens e prévia de compartilhamento (Open Graph) na página inicial.

### Testes dos quizzes

```bash
node tests/check-quiz.cjs
```

Gera milhares de questões de cada modelo, confere a estrutura e recalcula as respostas de integrais, somas e limites por métodos numéricos independentes.

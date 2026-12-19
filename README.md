# Aula Interativa

Plataforma educacional da Escola de Ciências e Tecnologia da UFRN para explorar **Cálculo I, Cálculo II e III, Equações Diferenciais e Transformadas (EDT) e Álgebra Linear**. São **56 atividades interativas**, com trilhas de estudo, quizzes com resolução, uma biblioteca de materiais e o Aula Assistente, um assistente de estudo com IA.

**Site:** [aulainterativa.ect.ufrn.br](https://aulainterativa.ect.ufrn.br/)

![Curva polar espacial e painel de parâmetros](docs/imagens/polares-3d.png)

## Sumário

- [Para estudantes](#para-estudantes)
- [Para professores](#para-professores)
- [Algumas telas](#algumas-telas)
- [Executar localmente](#executar-localmente)
- [Testes](#testes)
- [Organização do repositório](#organização-do-repositório)
- [Documentação](#documentação)
- [Créditos](#créditos)

## Para estudantes

### Atividades interativas

Cada atividade tem um gráfico para manipular, um texto introdutório com exemplos e equações e, quando faz sentido, campos para escrever as próprias funções, curvas e limites.

- Gráficos desenhados pela **AulaGraph**, biblioteca própria do projeto, com Canvas 2D e Three.js no 3D. [Repositório da AulaGraph](https://github.com/Luiz-OliveiraGomes/aulagraph)
- Zoom, tela cheia e o botão **Parâmetros**, que mantém os controles à mão na tela cheia.
- Alguns exemplos:
  - **Integrais duplas e triplas:** regiões dos tipos I e II, cortes móveis e integrandos e limites escritos pelo aluno. Valores aproximados aparecem com **≈**.
  - **Coordenadas esféricas e cilíndricas:** arraste o ponto mantendo coordenadas fixas e acompanhe as medidas.
  - **Conchas de Raup:** parâmetros D, T e W e a evolução por escala e rotação.
  - **Curvas polares em 3D**, campos vetoriais em movimento e as animações de soma direta na Álgebra Linear.
- O **modo projetor** deixa só o gráfico na tela, para usar em sala.
- **Claro e escuro**, escolhidos pelo botão no canto da tela.

### Trilhas de estudo

As atividades de cada disciplina formam uma trilha sugerida. O topo de cada atividade mostra a posição ("7 de 11"), os **requisitos para entender** e os links para a atividade anterior e a próxima.

### Quizzes e revisão

- Cada atividade tem o botão **Fazer o quiz**, que abre `/quiz/?atividade=<pasta>`.
  - As rodadas misturam questões fixas, algumas do livro de Cálculo III do professor, e questões geradas com números sorteados.
  - A correção é imediata, com **Ver resolução** passo a passo. Em parte das questões, cada alternativa errada traz a explicação do erro.
- As respostas numéricas aceitam frações, vírgula decimal, `pi`, `raiz(2)` e expressões, interpretadas sem `eval`.
- **Revisar hoje** (`/revisar/`) traz de volta, em prática espaçada, as questões que o aluno já respondeu. Precisa de login.

### Conta do aluno

O aluno entra com o **código da turma** passado pelo professor. Sem login o site continua aberto, mas nada fica guardado. Com login, o site guarda as atividades abertas e as notas dos quizzes, e libera o **quiz da aula**, que o professor aplica com tempo.

### Materiais de estudo

A página `/materiais/` reúne, por disciplina, o livro de Cálculo III, notas de aula, slides, provas com gabarito e seminários, com filtro por disciplina. A página `/listas/` tem listas resolvidas.

### Aula Assistente

Abra o Aula Assistente pelo botão de chat do site ou use **Abrir em nova aba** para conversar em tela inteira.

- Nas atividades, o chat usa a página aberta e os parâmetros exibidos para orientar o uso dos gráficos. Em **Integrais duplas**, por exemplo, “Como uso este gráfico?” explica o corte conforme o Tipo I ou Tipo II selecionado.
- O chat explica conceitos, sugere próximos passos e resolve exercícios. No **modo tutor** ele dá dicas passo a passo em vez da resposta pronta. Ele consulta os guias e exemplos do projeto e mostra as fontes que usou, quando houver.
- É possível anexar ou colar até três imagens por pergunta. Com a IA ativada, o serviço externo recebe a pergunta, os anexos e os trechos usados para responder. Evite incluir dados pessoais.
- Durante um quiz da aula, o assistente fica bloqueado para o aluno.

A orientação é voltada principalmente a estudantes de Ciências e Tecnologia da UFRN. Os guias e materiais mostram a indicação de revisão quando disponível.

### Outras páginas

- **Guia do usuário** (`/ajuda/`) e o botão **Ajuda** com tour em cada atividade.
- **Encontrou um erro?** (`/relatar-erro/`) para avisar sobre problemas.
- **Sobre o projeto** (`/sobre-o-projeto/`), com a história e a equipe.
- Contador de visitas com mapa de origem aproximada e estimativa de sessões ativas.

## Para professores

A aba **Login → Professor** leva ao painel em `/professor/`. Só contas de administrador entram.

- **Materiais:** envio de PDF, vídeo (YouTube, Google Drive, Vimeo ou MP4) e áudio. Cada envio vira um cartão na página de Materiais. O Aula Assistente sugere título, resumo, tópicos e capa, e o professor confere antes de publicar. Os materiais que já estavam no site também podem ser editados, ocultados ou restaurados.
- **Turmas:** criação dos códigos de turma e acompanhamento das respostas dos alunos.
- **Quiz da aula:** quiz com tempo (rascunho, publicação, notas e CSV), banco de questões, análise por questão e a página **Projetar na sala**.
- **Uso do site:** quantas vezes cada atividade é aberta e como as questões dos quizzes são respondidas.

Contas, segurança e limites estão em [docs/area-do-professor.md](docs/area-do-professor.md).

## Algumas telas

### Quiz com resolução

![Quiz de integral dupla com questões, fórmulas e acesso às resoluções](docs/imagens/quiz-integral-dupla-20261201.png)

### Biblioteca de materiais

![Biblioteca de materiais com livro, notas, slides e acesso às provas](docs/imagens/materiais-20261201.png)

### Coordenadas esféricas com os parâmetros na tela cheia

![Coordenadas esféricas com θ fixo e painel de parâmetros na tela cheia](docs/imagens/coordenadas-esfericas-tela-cheia.png)

### Campo vetorial em movimento

![Campo vetorial com controles de movimento, zoom e tela cheia](docs/imagens/campo-vetorial.png)

## Executar localmente

### Requisitos

- PHP 8 ou superior, com as extensões DOM (Aula Assistente) e PDO SQLite (contador de visitas).
- Navegador com JavaScript. Algumas visualizações usam WebGL; as superfícies compatíveis têm alternativa em Canvas.
- Node.js, opcional, para os testes e para o servidor com vários processos.

As bibliotecas principais já estão no repositório. Vídeos do YouTube, fontes externas e a origem aproximada dos visitantes dependem de internet. O chat, os logins e o contador precisam de um servidor PHP; o GitHub guarda só o código.

### Iniciar o servidor

Na pasta do projeto:

```sh
php -S 127.0.0.1:8080 -t . tools/router.php
```

Depois, acesse **http://127.0.0.1:8080/**.

Com um único `php -S`, o site inteiro espera enquanto o Aula Assistente aguarda a resposta do modelo. No Windows, `tools/iniciar-servidor.ps1` roda vários processos PHP atrás de um proxy em Node:

```powershell
powershell -ExecutionPolicy Bypass -File tools\iniciar-servidor.ps1 -Porta 8080 -Processos 4
```

### Dados locais

- O contador cria a própria base SQLite fora da pasta pública, em `../work/site-data`. Outro diretório pode ser definido pela variável `AULA_ANALYTICS_DATA_DIR`.
- Contas, turmas, respostas e envios ficam nas pastas `dados/` e nos arquivos `config.local.php`, fora do git. Nenhum histórico de visitantes ou dado de aluno acompanha o repositório.
- `tools/backup-dados.ps1` grava um zip desses dados em `Documentos\Backups\aula-interativa`, sem a chave da IA.

### Conta de professor

```sh
php tools/professor-senha.php <usuario> "<Nome que aparece nos materiais>"
```

A senha é digitada no terminal, sem aparecer, e só o hash é gravado em `professor/config.local.php`. Para remover uma conta: `php tools/professor-senha.php --remover <usuario>`.

### Ativar as respostas com IA

Sem chave, o assistente abre em modo de demonstração e busca só por termos. Para ativar as respostas, defina `NVIDIA_API_KEY` no ambiente do servidor, ou copie `assistente/config.local.example.php` para `assistente/config.local.php` e preencha a chave lá. O git ignora a configuração local e os índices gerados.

- Os modelos ficam em `assistente/config.php`: o texto usa o Nemotron, e as imagens usam o MiniMax, com o GLM de reserva.
- Se o modelo não conseguir ler uma imagem, o navegador do aluno lê o texto da foto (OCR com Tesseract.js, incluído no projeto).
- Os termos de uso da chave gratuita da NVIDIA e o aviso de privacidade precisam ser conferidos antes de abrir o assistente para as turmas.

A busca semântica é opcional. Com a chave configurada, gere os índices do acervo e dos materiais. O indexador envia ao provedor de embeddings o texto dos itens indexados.

```sh
php tools/assistente-indexar.php calc1-derivada
php tools/assistente-indexar.php materiais
```

Os detalhes do assistente estão em [docs/assistente.md](docs/assistente.md).

## Testes

Os testes ficam em `tests/`. Rode da pasta do projeto, com `node` para os `.cjs` e `php` para os `.php`.

| Área | Testes |
| --- | --- |
| Modelos matemáticos | `check-surface.cjs`, `check-raup.cjs`, `check-evolution.cjs`, `check-coordinates.cjs`, `check-multiple-integrals.cjs`, `check-custom-integrals.cjs`, `check-aula-expr.cjs` |
| AulaGraph | `check-aulagraph-core.cjs`, `check-aulagraph-2d.cjs`, `check-aulagraph-3d.cjs`, `check-aulagraph-avancado.cjs`, `check-aulagraph-riemann.cjs`, `check-aulagraph-riemann-3d.cjs`, `check-aulagraph-algebra-linear.cjs`, `check-aulagraph-migracoes.cjs` |
| Quizzes e revisão | `check-quiz.cjs`, `check-quiz-formato.cjs`, `check-quiz-aula.php`, `check-quiz-assistente.php`, `check-revisar.php` |
| Aula Assistente | `check-assistente.cjs`, `check-assistente.php`, `check-assistente-anexos.php`, `check-assistente-conversa.cjs`, `check-assistente-graficos.cjs`, `check-assistente-imagem-tempo.php`, `check-assistente-professor.php`, `check-assistente-quiz-guias.php`, `check-assistente-tutor.php` |
| Contas, painel e site | `check-aluno.php`, `check-professor.php`, `check-professor-arte.cjs`, `check-uso.php`, `check-tema.cjs` |

Exemplo:

```sh
node tests/check-quiz.cjs
php tests/check-professor.php
```

## Organização do repositório

| Pasta | Conteúdo |
| --- | --- |
| Pastas das atividades | Página, construções e lógica de cada assunto (`integral-dupla/`, `calc1-limites/`…) |
| `index.php` | Página inicial, com o catálogo, as disciplinas e o contato |
| `quiz/`, `revisar/` | Quiz de cada atividade e revisão espaçada |
| `aluno/` | Login do aluno e quiz da aula |
| `professor/` | Painel do professor: materiais, turmas, quizzes e uso do site |
| `materiais/`, `listas/` | Biblioteca de PDFs, vídeos e listas resolvidas |
| `assistente/` | Aula Assistente: chat em página inteira, API PHP e acervo de consulta |
| `ajuda/`, `relatar-erro/`, `sobre-o-projeto/` | Guia do usuário, aviso de erros e história do projeto |
| `api/` | Visitas, progresso do aluno e uso do site |
| `css/`, `js/` | Estilos e scripts compartilhados; a AulaGraph fica em `js/aula-graph/` |
| `imagens/`, `icon/`, `fontes/` | Ilustrações, ícones e fontes |
| `vendor/`, `geogebra/` | Bibliotecas de terceiros e as construções GeoGebra originais |
| `versao-teste/`, `_previa/` | Prévias usadas na revisão antes de publicar |
| `tools/` | Servidor local, indexador do assistente, contas e backup |
| `tests/` | Testes automáticos |
| `docs/` | Documentação, planos e imagens do README |

As atividades migradas para a AulaGraph usam `index.html`. As versões anteriores ficam arquivadas como `index-original.html` em cada pasta.

## Documentação

- [Histórico de atualizações](docs/historico-atualizacoes.md): os registros por data que ficavam neste README.
- [Migração para a AulaGraph](docs/aulagraph-migracao.md) e [revisão das atividades migradas](docs/revisao-atividades.md).
- [Aula Assistente](docs/assistente.md).
- [Área do professor](docs/area-do-professor.md), [login do aluno](docs/login-aluno.md) e [quiz da aula](docs/quiz-aula.md).
- [Revisar hoje e modo tutor](docs/revisar-hoje.md) e [progresso, modo projetor e uso do site](docs/progresso-projetor-uso.md).
- [Sugestões de funcionalidades](docs/sugestoes-funcionalidades.md) e [roteiro](docs/ROADMAP.md).

## Créditos

- Projeto do professor **Hector Carrion**, da Escola de Ciências e Tecnologia da UFRN.
- Desenvolvimento original por **Maciel Barbosa**. [Repositório de origem](https://github.com/macielbarbosa/aulainterativa)
- Desenvolvimento e evolução desta versão por [**Luiz Felipe**](https://github.com/Luiz-OliveiraGomes).
- Os créditos dos demais desenvolvedores permanecem nas respectivas atividades, incluindo os links de autoria já existentes.

O projeto integra as atividades de ensino da ECT/UFRN. [Aula Interativa — ECT/UFRN](https://aulainterativa.ect.ufrn.br/)

Os componentes de terceiros mantêm seus próprios termos e avisos de licença. As atividades e os materiais educacionais conservam a autoria indicada.

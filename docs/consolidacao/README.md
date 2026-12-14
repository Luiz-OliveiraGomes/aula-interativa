# Juntar o repositório e o 8081 numa versão só

Tarefa passada ao Codex em 14/12/2026, ao fim de uma sessão do Claude Code. O pedido do Luiz foi a sugestão 2: "juntar o repositório e o 8081 numa versão só". Hoje são duas cópias que já se separaram, e cada mudança precisa ser feita duas vezes.

## As duas cópias

- **Repositório (8082):** `C:\Users\luizf\Documents\Codex\2026-12-10\ol\work\aula-interativa-remote`, branch `main`. Tem git e é o que vai para o GitHub.
- **Prévia do Luiz (8081):** `C:\Users\luizf\Documents\Codex\2026-12-02\https-chatgpt-com-share-6b1099a0-3808\work\previa-otimizada`, servida com `..\preview-router.php`. Não tem git e é onde o Luiz testa.

## O que a comparação achou (14/12/2026)

Para gerar de novo, rode `docs/consolidacao/comparar-copias.ps1` (o PowerShell 5.1 precisa do arquivo salvo com BOM):

```powershell
& docs\consolidacao\comparar-copias.ps1 -Repo <repo> -Prev <8081> -Saida <arquivo.tsv>
```

A comparação deixa de fora `.git`, `node_modules`, `assistente/dados`, `professor/dados`, `materiais/enviados` e `config.local.php`. Ela achou 3.284 arquivos diferentes, mas quase tudo é fim de linha:

- **`vendor/`:** 2.866 arquivos, só CRLF contra LF (conferido numa amostra de 60). Não há conteúdo a juntar.
- **Fora de `vendor/`:** 138 diferem só no fim de linha.
- **Com conteúdo diferente:** 280 arquivos, listados em `diferencas-2026-12-14.tsv` com a categoria, as datas de cada lado e o estado no git do repositório. São:
  - **73 só no 8081.** Entre eles:
    - as páginas `listas/` (Listas resolvidas, com `css/listas.css`, `js/listas.js` e `js/listas-data.js`), `sobre-o-projeto/`, `ajuda/`, `relatar-erro/`, `projecoes-de-superficies/` e `materiais/artigos/somas-de-riemann/`;
    - a pasta `_previa/` (carrossel, fotos da equipe, projeções, quiz das quádricas);
    - 12 miniaturas SVG em `imagens/inicio/catalogo/`, os favicons 192 e 512 e `js/guia-voltar.js`;
    - `js/quiz-data-novas.js`, `tests/check-aula-expr.cjs` e scripts Python em `tools/`;
    - a biblioteca em `js/aula-graph/migracao/` e `js/aula-graph/fase2..5/` (veja abaixo).
  - **49 só no repositório:**
    - a biblioteca em `js/aula-graph/*.js`, na raiz;
    - 15 testes Node, `tools/router.php`, `CLAUDE.md` e os documentos de `docs/`;
    - o PDF do livro de Cálculo III (`materiais/livro-calculo-iii-...pdf`).
  - **66 com o 8081 mais novo:** um arquivo de quase cada atividade, mais 8 em `css/` e 3 em `js/`.
  - **92 com o repositório mais novo:**
    - outro arquivo de quase cada atividade;
    - `index.php` e `js/navigation.js`, `js/materiais.js`, `js/home.js`, `js/tema.js` e `js/quiz-page.js`, entre outros JS;
    - `materiais/index.html`, `AGENTS.md`, `.gitignore` e `tools/assistente-indexar.php`.

## Cuidados (leia antes de copiar)

1. **A biblioteca não está no mesmo lugar.** No 8081, os scripts da migração ficam em `js/aula-graph/migracao/` e as fases anteriores em `fase2/` a `fase5/`. No repositório, estão em `js/aula-graph/*.js`. As páginas de cada cópia apontam para o seu caminho, então copiar uma página sem a biblioteca do mesmo lado quebra a atividade. Decida com o Luiz qual organização fica, ajuste as páginas e rode os testes Node (`tests/*.cjs`) e os 30 endereços da prévia.
2. **Atividades com os dois lados mais novos.** Em quase toda atividade, um arquivo é mais novo no 8081 e outro no repositório; parecem ser `index.html` e `index-original.html`. Parte disso pode ser só o `?v=` dos scripts (`assistente.js`, `navigation.js`), porque o `tools/assistente-paginas.cjs` roda nas duas cópias. Compare o conteúdo (`git diff --no-index`) antes de escolher um lado. O `index-original.html` precisa continuar sendo o original salvo antes da migração (regra do `CLAUDE.md`).
3. **Trabalho não commitado no repositório.** O `git status` tem muitos arquivos alterados ou novos (coluna `git:` do TSV). Nada da sessão de 14/12 foi commitado. Antes de mexer, sugira ao Luiz um commit do estado atual, para ter um ponto de volta.
4. **Diferenças de propósito no repositório.** Na página de Materiais, o repositório tem a seção "Livro" e o menu de cima simples. O 8081 tem o menu agrupado ("Disciplinas", "Materiais"), que depende do `css/home.css` do 8081. Esse CSS também muda o layout da página inicial em telas largas (≥ 1280 px). Ao levar o menu agrupado, mantenha a seção "Livro" e confira a página inicial com o Luiz.
5. **Arquivos privados ficam onde estão:** `config.local.php`, `assistente/dados/`, `professor/dados/` e `materiais/enviados/`. Eles estão no `.gitignore` e não devem ser copiados nem commitados.
6. **Fim de linha:** escolha um padrão (o repositório tem LF em boa parte dos arquivos) e, se quiser, crie um `.gitattributes`, para essas diferenças não voltarem.

## Plano sugerido

1. Com o OK do Luiz, commit do estado atual do repositório.
2. Levar ao repositório os 73 arquivos que só existem no 8081, depois de conferir com o Luiz o que é prévia descartável (por exemplo `_previa/`).
3. Para cada arquivo com conteúdo diferente, juntar os dois lados. Nos JS e CSS comuns, ver o diff e manter as duas mudanças.
4. Decidir a organização da biblioteca, ajustar as páginas e rodar os testes, como no item 1 dos cuidados.
5. Fazer o 8081 servir o próprio repositório: uma entrada `previa-8081` em `.claude/launch.json` apontando para o repositório, ou o servidor do Luiz com `-t <repo> tools/router.php`. Antes, leve ao `tools/router.php` as regras do `preview-router.php` que ainda faltam. Combine com o Luiz quando trocar, porque é a prévia que ele usa.
6. Rodar tudo:
   - `tests/*.cjs`;
   - `php tests/check-professor.php`, `tests/check-assistente.php` e `tests/check-assistente-anexos.php`;
   - os 30 endereços da prévia no navegador.

## O que mais ficou da sessão de 14/12 (Claude Code)

- **Área do professor:** pronta, com envio de PDF, vídeo e áudio, edição dos materiais do site e o link "Painel" no menu. Detalhes em `docs/area-do-professor.md`.
- **Conta provisória no 8081:** `aulainterativa`, pedida pelo Luiz, com senha fraca. Trocar antes de publicar.
- **Aula Assistente:**
  - colar captura de tela com Ctrl+V;
  - novo visual da página do chat em nova aba;
  - versões atuais `assistente.css?v=20261214e` e `assistente.js?v=20261214c` (também anotadas no `AGENTS.md`).
- **Nada commitado.**

## Consolidação local em 14/12/2026

- O commit local `7ab3b39` na `main` registra o estado anterior à consolidação. Inclui 309 arquivos do trabalho que estava na cópia Git. As configurações locais, os índices do assistente, os dados da área do professor e os arquivos enviados ficaram fora do commit. Nenhum push foi feito.
- Foram trazidos 43 arquivos novos do 8081, incluindo Listas resolvidas, Ajuda, Relatar erro, Sobre o projeto, Projeções de superfícies e o artigo sobre somas de Riemann. Luiz aprovou conservar os arquivos de `_previa/` usados pelas páginas. Dos quatro scripts Python, Luiz pediu que fossem trazidos apenas `gerar-tema-escuro.py` e `inserir-tema.py`. `gerar-atividades.py` e `gerar-materiais.py` ficaram na cópia antiga.
- Os 158 arquivos compartilhados do inventário foram comparados com `git diff --no-index --ignore-cr-at-eol`. As 51 diferenças em `index-original.html` ficaram preservadas do lado do repositório. Os arquivos do GeoGebra, `vendor/` e o PDF do Livro de Cálculo III não foram alterados. As atividades atuais receberam as versões de recursos e os ajustes de navegação e interface aproveitados das duas cópias.
- Luiz escolheu manter a AulaGraph diretamente em `js/aula-graph/`. Os módulos equivalentes das pastas `migracao/` e `fase2/` a `fase5/` foram aproveitados pela versão principal. O módulo `multiple-integrals-aulagraph.js` da prévia de 13/12 às 15h48 foi incorporado ao caminho principal. Na integral dupla, ele preenche os exemplos para cada ordem e recupera o rascunho da região personalizada ao voltar para a ordem em que ele foi editado.
- Luiz aprovou o menu agrupado e o layout de tela larga após ver a página inicial. O catálogo da prévia passou para o repositório. Materiais preserva a seção Livro, o PDF e a integração com os materiais da área do professor.
- O roteador do repositório recebeu a página de erro 404 para endereços inexistentes e a regra da cota local do Aula Assistente. Ele continua bloqueando o acesso direto aos dados e à configuração interna. A troca do 8081 depende da aprovação do Luiz.
- A rodada local passou nos 17 testes Node e nas três suítes PHP. No Chrome, passaram 67 verificações, incluindo as 44 atividades do catálogo de migração, os laboratórios e as duas integrais. A integral dupla foi testada com a troca de ordem, o preenchimento dos limites e a recuperação do rascunho. No 8082, foram conferidos a página inicial, Materiais, Listas, a área do professor e o acesso ao PDF do livro.
- A tela da área do professor funciona no repositório. A configuração local da conta da prévia continua na cópia antiga. Luiz vai recriar a conta no repositório pelo terminal.
- A página inicial, Materiais e Integral Dupla também foram conferidas no Chrome a 390 px. O menu agrupado abriu no celular e as páginas não criaram rolagem horizontal.
- Depois de conferir o 8082, Luiz aprovou a troca do 8081 com um segundo commit local antes da mudança e sem push. A entrada `previa-8081` de `.claude/launch.json` aponta para o repositório.
- A consolidação foi registrada no commit local `6174e4b`. Em seguida, o PHP do 8081 passou a servir este repositório com `tools/router.php`. A página inicial, Materiais e o PDF do Livro, Listas, Professor, as integrais e a página do Aula Assistente responderam. A cópia anterior pode voltar ao 8081 pelo procedimento abaixo.

### Voltar temporariamente à prévia antiga

Se o PHP do 8081 estiver rodando no seu terminal, pressione **Ctrl+C** nesse terminal. O roteiro abaixo também encerra o processo da consolidação quando ele está rodando em segundo plano.

```powershell
$php = 'C:\Users\luizf\Documents\Codex\2026-11-18\https-aulainterativa-ect-ufrn-br-sobre-2\work\php\php.exe'
$previaWork = 'C:\Users\luizf\Documents\Codex\2026-12-02\https-chatgpt-com-share-6b1099a0-3808\work'
$servidor = @(Get-CimInstance Win32_Process -Filter "Name = 'php.exe'" | Where-Object {
    $_.CommandLine -like '*127.0.0.1:8081*' -and $_.CommandLine -like '*aula-interativa-remote*tools*router.php*'
})
if ($servidor.Count -gt 1) { throw 'Há mais de um processo do repositório no 8081.' }
if ($servidor.Count -eq 1) { Stop-Process -Id $servidor[0].ProcessId }
& $php -S 127.0.0.1:8081 -t (Join-Path $previaWork 'previa-otimizada') (Join-Path $previaWork 'preview-router.php')
```

Acesse [a prévia no 8081](http://127.0.0.1:8081/). Esse procedimento troca o servidor em execução e permite manter os commits locais da consolidação.

# AulaGraph — passagem de contexto

Luiz pediu que a AulaGraph passe a ser a versão principal das atividades, com acesso aos originais. Se ainda houver uma tarefa em andamento no Codex, confirme a divisão do trabalho antes de editar os mesmos arquivos.

O Aula Assistente (agente de estudo com IA) foi passado ao Codex em 13/12/2026: o estado, as regras sobre a chave e o que falta estão em `AGENTS.md`, e os detalhes em `docs/assistente.md`. Leia os dois antes de mexer no assistente.

## Onde trabalhar e testar

> **Após a consolidação em 14/12/2026:** o 8081 e o 8082 usam este repositório. A referência à pasta `previa-otimizada` abaixo é histórica. O roteiro para voltar àquela cópia está em `docs/consolidacao/README.md`.

- Este repositório, `aula-interativa-remote`, acompanha `origin/main`. Luiz pediu que as atualizações do Aula Interativa sejam feitas diretamente na `main`. Confira `git status --short` e preserve o trabalho de outras sessões ao retomar.
- `http://127.0.0.1:8082/versao-teste/migracao-aulagraph/` abre a prévia deste repositório quando o PHP local está ativo. O roteador é `tools/router.php`.
- `http://127.0.0.1:8081/versao-teste/migracao-aulagraph/` é a prévia que Luiz usa para testar. A porta 8081 serve outra cópia local em `C:/Users/luizf/Documents/Codex/2026-12-02/https-chatgpt-com-share-6b1099a0-3808/work/previa-otimizada`. Para uma correção pedida no 8081, confira qual cópia está servindo a página e mantenha a correção no repositório também.

## O que está pronto

- As 30 atividades migradas usam `index.html` no endereço principal e em `/versao-teste/`. O link **Abrir versão original** abre o `index-original.html` salvo antes da troca. O histórico e as diferenças documentadas estão em `docs/aulagraph-migracao.md`.
- Biblioteca em JavaScript puro em `js/aula-graph/`, com Canvas 2D próprio e Three.js r88 no 3D. Na cópia servida pelo 8081, os scripts da rodada de migração ficam em `js/aula-graph/migracao/`. Há versões das fases anteriores usadas por algumas atividades e pelos laboratórios.
- A rodada anterior conferiu os 30 endereços da prévia e checou recursos locais, além de rodar testes Node de núcleo, 2D, 3D, recursos avançados, Riemann, migração, integrais, superfícies e quiz. Os scripts estão em `tests/`. Rode os testes pertinentes e abra a atividade no navegador ao aplicar uma correção.
- A área do professor (aba Login, `/professor/`, envio de PDF, vídeo e áudio com sugestões do Aula Assistente) foi feita em 14/12/2026. Contas, segurança, limites, backup e pendências estão em `docs/area-do-professor.md`. A capa "como no Google Imagens" (arrastar, Ctrl+V, link, 1ª página do PDF, Arte do Aula Assistente) e a edição de disciplinas e seções, aprovadas pelo Luiz, já estão feitas. Em 19/12/2026, a página inicial do painel passou a ser organizada por categorias.
- Juntar o repositório e o 8081 numa versão só foi passado ao Codex em 14/12/2026. A comparação e o plano estão em `docs/consolidacao/README.md`. Antes de copiar arquivos entre as cópias, confira com o Luiz em que ponto o Codex está.
- Progresso do aluno sem login, modo projetor e a página "Uso do site" do professor foram feitos em 14/12/2026. Veja `docs/progresso-projetor-uso.md`. O Luiz quer o progresso **discreto** na página inicial. Depois, o Luiz decidiu que o progresso só deve ser guardado **com login do aluno, por código da turma**. Isso foi feito em 14/12, sem commit: conta do aluno em `aluno/`, turmas em `/professor/turmas.php`, `api/progresso.php` e os links "Turmas" e "Uso do site" no painel. Veja `docs/login-aluno.md` e o teste `tests/check-aluno.php`.
- Em 19/12/2026, ainda sem commit, entraram três mudanças:
  - **Quiz da aula com tempo** (rascunho, publicar, notas e CSV): `/professor/quizzes.php`, `/aluno/quiz.php` e `aluno/lib-quiz.php`. O editor aceita fórmulas sem LaTeX, entre crases, e tem barra de símbolos, prévia e colar em texto. Veja `docs/quiz-aula.md` e `tests/check-quiz-aula.php`. O pedido ao Codex para montar o quiz a partir de uma imagem está em `docs/pedido-codex-quiz-imagem.md`. O contexto do assistente sobre o quiz está em `assistente/contexto/quiz-da-aula.md` e em 16 guias novos de `assistente/acervo/painel-professor.json`, com o teste `tests/check-assistente-quiz-guias.php`. Na "Rodada 2" desse pedido, falta ao Codex ligar o contexto ao gerador. O bloqueio do assistente público durante o quiz já foi feito pelo Claude Code em `assistente/quiz-integridade.php`. Também já estão prontos a análise por questão, o banco de questões e a página "Projetar na sala" (`professor/quiz-projetar.php`), descritos em `docs/quiz-aula.md`.
- **Sugestões de funcionalidades para ajudar o aluno**, com a comparação com outros sites e a pesquisa sobre aprendizagem: `docs/sugestoes-funcionalidades.md` (19/12/2026).
- **Backup dos dados fora do git:** `tools/backup-dados.ps1` grava um zip em `Documentos\Backups\aula-interativa`, sem a chave da IA.
  - **Modo projetor só com o gráfico** e o fim do falso aviso "Não foi possível carregar a atividade".
  - **Setas do fluxo que acompanham o zoom**, em `fluxo-parametrico/js/setas-zoom.js`.
  - Projetor e setas estão em `docs/progresso-projetor-uso.md`. O pedido ao Codex sobre as sugestões do professor pelo assistente está em `docs/pedido-codex-sugestoes-professor.md`.
- A revisão visual e funcional de todas as atividades pelo Luiz está pendente. A 1ª passada (automática, 14/12) e o roteiro da 2ª estão em `docs/revisao-atividades.md`; anote lá o que achar. Quando ele indicar uma atividade, compare a prévia com a original, incluindo controles, pontos interativos, legendas e ligações com o quiz, conforme o caso.

## Limites combinados com Luiz

- Faça a revisão primeiro em `/versao-teste/`. Preserve os arquivos das páginas originais e do GeoGebra para manter o acesso à versão anterior.
- Use a `main` para as alterações do Aula Interativa. A biblioteca tem seu próprio repositório em `Luiz-OliveiraGomes/aulagraph`.
- Preserve o conteúdo didático existente.
- **Todo material publicado precisa ser editável pelo professor no painel (pedido do Luiz em 15/12/2026).**
  - Material novo da página de Materiais (PDF, página, vídeo) entra em `materiais/documento/materiais.json`, com um cartão `documento/?id=…` em `materiais/index.html`. Nunca escreva um PDF direto no HTML.
  - Sem capa, o cartão leva `<div class="mat-doc-capa mat-doc-capa-vazia"></div>`, que mostra "Sem imagem". O professor escolhe a capa depois, no painel.
  - O `tests/check-professor.php` falha se houver PDF escrito direto na página de Materiais. A migração da biblioteca exclui a inclusão de conteúdo do livro de Cálculo III do professor.

# Login do aluno com código da turma

Proposta escrita pelo Claude Code em 14/12/2026 e **implementada no mesmo dia**. Testada com `php tests/check-aluno.php` (93 verificações) e no navegador do 8081. Nada foi commitado.

## O que o Luiz decidiu

- O progresso do aluno só é guardado com login. Sem conta, o site continua aberto a todos, mas não guarda nada.
- O aluno cria a conta com o **código da turma** que o professor gera no painel.
- O professor acompanha o progresso da turma no painel e vê cada aluno **pelo nome**.

## Como funciona

### Login (link "Login" do topo)
- O link do menu abre `/aluno/`, com duas abas: **Aluno** e **Professor**. A aba Professor leva a `/professor/`, que mostra as mesmas abas.
- Com professor logado, o link vira **Painel**. Com aluno logado, vira **Minha conta**. Quem decide são as marcas sem segredo `aula_prof_logado` e `aula_aluno_logado`, lidas por `js/navigation.js`.
- Na aba Aluno há duas subabas: **Entrar** e **Criar conta** (`/aluno/?criar`).

### Criar conta
- Pede o código da turma, o nome como o professor vai ver (3 a 80 caracteres), o usuário (3 a 32: letras sem acento, números, `.`, `-`, `_`; sem diferenciar maiúsculas) e a senha (mínimo de 8 caracteres, repetida). Não pede e-mail nem matrícula.
- O código aceita minúsculas, espaço e hífen (`8bv-tx3` = `8BVTX3`).
- **Aviso no cadastro:** "O professor da turma vê seu nome, as atividades que você abriu, suas notas nos quizzes e a primeira resposta que você deu em cada questão", seguido do que o site guarda e de como apagar.
- **Continuar conectado neste computador:** sem a marca, a sessão acaba ao fechar o navegador ou depois de 12 h sem uso. Com a marca, dura 30 dias sem uso.

### Minha conta (`/aluno/` com login)
- **Resumo:** atividades abertas, quizzes concluídos e nota média.
- **Turmas:** a lista de turmas, com o nome do professor, e "Entrar em outra turma" com outro código.
- **Trocar a senha:** confere a senha atual e encerra as outras sessões abertas.
- **Sair.**
- **Apagar a conta e todos os dados:** pede a senha e uma caixa de confirmação, e apaga a conta e o arquivo de progresso.
- **Senha temporária:** quem entra com senha dada pelo professor vê um aviso para trocá-la.

### Turmas (painel do professor, `/professor/turmas.php`)
- O painel tem os links **Turmas e progresso dos alunos** e **Uso do site**, este último pendente desde a página de uso.
- **Lista:** criar turma com nome; tabela com código, situação, número de alunos e data.
- **Código:** 6 caracteres do alfabeto `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (sem I, L, O, 0 e 1), mostrado como `8BV-TX3`.
- **Ações da turma:**
  - **Gerar outro código:** o anterior deixa de valer.
  - **Encerrar e reabrir:** encerrada, a turma não aceita cadastro nem entrada nova, e os dados ficam.
  - **Exportar CSV.**
  - **Apagar turma:** os alunos saem dela, mas as contas e o progresso de cada um continuam.
- **Página da turma:**
  - **Tabela de alunos pelo nome:** usuário, atividades abertas, último acesso (horário de Natal), nota média e quizzes concluídos. Ações: **Senha temporária**, mostrada uma única vez, que encerra as sessões do aluno; e **Remover** da turma, que mantém a conta.
  - **Atividades menos abertas:** as 10 atividades da trilha que a turma menos abriu. As trilhas são lidas de `js/activity-extras.js`.
  - **Questões que mais derrubam a turma:** percentual de alunos que erraram na primeira resposta. Entram questões respondidas por pelo menos 3 alunos, ou por todos se a turma tiver menos de 3. As questões geradas com números sorteados entram agrupadas pelo modelo (`g:` + assinatura do gerador), com um enunciado de exemplo; como em `/professor/uso.php`. Cada questão fixa mostra a resposta certa, e "Ver o que cada aluno respondeu" abre a lista com o nome, a primeira resposta dada (valor digitado ou texto da alternativa) e ✓/✗; nas geradas, quem errou vê também a certa dos seus números. Respostas guardadas antes de 14/12 aparecem como "resposta não registrada".
  - **Nota do quiz:** desde 14/12 vale o acerto **de primeira** (antes era a última tentativa, e quem tentava de novo até acertar ficava com 100%). O placar do quiz mostra "Acertos de primeira" e, à parte, quantas acertou depois de tentar de novo.
- **CSV:** separado por `;`, com BOM para o Excel. Traz nome, usuário, atividades abertas, último acesso, nota média, quizzes e uma coluna por atividade que alguém abriu (nota do quiz em % ou "aberta"). Células que começam com `=`, `+`, `-` ou `@` ganham um `'` na frente, para não virarem fórmula.
- **Visibilidade:** cada professor vê e muda só as turmas que ele criou. A turma de outro professor dá 404.

### O que é guardado (por aluno)
- **Atividades abertas:** primeira e última vez e quantas vezes. Reabrir em menos de 5 min não soma.
- **Quiz:** a melhor nota por atividade, o número de rodadas e, por questão de identificador estável, se acertou na **primeira** resposta (as seguintes não mudam) e qual foi essa resposta (até 120 caracteres, sem marcação), com o enunciado cortado em 160 caracteres.
- **Progresso único por aluno:** se o aluno está em duas turmas, os dois professores veem o mesmo progresso.

### O que o aluno vê
- **Página inicial:** a mesma linha discreta "↻ Continuar:" com as 3 últimas atividades e, à direita, "X de N atividades abertas", que leva a Minha conta. Os cartões abertos ganham um ✓ pequeno, com a melhor nota ao passar o mouse. Saiu o "×" de apagar, porque apagar agora fica em Minha conta.
- **Atividades:** "Você já abriu X de N" na trilha, ✓ em Anterior e Próxima e "Sua melhor nota: X%" no cartão do quiz. Tudo aparece depois que a página carrega o progresso da conta.

## Peças

| Arquivo | Papel |
|---|---|
| `aluno/lib.php` | Turmas, contas, limite de tentativas, sessão e progresso. Reaproveita `prof_json_ler`, `prof_json_gravar`, `prof_https` e `prof_caracteres` de `professor/lib.php` |
| `aluno/index.php` | Login com abas, criar conta e Minha conta |
| `api/progresso.php` | `GET`: estado e token CSRF. `POST` JSON: `abertura`, `quiz` e `nota` |
| `professor/turmas.php` | Turmas, página por turma e CSV |
| `js/aluno-progresso.js` | `window.AulaAluno`: `logado()`, `estado()`, `enviar()`. Só pede algo ao servidor com a marca `aula_aluno_logado` |
| `js/activity-extras.js` | Religado à conta. Carrega `aluno-progresso.js` sozinho quando há aluno logado |
| `js/quiz-page.js` | Manda a primeira resposta de cada questão e a nota da rodada |
| `js/progresso-inicio.js` | Linha "Continuar" e ✓, vindos da conta |
| `js/navigation.js` | Login → `/aluno/`; "Painel" ou "Minha conta" quando há login. Também tirei um bloco repetido |
| `css/aluno.css` | Abas, Minha conta, Turmas e botões do painel, com tema escuro |
| `tests/check-aluno.php` | Testes |

Versões: `navigation.js?v=20261214-aluno` (86 páginas), `activity-extras.js?v=20261214a1` (56 atividades), `quiz-page.js?v=20261214a1`, `progresso-inicio.js?v=20261214a1`, `aluno-progresso.js?v=20261214a1` e `aluno.css?v=20261214a3`.

`professor/uso.php` e `professor/turmas.php` ganharam a classe `homepage` no `<body>`, porque o `home.css` só aplica a fonte e o menu com ela. Antes, "Uso do site" aparecia em Times e com links azuis.

## Segurança e privacidade

- **Senhas:** guardadas com `password_hash`. O login de usuário inexistente passa por `password_verify` com um hash falso, e a mensagem não diz se o usuário existe.
- **Sessão:** cookie `aula_aluno` (`path=/`, `HttpOnly`, `SameSite=Lax` e `Secure` em HTTPS), com sessões próprias em `aluno/dados/sessoes/`, separadas da `aula_prof`. A sessão guarda o id do aluno e uma versão da senha: trocar a senha ou gerar senha temporária encerra as sessões antigas, e uma conta apagada e recriada com o mesmo usuário não herda a sessão.
- **CSRF:** nos formulários de `/aluno/` e `/professor/turmas.php`, e no cabeçalho `X-CSRF-Token` da API.
- **Mesma origem na API:** `Origin` diferente ou `Sec-Fetch-Site: cross-site` dão 403. POST que não é JSON dá 415. O corpo tem até 2 KB, e só aceita pastas de atividade (`index.html` com `body.activity-page`).
- **Limite de tentativas (15 min):** 5 senhas erradas por usuário, 30 por IP (laboratórios dividem o IP) e 20 códigos de turma errados por IP.
- **Dados:** ficam em `aluno/dados/`:
  - `turmas.json` e `alunos.json`, sob uma trava só;
  - `progresso/<id>.json`, com uma trava por aluno;
  - `bloqueios.json` e `sessoes/`.

  Toda gravação usa `flock` e escrita atômica (arquivo temporário e `rename`). A pasta está no `.gitignore` e bloqueada em `aluno/dados/.htaccess`, `aluno/.htaccess` (`lib.php` e `config*.php`) e `tools/router.php`, que também aceita POST em `/aluno/`, `/api/progresso.php` e `/professor/turmas.php`.
- **Registro:** as ações do professor nas turmas entram em `professor/dados/registro.log` (`turma-criar`, `turma-encerrar`, `aluno-senha`…).

## Testes

```
php tests/check-aluno.php
```

O teste usa pastas temporárias (`ALUNO_TESTE_DIR` e `PROF_TESTE_DIR`) e um servidor próprio numa porta livre. Cobre:

- código: formato e normalização;
- trilhas e títulos lidos do JS;
- pastas privadas com 404;
- abas do Login, aviso no cadastro e ausência de e-mail e matrícula;
- turmas: CSRF, nome escapado, turma de outro professor;
- cadastro: código errado, turma encerrada, código antigo depois de gerar outro, senha curta, usuário inválido ou repetido, sem CSRF;
- cookies: `HttpOnly` e `SameSite=Lax`, separados da sessão do professor;
- login, Sair e bloqueio após 5 erros;
- API: 401 sem login, 403 sem token, com token errado, de outra origem ou cross-site, 415 sem JSON, e atividade, questão, nota e tamanho inválidos;
- isolamento entre alunos e entre turmas;
- página da turma e CSV, com a proteção contra fórmula;
- senha temporária: só na própria turma, encerra a sessão e mostra o aviso;
- trocar senha, entrar em outra turma, remover da turma, apagar conta e apagar turma;
- 8 processos gravando o mesmo progresso ao mesmo tempo.

Depois da mudança também passam: os 18 testes Node em `tests/*.cjs`, `php tests/check-professor.php` e `php tests/check-uso.php` (18/18).

**No navegador (8081, 14/12):**
- uma conta de professor temporária criou uma turma;
- um aluno de teste se cadastrou com o código em minúsculas;
- o aluno abriu Limites e Derivada: a trilha mostrou "Você já abriu 2 de 8" e o ✓ em Anterior;
- o aluno fez o quiz da Derivada; a página inicial mostrou "↻ Continuar" e os ✓, e Minha conta apareceu também no tema escuro;
- o painel da turma mostrou o aluno pelo nome, as 4 questões e as atividades menos abertas.

Depois, o aluno foi apagado por "Apagar conta", a turma por "Apagar turma" e a conta de professor temporária com `tools/professor-senha.php --remover`. As linhas dessa conta continuam em `professor/dados/registro.log`, porque o registro de ações não foi editado.

## Pendente / para decidir

- **Retenção:** apagar os dados das turmas encerradas há mais de 12 meses continua como proposta e não foi feito.
- **Servidor real:** `aluno/` precisa aceitar escrita pelo PHP (cria `aluno/dados/`). No nginx, repita as regras do `.htaccess`.
- **`professor/.htaccess`:** `docs/area-do-professor.md` diz que `lib.php`, `config*.php` e `sugerir.php` do professor são negados no `.htaccess`, mas no repositório só existe `professor/dados/.htaccess`. Hoje só o roteador local nega esses arquivos. Vale conferir antes de publicar.
- **Progresso antigo do navegador:** as chaves `aula-visitada:*`, `aula-recentes` e `aula-melhor-nota:*` do `localStorage`, do tempo sem login, não são mais lidas nem apagadas.

# Quiz da aula (com tempo)

Pedido do professor, repassado pelo Luiz em 19/12/2026. O professor monta um quiz de múltipla escolha e o deixa guardado. Quando quiser (por exemplo, com 10 minutos de aula sobrando), ele o publica para a turma. Os alunos respondem dentro do tempo, e as notas saem num arquivo para dar ponto extra.

## Como usar

**Professor:** Painel → **Quiz da aula (com tempo)**, ou `/professor/quizzes.php`.
1. **+ Novo quiz**. Preencha:
   - título;
   - turma;
   - tempo em minutos (de 1 a 180);
   - instruções, se quiser;
   - se as questões e as alternativas são embaralhadas para cada aluno.
   Para cada questão, escreva o enunciado e as alternativas (de 2 a 8), marque o círculo da correta e dê os pontos (aceita vírgula: `1,5`). Fórmulas vão entre `\(` e `\)`.
2. **Salvar rascunho**: guarda sem mostrar aos alunos. Um rascunho pode ficar incompleto. A página e a lista dizem o que ainda falta para publicar.
3. **Publicar**: pelo botão da lista ou por **Salvar e publicar agora**. Depois de publicado, o quiz não muda mais.
   - Para fazer outra versão, use **Duplicar**.
   - Se ninguém começou ainda, dá para **Voltar para rascunho**.
4. **Acompanhar**: a página de resultados se atualiza a cada 20 s. Ela mostra:
   - quem terminou, quem está respondendo e quem não começou;
   - os pontos, os acertos e o horário de início e de fim de cada aluno;
   - quantos alunos marcaram cada alternativa.
5. **Encerrar**: ninguém mais responde, e quem estava respondendo fica com as respostas já salvas. **Reabrir** desfaz o encerramento.
6. **Baixar notas (CSV)**: o arquivo usa `;`, BOM e vírgula decimal, como no Excel em português. As colunas são:
   - nome e usuário;
   - situação;
   - pontos, total, nota em %, acertos;
   - início e fim;
   - os pontos de cada questão (Q1, Q2…).
   Os alunos da turma que não fizeram aparecem como "Não fez".

**Aluno:** precisa da conta com o código da turma (`docs/login-aluno.md`).
1. Com o quiz no ar, **Minha conta** mostra no topo "Quiz da aula aberto" e o botão **Responder agora**. Há também a página `/aluno/quiz.php`.
2. **Começar** dispara o tempo, que é contado pelo servidor. O aluno responde uma vez só.
3. Cada alternativa marcada é salva na hora. A página mostra o tempo restante e fica vermelha no último minuto. Quando o tempo acaba, ela entrega sozinha.
4. Depois de entregar, o aluno vê a nota. O gabarito (certa, errada e a resposta dele) aparece só quando o professor encerra o quiz.

## Escrever questões sem LaTeX (19/12/2026)

O Luiz pediu que fosse mais fácil escrever as questões, porque em Cálculo quase tudo leva fórmula. O editor ganhou:
- **Fórmulas como numa calculadora (AsciiMath), entre crases.** Exemplos:
  - `` `x^2+1` `` e `` `sqrt(x)` ``;
  - `` `(x+1)/(x-1)` ``;
  - `` `int_0^1 x^2 dx` `` e `` `int int_D f dA` `` (o AsciiMath não tem `iint`: ele sai "i∫");
  - `` `lim_(x->0) sin(x)/x` ``;
  - `` `(del f)/(del x)` ``;
  - `` `grad xx vec F` ``, `` `pi` `` e `` `oo` ``.
  As páginas do professor e do aluno já carregavam o MathJax com `TeX-MML-AM_CHTML`, então nada muda no servidor. LaTeX entre `\(` e `\)` continua valendo.
- **Barra de 31 botões** (fração, raiz, integrais, limite, derivadas, vetor, ∇, ·, ×, letras gregas, desigualdades…):
  - ela fica presa no alto enquanto o professor desce pela página;
  - cada botão insere o trecho no campo em que o cursor está e põe as crases sozinho, se for preciso;
  - a "letra de exemplo" fica selecionada, para o professor digitar por cima.
- **Prévia** embaixo de cada questão: enunciado e alternativas como o aluno vê, com a correta marcada. Ela se atualiza enquanto o professor digita.
- **Colar várias questões em texto:**
  - uma questão por bloco, alternativas `a)`, `b)`…;
  - `*` marca a correta (ou `(correta)` no fim da linha);
  - a linha `pontos: 1,5` é opcional; sem ela, a questão vale 1.
  A página expõe `window.AulaQuizEditor.importarTexto(texto)`, usado tanto para colar quanto para trazer questões do Aula Assistente.
- **Montar com o Aula Assistente** fica no topo do editor de quiz. Aceita uma imagem PNG, JPEG ou WebP, um PDF ou um pedido pelo tema. O arquivo pode ter até 5 MB, e o PDF pode ter até 6 páginas por pedido. O assistente transcreve as questões visíveis, sinaliza lacunas e devolve o gabarito para conferência.
- **Gerar alternativas** acrescenta três distratores à questão selecionada. Preencha o enunciado e marque a resposta certa primeiro. **Revisar o quiz** combina a conferência local do editor com a análise de conteúdo da IA, quando disponível. **Variar números** acrescenta uma nova questão e conserva a pontuação da original.

A geração e as variações entram na prévia do editor. O professor pode editar as questões e confirmar o gabarito antes de salvar o rascunho ou publicar.

O endpoint `/professor/quiz-assistente.php` exige sessão do professor e CSRF. PDF.js desenha as páginas do PDF no navegador e somente as imagens seguem para a IA. Se o serviço de visão informar indisponibilidade temporária, o navegador usa Tesseract.js para reconhecer o texto e envia a transcrição. Nesse caminho, a revisão deve conferir as fórmulas e o gabarito com o original.

Na publicação do site, inclua a pasta `vendor/quiz-documentos/` junto dos demais arquivos. As bibliotecas são carregadas conforme o tipo do arquivo e a disponibilidade do provedor. A hospedagem serve os arquivos e executa o PHP com a configuração da IA. Rode `php tests/check-quiz-assistente.php` para verificar a validação de imagens e o formato de importação. O teste `php tests/check-quiz-aula.php` cobre a autenticação e o fluxo aluno/professor.

Conferido no 8081:
- colar 3 questões nos três jeitos de marcar a correta;
- o botão de raiz entrando no fim do enunciado;
- a prévia com integral, fração e limite;
- salvar o rascunho e reabrir, com prévia e correta mantidas;
- `check-quiz-aula` 70/70.

## Arquivos

- `aluno/lib-quiz.php`: regras e dados, carregado por `aluno/lib.php`.
  - Arquivos de dados:
    - `aluno/dados/quiz-aula.json`: os quizzes, sob a trava `quiz-aula.lock`;
    - `aluno/dados/quiz-aula/<id>.json`: as tentativas, uma trava por quiz.
  - Funções:
    - `quizaula_ler_formulario` e `quizaula_pendencias`: leitura e conferência do editor;
    - `quizaula_salvar` e `quizaula_mudar`: publicar, encerrar, reabrir, rascunho, duplicar e apagar;
    - `quizaula_comecar` e `quizaula_responder`: lado do aluno;
    - `quizaula_nota` e `quizaula_resultados`: notas e resultados.
- `professor/quizzes.php`: lista, editor, resultados e CSV. Só o professor que criou vê e mexe; os outros recebem 404.
- `aluno/quiz.php`: lista e página de responder. O salvamento automático é um POST `acao=salvar` com resposta em JSON.
- `css/quiz-aula.css`: estilos, também no tema escuro. Links em `professor/index.php`, `turmas.php` e `uso.php`. Chamada no topo de `aluno/index.php`.
- `tools/router.php` e `aluno/.htaccess` bloqueiam `lib-quiz.php`. O router libera o POST de `/professor/quizzes.php` e de `/aluno/quiz.php`.
- Teste: `tests/check-quiz-aula.php` (70 verificações). Ele roda em pastas temporárias e num servidor próprio.

## Regras e segurança

- **Tempo:**
  - o prazo é o início mais a duração; se o professor encerrar antes, vale o horário do encerramento;
  - o servidor aceita respostas até 15 s depois do prazo, para cobrir rede lenta e o envio automático; depois disso, nada muda e valem as respostas salvas;
  - quem não entregou fica como "Tempo esgotado", com as respostas salvas.
- **O que a página do aluno não leva:** a alternativa certa e os pontos dos outros. As alternativas mantêm o índice original, e a correção é feita no servidor.
- **Proteção dos pedidos:**
  - todo POST exige a sessão e o CSRF (professor: `aula_prof`; aluno: `aula_aluno`);
  - o POST do aluno vindo de outro site (`Sec-Fetch-Site: cross-site`) recebe 403;
  - textos com marcação são escapados.
- **Apagar dados:**
  - ao apagar a conta, o aluno também apaga as respostas dele nos quizzes da aula (`quizaula_apagar_aluno`);
  - o aviso "O que fica guardado e quem vê" do cadastro cita o quiz da aula;
  - apagar um quiz apaga as respostas dele.
- **Limites:**
  - 300 quizzes por professor;
  - 50 questões por quiz e 8 alternativas por questão;
  - de 0 a 100 pontos por questão;
  - tempo de 1 a 180 minutos.

## Conferido em 19/12/2026

- Testes: `check-quiz-aula` 70/70, `check-aluno` 103/103, `check-professor` ok, `check-uso` 22/22 e os 21 testes Node.
- Navegador, no 8081, com conta de professor temporária, turma e aluno de teste:
  - montar e salvar o rascunho, publicar pela lista;
  - chamada em Minha conta;
  - começar, salvamento automático, cronômetro, entregar (nota 1 de 2,5);
  - professor vendo "Respondendo…" e depois "Entregou";
  - encerrar, gabarito do aluno, CSV.
- Tudo de teste foi apagado depois.

## Análise, banco, projetor e integridade (19/12/2026, Claude Code)

- **Análise por questão** (resultados em `professor/quizzes.php`, `quizaula_analise()` em `aluno/lib-quiz.php`):
  - conta só quem terminou, ou seja, quem entregou ou ficou sem tempo;
  - mostra a porcentagem e uma barra por alternativa;
  - marca o **erro mais comum** (a errada mais marcada) e o nível da questão: difícil abaixo de 40 %, fácil a partir de 80 %;
  - lista as questões em branco;
  - no alto, a caixa **"Para revisar na próxima aula"** traz as questões com menos de 50 % de acerto.
- **Banco de questões** (editor; `quizaula_banco()` e `js/quiz-banco.js`):
  - reúne as questões dos outros quizzes do professor, rascunhos incluídos, sem repetir;
  - tem busca, ordem por dificuldade e a taxa de acerto dos quizzes já aplicados;
  - **Inserir** cola uma cópia no fim pelo `AulaQuizEditor.importarTexto`: o quiz de origem não muda.
- **Projetar na sala** (`professor/quiz-projetar.php`, `css/quiz-projetar.css`), aberta pelo botão nos resultados:
  - o endereço `/aluno/`, o código da turma e o tempo em letras grandes;
  - o placar ao vivo (terminaram, respondendo, não começaram), atualizado a cada 5 s por `?dados=1`, sem nomes;
  - um cronômetro da sala, que é só visual;
  - o **resultado da turma sem nomes** por alternativa; com o quiz ainda no ar, pede confirmação antes de mostrar;
  - o botão de tela cheia.

  Não grava nada. Ainda não há QR code, porque falta um gerador local.
- **Integridade no Aula Assistente público** (`assistente/quiz-integridade.php`, chamado em `assistente/api.php`):
  - enquanto o aluno logado tem uma tentativa aberta, e por mais 15 s, a busca devolve zero trechos e o chat responde com um aviso fixo: «Você está respondendo o quiz da aula … até HH:MM…»;
  - o modelo não é chamado;
  - as perguntas de uso da atividade recebem o guia da página antes do aviso;
  - sem o cookie `aula_aluno`, nem abre sessão;
  - a sessão é liberada na hora para não travar o salvamento automático do quiz.

  É um cuidado, não uma garantia: o aluno ainda pode usar outra IA ou outro aparelho.
- **Conferido** no 8081 com professor, turma e aluno temporários:
  - durante o quiz, o assistente recusou "Resolva…" e deu o guia para "como uso esta atividade?"; depois da entrega, voltou ao normal;
  - a análise marcou o erro mais comum e a caixa de revisão;
  - a página de projetar mostrou os números certos e o resultado depois de encerrar;
  - o banco inseriu a questão com a correta e os pontos.

  Tudo de teste foi apagado depois. `tests/check-quiz-aula.php` dá 89/89.

## Ideias para depois

- Mais sugestões, com as evidências, em `docs/sugestoes-funcionalidades.md`.
- QR code na página de projetar.
- Modo instrução por pares, com 2 votações sem nota.
- Questão de resposta numérica.
- Mostrar um aviso discreto na página inicial do aluno logado quando houver quiz aberto. Hoje a chamada aparece em Minha conta.
- Importar questões do quiz das atividades.

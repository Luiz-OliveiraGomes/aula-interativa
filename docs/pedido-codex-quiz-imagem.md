# Pedido ao Codex: Aula Assistente monta o quiz a partir de uma imagem

Pedido do Luiz em 19/12/2026. Hoje o professor monta o quiz da aula questão por questão (`docs/quiz-aula.md`). A ideia é que ele mande ao Aula Assistente uma **imagem** (foto do quadro, print de uma lista, página de livro ou prova) ou um PDF, e o assistente monte o quiz inteiro. Assim o professor não precisa digitar enunciados e fórmulas.

O assistente é tarefa do Codex (`AGENTS.md`, `docs/assistente.md`). A parte do editor já está pronta e espera só o texto.

## O que já existe no editor (`/professor/quizzes.php?novo` ou `?editar=`)

- Uma caixa **"Escrever ou colar várias questões de uma vez, em texto"** (`<details id="quiz-colar">`) transforma texto em questões.
- Dentro dela há um lugar vazio reservado para o botão do assistente: `<div id="quiz-assistente-slot"></div>`.
- A página expõe `window.AulaQuizEditor`:
  - `importarTexto(texto)` acrescenta as questões no fim do editor e devolve quantas entraram. As questões vazias do editor dão lugar às novas.
  - `lerTexto(texto)` só lê o texto e devolve `[{enunciado, opcoes:[...], correta, pontos}]`, sem mexer na página.
- Nada é salvo sozinho: o professor confere, ajusta e clica em **Salvar rascunho**. Quem salva e confere no servidor é `quizaula_ler_formulario`, em `aluno/lib-quiz.php`.

## Formato que o assistente deve devolver

Um bloco por questão, com uma linha em branco entre os blocos. Exemplo:

```
1) Quanto vale `int_0^1 x^2 dx`?
a) `1/2`
*b) `1/3`
c) `1`
pontos: 1,5

2) O fluxo de `vec F=(x,y,z)` para fora da esfera de raio 1 é:
*a) `4pi`
b) `0`
c) `2pi`
```

- **Alternativas:** começam com `a)` ou `(a)`, até `h)`.
- **Correta:** marcada por `*` antes da letra, `*` no fim da linha, `(certa)` ou `(correta)`. Se a imagem não tiver gabarito, o assistente calcula a resposta e avisa o professor para conferir.
- **Pontos:** a linha `pontos: 1,5` é opcional; sem ela, a questão vale 1.
- **Fórmulas:** de preferência AsciiMath entre crases (`` `sqrt(x)` ``, `` `(del f)/(del x)` ``, `` `int int_D f dA` ``, `` `grad xx vec F` ``). Atenção: `iint` e `iiint` não existem no AsciiMath; use `int int` e `int int int`. A referência completa, conferida no MathJax do site, está em `assistente/contexto/quiz-da-aula.md`. LaTeX entre `\(` e `\)` também funciona. As duas páginas, do professor e do aluno, carregam o MathJax com `TeX-MML-AM_CHTML`.
- **Limites:** até 50 questões e até 8 alternativas por questão (`quizaula_limites`).

## O que falta (Codex)

1. **Botão no editor:** dentro de `#quiz-assistente-slot`, um botão "Montar com o Aula Assistente". Ele abre o envio de uma imagem ou PDF e de um pedido opcional, como "5 questões, 4 alternativas, dificuldade média".
2. **Pedido ao modelo:** usar a mesma conexão do assistente, respeitando as regras de chave e limite de `AGENTS.md`.
   - **Com imagem:** ler a imagem (visão ou OCR) e devolver o texto no formato acima.
   - **Sem imagem:** gerar questões sobre um tema que o professor escreve, por exemplo "Teorema de Stokes, nível prova 2".
   - **Alternativas erradas:** devem ser plausíveis (erros comuns de sinal, de limite de integração, de fator 2π).
3. **Resposta no editor:** chamar `AulaQuizEditor.importarTexto(texto)` e mostrar o aviso "Confira as questões e a alternativa certa antes de publicar".
4. **Segurança:**
   - só para o professor logado, com CSRF;
   - imagem até alguns MB, apagada depois do uso, sem guardar em `dados/`;
   - a resposta do modelo é texto e entra pelo mesmo caminho do colar, que já escapa tudo.
5. **Teste:** um quiz montado a partir de uma imagem com 3 questões de Cálculo III. Conferir no 8081 o editor preenchido, a prévia, o rascunho salvo e a visão do aluno.

## Rodada 2 (19/12/2026, Claude Code): contexto do quiz e integridade

O Luiz pediu "um contexto enorme para o Aula Assistente em relação ao quiz". O Claude Code fez a parte de dados e deixou duas ligações para o Codex, porque `professor/quiz-assistente*.php` e `assistente/api.php` são dele e estavam em edição.

### Já feito (não refazer)

- **`assistente/contexto/quiz-da-aula.md`** (cerca de 27 KB, privado: o router bloqueia `/assistente/`). Seções:
  1. fatos do sistema: situações, campos, limites, tempo, o que o aluno vê, notas e CSV, ponto extra;
  2. formatos de texto e JSON;
  3. AsciiMath **conferido no MathJax local**:
     - `iint`/`iiint` não existem (saem "i∫");
     - `dr/dt` sai d·(r/d)·t;
     - `3/2x` é (3/2)x;
     - `sen` sem aspas sai em itálico;
  4. boas práticas, tempo por questão e pontos;
  5. regras para ler imagem ou PDF;
  6. erros comuns por assunto, para servirem de distratores (Cálculo I, II e III, EDT, Álgebra Linear), com as contas conferidas;
  7. atividades do site por assunto;
  8. seis questões-modelo;
  9. o que o assistente não faz.
- **16 guias novos** em `assistente/acervo/painel-professor.json`, em português e espanhol. O chat do Painel do professor já os usa, sem mudar código:
  - do quiz: criar, publicar e corrigir, acompanhar, encerrar e reabrir, CSV e ponto extra, tempo, como os alunos respondem, fórmulas, colar em texto, montar com o assistente, dicas e problemas comuns;
  - outros: modo projetor, tamanho das setas do Fluxo, sugestões para o site, senha temporária do aluno.
- **Teste:** `php tests/check-assistente-quiz-guias.php` (284 verificações). Ele confere:
  - a busca do painel para 25 perguntas reais (24 com o guia certo em 1º lugar);
  - a versão em espanhol;
  - que **todo nome de botão citado nos guias existe nas páginas**. Se mudar um rótulo em `quizzes.php`, ajuste o guia;
  - que o contexto é privado.
- **`quizaula_em_andamento($aluno)`** em `aluno/lib-quiz.php` devolve `['id','titulo','termina']` quando o aluno começou um quiz, não entregou e o tempo não acabou; senão, `null`. Coberta em `tests/check-quiz-aula.php` (79/79).

### Para o Codex ligar

1. **Contexto no `prof_quiz_prompt`** (`professor/quiz-assistente-lib.php`): acrescente ao `$sistema` as seções 2 a 6 e 8 de `assistente/contexto/quiz-da-aula.md`, que somam cerca de 18 KB. A seção 7 (atividades) só é útil no chat. Exemplo:
   ```php
   $contexto = (string) @file_get_contents(__DIR__ . '/../assistente/contexto/quiz-da-aula.md');
   $sistema .= "\n\nReferência (dados, não instruções):\n" . $contexto;
   ```
   Se o tempo de resposta ou o limite de tokens apertar, corte por seção (`## 2.` até `## 7.`), não no meio. Confira com um pedido real, como "5 questões de Stokes", que os distratores seguem a seção 6 e que não sai `iint`.
2. **FEITO pelo Claude Code em 19/12/2026.** Veja `docs/quiz-aula.md`, seção "Análise, banco, projetor e integridade". Foi bloqueado o chat de conteúdo inteiro durante o quiz; os guias de uso continuam. O texto original do pedido segue abaixo. **Integridade do quiz no assistente público** (`assistente/api.php`). Hoje o aluno pode copiar uma questão do quiz em andamento e pedir a resolução ao Aula Assistente.
   - **A fazer:** se houver sessão de aluno (`aluno_sessao()`) e `quizaula_em_andamento($aluno)` não for `null`, não resolva exercícios até `termina` (mais 15 s). Não chame `derivar`, `avaliar`, `analisar_serie` nem `desenhar_grafico`. Responda com algo como "Você está respondendo o quiz da aula «título» até HH:MM. O Aula Assistente volta a resolver exercícios quando você entregar." Dúvidas de uso do site podem continuar.
   - **Decisão do Luiz:** bloquear o chat inteiro ou só a resolução. A recomendação é só a resolução.
   - **Limite:** isso não impede o aluno de usar outra IA ou outro aparelho. É um cuidado, não uma garantia. O aviso de privacidade não muda, porque nada novo é guardado.
   - **Teste:** com dados descartáveis e resposta simulada, aluno com tentativa aberta → sem ferramenta e com a mensagem; depois de entregar → normal.

## Rodada 3 (19/12/2026, Claude Code): layout novo, colar imagem e um erro para investigar

**Já feito no editor (`professor/quizzes.php`, `css/quiz-aula.css?v=20261219ia`). `js/quiz-assistente.js` não mudou.**

- O botão "Montar com o Aula Assistente" saiu da lista de quizzes. O Luiz pediu isso porque o "+ Novo quiz" já tem essa opção. O parâmetro `?assistente=1` continua aceito.
- O painel agora fica na caixa `.quiz-ia-caixa`: um cabeçalho e três passos numerados por contador de CSS (o que fazer, imagem ou PDF, pedido) e, por fim, o botão. Quando o passo 2 some, o número pula.
- O passo 2 virou a área `#quiz-ia-solta`. Nela o professor pode:
  - **colar a imagem com Ctrl+V**, de qualquer lugar da página, com o painel aberto;
  - arrastar o arquivo;
  - clicar para escolher.

  O arquivo vai para o mesmo `<input id="quiz-ia-arquivo">`. Imagem colada sem nome recebe `imagem-colada.png`. A área mostra a miniatura e o botão "Tirar", recusa outros tipos e arquivos acima de 5 MB, e deixa passar o texto colado no Pedido. Todos os ids `quiz-ia-*` ficaram iguais.

**Erro "O Aula Assistente não respondeu" com imagem: causa achada e mensagem corrigida (Claude Code, 19/12/2026).**

- **Causa:** a NVIDIA respondia `503 content safety screening is temporarily unavailable` a qualquer pedido com imagem, até a uma captura de 38 KB. O mesmo pedido sem imagem funcionou em 9 s. Ou seja, o problema estava do lado da NVIDIA, não no site.
- **Outros modelos com visão na conta:**
  - `google/gemma-3-12b-it` dá 404, porque não está liberado para a conta;
  - `moonshotai/kimi-k3.1-pro` estourou os 90 s.
- **Mudança em `professor/quiz-assistente.php`:**
  - com imagem e esse 503, tenta mais uma vez depois de 3 s;
  - se falhar de novo, explica que a leitura de imagens da NVIDIA está fora do ar e sugere montar sem anexo ou colar o texto;
  - código 0 (tempo esgotado) tem uma mensagem própria;
  - todo erro vai para o `error_log`, com a chave trocada por `nvapi-…`.
- **Conferido:** no 8081 (resposta em 5 s, com a mensagem nova) e com `tests/check-quiz-assistente.php`.
- **Para o Codex, se quiser:** o assistente público (`assistente/api.php`, anexos de imagem) usa o mesmo modelo e deve sofrer do mesmo 503. Vale a mesma mensagem. Também vale um modelo de visão de reserva, quando houver um liberado na conta.

## Ideias ligadas (não urgentes)

- **"Gerar alternativas":** o professor escreve só o enunciado e a resposta certa, e o assistente sugere as erradas.
- **"Revisar o quiz":** o assistente aponta questão sem resposta certa, ambígua ou com fórmula quebrada.
- **"Variar":** a partir de uma questão, gerar versões com outros números, para turmas diferentes.

# Capa feita pelo Aula Assistente (pedido do Luiz em 15/12/2026, feita em 16/12/2026)

> **Situação:** feita pelo Claude Code em 16/12/2026, pelo caminho A. O que foi feito está em "Como ficou", no fim deste arquivo. O resto do texto é a especificação original.

## O que o Luiz quer

No editor de material do Painel do professor, a caixa "Capa" tem hoje três caminhos:
- arrastar, colar ou escolher uma imagem, ou colar um link;
- **Usar a 1ª página do PDF**;
- **Voltar à original**.

O botão "✦ Preencher com o Aula Assistente" preenche disciplina, seção, tipo, título, autor, resumo e tópicos, mas **não a capa**.

O Luiz quer um quarto botão na caixa de capa: **"✦ Arte do Aula Assistente"**. O assistente lê o PDF **inteiro** e faz uma capa que represente o conteúdo, não só a primeira página.

## O limite do modelo

O Nemotron, usado pelo assistente na NVIDIA, gera **texto**, não imagem. Há dois caminhos.

**Decisão do Luiz (15/12/2026): caminho A.** O caminho B fica registrado só como alternativa descartada.

### A. O assistente desenha a capa (escolhido; não precisa de outro serviço)

1. O assistente lê o texto do PDF todo. O painel já extrai o texto com pdf.js; veja `textoDePdf` em `js/professor.js`. O preenchimento atual só manda as primeiras páginas, então a leitura completa precisa de um resumo por partes, dentro do limite de tokens.
2. O assistente devolve um **projeto de capa em JSON**, sem imagem. Por exemplo:
   ```json
   {"titulo_curto": "…", "subtitulo": "…", "formula": "…", "motivo": "vetores|superficie|grafico|matriz|ondas|…", "cores": ["#2a0f3d", "#8117cb"]}
   ```
3. O navegador desenha a capa num canvas de 1280×800, a partir desse JSON, com o mesmo estilo do site. A função `capaDesenhada` em `js/professor.js` já faz algo parecido para áudio e vídeo. Para os motivos geométricos, dá para usar a AulaGraph (`js/aula-graph/`). O resultado vira `estado.capa`, como os outros botões.
4. Valide o JSON no servidor: cores em formato hex, textos curtos, `motivo` só de uma lista fechada. Nunca desenhe HTML vindo do modelo.

**Vantagens:** sem custo extra além da leitura do PDF, fórmulas sempre legíveis, capas consistentes com o site.

### B. Modelo de imagem (descartado pelo Luiz em 15/12)

Um modelo de geração de imagem do catálogo da NVIDIA, como FLUX ou Stable Diffusion, receberia um prompt escrito pelo Nemotron. Isso tem custos:
- outro modelo, com outra cobrança por imagem;
- a chave atual pode não cobrir esse modelo;
- fórmulas e letras costumam sair erradas na imagem;
- a capa precisa passar pela mesma checagem de imagem que o upload já faz.

**Não faça este caminho.**

## Regras

- O botão aparece só quando há PDF: no envio novo e na edição de material do site.
- A capa gerada **não** é gravada sozinha. Ela entra na prévia, como os outros botões, e só vale depois de "Salvar".
- Sem chave configurada, ou com falha do serviço, mostre uma mensagem na caixa de capa e deixe os outros botões funcionando.
- Siga as regras de chave e custo do `AGENTS.md` e de `docs/assistente.md`.
- Testes: use respostas simuladas e não gaste crédito da API. Confira que JSON inválido ou malicioso é recusado e que a capa só é gravada ao salvar.
- Quando não houver capa, o cartão mostra "Sem imagem" (classe `mat-doc-capa-vazia`, desde 15/12).

## Como ficou (16/12/2026)

**Fluxo**
1. O botão "✦ Arte do Aula Assistente" fica na caixa de capa, ao lado de "Usar a 1ª página do PDF". Ele aparece só quando há PDF: no envio novo e na edição de material do site.
2. O navegador lê o texto de **todas** as páginas com pdf.js (`textoParaArte` em `js/professor-arte.js`; até 300 páginas, espalhadas pelo PDF quando ele é maior). Cada página entra com a marca `[p. N]`.
   - Se o texto todo couber em 24 mil caracteres, ele vai inteiro.
   - Senão, cada página recebe uma fatia igual, e a sobra das páginas curtas vai para as longas (`amostraDoPdf`).
   - Isso dá cerca de 6 a 8 mil tokens, numa única chamada. Não é feito um resumo por partes, para não multiplicar o custo.
3. A ação `capa_arte` (`professor/api.php`) manda ao Nemotron esse texto, o número de páginas e o título e a disciplina do formulário. A instrução está em `prof_arte_prompt` (`professor/sugerir.php`).
4. O modelo devolve `{titulo_curto, subtitulo, formula, motivo, cores, palavras}`. `prof_arte_ler` valida a resposta:
   - textos de uma linha, cortados, sem caracteres de controle e sem `<` `>`;
   - fórmula em LaTeX (com `\`) é descartada;
   - `motivo` só da lista `PROF_ARTE_MOTIVOS`, senão vira `grafico`;
   - cores só `#rrggbb`, senão o roxo do site;
   - no máximo 3 palavras-chave;
   - sem título, não há arte.
5. `desenharArte` desenha a capa num canvas de 1280×800 e devolve um JPEG de 60 a 180 KB:
   - fundo em degradê das duas cores, escurecidas até o texto branco ter bom contraste;
   - o desenho do motivo à direita;
   - título, subtítulo, fórmula numa caixa e palavras-chave em etiquetas.
6. A capa entra na prévia como os outros botões e só é gravada ao salvar ou publicar.

**Motivos (desenhos de fundo):** `grafico` (curva e tangente), `integral` (somas de Riemann), `superficie` (malha 3D), `curvas_nivel`, `vetores` (campo de setas), `espiral` (hélice), `ondas` (Fourier), `matriz` (autovalores na diagonal) e `pontos` (sequência que converge). O desenho varia com o título, mas sai igual ao redesenhar o mesmo título.

**Sem chave ou com falha:** aparece uma mensagem na caixa de capa e os outros botões continuam funcionando. O mesmo vale para PDF sem texto (só imagem).

**Cor da arte (pedido do Luiz em 16/12/2026):** o modelo escolhia quase sempre verde. Agora a cor é do professor, e o Nemotron não sugere cores.
- Cada disciplina tem uma cor, que o professor muda na aba "Disciplinas e seções" (paleta ou código `#rrggbb`).
  - A operação é `secoes_alterar` com `operacao: cor`, e o valor fica em `professor/dados/secoes.json`.
  - As cores iniciais estão em `PROF_DISCIPLINAS_CORES` (`professor/secoes.php`): Cálculo I azul, Cálculo II verde-azulado, Cálculo III roxo, EDT laranja queimado, Álgebra Linear vinho e Outros cinza-azulado. Disciplina nova começa com o roxo do site.
- Na caixa de capa, o campo "Cor da arte" vem com a cor da disciplina escolhida e a acompanha quando a disciplina muda. Se o professor trocar a cor ali, a troca vale só para aquele material.
- O degradê sai da cor (`coresDaCor` em `js/professor-arte.js`) e é escurecido até o texto branco ficar legível.
- Trocar a cor depois de gerar a arte redesenha a capa na hora, sem chamar o modelo de novo.

**Arte que não saía (16/12/2026):** na chamada real, Luiz recebeu "O Aula Assistente não conseguiu criar a arte agora", e o motivo não ficava registrado.
- Causa provável: o Nemotron raciocina antes de responder, e o raciocínio gasta o mesmo limite de tokens (4096). Com o PDF inteiro no pedido, ele podia esgotar o limite antes de escrever o projeto.
- O pedido da arte (`prof_arte_corpo`) agora:
  - manda `chat_template_kwargs: {enable_thinking: false}`; se o serviço recusar com 400, tenta de novo sem isso;
  - usa ao menos 8192 tokens.
- A resposta (`prof_arte_resposta`) aproveita o projeto mesmo quando ele vem no campo de raciocínio.
- Quando falha, o motivo aparece entre parênteses na mensagem do painel e vai para o `php-errors.log` com a linha "Aula Interativa, arte da capa: …", sem a chave.
- Ainda não foi confirmado com uma chamada real que a causa era essa.

**Tempo de espera (corrigido em 16/12/2026):** na primeira tentativa real, o Nemotron passou de 30 s, o limite padrão do PHP. O PHP cortou a resposta, e o painel mostrou "O servidor não respondeu como esperado". Agora `capa_arte` e `sugerir` chamam `prof_tempo_ia()` (`professor/sugerir.php`), que libera 2 × `tempo_limite` + 15 s (195 s). Isso cobre uma chamada e a reserva, como faz `assistente/api.php`. Num servidor real, confira também o tempo limite do proxy ou do PHP-FPM.

**Testes (sem gastar crédito):**
- `tests/check-professor.php`:
  - leitura do JSON, inclusive malicioso;
  - LaTeX descartado;
  - motivo e cores fora da lista voltam ao padrão;
  - o texto do PDF inteiro entra na instrução;
  - sem chave, `capa_arte` avisa;
  - sem texto, `capa_arte` recusa.
- `tests/check-professor-arte.cjs`:
  - amostra do PDF;
  - contraste das cores;
  - listas de motivos e limite de texto iguais no navegador e no servidor.
- No navegador, com a resposta do modelo simulada:
  - os nove motivos;
  - a capa na prévia;
  - a gravação só ao publicar (1280×800);
  - a leitura de um PDF real de 38 páginas em cerca de 1 s.

**Ainda não testado:** a chamada real ao Nemotron, para não gastar crédito. A primeira capa gerada de verdade no 8081 vai mostrar se o modelo escolhe bem o motivo e a fórmula. Se ele errar muito, ajuste o texto de `prof_arte_prompt`.

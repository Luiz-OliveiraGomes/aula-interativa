# Pedido ao Codex: sugestões do professor pelo Aula Assistente

Pedido do Luiz em 19/12/2026, escrito para o Codex, que cuida do Aula Assistente (veja `AGENTS.md` e `docs/assistente.md`).

## O que o Luiz quer

O professor usa o Aula Assistente no modo professor (`professor/assistente.php`, `ASSISTENTE_MODO_PROFESSOR`) para pedir mudanças no site. Hoje um pedido chega curto e sem contexto, por exemplo:

> "Quero setas menores em comparação à superfície no fluxo em superfícies paramétricas."

O assistente deve transformar o pedido numa **sugestão contextualizada**, que o Luiz possa repassar a quem programa. Ela diz:
- o que o professor quer;
- onde isso fica no site;
- como está hoje;
- uma proposta concreta, com alternativas quando houver.

Exemplo de resposta esperada:

> **Pedido do professor:** setas do campo menores em relação à superfície, em *Fluxo de Campos Vetoriais* (`/fluxo-parametrico/`).
> **Como está hoje:** cada seta tem comprimento fixo de 3 unidades (1,5 na equação cartesiana), seja qual for o tamanho da superfície ou o zoom. No paraboloide sobre o disco de raio 2, as setas passam do tamanho da superfície e a escondem.
> **Sugestão:** deixar o comprimento proporcional à distância da câmera, com um teto em fração do tamanho da superfície, e pôr um controle "Tamanho das setas".
> **Alternativas:** comprimento proporcional à intensidade do campo; menos setas.
> **Atividades parecidas que talvez precisem do mesmo:** `fluxo`, `stokes`, `teorema-da-divergencia`.

## O que fazer

1. **No chat do modo professor**, criar uma ação **"Sugerir mudança no site"**.
   - Ao ser usada, o assistente identifica a atividade ou página citada. Ele consulta o catálogo de atividades que já usa nas fontes e, se for o caso, o estado da página aberta.
   - Em seguida, monta a sugestão com os campos: pedido, página, como está hoje, proposta, alternativas e páginas parecidas.
   - Se faltar algo essencial, como qual atividade, ele pergunta antes de montar.
2. **O professor revê a sugestão antes de salvar.** Ele pode editar o texto e confirmar. Nada muda no site sozinho: a sugestão só é guardada.
3. **Guardar as sugestões** num arquivo de dados do professor.
   - O arquivo fica fora do git e é bloqueado no servidor, como os demais dados em `professor/dados/`.
   - Cada sugestão guarda: autor (usuário do professor), data, texto original, versão contextualizada e situação (*nova*, *em andamento*, *feita*, *recusada*).
4. **No painel do professor**, criar uma lista **"Sugestões para o site"**.
   - A lista permite mudar a situação e apagar.
   - Ela também tem o botão **"Copiar para quem programa"**, que gera um texto em Markdown pronto para colar no Codex ou no Claude.
5. **Testes:** incluir as verificações em `tests/` (ou criar um `tests/check-sugestoes.php`). Elas cobrem:
   - CSRF e sessão;
   - acesso negado sem login;
   - gravação com trava;
   - situação válida;
   - escape do texto na lista.
   - Nos testes, não chamar o serviço de IA (use `ASSISTENTE_SEM_LOCAL`, como no `professor/sugerir.php`).

## Limites

- Nunca leia, mostre nem registre a chave em `assistente/config.local.php`, `professor/config.local.php` ou `~/.config/opencode/`. Não leia as pastas `dados/`.
- O assistente **não edita arquivos do site**: só registra e contextualiza a sugestão.
- A mudança das setas do exemplo **já está sendo feita** em outra sessão (Claude) em `fluxo-parametrico/js/setas-zoom.js`. Use o exemplo só como caso de teste da contextualização e não mexa nessa atividade.
- Outra sessão está criando no painel o **quiz com tempo** (rascunho, publicação e CSV de notas). Antes de editar `professor/index.php` e `professor/lib.php`, combine com o Luiz para não haver conflito. A lista de sugestões pode ficar numa página própria, como `professor/sugestoes.php`, com um link no painel.
- Não faça commit nem push sem pedido do Luiz. Responda em português do Brasil.

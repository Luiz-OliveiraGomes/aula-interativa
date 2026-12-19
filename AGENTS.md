# Aula Interativa: passagem de contexto para o Codex

Esta passagem foi escrita em 13/12/2026, ao fim de uma sessão do Claude Code. O Luiz pediu que o Codex continue o trabalho. Responda em português do Brasil. O contexto geral da AulaGraph (migração das atividades, limites combinados) está em `CLAUDE.md`, e vale para você também.

> **Capa feita pelo Aula Assistente: feita pelo Claude Code em 16/12/2026, a pedido do Luiz. Não refaça.** O botão "✦ Arte do Aula Assistente" está na caixa de capa do editor (caminho A: o Nemotron devolve um projeto de capa em JSON e o navegador desenha; sem modelo de imagem). Os arquivos são a ação `capa_arte` em `professor/api.php`, as funções `prof_arte_*` em `professor/sugerir.php` e `js/professor-arte.js`. O que foi feito e como testar estão em `docs/assistente-capa.md`.

> **Aula Assistente no Painel do professor (15/12/2026):** botão e acervo interno implementados no Painel, em Turmas e em Uso do site. O contexto do painel exige sessão de professor. Veja `docs/assistente-professor.md` e `tests/check-assistente-professor.php`.

> **Tarefa nova (14/12/2026):** o Luiz pediu para juntar o repositório e a prévia do 8081 numa versão só. O Claude Code fez a comparação e o plano, sem copiar nada. Comece por `docs/consolidacao/README.md`: lá estão o que difere, os cuidados (a biblioteca está em pastas diferentes nas duas cópias) e o plano. O que ficou pronto em 14/12 está no fim desse arquivo e em `docs/area-do-professor.md`. Esse documento também tem, na seção "Aprovado pelo Luiz, a fazer", a capa no estilo Google Imagens e as disciplinas e seções editáveis. Isso fica para depois da parte de Materiais da junção.

> **Revisão visual (14/12/2026, fim do dia):** Luiz escolheu o estilo existente em Limites e continuidade como referência para as quatro disciplinas. As atividades usam faixa de título e painéis com a cor da disciplina, manual e atalhos. A fonte Cabin é usada nas atividades e no catálogo. O endereço de teste serve a página normal da Integral Dupla. Os detalhes ficam em `docs/revisao-atividades.md`.

> **Gráficos exatos no Aula Assistente (14/12):** a ferramenta `desenhar_grafico` desenha gráficos 2D e 3D com a AulaGraph no navegador. A especificação está em `docs/assistente-graficos.md`.

> **Login do aluno (decidido em 14/12, a fazer):** o progresso só é guardado com login do aluno. O aluno cria a conta com o código da turma, e o professor vê cada aluno pelo nome. O progresso sem login já foi desligado. A proposta completa está em `docs/login-aluno.md`. Comece depois do seu commit de capa e seções, porque o trabalho reaproveita `professor/lib.php`.

> **Também em 14/12 (Claude Code):** progresso do aluno sem login, modo projetor e a página do professor `/professor/uso.php`, com números somados de aberturas e de erros no quiz. Os detalhes estão em `docs/progresso-projetor-uso.md`. Pendente: pôr um link "Uso do site" no painel do professor, depois do seu commit da capa e das seções. Os arquivos novos são `js/modo-projetor.js`, `js/progresso-inicio.js`, `api/uso.php`, `professor/uso.php`, `css/uso.css` e `tests/check-uso.php`. Também foram alterados:
> - `js/activity-extras.js`, `js/quiz-page.js` e `index.php`;
> - uma linha do `tools/router.php`;
> - as versões `?v=` dessas páginas.

## Regras que não mudam

- **Chaves e senhas:**
  - Nunca leia, mostre, copie para outro lugar nem registre em log o conteúdo de `assistente/config.local.php` (tem a chave da NVIDIA digitada pelo Luiz) nem de `~/.config/opencode/`.
  - Se uma saída puder conter a chave, filtre com `-replace 'nvapi-[\w-]+','nvapi-…'`.
  - Chave nova é o Luiz quem digita; não peça que ele cole a chave no chat.
- **Arquivos do git:** `assistente/config.local.php` e `assistente/dados/` estão no `.gitignore` e não vão para o git.
- **Onde trabalhar:** o trabalho vai direto na `main` deste repositório.
- **Commits:** nada desta rodada foi commitado. Faça commit só quando o Luiz pedir, e então só na `main`.
- **Preservar:** os `index-original.html` e os arquivos do GeoGebra ficam como estão.
- **Material publicado é editável (pedido do Luiz em 15/12/2026):**
  - Todo material novo da página de Materiais entra em `materiais/documento/materiais.json`, com um cartão `documento/?id=…` em `materiais/index.html`. Assim o professor pode editar, ocultar e trocar a capa no painel.
  - Nunca escreva um PDF direto no HTML; o `tests/check-professor.php` recusa isso.
  - Sem capa, use `<div class="mat-doc-capa mat-doc-capa-vazia"></div>`, que mostra "Sem imagem".
  - Em 15/12, os 17 PDFs de Álgebra Linear, a Teoria de Superfícies, o Livro de Cálculo III e os Guias de EDT foram passados para o catálogo.

## Duas cópias do site

> **Após a consolidação em 14/12/2026:** 8081 e 8082 servem este repositório com `tools/router.php`. A pasta `previa-otimizada` é a cópia de retorno. A rotina de sincronização abaixo descreve o cenário anterior à troca. Para o trabalho atual e o roteiro de retorno, consulte `docs/consolidacao/README.md`.

**Situação atual (15/12/2026):** a 8081 serve **este repositório**, e o controle da área de trabalho do Luiz também aponta para cá. A `previa-otimizada` é só a cópia de retorno: não edite nela. A tabela abaixo é histórica, do cenário anterior a 14/12.

| Porta (antes de 14/12) | Pasta | Roteador |
|---|---|---|
| 8082 | este repositório | `tools/router.php` |
| 8081 (a que o Luiz testa) | `C:\Users\luizf\Documents\Codex\2026-12-02\https-chatgpt-com-share-6b1099a0-3808\work\previa-otimizada` | `work\preview-router.php` |

- **Sincronização (só valia antes de 14/12; hoje não copie nada para a `previa-otimizada`):** toda mudança do assistente ia para as duas cópias. Edite aqui e copie o arquivo para a mesma posição na outra pasta. Ao terminar, compare os hashes de `assistente\*.php`, `assistente\materiais\*.json`, `js\assistente.js`, `css\assistente.css`, `tests\check-assistente*` e `docs\assistente.md`.
- **Diferenças da cópia do 8081:**
  - tem 56 atividades, uma a mais que o repositório: `projecoes-de-superficies`;
  - tem 15 páginas gerais com o assistente; o repositório tem 9;
  - o `/js/aula-graph/expr.js` dela é uma versão antiga, só com `compile`. O interpretador completo está em `migracao/expr.js` e em `fase2/expr.js`, e o `js/assistente.js` já procura nesses caminhos.
- **Programas:**
  - PHP: `C:\Users\luizf\Documents\Codex\2026-11-18\https-aulainterativa-ect-ufrn-br-sobre-2\work\php\php.exe` (sem mbstring);
  - Node: `C:\Users\luizf\AppData\Local\OpenAI\Codex\runtimes\cua_node\989c7523a11c09b9\bin\node.exe`;
  - git: `C:\Users\luizf\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe`, porque não está no PATH.
- **Escrita de arquivos no Windows PowerShell 5.1:**
  - use UTF-8 sem BOM: `[IO.File]::WriteAllText(caminho, texto, (New-Object Text.UTF8Encoding $false))`;
  - a exceção são os `.ps1`: salve com BOM, senão os acentos se estragam.

## Estado do Aula Assistente

A documentação completa está em `docs/assistente.md`.

- **Peças:** `assistente/api.php`, `assistente/lib.php`, `assistente/config.php`, `js/assistente.js` e `css/assistente.css`.
- **Modelo:** `nvidia/nemotron-3.5-super-vl-120b-a12b`, com embeddings `nemotron-3.5-embed-1b`.
- **Onde aparece:** um botão "Aula Assistente" em todas as atividades (`data-atividade="<pasta>"`) e nas páginas gerais (`data-atividade="site"`), na mesma linha dos botões de Ajuda e tema.
- **Comportamento do agente:**
  - explica assuntos em respostas curtas, citando os materiais;
  - resolve exercícios em passos numerados quando o aluno pede.
- **Ferramentas do agente:**
  - `buscar_acervo` procura nos materiais e no acervo da atividade;
  - `derivar` e `avaliar` fazem as contas com funções de x;
  - `analisar_serie` confere séries numericamente e aceita `n!`;
  - `desenhar_grafico` valida as fórmulas e desenha um gráfico interativo no balão da resposta.
- **Fórmulas:** sempre em LaTeX. O painel carrega o MathJax 2 local quando a página não tem.
- **Materiais:**
  - Ficam em `assistente/materiais/<id>.json` e a busca os alcança de qualquer página.
  - `cdi2-series-alternadas.json`, com 17 itens tirados dos slides `materiais/cdi2-series-alternadas.pdf`, além dos guias e acervos de PDFs descritos em `docs/assistente.md`.
  - Cálculo III (13/12/2026): oito materiais `c3-*.json`, com 135 itens transcritos dos 15 PDFs da pasta "C3". A fonte editável fica em `assistente/materiais/fontes/c3/*.md`. Edite o `.md`, rode `node tools/assistente-transcricao.cjs` e reindexe os `material-c3-*`. Os detalhes e as correções estão em `docs/assistente.md`, em "Cálculo III".
  - Cálculo II (13/12/2026): quinze materiais `c2-*.json`, com 72 itens transcritos dos 16 PDFs da pasta "C2". A fonte fica em `assistente/materiais/fontes/c2/*.md`. Converta com `node tools/assistente-transcricao.cjs assistente/materiais/fontes/c2` e reindexe os `material-c2-*`. Os detalhes estão em `docs/assistente.md`, em "Cálculo II".
  - Todos estão com `revisado: false`.
- **Acervo da Derivada:** `calc1-derivada` tem acervo próprio de exemplo (`assistente/acervo/calc1-derivada.json`), também não revisado.
- **Outros recursos:**
  - anexos de imagem: até 3 por pergunta;
  - serviço de reserva: o campo `'reserva'` em `config.local.php`, ainda sem chave;
  - limite de tempo: 3 × 90 s + 15.

## O que falta

- Testar `desenhar_grafico` com o modelo online quando o Luiz autorizar. As verificações locais usam chamadas simuladas.

0. **Prioridade: aprofundar o passo a passo das resoluções de C2 e C3.** Luiz pediu em 13/12/2026, depois de testar as transcrições, que o Codex detalhe as resoluções para o assistente ensinar melhor. Elas já estão transcritas e corretas, mas seguem o ritmo do manuscrito e pulam contas.
   - **Onde:** só nas fontes `assistente/materiais/fontes/c2/*.md` (72 itens) e `fontes/c3/*.md` (135 itens). O JSON é gerado; não edite à mão.
   - **Ordem:** comece por C2, nos exercícios de prova e lista: `03`, `09`, `07`, `10`, `12`, `14`, `04`, `02`, `05`, `06`, `08` e `15`. Depois faça C3, de `07` a `01`. Itens do tipo `explicacao` vêm por último: acrescente a cada um um exemplo resolvido curto, se ele não tiver.
   - **Como reescrever cada `Resolução:` de exercício:**
     1. Abra com uma linha de estratégia: que método usar e por quê, por exemplo "série geométrica, porque…" ou "Lagrange, porque há restrição".
     2. Escreva passos numerados ("Passo 1 — …"). Cada passo diz o que se faz, a conta completa (sem pular álgebra: derivadas, simplificações, substituição de limites) e a regra ou teorema que justifica.
     3. Termine com "Verificação:", que confere o resultado (derivar de volta, testar um ponto, conferir sinal, unidade ou extremos), e com "Resposta:" em destaque.
     4. Quando houver, aponte o erro comum que aquele exercício ensina a evitar. Os erros do próprio manuscrito, já anotados, são bons exemplos.
   - **Fidelidade:**
     - mantenha o método do original e todas as "[Nota da transcrição: …]";
     - marque o que for explicação nova como "Complemento (passo a passo)";
     - não mude um resultado sem antes conferir numericamente com Node e explicar a correção em nota e em `docs/assistente.md`.
   - **O que não pode mudar:**
     - os `id` dos itens, porque os testes e as citações dependem deles;
     - `Páginas:`, o título (sem chaves `{}`) e as `Palavras:` (só acrescente termos).
   - **Formato:**
     - LaTeX com `\( \)` e `\[ \]` balanceados, sem `\\[2mm]` nem `\oiint`;
     - UTF-8 sem BOM;
     - nada de dados pessoais;
     - nada do livro de Cálculo III do professor.
   - **Tamanho:** antes de deixar um item com mais de cerca de 6000 caracteres, veja em `tools/assistente-indexar.php` se o texto é cortado ao gerar o embedding. Se for, prefira resumir as contas repetitivas a dividir o item.
   - **Ao fim de cada arquivo:** rode o conversor da pasta (para c2: `& $node tools\assistente-transcricao.cjs assistente\materiais\fontes\c2`).
   - **Ao fim da rodada:**
     - rode `& $php tools\assistente-indexar.php materiais` com a saída filtrada;
     - rode os três testes da rotina abaixo, mantendo C2 12/12, C3 10/10 e os demais;
     - copie para o 8081 os `.md`, os `c2-*`/`c3-*.json`, os `material-c2-*`/`material-c3-*.indice.json` e `docs/assistente.md`, e compare os hashes;
     - teste no navegador do 8081 com perguntas de `docs/assistente-perguntas-c2.md`. A resposta deve seguir os passos e citar a fonte certa.
   - **Registro:** acrescente em `docs/assistente.md`, nas seções "Cálculo II" e "Cálculo III", uma linha sobre o aprofundamento, com o que mudou e as correções novas. Itens continuam `revisado: false`.

0.1. **Depois da tarefa 0: dar mais contexto à busca.** Luiz pediu em 14/12/2026, depois de perguntar se o jeito atual era o melhor possível. A arquitetura continua a mesma: RAG com busca híbrida (BM25 + embeddings) sobre os JSON, sem banco de dados, porque são 378 itens (cerca de 640 KB). Melhore a configuração em etapas e meça cada uma.
   - **Situação atual:**
     - `assistente_buscar` em `assistente/lib.php` entrega ao modelo só `'trechos' => 4` itens (`assistente/config.php`) e descarta nota abaixo de 0,15;
     - a consulta é a última mensagem do aluno, sem o histórico.
   - **Régua:**
     - antes de mudar, rode as 37 perguntas de `docs/assistente-perguntas-c2.md` no 8081 e anote acerto, fonte citada e tempo;
     - repita depois de cada etapa e registre a tabela em `docs/assistente.md`;
     - os testes de busca (Derivada, quatro disciplinas, séries, C3, C2) continuam passando;
     - o tempo de resposta não deve passar de cerca de 40 s.
   - **Etapas, nesta ordem:**
     1. **Mais trechos:** suba `trechos` de 4 para algo entre 8 e 10, conferindo o tamanho do prompt e o tempo.
     2. **Vizinhos do mesmo material:** quando um item entrar, traga os itens da mesma questão (mesmo prefixo de id, por exemplo `c2-pav-q3-*`) ou os adjacentes do mesmo material, com um teto total de caracteres. Assim o modelo vê o exercício inteiro.
     3. **Reescrita da consulta:** antes de buscar, transforme a pergunta em consulta completa usando as últimas mensagens. Por exemplo, "e o item b?" vira "Q3.2 (b) domínio e imagem de f(t) = (2, −√(1 − t²/4), t)". Pode ser uma chamada curta ao modelo ou uma regra que junte a pergunta anterior. Para o histórico, veja `assistente/api.php`.
     4. **Reranqueamento:** busque uns 30 candidatos e reordene com um modelo de rerank da NVIDIA na mesma API. Confira o nome e os termos do modelo no catálogo antes de usar. A chave segue as regras do começo deste arquivo, e se o rerank falhar a busca atual é a reserva.
     5. **Prioridade por disciplina:** use a página (`data-atividade`) e o título do material ("Cálculo II ·", "Cálculo III ·") para dar peso maior à disciplina da página, sem excluir as outras.
   - **Não fazer agora:** banco de dados ou banco vetorial, nem mandar o acervo inteiro no prompt (cerca de 200 mil tokens por pergunta, lento e acima do que a chave gratuita aguenta).
   - **Ao terminar:** sincronize `assistente/*.php` e os testes com o 8081, compare os hashes e descreva em `docs/assistente.md` o que mudou e os números antes e depois.

1. **Próximos materiais.** O Luiz disse que vai mandar mais PDFs de exemplo. Para cada material:
   1. Renderize as páginas com `powershell -File tools/pdf-para-png.ps1 <pdf> <pasta temporária>` e leia as imagens. Os slides têm fórmulas desenhadas, então extrair o texto não funciona.
   2. Escreva `assistente/materiais/<id>.json` no formato de `cdi2-series-alternadas.json`:
      - ids com prefixo próprio, únicos;
      - texto reescrito, não copiado;
      - LaTeX com `\\(`, `\\)` no JSON;
      - `revisado: false`;
      - itens fora dos slides marcados como complemento;
      - erros dos slides corrigidos e anotados em `docs/assistente.md`.
   3. Rode `php tools/assistente-indexar.php materiais` (usa a chave, sem mostrá-la) e copie `assistente/dados/material-<id>.indice.json` para o 8081. Sem índice de todos os materiais, a busca cai para "só termos".
   4. Acrescente perguntas de busca em `tests/check-assistente.php`, como em `$casosSeries`.
   5. Teste no 8081 com o modelo: uma explicação e um "Resolva: ..." de um exercício do material. Confira a resposta, as fórmulas renderizadas e a fonte com link para o PDF.

   Já estão em `materiais/`, sem material do assistente: `cdi2-series-infinitas.pdf` e `cdi2-serie-de-potencia.pdf`. Pergunte ao Luiz antes de transformá-los.
2. **Revisão do professor** nos itens de séries alternadas. Ao revisar, trocar para `revisado: true`; o selo da fonte muda sozinho.
3. **Commit**, quando o Luiz pedir:
   - cerca de 100 arquivos alterados ou novos, entre eles as páginas com o `<script>` do assistente, `assistente/`, `js/assistente.js`, `css/assistente.css`, `tests/`, `tools/`, `docs/` e este arquivo;
   - antes, rode `git status --short` e confira que `config.local.php` e `assistente/dados/` ficaram de fora;
   - se a `main` for publicada sem a chave no servidor, o assistente aparece no site real em modo de demonstração.
4. **Para o Luiz decidir:**
   - os termos de uso da chave gratuita da NVIDIA e um aviso de privacidade antes de abrir para turmas;
   - um conjunto de perguntas com respostas conferidas pelo professor, para medir a qualidade.

## Rotina ao mudar o assistente

```powershell
& $php tests\check-assistente.php            # acervo, materiais, busca (27/27 de séries, 10/10 de Cálculo III, 12/12 de Cálculo II), prompts
& $node tools\assistente-transcricao.cjs     # fontes/c3/*.md -> materiais/c3-*.json (rode antes de indexar)
& $node tools\assistente-transcricao.cjs assistente\materiais\fontes\c2   # fontes/c2 -> materiais/c2-*.json
& $php tests\check-assistente-anexos.php     # validação de imagens anexadas
& $node tests\check-assistente.cjs           # ferramentas (analisar_serie), formatação, LaTeX
node tools\assistente-paginas.cjs <raiz> <versão css> <versão js>   # troca o ?v= nas páginas das duas cópias
```

- **Versões atuais:** `assistente.css?v=20261214e` e `assistente.js?v=20261214c` (feitos pelo Claude Code em 14/12: o JS acrescentou colar imagem com Ctrl+V; o CSS, o visual da página do chat em nova aba). Ao mudar o JS ou o CSS, suba a versão nas duas cópias com o script acima.
- **Testes em Node:** os outros `tests/*.cjs` também devem passar (16 arquivos, 0 falhas na última rodada).
- **Teste no navegador:** abra `http://127.0.0.1:8081/` e uma atividade, por exemplo `/calc1-derivada/`, clique em "Aula Assistente" e faça uma pergunta. Respostas com raciocínio levam de 10 a 40 s.

## Arquivos de outra tarefa do Codex

`js/aula-graph/espaco.js` e `js/manual-atividade.js` pertencem a outra tarefa do Codex: não edite sem combinar.

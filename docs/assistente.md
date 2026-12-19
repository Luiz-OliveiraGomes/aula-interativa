# Aula Assistente: assistente de estudo (protótipo)

No site, o assistente se chama **Aula Assistente**. O botão fica no canto inferior direito, na mesma linha dos botões de Ajuda e de tema e com a mesma altura. Ele tem um degradê roxo e azul, e em telas estreitas mostra só o ícone. O chat abre com até 580 × 760 px.

O protótipo começou na atividade Derivada. Agora o painel atende Cálculo I, Cálculo II e III, Equações Diferenciais e Transformadas e Álgebra Linear.

## Partes

- `assistente/acervo/calc1-derivada.json`: 20 itens de exemplo (explicações, exercícios resolvidos e uma dica de uso). São textos escritos para o protótipo, marcados `"revisado": false`, e devem ser trocados pelo acervo do professor.
- `assistente/lib.php`: busca por termos (BM25 com radical simples, sem mbstring), busca semântica opcional e combinação das duas, montagem do prompt e chamada ao serviço.
- `assistente/api.php`: endpoint `POST`. Descarta mensagens de sistema vindas do navegador, limita o tamanho das mensagens e aceita só as ferramentas conhecidas. O limite é de 60 solicitações por hora por IP. O roteador local do 8081 usa um contador próprio de 180 solicitações por hora para conexões da própria máquina. Ao atingir a cota, a resposta informa o tempo até a próxima vaga. Sem chave, responde em modo de demonstração com os trechos encontrados.
- `js/assistente.js` e `css/assistente.css`: painel aberto por um ícone no canto da página (`data-modo="flutuante"`, usado na prévia) ou embutido no fim da atividade (sem o atributo). Quando a página tem os botões fixos de Ajuda e de tema, o ícone fica logo acima deles. O painel tem sugestões, citações `[id]` ligadas às fontes, selo de revisão de cada material, conferências feitas e MathJax. O painel envia o estado da atividade (campos, caixas marcadas e resultado mostrado).
- O servidor executa `buscar_acervo`. O painel executa `derivar`, `avaliar`, `analisar_serie` e `desenhar_grafico` no navegador com a AulaGraph, em até cinco rodadas de ferramentas. Se o modelo recusar ferramentas, o servidor repete o pedido só com o RAG.
- `assistente/.htaccess`: no Apache, só `api.php` fica acessível.

## Todas as atividades

O ícone está nas 55 páginas de atividade do repositório (56 na cópia do 8081) e tem `data-atividade` igual ao nome da pasta. O servidor lê o `index.html` e o guia da atividade em `js/ajuda-dados.js`, incluindo nas páginas com acervo próprio. O modelo cita o guia e a página como `[pagina]` e pode chamar `buscar_acervo` para consultar materiais de matemática. Uma primeira pergunta breve como “Como uso este gráfico?” usa o guia da própria atividade, e há uma resposta local de orientação quando falta a chave do modelo.

O painel envia os campos, a opção ativa e os resultados exibidos na atividade. Para um controle deslizante com uma leitura associada, envia a coordenada da leitura. Em caixas de texto com várias linhas, como as matrizes, cada linha vai numerada. Em Integral Dupla, o guia explica como escolher o exemplo, mover a posição do corte e comparar a fatia vertical do Tipo I com a horizontal do Tipo II. Com um tipo selecionado, a primeira pergunta “Como uso este gráfico?” dá imediatamente a instrução para aquele corte. A orientação para uma região editada inclui conferir os limites ao mudar a ordem.

## Forma das respostas

O público principal do assistente são estudantes de C&T da ECT/UFRN. A orientação de estudo é compartilhada pelo chat geral e pelas atividades. O modelo ajusta a explicação ao nível do aluno, sugere o que revisar e aponta um próximo passo. Pode usar exemplos de ciência e engenharia, indicar materiais e quizzes ou sugerir o que testar nos gráficos. Para orientações oficiais de matrícula, currículo e ingresso, encaminha à coordenação ou ao SIGAA. O contexto inclui os créditos do projeto para responder a perguntas sobre a equipe.

Para explicações, o prompt pede no máximo 3 frases curtas, cerca de 60 palavras; resoluções de exercícios são a exceção (veja abaixo). Ele proíbe repetir a pergunta, listar critérios equivalentes e avisar sobre revisão: o aviso fixo do painel cobre isso. O painel também não mostra mais o nome do modelo nem um rodapé. Fica uma linha pequena com a fonte citada, se houver, e as contas conferidas, recolhidas. Uma única citação some do texto; havendo duas ou mais, elas viram números.

O Nemotron raciocina antes de responder, e o raciocínio conta no limite de tokens. Com 1200, perguntas de álgebra linear gastavam tudo pensando e a resposta saía vazia. O limite agora é 4096, e uma resposta vazia ou cortada vira uma mensagem clara.

## O site inteiro

O botão também aparece nas páginas que não são atividades, com `data-atividade="site"`. No repositório são a página inicial, materiais, quiz, os laboratórios AulaGraph e a lista da migração. No 8081 entram também ajuda, listas, guias, artigos, o visualizador de documentos e "sobre o projeto". Nesse modo geral, o servidor monta um catálogo das atividades (título e endereço, lidos das próprias páginas e guardados por 10 minutos num arquivo temporário). O modelo recebe esse catálogo, indica até 3 atividades com links Markdown e tira dúvidas de matemática. Do navegador vem só o título da página, com até 120 caracteres. O painel transforma em link apenas caminhos do próprio site, que começam com `/`. As páginas `index-original.html` ficaram como estavam.

O botão **Abrir em nova aba** abre o chat em /assistente/chat.php. A nova aba recebe a conversa, o rascunho e um retrato do estado da atividade da aba de origem no momento da abertura. A transferência acontece no navegador entre as duas abas e o conteúdo fica em memória.

### Gráficos nas respostas

`desenhar_grafico` recebe uma receita matemática em JSON. A AulaGraph valida as expressões e desenha as camadas 2D ou 3D na resposta, com legenda, zoom e botão **Ampliar**. Os gráficos podem ser arrastados em 2D e girados em 3D. O modelo recebe apenas um resumo curto ou um erro de validação. Veja os exemplos em [Gráficos exatos no Aula Assistente](assistente-graficos.md).

A nova aba recebe as receitas junto com as respostas. O armazenamento de sessão preserva até 12 receitas por aba e atividade para redesenhá-las ao recarregar a página. A conversa, o rascunho e os anexos ficam em memória. **Nova conversa** apaga as receitas daquela aba e atividade.

O visual dessa página foi feito em 14/12/2026, a pedido do Luiz. Ele fica no bloco "Página própria do chat", no fim de `css/assistente.css`:
- cabeçalho roxo do site com a marca do assistente;
- coluna central de até 860 px;
- convite com ícone quando a conversa está vazia;
- balões de mensagem;
- campo de pergunta flutuante, com o botão no degradê do botão do assistente;
- tema escuro e celular.

A `chat.php` passou a carregar as fontes do site (DM Sans e Bricolage Grotesque).

**Painel flutuante nas atividades (14/12, `assistente.css?v=20261214e`):** o painel aberto pelo botão "Aula Assistente" ganhou o mesmo visual da página própria. As regras ficam no bloco "Painel flutuante nas atividades", no fim de `css/assistente.css`:
- cabeçalho roxo com o selo ✦ e botões em pílula;
- convite "Como posso ajudar?" com ícone na conversa vazia;
- balões arredondados e sugestões em pílula;
- campo de pergunta numa caixa branca com o botão em gradiente;
- tema escuro e celular.

O HTML e o JS do painel não mudaram.

## Serviço de reserva

Se o serviço principal recusar por limite ou créditos (401, 402, 403, 429), cair (5xx) ou não responder, `assistente_chat` tenta o serviço de `'reserva'` em `config.local.php`, com `base_url`, `modelo` e `chave`. Serve qualquer API compatível com a de chat da OpenAI, com chave própria. Assinaturas de uso pessoal, como a do ChatGPT/Codex, não servem para isso.

## Agente: explicar assuntos e resolver exercícios

As mesmas regras (`assistente_regras_agente` em `lib.php`) valem nas atividades e no restante do site:
- **Explicar um assunto:** resposta curta, baseada nos trechos dos materiais, citando o trecho usado.
- **Resolver um exercício**, quando o aluno pede: passos numerados de até cerca de 150 palavras. O agente diz qual teste usa e por quê, verifica as hipóteses e conclui (converge absolutamente, converge condicionalmente ou diverge). Se o exercício estiver nos materiais, segue aquela resolução.
- **Dar uma dica:** quando o aluno pede só ajuda, o agente dá uma dica e oferece a resolução completa.

Se a resposta citar o texto da atividade, a referência abre a página correspondente. Quando a busca traz um item ligado à atividade e a resposta não o cita, o painel pode mostrá-lo como material relacionado.

O agente tem quatro ferramentas:
- `buscar_acervo` procura nos materiais e no acervo da atividade.
- `derivar` e `avaliar` fazem as contas com funções de x.
- `analisar_serie` calcula até 2000 termos de um termo geral em n. Ela devolve os primeiros termos, se os sinais alternam, \(|a_n|\) para n grande, a partir de que n \(|a_n|\) decresce, a razão \(|a_{n+1}/a_n|\), as somas parciais de \(a_n\) e de \(|a_n|\) e, se valer o teste de Leibniz, o erro máximo da última soma. Ela aceita `n!` e `(expressão)!`; `2n!` vale \(2 \cdot n!\). Os números servem para conferir a conclusão, não para prová-la.

As três ferramentas de conta rodam no navegador, com o interpretador da AulaGraph. Nas páginas que não o têm, o assistente carrega o primeiro que encontrar com a API completa (`ler`, `derivar`, `compilar`, `paraTexto`): `/js/aula-graph/expr.js` no repositório, `/js/aula-graph/migracao/expr.js` ou `fase2/expr.js` na cópia do 8081. O `/js/aula-graph/expr.js` do 8081 é uma versão antiga, só com `compile`. Cada resposta pode ter até 5 rodadas de ferramentas.

## Materiais do curso

`assistente/materiais/<id>.json` guarda explicações e exercícios resolvidos por assunto, no mesmo formato de item do acervo. O arquivo também traz `titulo`, `origem`, `selo` e `url`, que cada item herda. A busca alcança os materiais a partir de qualquer página, junto com o acervo da atividade, se houver. Na resposta, a fonte mostra o selo, e o título vira link para o PDF.

O primeiro material é `cdi2-series-alternadas.json`, com 17 itens reescritos a partir dos slides da Aula 06 (`materiais/cdi2-series-alternadas.pdf`):
- **Conteúdo dos slides:** definição, teste de Leibniz, convergência absoluta, Teorema 16, convergência condicional, teste da razão e os exercícios resolvidos.
- **Complemento:** o item `sa-erro`, sobre o erro ao truncar a soma, não está nos slides e vem marcado como complemento.
- **Correções em relação aos slides:**
  - o exercício com \(1/n^2\) começa em \(n = 1\), porque o termo não existe em \(n = 0\);
  - quando \(r > 1\) no teste da razão, a série diverge.
- **Revisão:** todos os itens estão com `revisado: false` até o professor revisar.

Os slides são imagens e fórmulas desenhadas. Por isso o texto foi lido de cada página renderizada (Windows.Data.Pdf), e não extraído do PDF.

Os guias abaixo acrescentam 56 exemplos resolvidos e explicações originais. Cada item aponta para uma atividade disponível nas duas cópias do site. O exemplo sobre projeções de superfícies usa a atividade relacionada Projeção de Sólidos como referência comum. Os guias estão marcados como material de estudo aguardando revisão do professor.

| Disciplina | Guias | Exemplos |
|---|---|---:|
| Cálculo I | `calc1-guia` | 8 |
| Cálculo II e III | `calculo-curvas-guia`, `calculo-varias-guia` | 31 |
| Equações Diferenciais e Transformadas | `edt-guia` | 6 |
| Álgebra Linear | `algebra-guia` | 11 |

Os seguintes acervos citam a página física do PDF, por meio de `#page=N`:

| Disciplina | Acervo | Referências | PDFs |
|---|---|---:|---:|
| Álgebra Linear | `algebra-pdfs` | 51 | 17 |
| Cálculo I | `calculo-1-pdfs` | 10 | 6 |
| Cálculo II | `calculo-2-pdfs` | 9 | 5 |
| Cálculo III | `calculo-3-pdfs` | 11 | 6 |
| Cálculo III | `superficies-hector-resolucoes` | 17 | 1 |

Os exemplos novos estão identificados como complementares. Nos PDFs de Álgebra Linear, a Lista 3 tem um termo com índice trocado na expansão do produto interno. Na Avaliação 3, a solução da questão 2 usa `z` no lugar do `x` do enunciado. A classificação da questão 3 distingue a forma em duas variáveis da extensão a três variáveis.

As resoluções de *Teoria de Superfícies* são um material complementar ao capítulo 8 de Zavaleta e Carrion. A versão usada em sala numera como 8.25 o problema do paraboloide que está em 8.22 no PDF do livro. O exercício 8.25 desse PDF traz outro campo e a curva do plano cortado pelo cilindro. Em 8.5.1, as anotações usam a projeção no disco completo e o livro também menciona a condição `z ≥ 0`. Em 8.13(c), a componente normal é `xz` no enunciado e `bxz` na versão do quadro. O acervo registra essas variantes com os resultados correspondentes.

### Cálculo III: transcrições de listas, aulas e anotações

Em 13/12/2026, Luiz mandou 15 PDFs de Cálculo III (pasta "C3"), com pedido de transcrição completa para o assistente resolver exercícios e tirar dúvidas. A transcrição é feita em Markdown, em `assistente/materiais/fontes/c3/NN-*.md`. `node tools/assistente-transcricao.cjs` converte cada arquivo em `assistente/materiais/c3-*.json` e confere delimitadores LaTeX, ids repetidos, tipos e resoluções vazias. Edite sempre o `.md` e rode o conversor de novo. Não edite o JSON diretamente.

O passo a passo dos 103 exercícios agora apresenta uma estratégia, o desenvolvimento numerado, uma conferência e o resultado. Foram acrescentados 24 exemplos às explicações. A conferência em Node confirmou as aproximações corrigidas da área da parede sobre a parábola (92,12) e da altura do centro de massa do arame em hélice (3,78145). Também confirmou as duas leituras do exercício 5.33.4 (\(2\pi/9\) na desigualdade literal e \(\pi/12\) na variante) e o fluxo ascendente de \(96\pi+64\) para o plano recortado por \(z\ge0\) no exercício 8.5.1. O fluxo de \(128\pi\) continua sendo o da versão sobre o disco inteiro.

| Fonte | Material | Itens | Conteúdo |
|---|---|---:|---|
| `01-unidade-2-atualizada.md` | `c3-unidade-2-atualizada` | 35 | Unidade 2, anotações de aula: campos vetoriais, gradiente, rotacional, divergência e exemplos 6.x (como o trabalho na hélice, 6.36) |
| `03-unidade-3.md` | `c3-unidade-3` | 17 | Unidade 3: superfícies parametrizadas, área, integrais de superfície, fluxo, Gauss e Stokes |
| `04-integral-dupla.md` | `c3-integral-dupla` | 14 | Integral dupla: regiões tipo 1 e 2, volumes, polares, área (lemniscata) |
| `05-integraldupla.md` | `c3-integraldupla` | 22 | Integrais duplas e triplas: Riemann, regiões, mudança de variável, massa, inércia, cilíndricas e esféricas |
| `06-lista-3-unidade.md` | `c3-lista-3-unidade` | 8 | Lista da 3ª unidade (8.1, 8.5.1, 8.13) |
| `07-lista-unidade-2.md` | `c3-lista-unidade-2` | 25 | Lista da unidade 2 (6.1 a 6.22) |
| `08-prova-questao-4.md` | `c3-prova-questao-4` | 2 | Questão 4 de prova (paralelogramo, 2π³) e anotação sobre circunferência em polares |
| `09-anotacoes.md` | `c3-anotacoes` | 12 | Anotações avulsas: somatório duplo, Riemann, inversão sen/cos, lemniscata, 5.21, 5.33.4, momento de inércia, helicoide |

Total: 135 itens, todos com `revisado: false` e sem `url` porque os PDFs não estão publicados no site.

- **Repetidos e não duplicados:**
  - o 2º PDF repete o 1º;
  - as páginas 5 e 6 das anotações de 7 páginas repetem as de 2 páginas;
  - a "Resolução do exercício" (Exemplo 6.36) já está em `c3-u2a-ex-6-36-trabalho-helice`;
  - a área entre \(x = y^2 - 4\) e \(x = 2 - y\) também está em `05`.
- **Dados pessoais:** nome e matrícula da folha de prova foram omitidos. O teste confere que nenhum item tem "Matrícula" nem número de matrícula.
- **Convenções no texto:**
  - "[Nota da transcrição: …]" aponta um erro do original;
  - "Complemento (…)" termina uma conta que o original deixou aberta;
  - "[Figura/Gráfico: …]" descreve desenhos.
- **Erros do original corrigidos em nota:**
  - 5.21: o jacobiano aparece como "1/4 + 2/9", mas o certo é 1/9 + 2/9 = 1/3;
  - somatório duplo: está "1125 + 910", mas 21·55 = 1155 (o total 2065 está certo);
  - 5.33.4: o limite \(r \le 1 - r/2\) não faz sentido. O complemento usa \(r \le 1 - z/2\), que dá \(\pi/12\);
  - 6.21: o erro de sinal em γ3 e o erro na soma se cancelam.
- **Resultado confirmado apesar da anotação:** 6.18.2 está anotado "diferente do gabarito", mas o valor \(a^3(8\pi^3/3 - 6\pi^2 + 5\pi)\) foi conferido numericamente.
- **Conferência numérica (Node):**
  - 6.18.2, 6.22.4 e o Exemplo 6.36;
  - a área do helicoide;
  - 8.5.1 com a face lateral.
- **Exposição na web:** no Apache, `assistente/materiais/fontes/.htaccess` e `assistente/.htaccess` fecham as fontes `.md` e os JSON. O servidor PHP embutido das prévias (8081/8082) ignora `.htaccess` e serve esses arquivos, como já acontecia com os outros materiais.
- **Restrição:** o CLAUDE.md exclui da migração da biblioteca o conteúdo do livro de Cálculo III do professor. Estas transcrições vieram dos PDFs que o próprio Luiz enviou, e ele deve confirmar se podem ser publicadas.

### Cálculo II: transcrições de provas, listas e anotações

Ainda em 13/12/2026, Luiz mandou 16 PDFs de Cálculo II (pasta "C2") com o mesmo pedido. As fontes ficam em `assistente/materiais/fontes/c2/NN-*.md`. Para converter, passe a pasta ao conversor: `node tools/assistente-transcricao.cjs assistente/materiais/fontes/c2`, que gera `assistente/materiais/c2-*.json`. Depois reindexe os `material-c2-*`.

As 59 resoluções de exercícios agora mostram a escolha do método, as contas intermediárias, uma verificação e a resposta. Foram acrescentados 10 exemplos às explicações. As notas de transcrição e os identificadores das fontes foram preservados. Em particular, o erro de volume de 0% no cone é o resultado do diferencial de primeira ordem; o cálculo com as dimensões perturbadas deixa claro por que a variação exata não é zero.

| Fonte | Material | Itens | Conteúdo |
|---|---|---:|---|
| `01-formulas-areas-volumes.md` | `c2-formulas-areas-volumes` | 3 | Fórmulas de volumes, áreas planas e áreas de superfície |
| `02-diferenciais-erro.md` | `c2-diferenciais-erro` | 2 | Diferenciais e propagação de erro (retângulo, caixa do Ex. 17) |
| `03-prova-funcoes-varias-variaveis.md` | `c2-prova-varias-variaveis` | 10 | Prova: curvas de nível, derivada implícita, gradiente, domínio, imagem, limite, plano tangente, erro, pontos críticos |
| `04-prova-q4-lagrange-extremos.md` | `c2-prova-q4-lagrange` | 2 | Questão 4: cercados com Lagrange e extremos locais |
| `05-fibonacci-convergencia-sequencias.md` | `c2-fibonacci-sequencias` | 4 | Fibonacci e razão áurea, definição ε de convergência, divergência, teorema 5.2 |
| `06-sequencias-monotonas-limitadas.md` | `c2-sequencias-monotonas` | 4 | Sequências monótonas e limitadas (Ex. 1.5 e 1.6) |
| `07-p3-antiga-series.md` | `c2-p3-antiga` | 6 | P3 antiga: séries geométricas, limites, teste da integral, intervalo de convergência |
| `08-teoremas-sequencias.md` | `c2-teoremas-sequencias` | 4 | Confronto, ⁿ√(4n), (1 + 1/n)^(dn), monótona e limitada |
| `09-prova-aula-virtual.md` | `c2-prova-aula-virtual` | 4 | Prova da aula virtual: sequência monótona, série alternada divergente, série de potências, Taylor de cos(3x) |
| `10-taylor-sen-edo-serie.md` | `c2-taylor-edo-serie` | 2 | Taylor de sen(6x) em π/2 e EDO y' = −6y por série de potências |
| `12-lista-varias-variaveis.md` | `c2-lista-varias-variaveis` | 11 | Superfícies de nível, parciais, diferenciabilidade, gradiente, derivada direcional, implícita, plano tangente |
| `13-tecnicas-integracao.md` | `c2-tecnicas-integracao` | 3 | Substituição, por partes (LIATE), substituição trigonométrica |
| `14-funcoes-vetoriais-polares-dominio.md` | `c2-vetoriais-polares-dominio` | 11 | Funções vetoriais (imagem, derivada, tangente, arco, normal), polares, domínio, imagem e curvas de nível |
| `15-lista-hector-vetoriais.md` | `c2-lista-hector-vetoriais` | 4 | Lista de Hector, Q3.2: domínio e imagem de funções vetoriais |
| `16-superficies-quadricas.md` | `c2-superficies-quadricas` | 2 | Tabela de quádricas e cilindros |

Total: 72 itens, com `revisado: false` e sem `url`.

- **Não transcritos:** o PDF "Notes_251210" (11º) é um rascunho da mesma EDO já resolvida em `10`, e a 2ª página dele está em branco. As páginas em branco dos outros PDFs também ficaram de fora.
- **Dados pessoais:**
  - os nomes, a matrícula e a turma das folhas de prova e da atividade T12 foram omitidos;
  - o arquivo `10` mantém só a observação de que a resolução usa a = b = 6;
  - o teste confere que nenhum item `c2-` tem "Matrícula", número de matrícula, "Nome:" ou "Turma:".
- **Erros do original corrigidos em nota (principais):**
  - prova de várias variáveis: F_x da derivada implícita; ∇f = (10368, 10368); f(1,1) = 1/2; erros de dV trocados (dV = 0);
  - prova da aula virtual: numerador \(3n^2 - 3(n+1)^2\) na Q1;
  - polares: \((x-2)^2 - 4 + y^2 = 0\); mínimo de \(3\cos 2\theta\) em \(3\pi/2\), não em π;
  - funções vetoriais: \((\cos^3 t)' = -3\cos^2 t \operatorname{sen} t\); N = T'/‖T'‖; a hipérbole com cosh t tem só o ramo x ≥ 1;
  - várias variáveis: a derivada direcional na direção (3,4,0) é 6/5 com o vetor normalizado; a imagem de cos ∛(…) é [−1, 1];
  - domínio de √(x²−9) + √(y²−2): é um produto cartesiano, não uma interseção;
  - curvas de nível de y/√x: são meias parábolas com x > 0.
- **Conferência numérica (Node):** a derivada implícita, o gradiente e o dV da prova de várias variáveis.
- **Busca:** o teste tem 12 perguntas de Cálculo II e exige o item esperado entre os dois primeiros resultados.

Para acrescentar um material: crie o JSON com ids únicos, com autorização para usar o provedor, rode `php tools/assistente-indexar.php material-<id>` e acrescente perguntas de busca em `tests/check-assistente.php`. A busca só fica híbrida, com termos e semântica, quando o acervo da atividade e todos os materiais têm índice válido. Sem índice, ela funciona só por termos.

## Avaliação da busca em 14/12/2026

O Aula Assistente envia até oito trechos, em até 15.000 bytes de contexto do acervo. Quando encontra um exercício, pode incluir até dois itens da mesma questão ou um item vizinho do mesmo material. O histórico ajuda a completar perguntas curtas como “e o item b?”. O ranqueamento considera também a página exata e a disciplina do aluno. Esses pesos mantêm disponíveis os materiais de outras disciplinas.

A prévia usa o `nvidia/nemotron-3.5-rerank-1b` para reordenar até 30 candidatos. O serviço recebe o título, o enunciado e as palavras-chave, com limite de 1.200 caracteres por candidato. A chamada tem espera de três segundos; se falhar, permanece a ordem da busca base. O texto integral da resolução só entra no contexto do chat se o trecho for selecionado. O teste usou a API da NVIDIA para desenvolvimento local. [Catálogo do modelo](https://build.nvidia.com/nvidia/nemotron-3_5-rerank-1b) · [Termos da API de teste](https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf)

O roteiro tem 36 perguntas de conteúdo com fonte esperada e uma de privacidade, que verifica se a resposta evita identificar o aluno. Foi aceito o resultado matemático equivalente, como a integral do exercício 10 calculada de 1 a infinito, suficiente para testar a cauda da série. A linha de base foi medida no 8081. Para comparar as etapas sem consumir o limite HTTP da prévia, as rodadas intermediárias usaram o mesmo Nemotron e o mesmo catálogo em CLI, sem ferramentas de chat. As colunas de tempo usam o percentil 95. A busca foi medida com a configuração disponível, baseada em termos, porque os embeddings das transcrições alteradas em C2 e C3 ainda precisam ser regenerados.

| Etapa | Fonte em 1º | Fonte entre os 2 primeiros | Busca p95 | Respostas corretas | Citações da fonte esperada | Resposta p95 |
|---|---:|---:|---:|---:|---:|---:|
| Antes, quatro trechos | 33/36 | 36/36 | 39 ms | 37/37 | 32/36 | 10,52 s |
| Oito trechos, com limite de tamanho | 33/36 | 36/36 | 37 ms | 37/37 | 35/36 | 13,36 s |
| Itens vizinhos | 33/36 | 36/36 | 39 ms | 37/37 | 33/36 | 12,30 s |
| Consulta com histórico, no roteiro de perguntas isoladas | 33/36 | 36/36 | 33 ms | mesma entrada da etapa anterior | mesmas fontes | mesma rodada |
| Reranqueamento | 34/36 | 36/36 | 1,03 s | 36/37 | 35/36 | 17,17 s nas respostas concluídas |
| Prioridade por disciplina, com páginas selecionadas | 33/36 | 36/36 | 32 ms sem rerank | ver amostra final | ver amostra final | ver amostra final |

Na rodada de reranqueamento, a pergunta 24 teve timeout em 36,58 s; as demais respostas concluíram em até 25,34 s. No 8081, a pergunta 24 foi respondida com a fonte certa em 8,62 s. A amostra final no 8081 incluiu as perguntas 5, 8, 9, 10, 14, 21, 24, 32 e 37. As nove respostas chegaram ao resultado esperado, as oito perguntas de conteúdo citaram a fonte esperada e a maior espera foi 15,83 s. Na demonstração de histórico no 8081, o diálogo começou na Q3.2(a). A continuação “e o item b?” recuperou `c2-lhv-3-2-b-semielipse`, com domínio \([-2,2]\) e resposta em 5,26 s. As suítes locais de Derivada, quatro disciplinas, Séries Alternadas, C2 e C3 passaram após a prioridade por disciplina.

## Fórmulas em LaTeX

O prompt pede LaTeX em toda expressão. O painel preserva as fórmulas ao formatar o Markdown e usa o MathJax para renderizá-las. No MathJax 2, cada passo de uma resolução é enviado separadamente para renderização. Nas páginas sem MathJax, o painel carrega a cópia local e tipografa só as respostas do assistente.

## Tempo limite

Resolver um exercício faz o modelo raciocinar por 20 a 40 s. O PHP cortava em 30 s, e o painel mostrava "erro 500". Agora `api.php` define `set_time_limit` para três esperas de `tempo_limite` (90 s cada) mais uma folga: o serviço principal, a reserva e uma nova tentativa sem ferramentas.
## Ditado e anexos de imagem

O chat abre em português. O seletor **Idioma** alterna a interface, o ditado e as respostas entre português e espanhol. A preferência fica no navegador, separada entre o chat público e o Painel do professor.

O microfone aparece quando o navegador oferece reconhecimento de voz em um contexto seguro. O ditado continua durante pausas na fala, mesmo quando o navegador encerra e reinicia o reconhecimento. Durante o ditado, a barra reage ao som e o seletor de imagens fica oculto. Use **×** para descartar a fala, **■** para parar e revisar a transcrição ou a seta para enviar. Os anexos escolhidos antes da gravação entram junto na mensagem. O navegador pode processar a fala em um serviço remoto. A API do Aula Assistente recebe a pergunta em texto.

Enquanto o assistente responde, a seta vira um botão de parar. Ele interrompe a espera no navegador e devolve o texto e os anexos para revisão e reenvio. Dados que já chegaram ao servidor ou ao provedor continuam sujeitos ao processamento deles.

O botão **+** anexa até 3 imagens PNG, JPEG ou WebP por pergunta, inclusive no chat do professor. O navegador redesenha cada imagem num canvas com até 1600 px no lado maior e gera um JPEG sem os metadados da foto. O servidor (`conteudo_do_aluno` em `api.php`) aceita anexos rasterizados em data URLs base64. Só a última mensagem leva imagens ao modelo. Nas anteriores fica uma nota para poupar tokens.

Também dá para colar uma imagem com **Ctrl+V** com o painel em foco. O evento `paste` reconhece imagens PNG, JPEG e WebP na área de transferência e segue o mesmo fluxo do seletor de arquivos. Texto colado continua normal. As imagens que ainda estão sendo reduzidas contam no limite.

PDF e outros arquivos ainda não são aceitos: o modelo não os lê diretamente.

## Configurar a chave

A chave fica só no servidor. Copie `assistente/config.local.example.php` para `assistente/config.local.php` (ignorado pelo git) e preencha `chave`, ou defina a variável de ambiente `NVIDIA_API_KEY` para o processo do PHP. O mesmo arquivo troca `base_url` e `modelo` para usar outro serviço compatível com a API de chat da OpenAI.

Com a chave configurada, `php tools/assistente-indexar.php calc1-derivada` gera os vetores da busca semântica em `assistente/dados/`. Sem esse índice, a busca é só por termos.

## Testes

- `php tests/check-assistente.php`: estrutura e cobertura dos guias, links das fontes, 12 consultas da Derivada, 27 de Séries Alternadas, 24 das quatro disciplinas, 10 de Cálculo III e 12 de Cálculo II (com prefixo, LaTeX fechado e ausência de dados pessoais nos itens `c3-` e `c2-`). Os testes conferem se a fonte esperada aparece entre os dois primeiros resultados.
- `node tests/check-assistente.cjs`: ferramentas de conta, incluindo `analisar_serie` (harmônica alternada, fatoriais, índice k, erros), e formatação (escape de HTML, citações, fórmulas protegidas, links).
- `node tests/check-assistente-graficos.cjs` verifica as receitas 2D e 3D, os limites de entrada, o bloqueio de expressões inválidas e o resumo enviado ao modelo.

## Pendências

- Revisão do professor nos itens de séries alternadas e nos próximos materiais.
- Acervo real revisado pelo professor, com permissão de uso.
- Teste com o modelo de verdade: chamadas de ferramenta, qualidade das explicações e custo. Montar perguntas com respostas conferidas pelo professor para comparar modelos.
- Termos de uso da chave gratuita da NVIDIA e aviso de privacidade antes de abrir para turmas.

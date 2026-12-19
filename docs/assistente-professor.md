# Aula Assistente no Painel do professor (15/12/2026)

## O que o Luiz quer

O professor tem dúvidas de como usar o Painel do professor e hoje precisa perguntar ao Luiz. Ele quer que o Aula Assistente apareça também no painel e ajude o professor nisso. Exemplos de dúvidas:
- como publicar um PDF, vídeo ou áudio;
- como escolher a capa;
- como editar ou ocultar um material;
- como criar uma turma;
- como ler o "Uso do site".

O aluno não precisa saber como o painel funciona. Por isso, **esse conhecimento só pode chegar ao professor logado**.

## Proposta (do Claude Code, aprovada como direção pelo Luiz)

1. **Acervo próprio do painel.** Criar `assistente/acervo/painel-professor.json` no mesmo formato dos outros acervos. Cada item explica uma tarefa do painel, passo a passo, com os nomes reais dos botões. Os nomes estão em `js/professor.js`, `professor/turmas.php` e `professor/uso.php`. Todo item recebe `"publico": "professor"`.
2. **Quem decide o público é o servidor.** O `assistente/api.php` verifica se há sessão de professor ativa, com a mesma checagem do painel em `professor/lib.php`.
   - Com professor logado: busca também no acervo `painel-professor` e usa uma instrução de sistema de "assistente do painel".
   - Sem professor logado: itens com `publico: professor` ficam fora da busca e da resposta.
   - Nunca confiar num campo enviado pela página para dizer "sou professor".
3. **Botão no painel.** Carregar `js/assistente.js` e `css/assistente.css` em `professor/index.php`, `turmas.php` e `uso.php`, já no modo painel. Sugestões de perguntas iniciais: "Como publico um PDF?", "Como troco a capa?", "Como crio uma turma?".
4. **O assistente só explica, não age.** Ele não chama a API do painel nem publica, edita, oculta ou apaga nada. Só orienta o professor sobre onde clicar.
5. **Testes:**
   - Sem login de professor, perguntar "como publico um PDF no painel?" e confirmar que nenhum item `painel-professor` volta na busca nem na resposta.
   - Com login, confirmar que volta.
   - Confirmar que forjar um campo da página não muda o resultado.
   - Use respostas simuladas, como nos testes atuais. Não gaste crédito da API nos testes.

## Cuidados

- Siga as regras de chave e custo do `AGENTS.md` e de `docs/assistente.md`.
- O painel mudou em 15/12 e o acervo precisa refletir isso:
  - "Materiais do site" agora mostra também os itens escritos direto na página de Materiais (Álgebra Linear, Livro, Listas, Resoluções), só com o botão "Ver";
  - a capa aceita imagem colada como `data:image/…`, por exemplo uma miniatura copiada do Google Imagens;
  - o link do menu se chama "Painel do professor".
- Trabalhe só neste repositório. A 8081 serve este repositório.

## Implementação

O botão aparece para professores no Painel, em **Turmas** e em **Uso do site**. A aba de conversa e os pedidos usam `/professor/assistente.php`, onde o navegador envia o cookie de sessão do professor. O servidor valida a sessão e o token CSRF e libera a sessão antes de fazer a busca ou chamar o modelo. A API pública fica com os acervos didáticos.

O acervo `assistente/acervo/painel-professor.json` reúne nove guias em português e espanhol. A busca do painel usa termos locais. Com o modelo configurado, o chat envia a pergunta, os trechos selecionados e as imagens que o professor anexou à mensagem. Sem o modelo, o chat mostra o guia encontrado. O contexto automático do chat vem do acervo do painel.

### Conversa entre as páginas (Claude Code, 15/12/2026)

O professor pergunta "como crio uma turma?" e vai para Turmas. Antes disso, a conversa sumia a cada troca de página. Agora ela segue o professor pelo Painel, por Turmas e por Uso do site (`js/assistente.js`, `marcaDaSessao`, `conversaParaGuardar` e `conversaGuardada`):
- **Onde fica guardada:** no `sessionStorage` da aba, com a chave `aula-assistente:conversa:professor`. Ficam as perguntas, as respostas, o rascunho e se o chat estava aberto. As imagens anexadas não são guardadas: no lugar entra o aviso "(1 imagem anexada)". O limite é de cerca de 1,5 MB, e as perguntas mais antigas saem primeiro.
- **Reabertura:** se o chat estava aberto, ele reabre na página seguinte sem tirar o foco da página. No celular (até 600 px), o chat não reabre sozinho, porque cobriria a tela; ele abre com um toque.
- **Quando a conversa some:**
  - ao fechar a aba;
  - em **Nova conversa**;
  - em **Sair**;
  - num login diferente. A conversa leva uma marca tirada do token da sessão, mas o token em si não é guardado.
- **Custo:** recarregar a conversa não chama a IA.
- **Teste:** `node tests/check-assistente-conversa.cjs`.

Rode `php tests/check-assistente-professor.php` para conferir a busca e as respostas com conta de teste, sem chamar a IA. O teste também verifica acesso sem sessão, tentativa de escolher o público pelo cliente, token CSRF, saída da conta, acesso direto ao acervo e as três páginas do professor.

## Guias do quiz da aula e contexto de elaboração (Claude Code, 19/12/2026)

O Luiz pediu "um contexto enorme" para o Aula Assistente sobre o quiz da aula.
- **Acervo:** `painel-professor.json` passou de 9 para 25 guias. Os 16 novos, em português e espanhol, são:
  - do quiz: criar, publicar e corrigir, acompanhar, encerrar e reabrir, CSV e ponto extra, tempo, como os alunos respondem, fórmulas sem LaTeX, colar em texto, montar com o Aula Assistente, dicas e problemas comuns;
  - outros: modo projetor, tamanho das setas do Fluxo, sugestões para o site, senha temporária do aluno.
- **Contexto para o gerador de questões:** `assistente/contexto/quiz-da-aula.md` reúne:
  - os fatos do sistema e os formatos;
  - o AsciiMath conferido no MathJax local, com armadilhas como `iint`, que não existe;
  - boas práticas e regras para ler imagem;
  - erros comuns por assunto, para servirem de distratores;
  - as atividades por assunto e seis questões-modelo.
  O Codex vai incluí-lo no `prof_quiz_prompt` (ver `docs/pedido-codex-quiz-imagem.md`, "Rodada 2").
- **Teste:** `php tests/check-assistente-quiz-guias.php`. Ele confere:
  - a busca de 25 perguntas;
  - o espanhol;
  - que os nomes de botões citados nos guias existem nas páginas;
  - que o contexto é privado.
- **Ao mudar um rótulo** do editor do quiz, atualize o guia correspondente. O teste avisa quando um deles ficar desatualizado.

## Sugestões para o site

No Aula Assistente do professor, **Sugerir mudança no site** abre o formulário e traz o texto da caixa de pergunta ou o último pedido da conversa. Com o professor logado, a ação também aparece no chat das atividades. Nesse caso, o formulário pode incluir os parâmetros da atividade aberta. O professor pode desmarcar essa opção.

O rascunho identifica a página pelo catálogo ou pede que o professor a escolha. O Aula Assistente consulta o manual, o texto da atividade e os trechos relacionados do código público. A revisão inclui o problema, o comportamento observado, uma proposta, alternativas, como validar, os arquivos a conferir e páginas relacionadas. Se o serviço de IA estiver indisponível, o rascunho usa as evidências locais.

Depois de editar e confirmar, o professor encontra o registro em **Sugestões para o site**. A lista permite atualizar a situação, apagar e copiar o Markdown para quem vai programar. O arquivo de sugestões é privado, com gravação atômica sob trava. O fluxo de revisão guarda o pedido original e a versão confirmada.

O teste `php tests/check-assistente-professor.php` cobre acesso, CSRF, pedido ambíguo, contextualização, revisão, escape, mudança de situação e gravações concorrentes em dados descartáveis, sem chamar a IA.

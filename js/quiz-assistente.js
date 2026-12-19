(() => {
  'use strict';
  const editor = window.AulaQuizEditor;
  const abrir = document.querySelector('#quiz-ia-abrir');
  if (!editor || !abrir) return;

  const painel = document.querySelector('#quiz-ia-painel');
  const acao = document.querySelector('#quiz-ia-acao');
  const questao = document.querySelector('#quiz-ia-questao');
  const arquivo = document.querySelector('#quiz-ia-arquivo');
  const pedido = document.querySelector('#quiz-ia-pedido');
  const botao = document.querySelector('#quiz-ia-executar');
  const status = document.querySelector('#quiz-ia-status');
  const listaAvisos = document.querySelector('#quiz-ia-avisos');
  const csrf = document.querySelector('#quiz-editor input[name="csrf"]').value;
  const modos = {
    montar: ['Montar questões', 'Anexe um arquivo ou descreva o tema e o nível das questões.'],
    alternativas: ['Gerar alternativas', 'Selecione uma questão e marque a resposta certa no editor. O assistente acrescenta três alternativas.'],
    revisar: ['Revisar questões', 'A revisão aponta problemas nas questões que estão no editor.'],
    variar: ['Gerar variação', 'Escolha uma questão com dados numéricos. A variação será acrescentada como nova questão.']
  };

  function atualizarQuestoes() {
    const antes = questao.value;
    questao.replaceChildren();
    for (const q of editor.lerQuestoes()) {
      questao.add(new Option(`Questão ${q.numero} · ${q.enunciado.replace(/\s+/g, ' ').slice(0, 75)}`, q.id));
    }
    if (Array.from(questao.options).some(o => o.value === antes)) questao.value = antes;
  }

  function atualizarModo() {
    document.querySelector('#quiz-ia-questao-campo').hidden = !['alternativas', 'variar'].includes(acao.value);
    document.querySelector('#quiz-ia-arquivo-campo').hidden = acao.value !== 'montar';
    botao.textContent = modos[acao.value][0];
    document.querySelector('#quiz-ia-orientacao').textContent = modos[acao.value][1];
    atualizarQuestoes();
  }

  async function enviar(corpo) {
    const resposta = await fetch('/professor/quiz-assistente.php', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
      body: JSON.stringify(corpo)
    });
    const dados = await resposta.json().catch(() => ({}));
    return { resposta, dados };
  }

  function avisos(textos) {
    listaAvisos.replaceChildren();
    for (const texto of textos) {
      const li = document.createElement('li');
      li.textContent = texto;
      listaAvisos.append(li);
    }
    listaAvisos.hidden = !textos.length;
  }

  abrir.addEventListener('click', () => {
    painel.hidden = !painel.hidden;
    abrir.setAttribute('aria-expanded', String(!painel.hidden));
    if (!painel.hidden) {
      atualizarModo();
      acao.focus();
    }
  });
  acao.addEventListener('change', () => {
    atualizarModo();
    status.textContent = '';
    avisos([]);
  });
  questao.addEventListener('focus', atualizarQuestoes);
  if (!painel.hidden) atualizarModo();

  botao.addEventListener('click', async () => {
    const modo = acao.value;
    const textoPedido = pedido.value.trim();
    const file = modo === 'montar' ? arquivo.files[0] : null;
    const atuais = editor.lerQuestoes();
    const selecionada = atuais.find(q => q.id === questao.value);
    const usarQuestao = modo === 'alternativas' || modo === 'variar';
    avisos([]);
    if (modo === 'montar' && !textoPedido && !file) {
      status.textContent = 'Descreva o tema do quiz ou anexe um arquivo.';
      return;
    }
    if ((usarQuestao && !selecionada) || (modo === 'revisar' && !atuais.length)) {
      status.textContent = 'Preencha uma questão antes de usar esta ação.';
      return;
    }
    botao.disabled = acao.disabled = questao.disabled = arquivo.disabled = pedido.disabled = true;
    status.textContent = 'O Aula Assistente está trabalhando…';
    try {
      const progresso = texto => { status.textContent = texto; };
      const leitor = file ? await import('/js/quiz-assistente-documentos.js?v=20261219-web') : null;
      const imagens = leitor ? await leitor.prepararAnexo(file, progresso) : [];
      const corpo = { acao: modo, pedido: textoPedido, questoes: usarQuestao ? [selecionada] : (modo === 'revisar' ? atuais : []) };
      progresso('O Aula Assistente está trabalhando…');
      let { resposta, dados } = await enviar({ ...corpo, arquivo: imagens });
      if (leitor && resposta.status === 503 && dados.usar_ocr === true) {
        const transcricao = await leitor.transcreverAnexo(imagens, progresso);
        progresso('Montando o quiz a partir do texto reconhecido…');
        ({ resposta, dados } = await enviar({ ...corpo, transcricao }));
      }
      if (!resposta.ok) throw new Error(dados.erro || 'O Aula Assistente não respondeu. Tente novamente.');
      avisos(dados.avisos || []);
      if (modo === 'revisar') {
        status.textContent = dados.revisao_local
          ? 'Verificação do editor concluída. A revisão de conteúdo pela IA está indisponível.'
          : (dados.avisos.length ? 'Confira os pontos abaixo.' : 'A revisão não apontou problemas. Confira o gabarito antes de publicar.');
      } else if (modo === 'alternativas') {
        if (!editor.inserirDistratores(selecionada, dados.alternativas)) {
          avisos([...(dados.avisos || []), ...dados.alternativas.map(texto => 'Alternativa sugerida: ' + texto)]);
          status.textContent = 'As sugestões estão abaixo para você conferir e inserir.';
          return;
        }
        status.textContent = 'Três alternativas acrescentadas. Confira antes de publicar.';
      } else {
        const n = editor.importarTexto(dados.texto || '');
        status.textContent = n ? `${n} de ${dados.quantidade} questões acrescentadas. Confira as questões e a alternativa certa antes de publicar.`
          : 'Nenhuma questão foi acrescentada. Confira se há espaço no editor (até 50 questões).';
        if (file && n) {
          arquivo.value = '';
          avisos([...(dados.avisos || []), 'Se o material não indicava o gabarito, confira as respostas calculadas pelo assistente.']);
        }
      }
    } catch (erro) {
      status.textContent = erro instanceof TypeError ? 'Não foi possível conectar ao Aula Assistente.' : erro.message;
    } finally {
      botao.disabled = acao.disabled = questao.disabled = arquivo.disabled = pedido.disabled = false;
      atualizarQuestoes();
    }
  });
})();

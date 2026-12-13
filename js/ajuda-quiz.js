/* Modos de prática do quiz. A correção continua no banco de questões existente. */
(() => {
  'use strict';
  const root = document.getElementById('quiz-root');
  if (!root) return;

  function botao(texto) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = texto;
    return button;
  }

  function mount() {
    const list = root.querySelector('.quiz-list');
    if (!list || list.dataset.ajudaMode) return;
    list.dataset.ajudaMode = 'true';
    let exam = false;

    const box = document.createElement('div');
    box.className = 'ajuda-quiz-modos';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Modo de prática');
    const note = document.createElement('p');
    note.setAttribute('role', 'status');
    const study = botao('Estudo');
    const proof = botao('Prova');
    box.append(study, proof, note);
    list.before(box);

    const end = document.createElement('div');
    end.className = 'ajuda-prova-acoes';
    const finish = botao('Finalizar prova');
    finish.className = 'quiz-btn';
    const result = document.createElement('p');
    result.setAttribute('role', 'status');
    result.tabIndex = -1;
    end.append(finish, result);
    list.after(end);

    function set(mode) {
      exam = mode;
      list.classList.toggle('ajuda-quiz-prova', mode);
      study.setAttribute('aria-pressed', String(!mode));
      proof.setAttribute('aria-pressed', String(mode));
      end.hidden = !mode;
      finish.hidden = !mode;
      result.hidden = true;
      note.textContent = mode
        ? 'Responda às questões e use “Finalizar prova” abaixo da última para conferir suas respostas.'
        : 'Estudo: confira cada resposta e abra as resoluções quando desejar.';
    }

    study.onclick = () => set(false);
    proof.onclick = () => {
      list.querySelectorAll('details').forEach(details => { details.open = false; });
      set(true);
    };
    list.addEventListener('click', event => {
      if (exam && event.target.closest('.quiz-btn')) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
    finish.onclick = () => {
      set(false);
      list.querySelectorAll('.quiz-card').forEach(card => {
        const checked = card.querySelector('input[type="radio"]:checked');
        const typed = [...card.querySelectorAll('input[type="text"]')].some(input => input.value.trim());
        if (checked || typed) card.querySelector('.quiz-btn')?.click();
      });
      end.hidden = false;
      result.hidden = false;
      result.textContent = 'Prova finalizada. As respostas preenchidas foram conferidas. Você já pode abrir as resoluções.';
      result.focus();
    };
    set(false);
  }

  mount();
  new MutationObserver(mount).observe(root, { childList: true });
})();

/* Aula Interativa: painel da área do professor (lista, envio, sugestões do Aula Assistente e publicação). */
const painel = document.getElementById('painel');
let token = painel.dataset.csrf;
const nomeConta = painel.dataset.nome;
let taxonomia = JSON.parse(painel.dataset.taxonomia);
const TIPOS = JSON.parse(painel.dataset.tipos);
const PARTE = Number(painel.dataset.parte);
const LIMITES = JSON.parse(painel.dataset.limites);
const ENVIO = {
  pdf: { rotulo: 'PDF', aceita: 'application/pdf,.pdf', tipo: 'Slides' },
  link: { rotulo: 'Link de vídeo', tipo: 'Vídeo' },
  mp4: { rotulo: 'Vídeo MP4', aceita: 'video/mp4,.mp4', tipo: 'Vídeo' },
  mp3: { rotulo: 'Áudio MP3', aceita: 'audio/mpeg,.mp3', tipo: 'Áudio' },
};
const CONFIRMA_APAGAR = 'O arquivo será removido do servidor e não poderá ser recuperado. Apagar este material?';

/* ---------- Utilidades ---------- */

function el(tag, atributos = {}, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(atributos)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k in n && typeof v !== 'string') n[k] = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...filhos.flat().filter(f => f != null && f !== false));
  return n;
}

function tamanho(bytes) {
  if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + ' KB';
  if (bytes < 1024 ** 3) return (bytes / 1024 / 1024).toFixed(1).replace('.', ',') + ' MB';
  return (bytes / 1024 ** 3).toFixed(1).replace('.', ',') + ' GB';
}

class SessaoExpirada extends Error {}

/** Busca um token novo lendo o próprio painel (depois de entrar de novo em outra aba). */
async function renovarToken() {
  const r = await fetch('/professor/', { credentials: 'same-origin', cache: 'no-store' });
  const html = new DOMParser().parseFromString(await r.text(), 'text/html');
  const novo = html.getElementById('painel')?.dataset.csrf;
  if (!novo) return false;
  token = novo;
  return true;
}

async function api(acao, dados = {}, { corpo, consulta = '' } = {}) {
  const binario = corpo !== undefined;
  const r = await fetch(`/professor/api.php?acao=${acao}${consulta}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': binario ? 'application/octet-stream' : 'application/json', 'X-CSRF-Token': token },
    body: binario ? corpo : JSON.stringify(dados),
  });
  let json = {};
  try { json = await r.json(); } catch { json = { ok: false, erro: 'rede', mensagem: 'O servidor não respondeu como esperado.' }; }
  if (r.status === 401 || json.erro === 'csrf') throw new SessaoExpirada(json.mensagem || 'Sessão expirada, entre de novo.');
  return json;
}

/* ---------- Aviso de sessão expirada ---------- */

const aviso = el('div', { class: 'prof-aviso', role: 'alert', hidden: true });
let pendentes = [];
/** Guarda a ação interrompida; o aviso fica no alto da tela até o professor entrar de novo. */
function sessaoExpirada(acao) {
  pendentes.push(acao);
  if (!aviso.hidden) return;
  aviso.replaceChildren(
    el('p', {}, el('strong', {}, 'Sessão expirada, entre de novo.'), ' Seus campos continuam aqui.'),
    el('a', { class: 'mat-btn', href: '/professor/', target: '_blank', rel: 'noopener' }, 'Entrar em outra aba ↗'),
    el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: async () => {
      if (await renovarToken()) { aviso.hidden = true; const lista = pendentes; pendentes = []; lista.forEach(a => a()); }
      else aviso.querySelector('p').append(el('span', { class: 'prof-erro' }, ' Ainda não entrou.'));
    } }, 'Já entrei, tentar de novo'),
  );
  aviso.hidden = false;
  aviso.scrollIntoView({ block: 'nearest' });
}
/** Roda uma chamada à API; se a sessão expirou, espera o professor entrar de novo e continua de onde parou. */
async function protegido(acao) {
  try { return await acao(); } catch (e) {
    if (e instanceof SessaoExpirada) return new Promise(resolve => sessaoExpirada(() => resolve(protegido(acao))));
    throw e;
  }
}

function nomeDisciplina(id) {
  return taxonomia.disciplinas.find(d => d.id === id)?.nome || '';
}

function seletorTaxonomia(grupo, valor, aoAlterar) {
  const tipo = grupo === 'secoes' ? 'seção' : 'disciplina';
  const select = el('select', { required: true, 'data-taxonomia': grupo });
  function preencher(id) {
    select.replaceChildren(el('option', { value: '' }, 'Escolha…'), ...taxonomia[grupo].map(item =>
      el('option', { value: item.id }, item.nome + (item.oculto ? ' (oculta)' : ''))),
    el('option', { value: '__nova' }, '+ Nova ' + tipo + '…'));
    select.value = taxonomia[grupo].some(item => item.id === id) ? id : '';
  }
  preencher(valor);
  let anterior = select.value;
  select.addEventListener('atualizar-taxonomia', () => { preencher(select.value); anterior = select.value; aoAlterar?.(); });
  select.addEventListener('change', async () => {
    if (select.value === '__nova') {
      const nome = prompt('Nome da nova ' + tipo);
      select.value = anterior;
      if (nome === null) return;
      select.disabled = true;
      try {
        const r = await protegido(() => api('secoes_alterar', { grupo, operacao: 'criar', nome }));
        if (!r.ok) throw new Error(r.mensagem || 'Não foi possível criar.');
        taxonomia = r.taxonomia;
        preencher(r.id);
      } catch (e) {
        status.textContent = e.message;
      } finally {
        select.disabled = false;
      }
    }
    anterior = select.value;
    aoAlterar?.();
  });
  return select;
}

/* ---------- Capas e leitura de PDF (no navegador) ---------- */

let pdfjs = null;
async function carregarPdfjs() {
  if (!pdfjs) {
    pdfjs = await import('/js/vendor/pdfjs/pdf.js');
    pdfjs.GlobalWorkerOptions.workerSrc = '/js/vendor/pdfjs/pdf.worker.js';
  }
  return pdfjs;
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

/** Desenha uma imagem em 640×400: preenche a largura e alinha pelo topo (títulos de slides ficam visíveis). */
function capaDeImagem(fonte, larguraFonte, alturaFonte, { topo = true } = {}) {
  const c = canvas(640, 400);
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 640, 400);
  const escala = Math.max(640 / larguraFonte, 400 / alturaFonte);
  const porLargura = 640 / larguraFonte;
  const e = alturaFonte * porLargura >= 400 ? porLargura : escala;
  const w = larguraFonte * e, h = alturaFonte * e;
  g.drawImage(fonte, (640 - w) / 2, topo ? 0 : (400 - h) / 2, w, h);
  return c.toDataURL('image/jpeg', 0.85);
}

async function comPdf(file, usar) {
  const lib = await carregarPdfjs();
  const tarefa = lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  try { return await usar(await tarefa.promise); }
  finally { await tarefa.destroy(); }
}

async function renderizar(pdf, numero, largura) {
  const pagina = await pdf.getPage(numero);
  const base = pagina.getViewport({ scale: 1 });
  const viewport = pagina.getViewport({ scale: largura / base.width });
  const c = canvas(Math.round(viewport.width), Math.round(viewport.height));
  await pagina.render({ canvasContext: c.getContext('2d'), viewport, canvas: c }).promise;
  return c;
}

async function capaDePdf(pdf) {
  const c = await renderizar(pdf, 1, 640);
  return capaDeImagem(c, c.width, c.height);
}

async function textoDePdf(pdf, paginas = 5) {
  let texto = '';
  for (let i = 1; i <= Math.min(paginas, pdf.numPages); i++) {
    const conteudo = await (await pdf.getPage(i)).getTextContent();
    texto += conteudo.items.map(it => it.str).join(' ').replace(/\s+/g, ' ') + '\n';
  }
  return texto.slice(0, 8000);
}

async function imagensDePdf(pdf, quantas = 3) {
  const imagens = [];
  for (let i = 1; i <= Math.min(quantas, pdf.numPages); i++) {
    let c = await renderizar(pdf, i, 1024);
    let url = c.toDataURL('image/jpeg', 0.7);
    if (url.length > 540000) { c = await renderizar(pdf, i, 760); url = c.toDataURL('image/jpeg', 0.55); }
    if (url.length <= 540000) imagens.push(url);
  }
  return imagens;
}

function capaDeVideo(file) {
  return new Promise((resolve, reject) => {
    const v = document.createElement('video');
    const url = URL.createObjectURL(file);
    v.muted = true; v.preload = 'auto'; v.src = url;
    const fim = (r) => { URL.revokeObjectURL(url); r(); };
    v.addEventListener('loadedmetadata', () => { v.currentTime = Math.min(1, (v.duration || 10) * 0.1); });
    v.addEventListener('seeked', () => fim(() => resolve(capaDeImagem(v, v.videoWidth, v.videoHeight, { topo: false }))), { once: true });
    v.addEventListener('error', () => fim(() => reject(new Error('Este navegador não abriu o vídeo para gerar a capa.'))), { once: true });
  });
}

/** Capa desenhada: fundo roxo do site, símbolo e título (áudio e links sem miniatura). */
function capaDesenhada(titulo, simbolo) {
  const c = canvas(640, 400);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 640, 400);
  grad.addColorStop(0, '#2a0f3d'); grad.addColorStop(1, '#8117cb');
  g.fillStyle = grad; g.fillRect(0, 0, 640, 400);
  g.fillStyle = 'rgba(255,255,255,.9)';
  g.font = '120px "DM Sans", sans-serif'; g.textAlign = 'center';
  g.fillText(simbolo, 320, 190);
  g.font = '600 30px "Bricolage Grotesque", "DM Sans", sans-serif';
  const palavras = (titulo || '').split(/\s+/);
  const linhas = [];
  let linha = '';
  for (const p of palavras) {
    const teste = linha ? linha + ' ' + p : p;
    if (g.measureText(teste).width > 560 && linha) { linhas.push(linha); linha = p; } else linha = teste;
  }
  if (linha) linhas.push(linha);
  linhas.slice(0, 3).forEach((l, i) => g.fillText(l, 320, 270 + i * 38));
  return c.toDataURL('image/jpeg', 0.85);
}

function capaDeArquivoImagem(file) {
  return new Promise((resolve, reject) => {
    if (!file || file.size > 5 * 1024 * 1024) { reject(new Error('A imagem passa do limite de 5 MB.')); return; }
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (!img.naturalWidth || img.naturalWidth * img.naturalHeight > 40000000) { reject(new Error('A imagem tem dimensões muito grandes.')); return; }
      try { resolve(capaDeImagem(img, img.naturalWidth, img.naturalHeight, { topo: false })); }
      catch { reject(new Error('Não foi possível abrir a imagem.')); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Não foi possível abrir a imagem.')); };
    img.src = url;
  });
}

function editorCapa({ estado, imagem, previa, pdf, original, formulario }) {
  const tipos = new Set(['image/jpeg', 'image/png', 'image/webp']);
  const arquivo = el('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp' });
  const url = el('input', { type: 'text', inputmode: 'url', autocomplete: 'off', placeholder: 'Cole o link de uma imagem', 'aria-label': 'Link de imagem' });
  const feedback = el('p', { class: 'prof-status prof-capa-status', role: 'status' });
  let emCurso = false;
  async function escolher(acao) {
    if (emCurso) return;
    emCurso = true;
    caixa.setAttribute('aria-busy', 'true');
    feedback.textContent = 'Preparando a capa…';
    try {
      const nova = await acao();
      estado.capa = nova;
      estado.capaOriginal = false;
      estado.capaManual = true;
      imagem.src = nova;
      previa();
      feedback.textContent = 'Capa pronta para salvar.';
    } catch (e) {
      feedback.textContent = e.message || 'Não foi possível preparar a imagem.';
    } finally {
      emCurso = false;
      caixa.removeAttribute('aria-busy');
    }
  }
  function escolherImagem(file) {
    if (!file) return;
    if (file.type && !tipos.has(file.type)) { feedback.textContent = 'Escolha uma imagem JPG, PNG ou WebP.'; return; }
    escolher(() => capaDeArquivoImagem(file));
  }
  async function usarLink() {
    if (!url.value.trim()) { feedback.textContent = 'Cole o link de uma imagem.'; url.focus(); return; }
    await escolher(async () => {
      const r = await protegido(() => api('capa_link', { url: url.value.trim() }));
      if (!r.ok) throw new Error(r.mensagem || 'Não foi possível baixar a imagem.');
      const blob = await (await fetch(r.capa)).blob();
      return capaDeArquivoImagem(blob);
    });
  }
  const doPdf = el('button', { type: 'button', class: 'mat-btn mat-btn-ghost', onclick: () => escolher(async () => {
    const arquivoPdf = await pdf();
    if (!arquivoPdf) throw new Error('Escolha um PDF primeiro.');
    return comPdf(arquivoPdf, capaDePdf);
  }) }, 'Usar a 1ª página do PDF');
  const voltar = original === undefined ? null : el('button', { type: 'button', class: 'mat-btn mat-btn-ghost', onclick: () => {
    if (emCurso) return;
    estado.capa = null;
    estado.capaOriginal = true;
    if (original) imagem.src = original; else imagem.removeAttribute('src');
    previa();
    feedback.textContent = 'A capa original volta ao salvar.';
  } }, 'Voltar à original');
  const alvo = el('div', { class: 'prof-capa-soltar' },
    el('span', {}, 'Arraste uma imagem aqui ou cole com Ctrl+V.'),
    el('label', { class: 'prof-capa-arquivo' }, 'Escolher arquivo de imagem', arquivo));
  const caixa = el('section', { class: 'prof-campo prof-capa-caixa', 'aria-label': 'Capa do material' },
    el('span', { class: 'prof-rotulo' }, 'Capa'), imagem, alvo,
    el('div', { class: 'prof-capa-link' }, url, el('button', { type: 'button', class: 'mat-btn mat-btn-ghost', onclick: usarLink }, 'Usar link')),
    el('div', { class: 'prof-capa-acoes' }, doPdf, voltar),
    el('small', {}, 'Use imagens que você pode publicar.'), feedback);

  arquivo.addEventListener('change', () => { escolherImagem(arquivo.files[0]); arquivo.value = ''; });
  url.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); usarLink(); } });
  caixa.addEventListener('dragover', e => {
    if (!Array.from(e.dataTransfer.types).includes('Files')) return;
    e.preventDefault();
    caixa.classList.add('prof-capa-arrastando');
  });
  caixa.addEventListener('dragleave', e => {
    if (!caixa.contains(e.relatedTarget)) caixa.classList.remove('prof-capa-arrastando');
  });
  caixa.addEventListener('drop', e => {
    e.preventDefault();
    caixa.classList.remove('prof-capa-arrastando');
    escolherImagem(e.dataTransfer.files[0]);
  });
  function ativar() {
    formulario().addEventListener('paste', e => {
      const file = Array.from(e.clipboardData?.items || []).find(item => tipos.has(item.type))?.getAsFile();
      if (!file) return;
      e.preventDefault();
      escolherImagem(file);
    });
  }
  return { caixa, ativar, pdfDisponivel: disponivel => { doPdf.hidden = !disponivel; }, ocupado: () => emCurso };
}

async function pdfDoSite(url) {
  if (!url) return null;
  const resposta = await fetch('/materiais/' + url);
  if (!resposta.ok) throw new Error('Não foi possível abrir o PDF deste material.');
  return resposta.blob();
}

/* ---------- Envio em partes ---------- */

async function enviarEmPartes(file, tipo, aoProgresso, estado) {
  if (!estado.envio) {
    const r = await api('iniciar', { nome: file.name, tamanho: file.size, tipo });
    if (!r.ok) throw new Error(r.mensagem || 'Não foi possível começar o envio.');
    estado.envio = r.envio;
    estado.proxima = 0;
  }
  const total = Math.ceil(file.size / PARTE);
  for (let i = estado.proxima; i < total; i++) {
    let r;
    for (let tentativa = 1; ; tentativa++) {
      try {
        r = await api('parte', {}, { corpo: file.slice(i * PARTE, (i + 1) * PARTE), consulta: `&envio=${estado.envio}&indice=${i}` });
        if (r.ok) break;
        throw new Error(r.mensagem || 'A parte não foi aceita.');
      } catch (e) {
        if (e instanceof SessaoExpirada || tentativa >= 3) { estado.proxima = i; throw e; }
        await new Promise(ok => setTimeout(ok, 1000 * tentativa));
      }
    }
    aoProgresso((i + 1) / total);
  }
  estado.proxima = total;
  const fim = await api('concluir', { envio: estado.envio, total });
  if (!fim.ok) { estado.envio = null; throw new Error(fim.mensagem || 'O arquivo não foi aceito.'); }
  return fim.arquivo;
}

/* ---------- Lista ---------- */

const lista = el('section', { class: 'prof-lista', 'aria-labelledby': 'prof-lista-titulo' });
const status = el('p', { class: 'prof-status', role: 'status', 'aria-live': 'polite' });

async function carregarLista() {
  const r = await protegido(() => api('listar'));
  if (!r) return;
  const itens = r.materiais || [];
  lista.replaceChildren(
    el('div', { class: 'prof-lista-topo' },
      el('h2', { id: 'prof-lista-titulo' }, 'Publicados por você'),
      el('button', { class: 'mat-btn prof-btn-principal', type: 'button', onclick: () => abrirFormulario() }, '+ Novo material')),
    itens.length ? el('ul', {}, itens.map(itemDaLista)) : el('p', { class: 'mat-meta' }, 'Você ainda não publicou nenhum material. Use "Novo material" para começar.'),
  );
}

function itemDaLista(m) {
  const acoes = [
    !m.oculto && el('a', { class: 'mat-btn mat-btn-ghost', href: `/materiais/documento/?id=${encodeURIComponent(m.id)}`, target: '_blank', rel: 'noopener' }, 'Ver ↗'),
    el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => abrirFormulario(m) }, 'Editar'),
    el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => protegido(async () => {
      const r = await api('ocultar', { id: m.id, oculto: !m.oculto });
      status.textContent = r.ok ? (m.oculto ? 'O material voltou para a página de Materiais.' : 'O material foi ocultado da página de Materiais.') : r.mensagem;
      carregarLista();
    }) }, m.oculto ? 'Mostrar' : 'Ocultar'),
    el('button', { class: 'mat-btn mat-btn-ghost prof-perigo', type: 'button', onclick: () => {
      if (!confirm(CONFIRMA_APAGAR)) return;
      protegido(async () => {
        const r = await api('apagar', { id: m.id });
        status.textContent = r.ok ? 'Material apagado.' : r.mensagem;
        carregarLista();
      });
    } }, 'Apagar'),
  ];
  return el('li', { class: m.oculto ? 'prof-item prof-oculto' : 'prof-item' },
    el('img', { src: '/materiais/' + m.capa, alt: '', width: 160, height: 100, loading: 'lazy' }),
    el('div', {},
      el('h3', {}, m.titulo),
      el('p', { class: 'mat-meta' }, `${m.disciplina} · ${m.tipo} · ${m.metadados || ''}`),
      el('p', { class: 'mat-meta' }, m.oculto ? 'Oculto: não aparece na página de Materiais.' : 'Publicado na página de Materiais.')),
    el('div', { class: 'prof-acoes' }, acoes));
}

/* ---------- Formulário ---------- */

const area = el('div', { class: 'prof-formulario' });

function abrirFormulario(material = null) {
  const editando = Boolean(material);
  const arquivoAtual = material?.arquivos?.[0];
  const formatoAtual = { pdf: 'pdf', link: 'link', video: 'mp4', audio: 'mp3' }[arquivoAtual?.formato] || 'pdf';
  const estado = { envio: null, proxima: 0, arquivo: null, envioPronto: null, capa: null, paginas: 0, texto: '', imagens: [], relacionados: material?.relacionados || [], link: '' };

  const campo = (rotulo, controle, ajuda) => el('label', { class: 'prof-campo' }, el('span', { class: 'prof-rotulo' }, rotulo), controle, ajuda && el('small', {}, ajuda));
  const sugerido = new Set();
  const marcar = (input) => { sugerido.add(input); input.closest('.prof-campo').classList.add('prof-sugerido'); };
  const desmarcar = (input) => { sugerido.delete(input); input.closest('.prof-campo')?.classList.remove('prof-sugerido'); };

  const tipoEnvio = el('fieldset', { class: 'prof-tipo-envio' }, el('legend', {}, editando ? 'Material' : 'O que você vai enviar?'),
    Object.entries(ENVIO).map(([valor, info]) => el('label', {}, el('input', { type: 'radio', name: 'envio', value: valor, checked: valor === formatoAtual }), ' ' + info.rotulo)));
  const arquivo = el('input', { type: 'file' });
  const linkInput = el('input', { type: 'url', placeholder: 'https://www.youtube.com/watch?v=…', value: arquivoAtual?.formato === 'link' ? arquivoAtual.url : '' });
  const progresso = el('progress', { max: 1, value: 0, hidden: true });
  const progressoTexto = el('span', { class: 'mat-meta' });
  const nota = el('textarea', { rows: 2, maxlength: 500, placeholder: 'Ex.: aula sobre integrais triplas em coordenadas esféricas, com exemplos.' });
  const disciplina = seletorTaxonomia('disciplinas', material?.disciplina_id, () => {
    if (!secao.value) secao.value = taxonomia.disciplinas.find(d => d.id === disciplina.value)?.padrao || '';
    atualizarPrevia();
  });
  const secao = seletorTaxonomia('secoes', material?.secao);
  const tipo = el('select', { required: true }, el('option', { value: '' }, 'Escolha…'), TIPOS.map(t => el('option', { value: t, selected: material?.tipo === t }, t)));
  const titulo = el('input', { required: true, minlength: 3, maxlength: 120, value: material?.titulo || '' });
  const autor = el('input', { maxlength: 120, value: material?.autor || nomeConta, placeholder: nomeConta });
  const resumo = el('textarea', { required: true, rows: 3, maxlength: 300 });
  resumo.value = material?.resumo || '';
  const contador = el('small', {});
  const topicos = el('input', { value: (material?.topicos || []).join(', '), placeholder: 'Jacobiano, coordenadas esféricas, volume' });
  const relacionados = el('div', { class: 'prof-relacionados' });
  const capaImg = el('img', { alt: 'Capa do cartão', width: 320, height: 200, src: material?.capa ? '/materiais/' + material.capa : '' });
  const previa = el('div', { class: 'prof-previa' });
  const assistente = el('button', { class: 'mat-btn', type: 'button' }, '✦ Preencher com o Aula Assistente');
  const publicar = el('button', { class: 'mat-btn prof-btn-principal', type: 'submit' }, editando ? 'Salvar alterações' : 'Publicar');
  const statusForm = el('p', { class: 'prof-status', role: 'status', 'aria-live': 'polite' });

  const envioAtual = () => tipoEnvio.querySelector('input:checked').value;
  let tipoManual = editando; // o tipo acompanha o arquivo até o professor escolher outro
  const blocoArquivo = campo(editando ? 'Trocar o arquivo (opcional)' : 'Arquivo', arquivo);
  const blocoLink = campo('Link do vídeo', linkInput, 'YouTube, Google Drive ou Vimeo.');
  const blocoNota = campo('Do que trata? (ajuda o Aula Assistente)', nota);

  function atualizarTipoEnvio() {
    const v = envioAtual();
    blocoArquivo.hidden = v === 'link';
    blocoLink.hidden = v !== 'link';
    blocoNota.hidden = v === 'pdf';
    arquivo.accept = ENVIO[v].aceita || '';
    if (!tipoManual) tipo.value = ENVIO[v].tipo;
  }

  function contar() { contador.textContent = `${resumo.value.length}/300`; }

  function listaTopicos() { return topicos.value.split(',').map(t => t.trim()).filter(Boolean).slice(0, 6); }

  function desenharRelacionados() {
    relacionados.replaceChildren(...estado.relacionados.map((grupo, i) => el('label', {},
      el('input', { type: 'checkbox', checked: true, onchange: (ev) => { grupo.ativo = ev.target.checked; } }),
      ' ' + grupo.map(l => l.rotulo).join(' · '))));
    relacionados.closest('.prof-campo').hidden = estado.relacionados.length === 0;
  }

  function atualizarPrevia() {
    const cartao = window.AulaCartao.montar({
      id: material?.id || 'previa', disciplina: nomeDisciplina(disciplina.value) || 'Disciplina', disc: disciplina.value,
      tipo: tipo.value || 'Tipo', titulo: titulo.value || 'Título do material', autor: autor.value || nomeConta,
      resumo: resumo.value || 'O resumo aparece aqui.', capaUrl: estado.capa || capaImg.getAttribute('src') || '', novo: !editando,
    });
    cartao.removeAttribute('href');
    previa.replaceChildren(el('p', { class: 'prof-rotulo' }, 'Como o cartão vai aparecer'), el('div', { class: 'mat-grid' }, cartao));
  }

  async function escolherArquivo() {
    const file = arquivo.files[0];
    if (!file) return;
    const v = envioAtual();
    if (file.size > LIMITES[v]) { statusForm.textContent = `O arquivo passa do limite de ${tamanho(LIMITES[v])}.`; arquivo.value = ''; return; }
    Object.assign(estado, { envio: null, proxima: 0, arquivo: file, texto: '', imagens: [], paginas: 0 });
    capa.pdfDisponivel(v === 'pdf');
    statusForm.textContent = 'Preparando a capa…';
    try {
      let candidata;
      if (v === 'pdf') {
        const leitura = await comPdf(file, async pdf => ({
          capa: await capaDePdf(pdf), paginas: pdf.numPages, texto: await textoDePdf(pdf), imagens: await imagensDePdf(pdf),
        }));
        if (estado.arquivo !== file) return;
        const { capa: capaPdf, ...dados } = leitura;
        candidata = capaPdf;
        Object.assign(estado, dados);
      } else if (v === 'mp4') {
        candidata = await capaDeVideo(file);
      } else {
        candidata = capaDesenhada(titulo.value || file.name.replace(/\.[^.]+$/, ''), '♪');
      }
      if (estado.arquivo !== file) return;
      if (!estado.capaManual) { estado.capa = candidata; capaImg.src = candidata; }
      statusForm.textContent = '';
    } catch (e) {
      statusForm.textContent = (e.message || 'Não foi possível gerar a capa.') + ' Você pode escolher outra imagem na caixa de capa.';
    }
    if (estado.arquivo !== file) return;
    atualizarPrevia();
    enviar();
  }

  function enviar() {
    const file = estado.arquivo;
    if (!file) return;
    progresso.hidden = false;
    estado.envioPronto = enviarEmPartes(file, envioAtual(), (p) => {
      progresso.value = p;
      progressoTexto.textContent = p < 1 ? `${Math.round(p * 100)}% enviado (${tamanho(file.size)})` : `Arquivo enviado (${tamanho(file.size)}).`;
    }, estado).catch((e) => {
      estado.envioPronto = null;
      if (e instanceof SessaoExpirada) sessaoExpirada(enviar);
      else progressoTexto.textContent = e.message + ' Escolha o arquivo de novo para tentar outra vez.';
      throw e;
    });
    estado.envioPronto.catch(() => {});
  }

  async function lerLink() {
    estado.link = linkInput.value.trim();
    if (!estado.link) return;
    const r = await protegido(() => api('miniatura', { link: estado.link }));
    if (!r) return;
    if (r.erro === 'campos') { statusForm.textContent = r.mensagem; return; }
    if (!estado.capaManual) {
      estado.capa = r.ok ? r.capa : capaDesenhada(titulo.value || 'Vídeo', '▶');
      capaImg.src = estado.capa;
    }
    if (r.ok && r.titulo && !titulo.value) { titulo.value = r.titulo; marcar(titulo); }
    atualizarPrevia();
  }

  async function preencher() {
    assistente.disabled = true;
    statusForm.textContent = 'O Aula Assistente está lendo o material… (pode levar meio minuto)';
    const r = await protegido(() => api('sugerir', {
      texto: estado.texto, imagens: estado.imagens, nota: nota.value, link: envioAtual() === 'link' ? linkInput.value : '',
      nome_arquivo: estado.arquivo?.name || '',
    }));
    assistente.disabled = false;
    if (!r) return;
    if (!r.ok) { statusForm.textContent = 'Não foi possível gerar sugestões agora; preencha os campos.'; return; }
    const s = r.sugestao;
    const por = (input, valor) => { if (valor) { input.value = valor; marcar(input); } };
    const sugestaoDisc = taxonomia.disciplinas.find(d => d.nome === s.disciplina);
    if (sugestaoDisc) {
      por(disciplina, sugestaoDisc.id);
      if (!secao.value && sugestaoDisc.padrao) secao.value = sugestaoDisc.padrao;
    }
    por(tipo, s.tipo); por(titulo, s.titulo); por(resumo, s.resumo);
    por(autor, s.autor);
    if (s.topicos?.length) { topicos.value = s.topicos.join(', '); marcar(topicos); }
    estado.relacionados = (s.relacionados || []).map(g => Object.assign(g, { ativo: true }));
    desenharRelacionados();
    contar();
    atualizarPrevia();
    statusForm.textContent = 'Sugestões prontas: confira os campos marcados como "sugerido" antes de publicar.';
  }

  async function enviarFormulario(ev) {
    ev.preventDefault();
    if (capa.ocupado() || disciplina.disabled || secao.disabled) {
      statusForm.textContent = 'Aguarde a preparação da capa ou da classificação.';
      return;
    }
    const v = envioAtual();
    if (!editando && v !== 'link' && !estado.arquivo) { statusForm.textContent = 'Escolha o arquivo.'; return; }
    if (v === 'link' && !linkInput.value.trim() && !(editando && arquivoAtual?.formato === 'link')) { statusForm.textContent = 'Cole o link do vídeo.'; return; }
    if (!editando && !estado.capa) estado.capa = capaDesenhada(titulo.value, v === 'mp3' ? '♪' : '▶');
    publicar.disabled = true;
    let arquivoId = null;
    if (estado.arquivo && v !== 'link') {
      statusForm.textContent = 'Aguardando o envio do arquivo terminar…';
      try { arquivoId = await (estado.envioPronto || Promise.reject(new Error('O envio não começou; escolha o arquivo de novo.'))); }
      catch (e) { publicar.disabled = false; if (!(e instanceof SessaoExpirada)) statusForm.textContent = e.message; return; }
    }
    const dados = {
      id: material?.id, disciplina_id: disciplina.value, secao: secao.value, tipo: tipo.value, titulo: titulo.value.trim(), autor: autor.value.trim(),
      resumo: resumo.value.trim(), topicos: listaTopicos(),
      relacionados: estado.relacionados.filter(g => g.ativo !== false).map(g => g.map(({ rotulo, url }) => ({ rotulo, url }))),
      arquivo: arquivoId, paginas: estado.paginas, capa: estado.capa || undefined,
      link: v === 'link' && linkInput.value.trim() !== (arquivoAtual?.formato === 'link' ? arquivoAtual.url : '') ? linkInput.value.trim() : undefined,
    };
    statusForm.textContent = 'Publicando…';
    const r = await protegido(() => api('publicar', dados));
    publicar.disabled = false;
    if (!r) return;
    if (!r.ok) { statusForm.textContent = r.mensagem || 'Não foi possível publicar.'; return; }
    area.replaceChildren();
    status.replaceChildren(editando ? 'Alterações salvas. ' : 'Material publicado. ',
      el('a', { href: `/materiais/documento/?id=${encodeURIComponent(r.id)}`, target: '_blank', rel: 'noopener' }, 'Ver a página do material ↗'), ' · ',
      el('a', { href: `/materiais/#${r.material.secao}`, target: '_blank', rel: 'noopener' }, 'Ver o cartão em Materiais ↗'));
    carregarLista();
    lista.scrollIntoView({ behavior: 'smooth' });
  }

  const capa = editorCapa({ estado, imagem: capaImg, previa: atualizarPrevia, formulario: () => form,
    pdf: () => estado.arquivo || pdfDoSite(arquivoAtual?.formato === 'pdf' ? arquivoAtual.url : '') });
  capa.pdfDisponivel(arquivoAtual?.formato === 'pdf');
  tipoEnvio.addEventListener('change', () => {
    atualizarTipoEnvio();
    Object.assign(estado, { arquivo: null, envio: null });
    arquivo.value = '';
    capa.pdfDisponivel(envioAtual() === 'pdf' && arquivoAtual?.formato === 'pdf');
    atualizarPrevia();
  });
  arquivo.addEventListener('change', escolherArquivo);
  linkInput.addEventListener('change', lerLink);
  assistente.addEventListener('click', preencher);
  tipo.addEventListener('change', () => { tipoManual = true; });
  for (const input of [disciplina, tipo, titulo, autor, resumo, topicos]) {
    input.addEventListener('input', () => { desmarcar(input); contar(); atualizarPrevia(); });
    input.addEventListener('change', () => { desmarcar(input); atualizarPrevia(); });
  }

  const form = el('form', { class: 'prof-form prof-material', onsubmit: enviarFormulario, novalidate: false },
    el('div', { class: 'prof-form-topo' }, el('h2', {}, editando ? 'Editar material' : 'Novo material'),
      el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => area.replaceChildren() }, 'Cancelar')),
    tipoEnvio, blocoArquivo, blocoLink, el('div', { class: 'prof-progresso' }, progresso, progressoTexto), blocoNota,
    el('div', { class: 'prof-assistente' }, assistente, el('small', {}, 'O assistente lê as primeiras páginas e sugere os campos. Você confere tudo antes de publicar.')),
    el('div', { class: 'prof-colunas' },
      el('div', {},
        campo('Disciplina', disciplina), campo('Seção', secao), campo('Tipo', tipo), campo('Título', titulo), campo('Autor', autor),
        campo('Resumo', resumo, contador), campo('Tópicos (separe por vírgula, até 6)', topicos),
        campo('Atividades relacionadas (sugeridas)', relacionados),
        capa.caixa),
      previa),
    statusForm, el('div', { class: 'prof-form-fim' }, publicar));

  area.replaceChildren(form);
  capa.ativar();
  atualizarTipoEnvio();
  contar();
  desenharRelacionados();
  atualizarPrevia();
  form.scrollIntoView({ behavior: 'smooth' });
  (editando ? titulo : tipoEnvio.querySelector('input:checked')).focus({ preventScroll: true });
}

/* ---------- Materiais que já estavam no site (materiais.json) ---------- */
const listaSite = el('section', { class: 'prof-lista prof-lista-site', 'aria-labelledby': 'prof-site-titulo' });
let tiposSite = TIPOS;
let buscaSite = '';

async function carregarSite() {
  const r = await protegido(() => api('site_listar'));
  if (!r) return;
  tiposSite = r.tipos || TIPOS;
  const itens = r.materiais || [];
  const busca = el('input', { type: 'search', placeholder: 'Buscar pelo título, tipo ou disciplina', value: buscaSite, 'aria-label': 'Buscar nos materiais do site' });
  const grupos = taxonomia.secoes.map(({ nome, id }) => {
    const todos = itens.filter(m => m.secao === id);
    return todos.length && el('details', { class: 'prof-site-grupo', open: Boolean(buscaSite) },
      el('summary', {}, `${nome} (${todos.length})`), el('ul', {}, todos.map(itemDoSite)));
  }).filter(Boolean);
  function filtrar() {
    buscaSite = busca.value.trim().toLowerCase();
    for (const grupo of grupos) {
      let visiveis = 0;
      for (const li of grupo.querySelectorAll('li')) {
        li.hidden = Boolean(buscaSite) && !li.dataset.busca.includes(buscaSite);
        if (!li.hidden) visiveis++;
      }
      grupo.hidden = visiveis === 0;
      if (buscaSite) grupo.open = true;
    }
  }
  busca.addEventListener('input', filtrar);
  listaSite.replaceChildren(
    el('div', { class: 'prof-lista-topo' }, el('h2', { id: 'prof-site-titulo' }, 'Materiais do site')),
    el('p', { class: 'mat-meta' }, 'Os cartões que já estavam na página de Materiais. As edições valem para o cartão e para a página do material; o arquivo original continua guardado.'),
    busca, ...grupos);
  filtrar();
}

function itemDoSite(m) {
  const situacao = m.oculto ? 'Oculto: não aparece na página de Materiais.'
    : m.ajustado ? `Editado${m.atualizado_por ? ' por ' + m.atualizado_por : ''}${m.atualizado_em ? ' em ' + new Date(m.atualizado_em).toLocaleDateString('pt-BR') : ''}.`
    : 'Original.';
  const acoes = [
    !m.oculto && el('a', { class: 'mat-btn mat-btn-ghost', href: `/materiais/documento/?id=${encodeURIComponent(m.id)}`, target: '_blank', rel: 'noopener' }, 'Ver ↗'),
    el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => abrirFormularioSite(m) }, 'Editar'),
    el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => protegido(async () => {
      const r = await api('site_ocultar', { id: m.id, oculto: !m.oculto });
      status.textContent = r.ok ? (m.oculto ? 'O material voltou para a página de Materiais.' : 'O material foi ocultado da página de Materiais.') : r.mensagem;
      carregarSite();
    }) }, m.oculto ? 'Mostrar' : 'Ocultar'),
    m.ajustado && el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => {
      if (!confirm('Desfazer todas as edições deste material e voltar ao cartão original?')) return;
      protegido(async () => {
        const r = await api('site_restaurar', { id: m.id });
        status.textContent = r.ok ? 'O material voltou ao original.' : r.mensagem;
        carregarSite();
      });
    } }, 'Restaurar original'),
  ];
  return el('li', { class: m.oculto ? 'prof-item prof-oculto' : 'prof-item', 'data-busca': `${m.titulo} ${m.tipo} ${m.disciplina}`.toLowerCase() },
    m.capa ? el('img', { src: '/materiais/' + m.capa, alt: '', width: 160, height: 100, loading: 'lazy' }) : el('div', { class: 'mat-doc-capa-vazia prof-capa-vazia' }),
    el('div', {},
      el('h3', {}, m.titulo),
      el('p', { class: 'mat-meta' }, `${m.disciplina} · ${m.tipo}${m.metadados ? ' · ' + m.metadados : ''}`),
      el('p', { class: 'mat-meta' }, situacao)),
    el('div', { class: 'prof-acoes' }, acoes));
}

function abrirFormularioSite(m) {
  const estado = { capa: null, relacionados: (m.relacionados || []).map(g => g.slice()), texto: '', imagens: [], lido: false };
  const campo = (rotulo, controle, ajuda) => el('label', { class: 'prof-campo' }, el('span', { class: 'prof-rotulo' }, rotulo), controle, ajuda && el('small', {}, ajuda));
  const marcar = (input) => input.closest('.prof-campo')?.classList.add('prof-sugerido');
  const desmarcar = (input) => input.closest('.prof-campo')?.classList.remove('prof-sugerido');

  const tipos = tiposSite.includes(m.tipo) ? tiposSite : [m.tipo, ...tiposSite];
  const disciplina = seletorTaxonomia('disciplinas', m.disciplina_id, atualizarPrevia);
  const secao = seletorTaxonomia('secoes', m.secao);
  const tipo = el('select', { required: true }, tipos.map(t => el('option', { value: t, selected: t === m.tipo }, t)));
  const titulo = el('input', { required: true, minlength: 3, maxlength: 120, value: m.titulo });
  const autor = el('input', { maxlength: 120, value: m.autor || '' });
  const resumo = el('textarea', { required: true, rows: 4, maxlength: 300 });
  resumo.value = m.resumo || '';
  const contador = el('small', {});
  const topicos = el('input', { value: (m.topicos || []).join(', ') });
  const relacionados = el('div', { class: 'prof-relacionados' });
  const capaImg = el('img', { alt: 'Capa do cartão', width: 320, height: 200, src: m.capa ? '/materiais/' + m.capa : '' });
  const previa = el('div', { class: 'prof-previa' });
  const pdf = m.arquivos?.find(a => a.formato === 'pdf')?.url || '';
  const assistente = el('button', { class: 'mat-btn', type: 'button', hidden: !pdf }, '✦ Preencher com o Aula Assistente');
  const salvar = el('button', { class: 'mat-btn prof-btn-principal', type: 'submit' }, 'Salvar alterações');
  const statusForm = el('p', { class: 'prof-status', role: 'status', 'aria-live': 'polite' });

  const contar = () => { contador.textContent = `${resumo.value.length}/300`; };
  const listaTopicos = () => topicos.value.split(',').map(t => t.trim()).filter(Boolean).slice(0, 8);

  function desenharRelacionados() {
    relacionados.replaceChildren(...estado.relacionados.map(grupo => el('label', {},
      el('input', { type: 'checkbox', checked: grupo.ativo !== false, onchange: (ev) => { grupo.ativo = ev.target.checked; } }),
      ' ' + grupo.map(l => l.rotulo).join(' · '))));
    relacionados.closest('.prof-campo').hidden = estado.relacionados.length === 0;
  }

  function atualizarPrevia() {
    const cartao = window.AulaCartao.montar({
      id: m.id, disciplina: nomeDisciplina(disciplina.value), tipo: tipo.value, titulo: titulo.value || 'Título do material', autor: autor.value,
      resumo: resumo.value || 'O resumo aparece aqui.', capaUrl: estado.capa || capaImg.getAttribute('src') || '',
    });
    cartao.removeAttribute('href');
    previa.replaceChildren(el('p', { class: 'prof-rotulo' }, 'Como o cartão vai aparecer'), el('div', { class: 'mat-grid' }, cartao));
  }

  async function preencher() {
    assistente.disabled = true;
    try {
      if (!estado.lido) {
        statusForm.textContent = 'Abrindo o PDF do material…';
        await comPdf(await pdfDoSite(pdf), async doc => {
          estado.texto = await textoDePdf(doc);
          estado.imagens = await imagensDePdf(doc);
          estado.lido = true;
        });
      }
    } catch (e) {
      assistente.disabled = false;
      statusForm.textContent = e.message || 'Não foi possível ler o PDF.';
      return;
    }
    statusForm.textContent = 'O Aula Assistente está lendo o material… (pode levar meio minuto)';
    const r = await protegido(() => api('sugerir', { texto: estado.texto, imagens: estado.imagens, nota: `Material de ${nomeDisciplina(disciplina.value)}.`, link: '', nome_arquivo: pdf.split('/').pop() }));
    assistente.disabled = false;
    if (!r) return;
    if (!r.ok) { statusForm.textContent = 'Não foi possível gerar sugestões agora; edite os campos.'; return; }
    const s = r.sugestao;
    const por = (input, valor) => { if (valor) { input.value = valor; marcar(input); } };
    if (tipos.includes(s.tipo)) por(tipo, s.tipo);
    por(titulo, s.titulo); por(resumo, s.resumo); por(autor, s.autor);
    if (s.topicos?.length) { topicos.value = s.topicos.join(', '); marcar(topicos); }
    if (s.relacionados?.length) { estado.relacionados = s.relacionados.map(g => Object.assign(g, { ativo: true })); desenharRelacionados(); }
    contar();
    atualizarPrevia();
    statusForm.textContent = 'Sugestões prontas: confira os campos marcados como "sugerido" antes de salvar.';
  }

  async function enviarFormulario(ev) {
    ev.preventDefault();
    if (capa.ocupado() || disciplina.disabled || secao.disabled) {
      statusForm.textContent = 'Aguarde a preparação da capa ou da classificação.';
      return;
    }
    salvar.disabled = true;
    statusForm.textContent = 'Salvando…';
    const r = await protegido(() => api('site_salvar', {
      id: m.id, disciplina_id: disciplina.value, secao: secao.value, tipo: tipo.value, titulo: titulo.value.trim(), autor: autor.value.trim(), resumo: resumo.value.trim(), topicos: listaTopicos(),
      relacionados: estado.relacionados.filter(g => g.ativo !== false).map(g => g.map(({ rotulo, url }) => ({ rotulo, url }))),
      capa: estado.capa || undefined,
      capa_original: estado.capaOriginal || undefined,
    }));
    salvar.disabled = false;
    if (!r) return;
    if (!r.ok) { statusForm.textContent = r.mensagem || 'Não foi possível salvar.'; return; }
    area.replaceChildren();
    status.replaceChildren('Alterações salvas. ',
      el('a', { href: `/materiais/documento/?id=${encodeURIComponent(m.id)}`, target: '_blank', rel: 'noopener' }, 'Ver a página do material ↗'), ' · ',
      el('a', { href: `/materiais/#${secao.value}`, target: '_blank', rel: 'noopener' }, 'Ver o cartão em Materiais ↗'));
    carregarSite();
    listaSite.scrollIntoView({ behavior: 'smooth' });
  }

  assistente.addEventListener('click', preencher);
  const capa = editorCapa({ estado, imagem: capaImg, previa: atualizarPrevia, formulario: () => form, pdf: () => pdfDoSite(pdf),
    original: m.capa_original ? '/materiais/' + m.capa_original : '' });
  capa.pdfDisponivel(Boolean(pdf));
  for (const input of [tipo, titulo, autor, resumo, topicos]) {
    input.addEventListener('input', () => { desmarcar(input); contar(); atualizarPrevia(); });
    input.addEventListener('change', () => { desmarcar(input); atualizarPrevia(); });
  }

  const form = el('form', { class: 'prof-form prof-material', onsubmit: enviarFormulario },
    el('div', { class: 'prof-form-topo' }, el('h2', {}, 'Editar material do site'),
      el('button', { class: 'mat-btn mat-btn-ghost', type: 'button', onclick: () => area.replaceChildren() }, 'Cancelar')),
    el('p', { class: 'mat-meta' }, `Arquivo: ${m.metadados || (m.arquivos?.[0]?.url || '').split('/').pop() || 'material do site'}. O arquivo não muda; só o cartão e a página do material.`),
    el('div', { class: 'prof-assistente' }, assistente, pdf && el('small', {}, 'O assistente lê as primeiras páginas do PDF e sugere os campos. Você confere tudo antes de salvar.')),
    el('div', { class: 'prof-colunas' },
      el('div', {},
        campo('Disciplina', disciplina), campo('Seção', secao), campo('Tipo', tipo), campo('Título', titulo), campo('Autor', autor),
        campo('Resumo', resumo, contador), campo('Tópicos (separe por vírgula, até 8)', topicos),
        campo('Atividades relacionadas', relacionados),
        capa.caixa),
      previa),
    statusForm, el('div', { class: 'prof-form-fim' }, salvar));

  area.replaceChildren(form);
  capa.ativar();
  contar();
  desenharRelacionados();
  atualizarPrevia();
  form.scrollIntoView({ behavior: 'smooth' });
  titulo.focus({ preventScroll: true });
}

const gestao = el('section', { class: 'prof-gestao', id: 'prof-gestao', 'aria-label': 'Disciplinas e seções', hidden: true });
const materiaisPainel = el('div', { id: 'prof-materiais' }, area, lista, listaSite);

async function alterarTaxonomia(dados) {
  const r = await protegido(() => api('secoes_alterar', dados));
  if (!r.ok) throw new Error(r.mensagem || 'Não foi possível salvar a alteração.');
  taxonomia = r.taxonomia;
  desenharGestao();
  status.textContent = 'Alteração salva.';
  area.querySelectorAll('select[data-taxonomia]').forEach(s => s.dispatchEvent(new Event('atualizar-taxonomia')));
  carregarLista();
  carregarSite();
}

function desenharGestao() {
  const grupos = [['disciplinas', 'Disciplinas', 'disciplina'], ['secoes', 'Seções', 'seção']];
  gestao.replaceChildren(el('h2', {}, 'Disciplinas e seções'), ...grupos.map(([grupo, titulo, termo]) => {
    const mensagem = el('p', { class: 'prof-status', role: 'status' });
    async function executar(dados) {
      const botoes = [...gestao.querySelectorAll('button')].filter(b => !b.disabled);
      botoes.forEach(b => { b.disabled = true; });
      try { await alterarTaxonomia({ grupo, ...dados }); }
      catch (e) { mensagem.textContent = e.message; }
      finally { botoes.forEach(b => { b.disabled = false; }); }
    }
    const criar = el('button', { type: 'button', class: 'mat-btn', onclick: () => {
      const nome = prompt('Nome da nova ' + termo);
      if (nome !== null) executar({ operacao: 'criar', nome });
    } }, '+ Nova ' + termo);
    const itens = taxonomia[grupo];
    const linhas = itens.map((item, indice) => {
      const nome = el('input', { value: item.nome, maxlength: 80, required: true, 'aria-label': 'Nome de ' + item.nome });
      const botao = (texto, operacao, args = {}, desabilitado = false, rotulo = texto) => el('button',
        { type: 'button', class: 'mat-btn mat-btn-ghost', disabled: desabilitado, 'aria-label': rotulo + ' ' + item.nome,
          onclick: () => executar({ id: item.id, operacao, ...args }) }, texto);
      const form = el('form', { class: 'prof-form prof-gestao-nome', onsubmit: ev => {
        ev.preventDefault();
        executar({ id: item.id, operacao: 'renomear', nome: nome.value });
      } }, nome, el('button', { type: 'submit', class: 'mat-btn mat-btn-ghost' }, 'Renomear'));
      return el('li', { class: 'prof-gestao-item' }, form,
        el('span', { class: 'mat-meta' }, `${item.materiais} ${item.materiais === 1 ? 'material' : 'materiais'}${item.oculto ? ' · Oculta' : ''}`),
        el('div', { class: 'prof-gestao-acoes' },
          botao('↑', 'ordenar', { direcao: 'subir' }, indice === 0, 'Subir'),
          botao('↓', 'ordenar', { direcao: 'descer' }, indice === itens.length - 1, 'Descer'),
          botao(item.oculto ? 'Mostrar' : 'Ocultar', 'ocultar', { oculto: !item.oculto }),
          !item.fixa && el('button', { type: 'button', class: 'mat-btn mat-btn-ghost prof-perigo', disabled: item.materiais > 0, onclick: () => {
            if (confirm(`Apagar “${item.nome}”?`)) executar({ id: item.id, operacao: 'apagar' });
          } }, 'Apagar')));
    });
    return el('div', { class: 'prof-gestao-grupo' },
      el('div', { class: 'prof-lista-topo' }, el('h3', {}, titulo), criar), mensagem, el('ol', {}, linhas));
  }));
}

const abaMateriais = el('button', { type: 'button', class: 'mat-btn mat-btn-ghost', 'aria-controls': 'prof-materiais', 'aria-pressed': 'true',
  onclick: () => alternarAba(false) }, 'Materiais');
const abaGestao = el('button', { type: 'button', class: 'mat-btn mat-btn-ghost', 'aria-controls': 'prof-gestao', 'aria-pressed': 'false',
  onclick: () => alternarAba(true) }, 'Disciplinas e seções');
function alternarAba(editarTaxonomia) {
  materiaisPainel.hidden = editarTaxonomia;
  gestao.hidden = !editarTaxonomia;
  abaMateriais.setAttribute('aria-pressed', String(!editarTaxonomia));
  abaGestao.setAttribute('aria-pressed', String(editarTaxonomia));
  if (editarTaxonomia) desenharGestao();
}

painel.replaceChildren(aviso, status, el('div', { class: 'prof-abas', role: 'group', 'aria-label': 'Área do professor' }, abaMateriais, abaGestao),
  materiaisPainel, gestao);
carregarLista();
carregarSite();

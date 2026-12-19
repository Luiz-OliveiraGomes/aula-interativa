const base = '/vendor/quiz-documentos';
const maxArquivo = 5 * 1024 * 1024;
const maxPaginas = 6;
const maxBytesPagina = Math.floor(maxArquivo / maxPaginas);
let carregamentoOcr;

function dataUrl(blob, tipo = blob.type) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(`data:${tipo};base64,${leitor.result.split(',')[1]}`);
    leitor.onerror = () => reject(new Error('Não foi possível ler o arquivo selecionado.'));
    leitor.readAsDataURL(blob);
  });
}

async function imagemDaPagina(pagina) {
  const original = pagina.getViewport({ scale: 1 });
  const lado = Math.max(original.width, original.height);
  if (!Number.isFinite(lado) || lado <= 0) throw new Error('O PDF tem uma página com dimensões inválidas.');
  const canvas = document.createElement('canvas');
  for (const tamanho of [1700, 1350, 1000]) {
    const viewport = pagina.getViewport({ scale: tamanho / lado });
    canvas.width = Math.max(1, Math.ceil(viewport.width));
    canvas.height = Math.max(1, Math.ceil(viewport.height));
    await pagina.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    if (blob && blob.size <= maxBytesPagina) {
      canvas.width = canvas.height = 0;
      return dataUrl(blob);
    }
  }
  throw new Error('Uma página do PDF é grande demais. Tente enviar apenas a parte com as questões.');
}

export async function prepararAnexo(file, status) {
  if (!file) return [];
  if (file.size > maxArquivo) throw new Error('Escolha um arquivo de até 5 MB.');
  const porExtensao = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };
  const extensao = file.name.split('.').pop().toLowerCase();
  const tipo = Object.values(porExtensao).includes(file.type) ? file.type : porExtensao[extensao];
  if (!tipo) throw new Error('Escolha uma imagem PNG, JPEG, WebP ou um PDF.');
  if (tipo !== 'application/pdf') return [await dataUrl(file, tipo)];

  status('Abrindo o PDF no navegador…');
  const pasta = `${base}/pdf`;
  const pdfjs = await import(`${pasta}/pdf.min.js`).catch(() => { throw new Error('O leitor de PDF do site não carregou.'); });
  pdfjs.GlobalWorkerOptions.workerSrc = `${pasta}/pdf.worker.min.js`;
  const origem = location.origin + pasta;
  const tarefa = pdfjs.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false,
    standardFontDataUrl: `${origem}/standard_fonts/`, cMapUrl: `${origem}/cmaps/`, cMapPacked: true,
    wasmUrl: `${origem}/wasm/`, iccUrl: `${origem}/iccs/` });
  try {
    const pdf = await tarefa.promise.catch(() => { throw new Error('Não consegui abrir o PDF. Confira se ele abre sem senha.'); });
    if (pdf.numPages > maxPaginas) throw new Error('Envie um PDF com até seis páginas por pedido.');
    const imagens = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      status(`Preparando página ${i} de ${pdf.numPages}…`);
      const pagina = await pdf.getPage(i);
      imagens.push(await imagemDaPagina(pagina));
      pagina.cleanup();
    }
    return imagens;
  } finally {
    await tarefa.destroy();
  }
}

function carregarOcr() {
  carregamentoOcr ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${base}/ocr/tesseract.min.js`;
    script.onload = () => resolve(window.Tesseract);
    script.onerror = () => {
      carregamentoOcr = null;
      script.remove();
      reject(new Error('O leitor de imagens do site não carregou.'));
    };
    document.head.append(script);
  });
  return carregamentoOcr;
}

export async function transcreverAnexo(imagens, status) {
  status('Abrindo o leitor de texto no navegador…');
  const ocr = await carregarOcr();
  const pasta = `${location.origin}${base}/ocr`;
  let worker;
  try {
    worker = await ocr.createWorker('por', 1, {
      workerPath: `${pasta}/worker.min.js`, corePath: `${pasta}/tesseract-core-lstm.wasm.js`,
      langPath: pasta, workerBlobURL: false
    });
    const partes = [];
    for (const [i, imagem] of imagens.entries()) {
      status(`Reconhecendo o texto de ${i + 1} de ${imagens.length} páginas…`);
      const { data } = await worker.recognize(imagem);
      partes.push(data.text.trim());
    }
    const transcricao = partes.join('\n\n').trim();
    if (transcricao.length < 12) throw new Error('Não encontrei texto legível no anexo. Tente uma imagem mais nítida.');
    return transcricao.slice(0, 14000);
  } finally {
    if (worker) await worker.terminate();
  }
}

# Bibliotecas do editor de quiz

- `ocr/tesseract.min.js` e `ocr/worker.min.js` vêm do pacote `tesseract.js` 6.0.1. Os arquivos de licença ficam na mesma pasta.
- `ocr/tesseract-core-lstm.wasm.js` vem de `tesseract.js-core` 6.1.2. Esse pacote contém o núcleo WebAssembly, que o worker carrega quando a leitura no navegador é necessária.
- `ocr/por.traineddata.gz` vem de `@tesseract.js-data/por` 1.0.0, na edição `4.0.0_best_int`.
- `pdf/` contém o build de compatibilidade de `pdfjs-dist` 6.5.438, as fontes, mapas de caracteres, perfis de cor e módulos auxiliares desse pacote. Os módulos de entrada terminam em `.js` para usar o MIME de JavaScript que a hospedagem já serve.

Os pacotes estão disponíveis no registro do npm. O editor usa esses arquivos no próprio domínio do Aula Interativa.

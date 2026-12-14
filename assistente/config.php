<?php
// Configuração do assistente (protótipo). Os valores locais, inclusive a chave, ficam em
// config.local.php, que não vai para o repositório. Veja config.local.example.php.
return [
    // Qualquer serviço compatível com a API de chat da OpenAI: NVIDIA, um servidor próprio etc.
    'base_url' => 'https://integrate.api.nvidia.com/v1',
    'modelo' => 'nvidia/nemotron-3.5-super-vl-120b-a12b',
    // Deixe vazio para usar só a busca por termos.
    'modelo_embeddings' => 'nvidia/nemotron-3.5-embed-1b',
    // A chave vem de config.local.php ('chave') ou desta variável de ambiente.
    'variavel_chave' => 'NVIDIA_API_KEY',
    // O Nemotron raciocina antes de responder, e esse raciocínio conta no limite:
    // com 1200, perguntas de álgebra linear gastavam tudo pensando e a resposta saía vazia.
    'max_tokens' => 4096,
    'temperatura' => 0.2,
    'tempo_limite' => 90, // segundos por chamada; resoluções completas fazem o modelo pensar mais
    // Pedidos por endereço IP a cada hora.
    'limite_por_hora' => 60,
    'limite_por_hora_previa' => 180,
    // Quantos trechos do acervo entram em cada pergunta.
    'trechos' => 8,
    'limite_texto_trechos' => 15000, // bytes UTF-8 dos trechos enviados ao modelo
    'rerank_nvidia' => true, // só com a configuração hospedada da NVIDIA
];

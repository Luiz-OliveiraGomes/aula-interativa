<?php
// Copie este arquivo para config.local.php (que o .gitignore deixa fora do repositório)
// e preencha a chave. Qualquer valor de config.php pode ser trocado aqui.
return [
    'chave' => '',
    // Exemplo para outro modelo compatível com a API da OpenAI:
    // 'base_url' => 'https://outro-servico/v1',
    // 'modelo' => 'nome-do-modelo',
    // Serviço de reserva, usado se o principal recusar por limite ou créditos, ou cair.
    // Precisa de chave de API própria (por exemplo, da plataforma da OpenAI).
    // 'reserva' => ['base_url' => 'https://api.openai.com/v1', 'modelo' => 'nome-do-modelo', 'chave' => ''],
];

<?php
// Prévia do assistente de estudo (protótipo) na atividade Derivada.
// Lê a página da atividade e acrescenta o assistente, a menos que ela já o carregue.
$html = file_get_contents(__DIR__ . '/../../calc1-derivada/index.html');
if (strpos($html, '/js/assistente.js') === false) {
    $html = str_replace('<link rel="stylesheet" href="/css/leitura.css?v=20261213c">
</head>', '<link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">' . "\n</head>", $html);
    $sugestoes = ['Me dê uma dica para achar a reta tangente', 'Por que |x| não tem derivada em 0?', 'Explique o que está na tela agora'];
    $script = '<script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="calc1-derivada" data-modo="flutuante" data-sugestoes="'
        . htmlspecialchars(json_encode($sugestoes, JSON_UNESCAPED_UNICODE), ENT_QUOTES) . '" defer></script>';
    $html = str_replace('</body>', $script . "\n</body>", $html);
}
header('Content-Type: text/html; charset=utf-8');
echo $html;

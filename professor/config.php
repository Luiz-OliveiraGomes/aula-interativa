<?php
// Configuração da área do professor. As contas ficam em config.local.php (fora do git),
// criado por: php tools/professor-senha.php <usuario> "<nome>"
return [
    'limites' => [
        'pdf' => 100 * 1024 * 1024,
        'mp4' => 1024 * 1024 * 1024,
        'mp3' => 200 * 1024 * 1024,
    ],
    'teto_envios' => 10 * 1024 * 1024 * 1024, // espaço total de materiais/enviados
    'parte' => 1024 * 1024,                    // tamanho de cada parte do envio
    'sessao_segundos' => 2 * 3600,             // expira após 2 h sem uso
    'bloqueio' => ['tentativas' => 5, 'janela' => 15 * 60, 'duracao' => 15 * 60],
    'novo_dias' => 30,
    'contas' => [],
];

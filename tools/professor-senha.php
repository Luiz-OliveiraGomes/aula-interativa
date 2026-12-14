<?php
// Cria ou troca a conta de administrador da área do professor.
//   php tools/professor-senha.php <usuario> "<Nome que aparece nos materiais>"
//   php tools/professor-senha.php --remover <usuario>
// A senha é digitada no terminal (sem aparecer) e só o hash é gravado em professor/config.local.php.
// Se a entrada vier de um pipe, a primeira linha é usada como senha (para testes automáticos).
declare(strict_types=1);
require __DIR__ . '/../professor/lib.php';

function sai(string $mensagem, int $codigo = 1): never
{
    fwrite($codigo ? STDERR : STDOUT, $mensagem . "\n");
    exit($codigo);
}

function le_senha(string $pergunta): string
{
    // O PowerShell põe um BOM (EF BB BF) no começo do texto passado por pipe ou capturado.
    $limpa = fn(string $s): string => preg_replace('/^\xEF\xBB\xBF/', '', rtrim($s, "\r\n"));
    if (!stream_isatty(STDIN)) return $limpa((string) fgets(STDIN));
    if (PHP_OS_FAMILY === 'Windows') {
        // Read-Host -AsSecureString esconde a digitação no console do Windows.
        $pergunta = preg_replace('/[^\p{L} ]/u', '', $pergunta);
        $comando = 'powershell -NoProfile -Command "$s = Read-Host -AsSecureString \'' . $pergunta . '\'; '
            . '[Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))"';
        return $limpa((string) shell_exec($comando));
    }
    fwrite(STDOUT, "$pergunta: ");
    shell_exec('stty -echo');
    $senha = $limpa((string) fgets(STDIN));
    shell_exec('stty echo');
    fwrite(STDOUT, "\n");
    return $senha;
}

function grava_contas(array $contas): void
{
    $arquivo = prof_caminho('config_local');
    $atual = is_file($arquivo) ? (require $arquivo) : [];
    $atual = is_array($atual) ? $atual : [];
    $atual['contas'] = $contas;
    $temporario = "$arquivo.tmp";
    file_put_contents($temporario, "<?php\n// Gerado por tools/professor-senha.php. Fora do git: não commitar.\nreturn " . var_export($atual, true) . ";\n");
    rename($temporario, $arquivo);
}

$args = array_slice($argv, 1);
$arquivo = prof_caminho('config_local');
$contas = [];
if (is_file($arquivo)) {
    $atual = require $arquivo;
    $contas = is_array($atual['contas'] ?? null) ? $atual['contas'] : [];
}

if (($args[0] ?? '') === '--remover') {
    $usuario = $args[1] ?? '';
    if (!isset($contas[$usuario])) sai("Conta \"$usuario\" não existe.");
    unset($contas[$usuario]);
    grava_contas($contas);
    sai("Conta \"$usuario\" removida.", 0);
}

[$usuario, $nome] = [$args[0] ?? '', $args[1] ?? ''];
if (!preg_match('/^[a-z0-9._-]{3,32}$/', $usuario) || trim($nome) === '') {
    sai("Uso: php tools/professor-senha.php <usuario> \"<Nome>\"\n  usuario: 3 a 32 letras minúsculas, números, ponto, hífen ou sublinhado.");
}
if (stream_isatty(STDIN)) echo "Digite a senha de \"$usuario\" com ninguém olhando (mínimo de 10 caracteres).\n";
$senha = le_senha('Senha');
if (strlen($senha) < 10) sai('A senha precisa de pelo menos 10 caracteres. Nada foi gravado.');
if (stream_isatty(STDIN) && le_senha('Repita a senha') !== $senha) sai('As senhas não conferem. Nada foi gravado.');

$contas[$usuario] = ['nome' => trim($nome), 'papel' => 'admin', 'hash' => password_hash($senha, PASSWORD_DEFAULT)];
grava_contas($contas);
sai("Conta \"$usuario\" gravada em professor/config.local.php (só o hash da senha).", 0);

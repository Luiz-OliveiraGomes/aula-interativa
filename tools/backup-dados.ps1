# Backup dos dados que ficam fora do git (contas, turmas, notas do quiz, materiais enviados).
# Uso: powershell -ExecutionPolicy Bypass -File tools\backup-dados.ps1 [pasta-de-destino]
# Padrão: Documentos\Backups\aula-interativa\dados-AAAA-MM-DD-HHmm.zip
# Não copia assistente/config.local.php (chave da IA). Sessões abertas ficam de fora.
param([string]$Destino = (Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Backups\aula-interativa'))
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
$itens = @('aluno\dados', 'professor\dados', 'assistente\dados', 'materiais\enviados', 'professor\config.local.php')
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('aula-backup-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
    foreach ($i in $itens) {
        $origem = Join-Path $raiz $i
        if (-not (Test-Path $origem)) { continue }
        $alvo = Join-Path $tmp $i
        if ((Get-Item $origem).PSIsContainer) {
            New-Item -ItemType Directory -Force -Path $alvo | Out-Null
            Get-ChildItem $origem -Recurse -File | Where-Object { $_.FullName -notmatch '\\sess(oes|ions?)\\|\\sess_' } | ForEach-Object {
                $rel = $_.FullName.Substring($origem.Length + 1)
                $d = Join-Path $alvo $rel
                New-Item -ItemType Directory -Force -Path (Split-Path -Parent $d) | Out-Null
                Copy-Item -LiteralPath $_.FullName -Destination $d
            }
        } else {
            New-Item -ItemType Directory -Force -Path (Split-Path -Parent $alvo) | Out-Null
            Copy-Item -LiteralPath $origem -Destination $alvo
        }
    }
    New-Item -ItemType Directory -Force -Path $Destino | Out-Null
    $zip = Join-Path $Destino ('dados-' + (Get-Date -Format 'yyyy-MM-dd-HHmm') + '.zip')
    Compress-Archive -Path (Join-Path $tmp '*') -DestinationPath $zip -CompressionLevel Optimal
    $n = (Get-ChildItem $tmp -Recurse -File).Count
    Write-Output ("Backup: {0} ({1} arquivos, {2:N0} KB)" -f $zip, $n, ((Get-Item $zip).Length / 1KB))
} finally {
    Remove-Item -Recurse -Force $tmp
}

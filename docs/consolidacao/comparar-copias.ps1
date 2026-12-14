param([string]$Repo, [string]$Prev, [string]$Saida)
$ErrorActionPreference = 'Stop'
# Pastas e arquivos que não entram na comparação: git, dependências, dados privados e gerados.
$fora = '^(\.git|\.claude|\.superpowers|node_modules|assistente\\dados|professor\\dados|materiais\\enviados|outputs|backups|site-data)(\\|$)|config\.local\.php$'
function Listar([string]$raiz) {
    $mapa = @{}
    Get-ChildItem -LiteralPath $raiz -Recurse -File -Force | ForEach-Object {
        $rel = $_.FullName.Substring($raiz.Length + 1)
        if ($rel -notmatch $fora) { $mapa[$rel] = $_ }
    }
    return $mapa
}
$a = Listar $Repo
$b = Listar $Prev
$linhas = New-Object System.Collections.Generic.List[string]
foreach ($rel in ($a.Keys + $b.Keys | Sort-Object -Unique)) {
    $ra = $a[$rel]; $rb = $b[$rel]
    if ($ra -and -not $rb) { $estado = 'so-repo' }
    elseif ($rb -and -not $ra) { $estado = 'so-8081' }
    elseif ($ra.Length -eq $rb.Length -and (Get-FileHash -LiteralPath $ra.FullName).Hash -eq (Get-FileHash -LiteralPath $rb.FullName).Hash) { continue }
    else { $estado = 'diferente' }
    $quando = @($ra, $rb) | ForEach-Object { if ($_) { $_.LastWriteTime.ToString('yyyy-MM-dd HH:mm') } else { '-' } }
    $tam = @($ra, $rb) | ForEach-Object { if ($_) { $_.Length } else { 0 } }
    $linhas.Add("$estado`t$rel`t$($quando[0])`t$($quando[1])`t$($tam[0])`t$($tam[1])")
}
[IO.File]::WriteAllLines($Saida, $linhas, (New-Object Text.UTF8Encoding $false))
"arquivos: repo $($a.Count), 8081 $($b.Count); diferenças: $($linhas.Count)"

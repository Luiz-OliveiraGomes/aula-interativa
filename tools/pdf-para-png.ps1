# Renderiza cada página de um PDF em PNG com o leitor de PDF do próprio Windows
# (Windows.Data.Pdf), sem instalar nada. Serve para ler slides em que fórmulas e textos
# são imagens ou desenhos, como materiais/cdi2-series-alternadas.pdf, antes de escrever
# os itens de assistente/materiais/<id>.json.
# Uso (Windows PowerShell 5.1):
#   powershell -File tools/pdf-para-png.ps1 materiais/cdi2-series-alternadas.pdf C:\temp\slides
param(
    [Parameter(Mandatory = $true)][string]$Pdf,
    [Parameter(Mandatory = $true)][string]$Saida,
    [int]$Largura = 1100
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
$metodos = [System.WindowsRuntimeSystemExtensions].GetMethods()
$asTaskOp = ($metodos | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asTaskAcao = ($metodos | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Wait-Operacao($op, [Type]$tipo) { $t = $asTaskOp.MakeGenericMethod($tipo).Invoke($null, @($op)); $t.Wait(); $t.Result }

$caminho = (Resolve-Path $Pdf).Path
New-Item -ItemType Directory -Force $Saida | Out-Null
$arquivo = Wait-Operacao ([Windows.Storage.StorageFile]::GetFileFromPathAsync($caminho)) ([Windows.Storage.StorageFile])
$doc = Wait-Operacao ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($arquivo)) ([Windows.Data.Pdf.PdfDocument])
for ($i = 0; $i -lt $doc.PageCount; $i++) {
    $pagina = $doc.GetPage($i)
    $fluxo = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    $opcoes = New-Object Windows.Data.Pdf.PdfPageRenderOptions
    $opcoes.DestinationWidth = $Largura
    $asTaskAcao.Invoke($null, @($pagina.RenderToStreamAsync($fluxo, $opcoes))).Wait()
    $leitura = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($fluxo.GetInputStreamAt(0))
    $destino = [IO.File]::Create((Join-Path $Saida ('pagina{0:D2}.png' -f ($i + 1))))
    $leitura.CopyTo($destino); $destino.Close(); $pagina.Dispose()
}
"$($doc.PageCount) páginas em $Saida"

param(
    [switch]$CaptureAll,
    [ValidateSet('en','de')]
    [string]$Language = 'en',
    [ValidateSet('dark','light')]
    [string]$Theme = 'dark',
    [ValidateSet(1920,3840)]
    [int]$Width = 1920,
    [ValidateRange(1024,65535)]
    [int]$Port = 8099
)

$ErrorActionPreference = 'Stop'
$showcase = Join-Path $PSScriptRoot 'showcase'
$server = $null
$oldPort = $env:VEYLO_SHOWCASE_PORT
$oldWidth = $env:VEYLO_SHOWCASE_WIDTH
$env:VEYLO_SHOWCASE_PORT = "$Port"
$env:VEYLO_SHOWCASE_WIDTH = "$Width"
Push-Location $showcase
try {
    Write-Host "-== VEYLO SHOWCASE ==-"
    if ( $CaptureAll ) {
        & npm.cmd install --ignore-scripts --no-audit --no-fund --no-package-lock
        if ( $LASTEXITCODE -ne 0 ){ throw "Playwright installation failed" }
        & npx.cmd playwright install chromium
        if ( $LASTEXITCODE -ne 0 ){ throw "Chromium installation failed" }
    }
    $listener = New-Object System.Net.Sockets.TcpListener ([System.Net.IPAddress]::Loopback), $Port
    try { $listener.Start() } finally { $listener.Stop() }
    $server = Start-Process -FilePath (Get-Command node).Source -ArgumentList 'server.js' -WorkingDirectory $showcase -NoNewWindow -PassThru
    $url = "http://127.0.0.1:$Port"
    $ready = $false
    for ( $i = 0; $i -lt 50; $i++ ){
        if ( $server.HasExited ){ throw "Showcase server exited" }
        try {
            $response = Invoke-WebRequest -UseBasicParsing -Uri "$url/api/channel/grid" -TimeoutSec 2
            if ( $response.StatusCode -eq 200 ){ $ready = $true; break }
        } catch { Start-Sleep -Milliseconds 200 }
    }
    if ( !$ready ){ throw "Showcase server not ready" }
    if ( $CaptureAll ){
        & node capture.js
        if ( $LASTEXITCODE -ne 0 ){ throw "Screenshot capture failed" }
    } else {
        Start-Process "$url/?lang=$Language&theme=$Theme"
        Write-Host "Press Enter to stop the local showcase."
        Read-Host | Out-Null
    }
} finally {
    if ( $server -and !$server.HasExited ){ Stop-Process -Id $server.Id -ErrorAction SilentlyContinue }
    $env:VEYLO_SHOWCASE_PORT = $oldPort
    $env:VEYLO_SHOWCASE_WIDTH = $oldWidth
    Pop-Location
}

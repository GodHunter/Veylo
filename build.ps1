param(
    [switch]$Install,
    [string]$Device = "LG-TV"
)

$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot

try {
    Write-Host ""
    Write-Host "-== VEYLO BUILD ==-"
    Write-Host ""

    foreach ( $command in @( "node", "npm.cmd", "ares-package" ) ){
        if ( !(Get-Command $command -ErrorAction SilentlyContinue) ){
            throw "Missing command: $command"
        }
    }

    Write-Host "Checking webOS ES5 compatibility..."
    if ( !(Test-Path "tools/node_modules/acorn/package.json") ){
        & npm.cmd install --prefix tools --ignore-scripts --no-audit --no-fund --no-package-lock
        if ( $LASTEXITCODE -ne 0 ){ throw "Build parser installation failed" }
    }
    & node tools/check-es5.js
    if ( $LASTEXITCODE -ne 0 ){ throw "webOS ES5 validation failed" }

    foreach ( $script in @( 'service/codec.js', 'service/probe.js', 'service/sync.js', 'service/warm.js', 'service/dvbsub.js', 'service/tsmux.js', 'service/playback.js', 'service/index.js', 'service/updater.js' ) ){
        & node --check $script
        if ( $LASTEXITCODE -ne 0 ){ throw "HTSP service syntax validation failed: $script" }
    }

    & node tools/prepare-license.js
    if ( $LASTEXITCODE -ne 0 ){ throw "License staging failed" }
    & node tools/export-update-ca.js
    if ( $LASTEXITCODE -ne 0 ){ throw "Update CA export failed" }
    & node tools/test-regression.js
    if ( $LASTEXITCODE -ne 0 ){ throw "Regression tests failed" }

    # Generate the icon using Windows PowerShell / System.Drawing.
    Add-Type -AssemblyName System.Drawing
    $bitmap = New-Object System.Drawing.Bitmap 80, 80
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(117,224,202)), 9
    $accent = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(115,167,196)), 5
    try {
        $graphics.Clear([System.Drawing.Color]::FromArgb(16,20,28))
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
        $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
        $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
        $graphics.DrawLine($pen, 19, 24, 35, 57)
        $graphics.DrawLine($pen, 35, 57, 55, 24)
        $accent.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
        $accent.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
        $graphics.DrawLine($accent, 47, 57, 64, 29)
        $bitmap.Save((Join-Path $PSScriptRoot "src\icon.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    } finally {
        $accent.Dispose()
        $pen.Dispose()
        $graphics.Dispose()
        $bitmap.Dispose()
    }

    $app = Get-Content src/appinfo.json -Raw | ConvertFrom-Json
    $service = Get-Content service/package.json -Raw | ConvertFrom-Json
    if ( (Get-Content src/app.js -Raw) -notmatch ("VEYLO_VERSION=\x27" + [regex]::Escape($app.version) + "\x27") ){ throw "Updater and app versions do not match" }
    $manifest = Get-Content service/services.json -Raw | ConvertFrom-Json
    if ( $service.version -ne $app.version ){ throw "App and HTSP service versions do not match" }
    foreach ( $method in @( 'probe' ) ){
        if ( $manifest.services[0].commands.name -notcontains $method ){ throw "HTSP method missing: $method" }
    }
    Write-Host "HTSP service version: $($service.version)"
    $dist = Join-Path $PSScriptRoot "dist"
    New-Item -ItemType Directory -Path $dist -Force | Out-Null
    $ipk = Join-Path $dist "$($app.id)_$($app.version)_all.ipk"
    if ( Test-Path $ipk ){ Remove-Item $ipk -Force }
    $shaFile = "$ipk.sha256"
    if ( Test-Path -LiteralPath $shaFile ){ Remove-Item -LiteralPath $shaFile -Force }

    Write-Host "Building $($app.title) $($app.version)..."
    & ares-package --no-minify src service -o $dist
    if ( $LASTEXITCODE -ne 0 -or !(Test-Path $ipk) ){ throw "IPK build failed" }

    Write-Host "IPK: $ipk" -ForegroundColor Green
    $hash = (Get-FileHash -LiteralPath $ipk -Algorithm SHA256).Hash.ToLowerInvariant()
    $shaLine = "$hash  $([IO.Path]::GetFileName($ipk))"
    Set-Content -LiteralPath $shaFile -Value $shaLine -Encoding ASCII
    if ( !(Test-Path -LiteralPath $shaFile -PathType Leaf) -or (Get-Content -LiteralPath $shaFile -Raw).Trim() -ne $shaLine ){ throw "SHA256 creation failed" }
    Write-Host "SHA256 file: $shaFile" -ForegroundColor Green
    Write-Host "Checking package contents..."
    # Native tools may write non-fatal warnings to stderr. In Windows PowerShell
    # 5.1, merging stderr with stdout under ErrorActionPreference Stop can throw.
    $previousErrorPreference = $ErrorActionPreference
    try {
        $ErrorActionPreference = "Continue"
        $packageInfo = & ares-package --info-detail $ipk 2>&1
        $packageExitCode = $LASTEXITCODE
    } finally {
        $ErrorActionPreference = $previousErrorPreference
    }
    $packageInfo | Write-Host
    if ( $packageExitCode -ne 0 ){ throw "IPK inspection failed (exit code $packageExitCode)" }
    if ( ($packageInfo | Out-String) -notmatch 'com\.veylo\.tv\.htsp' ){ throw "HTSP service missing from IPK" }

    if ( !(Test-Path -LiteralPath $shaFile -PathType Leaf) ){ throw "SHA256 file missing" }
    Write-Host "Release files verified:" -ForegroundColor Green
    Get-Item -LiteralPath $ipk, $shaFile | Select-Object Name, Length, FullName | Format-List | Out-Host
    Write-Host "SHA256: $hash"

    if ( $Install ){
        & ares-install --device $Device $ipk
        if ( $LASTEXITCODE -ne 0 ){ throw "Installation failed" }
        Write-Host "Installed on $Device" -ForegroundColor Green
    }
} finally {
    Pop-Location
}

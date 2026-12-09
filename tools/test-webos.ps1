param(
    [ValidateSet('Simulator','Emulator')]
    [string]$Mode = 'Simulator',
    [string[]]$Versions = @('22','23','24','25','26'),
    [string]$Device,
    [string]$WebOSVersion,
    [string]$Ipk,
    [string]$ReportPath,
    [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$app = Get-Content (Join-Path $root 'src/appinfo.json') -Raw | ConvertFrom-Json
if (!$ReportPath) {
    $ReportPath = Join-Path $root ('dist/webos-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.json')
}
$results = New-Object System.Collections.Generic.List[object]

function Invoke-WebOSCommand {
    param([string]$Command, [string[]]$Arguments)
    Write-Host "$Command $($Arguments -join ' ')"
    if ($DryRun) { return }
    $previous = $ErrorActionPreference
    try {
        $ErrorActionPreference = 'Continue'
        & $Command @Arguments 2>&1 | ForEach-Object { Write-Host $_ }
        $code = $LASTEXITCODE
    } finally { $ErrorActionPreference = $previous }
    if ($code -ne 0) { throw "$Command failed (exit $code)" }
}

function Add-Result {
    param([string]$Version, [string]$Status, [string]$Detail)
    $results.Add([pscustomobject]@{
        webos = $Version
        environment = $Mode
        status = $Status
        detail = $Detail
        runtimeVerified = $false
        hardwareVerified = $false
    })
}

if (!$DryRun) {
    foreach ($command in @('ares-launch') + $(if ($Mode -eq 'Emulator') { 'ares-install' })) {
        if (!(Get-Command $command -ErrorAction SilentlyContinue)) { throw "Missing command: $command" }
    }
}

if ($Mode -eq 'Simulator') {
    foreach ($version in $Versions) {
        if ($version -notmatch '^(22|23|24|25|26)$') { throw "Unsupported simulator version: $version" }
    }
    foreach ($version in $Versions) {
        try {
            Invoke-WebOSCommand -Command 'ares-launch' -Arguments @('--simulator', $version, (Join-Path $root 'src'))
            if ($DryRun) { Add-Result $version 'dry-run' 'No commands executed' }
            else { Add-Result $version 'launch-requested' 'CLI returned success; app runtime and UI not verified' }
        } catch { Add-Result $version 'failed' $_.Exception.Message }
    }
} else {
    if (!$Device -or !$WebOSVersion) { throw 'Specify -Device and -WebOSVersion for the running emulator.' }
    if ($WebOSVersion -notmatch '^[3-6](\.[0-9]+)?$') { throw 'Specify an emulator webOS version between 3 and 6.' }
    if (!$Ipk) { $Ipk = Join-Path $root ('dist/' + $app.id + '_' + $app.version + '_all.ipk') }
    if (!$DryRun -and !(Test-Path -LiteralPath $Ipk -PathType Leaf)) { throw "IPK missing: $Ipk. Run build.ps1 first." }
    try {
        Invoke-WebOSCommand -Command 'ares-install' -Arguments @('--device', $Device, $Ipk)
        Invoke-WebOSCommand -Command 'ares-launch' -Arguments @('--device', $Device, $app.id)
        if ($DryRun) { Add-Result $WebOSVersion 'dry-run' 'No commands executed' }
        else { Add-Result $WebOSVersion 'launch-requested' 'Install and launch CLI returned success; runtime not verified' }
    } catch { Add-Result $WebOSVersion 'failed' $_.Exception.Message }
}

$report = [pscustomobject]@{
    timestamp = (Get-Date).ToUniversalTime().ToString('o')
    veyloVersion = $app.version
    scope = 'CLI installation/launch only; not end-to-end or hardware validation'
    results = @($results.ToArray())
}
$report | ConvertTo-Json -Depth 5 | Write-Host
if (!$DryRun) {
    $fullPath = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($ReportPath)
    New-Item -ItemType Directory -Force -Path (Split-Path $fullPath -Parent) | Out-Null
    $report | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $fullPath -Encoding UTF8
    Write-Host "Report: $fullPath"
}
if (@($results | Where-Object { $_.status -eq 'failed' }).Count -gt 0) { throw 'One or more launch checks failed.' }

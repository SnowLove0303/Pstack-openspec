#Requires -Version 5.1
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$mjsScript = Join-Path $scriptDir "sync-to-dsh.mjs"

if (!(Test-Path -LiteralPath $mjsScript)) {
    throw "sync-to-dsh.mjs not found at $mjsScript"
}

Write-Host "Running OrbitStack Global DeepSeek Harness Synchronization..." -ForegroundColor Cyan
& node $mjsScript
if ($LASTEXITCODE -ne 0) {
    throw "Global DSH sync failed with exit code $LASTEXITCODE"
}
Write-Host "Global DSH Synchronization PASS." -ForegroundColor Green

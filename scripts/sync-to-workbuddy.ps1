#Requires -Version 5.1
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$mjsScript = Join-Path $scriptDir "sync-to-workbuddy.mjs"

if (!(Test-Path -LiteralPath $mjsScript)) {
    throw "sync-to-workbuddy.mjs not found at $mjsScript"
}

Write-Host "Running OrbitStack Global WorkBuddy Synchronization..." -ForegroundColor Cyan
& node $mjsScript
if ($LASTEXITCODE -ne 0) {
    throw "Global WorkBuddy sync failed with exit code $LASTEXITCODE"
}
Write-Host "Global WorkBuddy Synchronization PASS." -ForegroundColor Green

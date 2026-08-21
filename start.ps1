# Invisible Problems — AI Accessibility Auditor PowerShell Launcher
$ErrorActionPreference = "Continue"

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host " ♿ Invisible Problems — AI Accessibility Auditor" -ForegroundColor Green
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host ""

# Ensure Node, Git and Python standard paths are in PATH
$env:PATH = "C:\Program Files\nodejs;C:\Program Files\Git\cmd;$env:LOCALAPPDATA\Programs\Python\Python314;$env:LOCALAPPDATA\Programs\Python\Python313;$env:LOCALAPPDATA\Programs\Python\Python312;$env:PATH"

$pyCmd = $null
if (Get-Command py -ErrorAction SilentlyContinue) {
    $pyCmd = "py"
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    $pyCmd = "python"
}

if (-not $pyCmd) {
    Write-Host "[ERROR] Python was not found on your system. Please install Python 3.10+." -ForegroundColor Red
    exit 1
}

$scriptPath = Join-Path $PSScriptRoot "run.py"
& $pyCmd $scriptPath

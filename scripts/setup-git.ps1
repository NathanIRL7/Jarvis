# Mini-Jarvis: Git initialisieren und optional mit GitHub verbinden
# Ausfuehrung im Projektroot:  powershell -ExecutionPolicy Bypass -File .\scripts\setup-git.ps1
# Mit GitHub:  .\scripts\setup-git.ps1 -GitHubUser "dein-user" -RepoName "mini-jarvis"

param(
    [string]$GitHubUser = "",
    [string]$RepoName = "mini-jarvis",
    [string]$RemoteUrl = ""
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $ProjectRoot

function Test-GitInstalled {
    return [bool](Get-Command git -ErrorAction SilentlyContinue)
}

if (-not (Test-GitInstalled)) {
    Write-Host ""
    Write-Host "Git wurde nicht gefunden. Bitte installieren:" -ForegroundColor Yellow
    Write-Host "  https://git-scm.com/downloads" -ForegroundColor Cyan
    Write-Host "Danach PowerShell neu oeffnen und dieses Skript erneut starten."
    Write-Host ""
    exit 1
}

Write-Host "Projektroot: $ProjectRoot" -ForegroundColor Gray

if (-not (Test-Path ".git")) {
    Write-Host "git init ..." -ForegroundColor Green
    git init
    git branch -M main
} else {
    Write-Host "Bereits ein Git-Repository (.git vorhanden)." -ForegroundColor Gray
}

Write-Host "git add / commit ..." -ForegroundColor Green
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -eq 1) {
    git commit -m "chore: Initial commit (PRD, app, Go)"
} else {
    Write-Host "Nichts zu committen (keine Aenderungen)." -ForegroundColor Yellow
}

# Remote
$targetUrl = $RemoteUrl
if ([string]::IsNullOrWhiteSpace($targetUrl) -and $GitHubUser -ne "") {
    $targetUrl = "https://github.com/$GitHubUser/$RepoName.git"
}

if ($targetUrl -ne "") {
    Write-Host "Remote 'origin' setzen: $targetUrl" -ForegroundColor Green
    git remote remove origin 2>$null
    git remote add origin $targetUrl
    git remote -v
    Write-Host ""
    Write-Host "Als Naechstes auf github.com ein LEERES Repository '$RepoName' anlegen (ohne README)." -ForegroundColor Cyan
    Write-Host "Dann pushen:" -ForegroundColor Cyan
    Write-Host "  git push -u origin main" -ForegroundColor White
    Write-Host ""
    Write-Host "Falls Git nach Login fragt: Personal Access Token (HTTPS) oder SSH-Key nutzen."
} else {
    Write-Host ""
    Write-Host "Kein Remote gesetzt. Optional mit GitHub verbinden:" -ForegroundColor Cyan
    Write-Host "  .\scripts\setup-git.ps1 -GitHubUser DEIN_USER -RepoName mini-jarvis" -ForegroundColor White
    Write-Host "oder direkt mit URL:" -ForegroundColor Cyan
    Write-Host "  .\scripts\setup-git.ps1 -RemoteUrl `"https://github.com/USER/REPO.git`"" -ForegroundColor White
}

Write-Host ""
Write-Host "Fertig." -ForegroundColor Green

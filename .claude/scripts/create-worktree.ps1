#Requires -Version 5.1
param(
    [Parameter(Mandatory=$true, Position=0)]
    [string]$WorktreeName
)

$ErrorActionPreference = "Stop"

# Get project root
$ProjectRoot = git rev-parse --show-toplevel
if ($LASTEXITCODE -ne 0) {
    Write-Error "Not in a git repository"
    exit 1
}

$WorktreeDir = Join-Path $ProjectRoot ".worktrees" $WorktreeName

# Validation
if (-not $WorktreeName) {
    Write-Error "Error: worktree name required"
    exit 1
}

if ($WorktreeName -notmatch '^[a-zA-Z0-9_-]+$') {
    Write-Error "Error: use only alphanumeric, -, _"
    exit 1
}

if (Test-Path $WorktreeDir) {
    Write-Error "Error: worktree '$WorktreeName' already exists"
    exit 1
}

# Create worktrees directory if needed
$WorktreesParent = Join-Path $ProjectRoot ".worktrees"
if (-not (Test-Path $WorktreesParent)) {
    New-Item -ItemType Directory -Path $WorktreesParent | Out-Null
}

# Create worktree with new branch based on main
Write-Host "Creating worktree with branch '$WorktreeName' from main..." -ForegroundColor Cyan
git worktree add -b $WorktreeName $WorktreeDir main
if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to create worktree"
    exit 1
}

# Push branch to origin
Push-Location $WorktreeDir
try {
    Write-Host "Pushing branch to origin..." -ForegroundColor Cyan
    git push --set-upstream origin $WorktreeName
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to push branch"
        exit 1
    }
}
finally {
    Pop-Location
}

# Print next steps
Write-Host ""
Write-Host "Worktree ready: $WorktreeDir" -ForegroundColor Green
Write-Host "Branch pushed: origin/$WorktreeName" -ForegroundColor Green
Write-Host ""
Write-Host "To start working:" -ForegroundColor Yellow
Write-Host "  cd $WorktreeDir"
Write-Host "  claude --dangerously-skip-permissions"

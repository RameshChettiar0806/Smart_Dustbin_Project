<#
  push_to_github.ps1
  Simple helper to initialize a git repo and push to GitHub.
  Run this script from the project root in PowerShell.

  WARNING: This script runs git commands that affect your local repo. Review before running.
#>

param(
  [string]$RemoteUrl = 'https://github.com/RameshChettiar0806/Smart_Dustbin_Project.git',
  [string]$Branch = 'main'
)

Write-Host "Preparing to push project to $RemoteUrl (branch: $Branch)"

# initialize if needed
if (-not (Test-Path .git)) {
  git init
  Write-Host "Initialized new git repository"
}

git add .
git commit -m "Initial commit: Smart Dustbin project" -q
Write-Host "Committed files"

# set branch name
git branch -M $Branch

# set remote
$existing = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0) {
  Write-Host "Remote 'origin' already exists: $existing"
  Write-Host "Updating remote to $RemoteUrl"
  git remote set-url origin $RemoteUrl
} else {
  git remote add origin $RemoteUrl
  Write-Host "Added remote origin -> $RemoteUrl"
}

Write-Host "Pushing to remote... you may be prompted for credentials"
git push -u origin $Branch

Write-Host "Done. If the push failed due to authentication, try 'gh auth login' or set up SSH keys." 

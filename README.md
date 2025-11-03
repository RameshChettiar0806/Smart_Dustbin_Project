# Smart Dustbin Project

This repository contains a small static website demo and an Arduino sketch for a prototype "Smart Dustbin" that detects wet vs dry waste and actuates a servo to direct the waste.

## Contents
- `index.html` — main project webpage and demo UI.
- `style.css` — styles used by the webpage.
- `script.js` — local UI helpers and document preview handlers.
- `assets/` — images and videos used by the webpage.
- `smart_dustbin/smart_dustbin.ino` — Arduino sketch for ultrasonic + soil moisture based sorting.
- `Servo-master/` — Servo library and examples (Knob, Sweep).

## Quick demo (open locally)
1. From the project folder open `index.html` in your browser (double-click or use PowerShell):

```powershell
Start-Process index.html
```

2. For best results (and for the relative document links to be checked by the page), run a simple HTTP server from the project folder:

```powershell
# Python 3
python -m http.server 8000
Start-Process "http://localhost:8000/index.html"
```

## Arduino build notes
- Open `smart_dustbin/smart_dustbin.ino` with the Arduino IDE or compile with Arduino CLI.
- Select the correct board and port before uploading.
- Tune the calibration values at the top of the sketch (`minSensor`, `maxSensor`, and `wetThresholdPercent`) for your moisture sensor.

## Adding project files to GitHub (instructions)
I cannot push to your GitHub repository from here. Below are step-by-step commands you can run locally to push this project to your repository `https://github.com/RameshChettiar0806/Smart_Dustbin_Project`.

Open PowerShell in the project folder and run:

```powershell
# initialize (only if you haven't already)
git init
git add .
git commit -m "Initial commit: Smart Dustbin project"
# set main branch name (optional)
git branch -M main
# add remote (if remote already exists skip or use 'git remote set-url origin <url>')
git remote add origin https://github.com/RameshChettiar0806/Smart_Dustbin_Project.git
# push to GitHub (you may be prompted for credentials or use GitHub CLI)
git push -u origin main
```

If you prefer to use SSH you can set `origin` to an SSH URL instead:

```powershell
git remote set-url origin git@github.com:RameshChettiar0806/Smart_Dustbin_Project.git
git push -u origin main
```

## Using GitHub CLI (recommended for first-time auth)

```powershell
# install GitHub CLI (if not installed) and login
gh auth login
# then push as above
```

## .gitignore suggestion
Create a `.gitignore` with:

```
node_modules/
*.log
*.env
/.vscode/
/.DS_Store
```

## Security note
- The push commands require you to authenticate with GitHub. If you use HTTPS and have 2FA enabled, generate a Personal Access Token and use that instead of your password, or use `gh auth login` to handle authentication.

If you'd like, I can:
- Create the push helper script you can run locally (PowerShell).
- Prepare a small `.github/workflows/ci.yml` to run a link-check or build check on push.

Tell me if you want the push helper script created and I will add it to the repo.

---
Generated on 2025-11-03

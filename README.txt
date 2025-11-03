Smart Dustbin Website (demo)

This is a small static scaffold for a Smart Dustbin demo.

Files:
- index.html    — main demo page (open in browser)
- style.css     — styles
- script.js     — simulation of wet/dry sensor and bin fill
- assets/images — place `circuit-diagram.jpg`, `components.jpg`, `team.jpg`, `profile.jpg` here
- assets/videos — place `demo.mp4` here

Usage:
1. Open `index.html` in your browser (double-click or use PowerShell: Start-Process index.html).
2. Use the buttons to simulate wet/dry readings or start automatic simulation.
3. Replace placeholder images and video in `assets/` with your real media.

Notes & next steps:
- Replace `assets/images/profile.jpg` with your photo for the About section.
- Hook up this UI to real sensor data by replacing the simulation in `script.js` with a fetch/WebSocket to your backend.
- Consider adding a small JSON API server or WebSocket relay to forward microcontroller sensor readings.

# Alana Zhang — TECH Personal Website

This package follows Alana's hand-drawn layout:

- Artistic circular logo inspired by the sketch (pattern + earth/orbit + sunrise)
- Large **TECH** title and Alana Zhang byline
- Functional To-Do List (saved in the browser)
- Demo Chatbot
- Reaction Game with played / average / high score
- Particle Game with gravity, particle-count slider, reset, and mouse interaction
- Journal text field with automatic browser saving
- Responsive layout for computer, tablet, and phone

## Files

- `index.html` — page structure
- `style.css` — visual design
- `script.js` — all interactive features
- `design-sketch.jpg` — original design reference

## Run it on your computer

1. Put all files in the same folder.
2. Double-click `index.html`.
3. The site opens in a browser.

## Publish with GitHub Pages

1. Sign in to GitHub and create a **new public repository**, for example `alana-tech-website`.
2. Open the repository and choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, and `script.js` (you may also upload `design-sketch.jpg` and this README).
4. Click **Commit changes**.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait about 1–3 minutes. GitHub will show the public website address on the Pages screen.

## Notes

The chatbot is a local demo and does not call ChatGPT or any external AI API, so no API key is required. To connect a real AI chatbot later, a secure backend should be used so API keys are not exposed in browser JavaScript.

# IBDA Greeting Card Generator — Starter Version

## What this is
A static, browser-based starter application for the IBDA Grand Launch greeting card.
Visitors can upload a portrait, adjust zoom/position, enter their name/designation/organization,
preview the card and download a PNG. Photos are processed locally in the browser.

## Files
- `index.html` — app structure
- `style.css` — responsive interface
- `script.js` — canvas rendering, photo controls and PNG export
- `assets/ibda-grand-launch-template.png` — current approved concept image

## Run locally
The easiest way is to open the folder in VS Code and use the Live Server extension.
You can also run a local static server:
`python -m http.server 8000`
Then open `http://localhost:8000`.

## Publish without owning a website
1. Create a GitHub account and a new public repository.
2. Upload all files and folders from this project (keep the `assets` folder).
3. Create a Netlify account and choose Add new site → Import an existing project.
4. Connect the GitHub repository. Use the repository root as the publish directory.
5. Deploy. Netlify will provide a public `*.netlify.app` URL.

## Important before public launch
This is a functional starter, not a final production-approved template.
The photo and name overlay coordinates in `script.js` are approximate and need visual testing.
The current generated concept image contains placeholder artwork; the photo oval and nameplate
overlay may need coordinate/shape refinements to perfectly cover the placeholders.
Have the Bengali text, official logo and final artwork checked before sharing publicly.

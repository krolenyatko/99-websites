# $0.99 Websites (static marketing site)

Three-page static marketing website:
- Home: pricing tiers
- About: photo + bio (placeholder for now)
- Contact: `mailto:` form (no backend)

## Run locally

From the project folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize

- **Contact email**: edit `CONTACT_EMAIL` in `script.js`
- **About photo**: replace `assets/profile-placeholder.svg` (and update the `<img>` in `about.html` if needed)
- **Copy + pricing**: edit `index.html`, `about.html`

## Deploy (GitHub Pages)

This is plain HTML/CSS/JS. You can deploy by:
- pushing the repo to GitHub
- enabling **GitHub Pages** for the repo (deploy from the `main` branch root)


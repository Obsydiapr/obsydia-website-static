## Obsydia — Static Site

Static, GitHub Pages–ready version of the Obsydia landing page. No Node/Express backend is required; all assets are in this repository.

### What’s included
- Single-page layout (`index.html`) with updated veteran-owned messaging
- Dark theme styles (`style.css`), reveal animations (`script.js`), and assets (`/assets`)
- Tools section adapted for a static host (buttons open email instead of calling APIs)

### Local preview
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

### Deploying to GitHub Pages
1. Push to `main`.
2. In the repo Settings → Pages, select `Deploy from a branch` and choose `main / (root)`.
3. The site will be available at `https://obsydiapr.github.io/obsydia-website-static/`.

### Notes
- Contact form opens a mail draft (mailto) to keep it backend-free.
- API-dependent tools from the dynamic site are offered by request via email.

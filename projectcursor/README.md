# SuppLinux

A community hub for people and projects building their own Linux distribution. Connect, share tooling and docs, and ship together.

## Run locally

1. Open the project folder and serve the files with any static server, for example:

   **Python 3:**
   ```bash
   python3 -m http.server 8000
   ```

   **Node (npx):**
   ```bash
   npx serve .
   ```

2. Visit [http://localhost:8000](http://localhost:8000) (or the port your server uses).

You can also open `index.html` directly in a browser; navigation and styling will work.

## Customize

- **Links:** Replace `#` placeholders in `index.html` with your real forum, chat, and repo URLs.
- **Colors/fonts:** Edit the `:root` variables and font imports in `styles.css`.
- **Content:** Edit section copy in `index.html` to match your community’s voice and offerings.

## Structure

- `index.html` — Single-page layout (hero, about, communities, get involved, resources, footer).
- `styles.css` — Theme and layout (dark theme, amber accent).
- `script.js` — Mobile menu toggle for small screens.

No build step required; use as-is or plug into your static host (GitHub Pages, Netlify, etc.).

# Capital Ride — Project Showcase

This is the static GitHub Pages portfolio website for the Capital Ride Fleet Management System.

## Local preview

Because the page uses JavaScript ES modules and Three.js from a CDN, serve it over HTTP instead of opening the HTML file directly.

Python:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## GitHub Pages

1. Create a public GitHub repository, e.g. `capital-ride-fleet-manager`.
2. Upload `index.html`, `styles.css`, `script.js`, and `assets/`.
3. In GitHub: Settings → Pages.
4. Set the source to the `main` branch and `/root`.
5. Save.
6. GitHub will publish the page.

## Notes

- The 3D vehicle is generated procedurally with Three.js; there are no copyrighted vehicle model files in this showcase.
- The site is static and does not expose the desktop application's database or credentials.
- Keep the actual Python desktop application source in the repository's project folders, not inside the public site's runtime JavaScript.

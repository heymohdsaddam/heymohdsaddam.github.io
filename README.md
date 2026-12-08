# Mohd Saddam | Crystal portfolio

A ground-up, static portfolio redesign with a pure black AMOLED base, teal crystal-glass components, responsive layout, project filters, accessible project dialogs, scroll-aware navigation and a downloadable CV.

## Preview
Open `index.html` in a modern browser. For local testing, open a terminal in this folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Deploy to GitHub Pages
1. Back up the existing repository or create a new branch.
2. Extract the ZIP. Copy `index.html`, `assets/` and `README.md` to the root of your GitHub Pages repository (not inside an extra subfolder).
3. Commit and push to your publishing branch, and confirm GitHub Pages is configured to publish from that branch's root.
4. Check the live site after deployment.

## Files
- `index.html`: page content, project details, skills, education and contact information.
- `assets/css/style.css`: design tokens, crystal-glass styling and responsive breakpoints.
- `assets/js/main.js`: menu, filters, dialogs, scroll tracking and copy-email interaction.
- `assets/img/`: optimized WebP images and original monogram favicon.
- `assets/Mohd_Saddam_CV.pdf`: original CV, unchanged.

No package manager, build step, external scripts or fonts are required. Content is static so it can be indexed and remains visible even if JavaScript is disabled. Interactive controls require JavaScript. Contact uses email and phone links rather than a backend form. External project links are retained from the original portfolio, except the portfolio's live link points to this site. CyGuard has a repository link only because the source did not supply a live demo.

The visual design and implementation are new; the uploaded reference informed the overall sections and emphasis on project and skill cards. Personal information and project claims come from the original site. Update the HTML to revise content. The dark-only theme is intentional.

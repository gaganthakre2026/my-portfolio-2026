# Personal Portfolio — Gagan Thakre

This is a lightweight, single-page portfolio scaffold built with HTML, CSS, and vanilla JavaScript.

Files added:

- `index.html` — single-page site with hardcoded contact details and editable project cards.
- `assets/css/styles.css` — responsive dark theme, grid layout, and animations.
- `assets/js/script.js` — smooth scrolling, mobile navigation, and reveal-on-scroll.

Profile image:
- Place your profile image file named exactly `profile-pic (8).png` in `assets/images/`.
- If you want to use a different filename, update the `src` in `index.html`.

Preview locally (quick):

If you have Python installed, run in PowerShell from the project folder:

```powershell
python -m http.server 8000; Start-Process 'http://localhost:8000'
```

Or using Node (if you have `http-server`):

```powershell
npx http-server -c-1 . -p 8000
```

How to edit projects:

- Open `index.html` and add additional `<article class="project-card">...</article>` blocks inside the `#projectsGrid` container. Each card contains Title, Description, Technologies, and links.

Next suggestions (optional):

- Add icons (SVG) for social links.
- Add unit tests or linting rules if integrating into a build system.
- Hook the contact form to a serverless endpoint or form service if you want messages delivered.

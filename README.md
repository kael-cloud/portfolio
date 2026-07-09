# Eliezer Pugahan — Futuristic 3D Portfolio

A frontend-only, HUD-inspired portfolio site built with HTML, CSS, JavaScript, Three.js, GSAP, and Lenis smooth scroll. No build step, no backend, no npm install required — open it and it runs.

---

## 1. Open the project in VS Code

1. Download and unzip this project.
2. Open the extracted `Portfolio` folder in VS Code (`File → Open Folder…`).

## 2. Run it locally with Live Server

1. Install the **Live Server** extension in VS Code (by Ritwick Dey), if you don't already have it.
2. Right-click `index.html` → **Open with Live Server**.
3. The site opens at `http://127.0.0.1:5500` (or similar) and hot-reloads on save.

You can also just double-click `index.html` to open it directly in a browser — everything works without a local server, except that some browsers restrict `file://` requests. Live Server (or any static server) is recommended.

## 3. Upload to GitHub

```bash
cd Portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## 4. Enable GitHub Pages

1. In your GitHub repo, go to **Settings → Pages**.
2. Under **Source**, choose the `main` branch and `/ (root)` folder.
3. Save. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/` within a minute or two.

No build step is required — GitHub Pages serves the static files directly.

---

## Where to edit things

### Personal info, projects, skills, experience, links, colors, loader text
Everything content-related lives in **`config.js`** at the project root. Open it and edit the plain JavaScript object — no HTML editing needed. It covers:

- `identity` — name, titles, location, email, hero image path
- `about` — bio paragraph and animated counters
- `skills` — name + proficiency level (0–100) for each skill hexagon
- `projects` — title, description, image paths, links, tags
- `experience` — the timeline entries
- `social` — footer icon links
- `loader` — the cinematic loading screen messages
- `theme.dark` / `theme.light` — the color palettes

### Replacing images
Drop your own files into these folders, **keeping the same filenames** referenced in `config.js` (or update the paths in `config.js` to match new filenames):

| Folder | Purpose |
|---|---|
| `assets/hero/hero-1.jpg` | Hero portrait shown in the floating metallic frame |
| `assets/projects/project-1.jpg` … `project-6.jpg` | Full-size project images |
| `assets/thumbnails/thumb-1.jpg` … `thumb-6.jpg` | Small "browser window" thumbnails on each project card |
| `assets/loader/loader-icon.png` | Icon shown on the loading screen (transparent PNG recommended) |
| `assets/icons/favicon.png` | Browser tab icon |

If an image fails to load, the site automatically shows a generated placeholder instead of a broken image icon, so nothing ever looks broken while you're still gathering assets.

### Project links
Each project in `config.js` has `liveUrl`, `githubUrl`, and `caseStudyUrl` — replace the `https://example.com` placeholders with your real links.

### Colors / theme
Edit `theme.dark` and `theme.light` in `config.js`. These are mirrored in `css/main.css` under `:root` and `html[data-theme="light"]` — if you want to change the palette permanently, update both places so the Three.js scene colors (in `js/three-scene.js`) and CSS stay in sync. The Three.js ambient colors and the light/dark toggle already read from the CSS variables via `data-theme`.

---

## Project structure

```
Portfolio/
├── assets/
│   ├── hero/hero-1.jpg
│   ├── projects/project-1.jpg … project-6.jpg
│   ├── thumbnails/thumb-1.jpg … thumb-6.jpg
│   ├── loader/loader-icon.png
│   ├── icons/favicon.png
│   └── models/            (empty — drop .glb/.gltf files here if you add 3D models)
├── css/
│   └── main.css
├── js/
│   ├── theme.js            theme toggle + Local Storage persistence
│   ├── loader.js            cinematic loading screen
│   ├── cursor.js            custom glowing cursor
│   ├── three-scene.js       ambient background + 3D project showcase
│   └── main.js              renders config.js content, animations, interactions
├── config.js                ← edit your content here
├── index.html
└── README.md
```

## Features included

- Cinematic loading screen with progress bar, percentage, and rotating status messages
- Fullscreen hero with a floating metallic frame that tilts toward the mouse
- Three.js ambient starfield background with fog and parallax
- Glass-capsule floating navigation with active-section highlighting
- Light / dark theme toggle (also bound to the **T** key), persisted in Local Storage
- Holographic "About" panel with animated counters
- Hexagonal skill grid with animated proficiency bars
- Project cards with tilt-on-hover, image zoom, and a miniature "browser window" thumbnail
- A 3D "project constellation" — an orbiting Three.js scene that responds to mouse movement
- Interactive glowing timeline for work experience
- A futuristic contact console (opens the visitor's email client — no backend required)
- Custom cursor with a magnetic hover ring
- Scroll progress bar, smooth scrolling via Lenis, scroll reveals via GSAP + IntersectionObserver
- Fully responsive, down to mobile, with a slide-in mobile menu
- Respects `prefers-reduced-motion`, visible keyboard focus states, and semantic/ARIA-friendly markup

## Notes

- All 3D/animation libraries (Three.js, GSAP, Lenis) load from public CDNs, so an internet connection is needed the first time a browser loads the page (results are then cached).
- The `assets/models/` folder is provided empty for you to add `.glb`/`.gltf` files later if you want to load real 3D models with `GLTFLoader` — the current showcase scene uses procedural geometry so no model is required out of the box.

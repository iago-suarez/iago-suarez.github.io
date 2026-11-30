# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install                         # Install dependencies
npm start                           # Development server (localhost:3000)
npm run build                       # Production build
npm test -- --watchAll=false         # Run tests
npm run deploy                      # Build and deploy to GitHub Pages
```

## Architecture

This is a **Create React App** personal portfolio/academic website deployed to GitHub Pages.

**Stack:** React 17, React Router v6, Tailwind 3 for the homepage, Bootstrap 4 for the existing project pages, and CSS variables for theming.

**Routing** (`src/App.js`):
- `/` → Home (main portfolio page)
- `/elsed` → ELSED project showcase with embedded WebAssembly demo
- `*` → 404 page

**Pages** (`src/pages/`):
- `Home.js` — Composes the homepage sections from `src/components/home/`
- `Elsed.js` — ELSED project page with an embedded demo loaded from `public/elsed_js/index.html` (WebAssembly)

**Homepage content:** `src/data/home.js` contains publications, projects, education, courses, advisees, talks, and awards. `src/data/profile.js` holds shared navigation and social links. Reuse `src/components/home/shared.js` for sections and resource/social links.

**Styling:** `tailwind.config.js` generates utilities scoped to `.home-page`. The homepage palette and Bootstrap compatibility reset live in `src/styles/home-theme.css`; custom layout and interaction styles are in `src/styles/home.css`. Keep general project-page styles in `src/index.css`.

**Hero media:** The final MP4 and poster are in `src/videos/hero.mp4` and `src/images/hero-poster.jpg`. Source photos and reproduction scripts are in `gaussian-morph/`. Generated models, environments, and intermediate renders are ignored.

**GitHub Pages SPA routing:** `public/404.html` redirects all 404s back to the SPA, and `public/index.html` contains a script to restore the URL. The `homepage` field in `package.json` is set to `https://iago-suarez.github.io`.

**Static assets** are organized under `src/images/`, `src/videos/`, and `src/documents/` (PDFs, slides, posters).

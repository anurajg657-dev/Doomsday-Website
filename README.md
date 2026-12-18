# DOOMSDAY — The Multiverse Is Falling

A cinematic fan-made web experience built with React 18, Vite, Tailwind CSS, and Three.js.

## Getting Started

**Prerequisites:** Node.js (v18+) and `npm`

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (by default `http://localhost:5173`).

### Other Scripts

- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Project Structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── assets/        # images.js + images/*.jpg
    ├── components/    # CoreCanvas, Footer, Lightbox, Loader, Nav
    ├── data/          # JSON content (site, doom, heroes, groups, universes, theories, media)
    ├── hooks/         # useHashRoute
    └── pages/         # Home, Doom, Heroes, Multiverse, Theories, Media, About
```

## Disclaimer

Unofficial fan project — not affiliated with Marvel Studios or Disney.

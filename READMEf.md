# DOOMSDAY — The Multiverse Is Falling (project folder)

Everything from the single-file site, split into reusable parts.

```
doomsday-site/
├── original/index.html     Your untouched uploaded file
├── data/                   JSON content (shared by all versions)
│   ├── site.json           nav, hero text, intel cards, trailer URL, disclaimer
│   ├── doom.json           Doctor Doom stat bars + info cards
│   ├── heroes.json         all hero profiles   ├── groups.json   team names + taglines
│   ├── universes.json      reality list (colour, 3D shape, status)
│   ├── theories.json       seed fan theories   └── media.json    gallery images + captions
├── assets/images/          the 7 embedded images, extracted from base64 to .jpg
├── vanilla/                HTML + CSS + JavaScript (+ Three.js from CDN)
│   ├── index.html  css/style.css  js/main.js   (main.js loads ../data/*.json)
├── tailwind/               Tailwind CSS setup
│   ├── tailwind.config.js  brand colours, fonts, glow shadows as Tailwind tokens
│   ├── src/input.css       @tailwind directives + the original styles
│   ├── dist/output.css     prebuilt, so index.html works immediately
│   └── index.html          (same markup, links dist/output.css)
└── react/                  Vite + React 18 + Tailwind + three
    └── src/ App.jsx, components/ (CoreCanvas, Nav, Loader, Footer, Lightbox),
             pages/ (Home, Doom, Heroes, Multiverse, Theories, Media, About),
             hooks/useHashRoute.js, data/*.json, assets/images.js
```

## Run it
- **vanilla / tailwind** — the pages fetch JSON, so serve the *root* folder (not file://):
  `npx serve .` then open `/vanilla/` or `/tailwind/`.
  Tailwind rebuild: `cd tailwind && npm i && npm run build:css`.
- **react** — `cd react && npm install && npm run dev` (production build: `npm run build`).

## Tailwind tokens
`void #050706 · doom #102319 · energy #20a653 · glow #36dc7c · silver #b8c9bd · line #183b27`
Fonts: `font-display` Orbitron, `font-body` Inter, `font-mono` Space Grotesk, `font-serif` Cinzel.
Note: the original look is kept as plain CSS in `input.css`; the config exposes the same tokens as
utilities (`bg-void`, `text-glow`, `font-display`, `shadow-glow`) for any new markup you add.

Unofficial fan project — not affiliated with Marvel Studios or Disney. Swap the artwork for licensed or original images before any public release.

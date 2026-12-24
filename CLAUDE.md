# Manas Upadhyay's portfolio

React 19, Vite 7 and Tailwind 4. Every page is written to finished HTML at build time, and React takes it over in the browser.
Live at https://manasxz.qzz.io, served by a Cloudflare Worker that builds the `main` branch: **a push to `main` is a release**.

## Commands

| | |
|---|---|
| `npm run dev` | the site at localhost:5173 |
| `npm run build` | poster, browser build, server build, then one HTML file per page (`scripts/prerender.mjs`) |
| `npm run cards` | card pictures in `public/cards/` at four widths, from each project's `tile` or `thumbnail` |
| `npm run share-images` | link-preview pictures in `public/og/` |
| `npm run map` | the code map (below) |

## Where things are

```
src/data/        the content. projects/<slug>.js is one project; archive.js places it on the wall
src/pages/       one file per kind of page, thin
src/features/    title-card, hero, about, archive, project, contact: each with everything only it uses
src/layout/      navigation, footer
public/models/   light copies of the Blender models for the 3D viewer (features/project/Model.jsx)
src/ui/          pieces used in more than one place (Lockup, FitLine, Dialog, Lightbox, videos, icons)
src/router/      small router: routes.js loads a page's code and data, router.jsx moves between pages
src/styles/      index.css: colours, type, spacing and motion in one place
scripts/         build steps and picture makers
room/ 24th-hour/ last-wind/   browser projects with their own package.json, built into public/ by scripts/build-*.mjs
```

`virtual:catalog` (vite.config.js) is a short list of every project for cards and links, so pages never load all the project files.

## Finding code

`npm run map` builds a Graphify map in `graphify-out/` (local, not committed). Then:

- `graphify query "how does a card open its project"` for the files behind a question
- `graphify explain "CaseStudy"` for what a piece connects to
- `graphify path "Archive" "Dialog"` for how two pieces are joined

Run the map again after moving or renaming files.

## Adding a project

1. Put its files in `public/projects/<slug>/` (WebP at 800, 1600 and 2400 wide; muted MP4 under 5 MB with a poster).
2. Add `src/data/projects/<slug>.js`, list it in `projects/index.js`, and place it in `archive.js`.
3. `npm run cards`, then `npm run share-images`.
4. Add the page to `public/sitemap.xml`. The build warns if you forget.
5. A new title works at once; `npm run dev` prints the line to add to `titleWidths.js` so it is sized in the first frame.

## Rules that keep it fast

- The first HTML has the whole page. Anything that needs the browser (time, screen size, storage) waits for an effect, or React rebuilds the page.
- WebGL effects load on their own, after the page is quiet, and stop off screen. Not on phones, except the title card, the portrait on /about, and the project models (`model` in a project's data), which a phone loads only when asked.
- Move things with `transform` and `opacity` in CSS. No scroll listeners: use `useInView` or scroll-driven CSS.
- Pictures below the fold are `loading="lazy"` with a fixed shape, so nothing jumps.
- Respect `prefers-reduced-motion`.

## Rules for the look

- The signature is one lockup: a quiet Instrument Serif italic line over a heavy uppercase Outfit name. Everything around it stays plain.
- Pictures are shown bright, with words under them rather than on top. Each project page takes its `accent` from its own picture.
- Buttons and the archive bar are pills; pictures keep square corners.
- Sentence case. No numbering, small capital labels or fade-ups on every section.
- Copy is short and true: no invented clients, awards or numbers.

## Branches

Work on a branch, test it, and get Manas's OK before merging to `main`. Never force-push `main`.

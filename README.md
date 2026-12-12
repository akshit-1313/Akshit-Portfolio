# Akshit Gupta · Salesforce Developer

Source of my personal site: **https://akshit-1313.github.io/Akshit-Portfolio/**

One static page built with [Astro](https://astro.build) on the
[taste-skill](https://github.com/Leonxlnx/taste-skill) design kit, styled to the Vercel-inspired
[`DESIGN.md`](DESIGN.md) from [awesome-design-md](https://github.com/voltagent/awesome-design-md): an ink and grey
palette and Geist. No client-side framework, no tracking.

## Edit the content

Everything shown lives in [`src/pages/index.astro`](src/pages/index.astro): the arrays at the top (services, steps,
experience) and the sections below them. The kit's CSS and scripts are plain files in `public/assets`; don't edit
them, override in the page's own `<style>` block instead.

- **Images:** `public/img`, each at 2× its frame, with a smaller `-700` (or `-480`) copy for phones in `srcset`.
- **CV:** overwrite `public/Akshit-Gupta-Salesforce-Developer-CV.pdf` with a file of the same name.
- **Design checks:** `PORTFOLIO_CHECK=1 npx astro build` builds `dist-check/` at the root, then
  `node .claude/skills/design-taste-frontend/scripts/gate.mjs dist-check/index.html --root dist-check`
  runs the kit's checks (layout at five widths, copy, contrast, tap sizes). Waivers and their reasons are in
  `.taste-skill/waivers.json` (not committed).

## Run locally

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev       # http://localhost:4321/Akshit-Portfolio/
npm run build     # type-check, then build into dist/
npm run preview   # serve the built site
```

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and
publishes `dist/` to the `gh-pages` branch that GitHub Pages serves.

## Structure

```
src/pages/          index (the whole site) and 404
public/assets/      the taste-skill kit: system.css, system.js, layout, motion, moments
public/img/         screenshots of the work and the headshot
public/             CV, favicons, share image, robots.txt
DESIGN.md           the design system the page follows
```

# Akshit Gupta · Salesforce Developer

Source of my personal site: **https://akshit-1313.github.io/Akshit-Portfolio/**

A single static page built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). No client-side framework, no tracking, light and dark themes.

## Edit the content

Everything shown on the site lives in [`src/data/site.ts`](src/data/site.ts): headline, project, experience, skills, credentials and links. To replace the CV, overwrite `public/Akshit-Gupta-Salesforce-Developer-CV.pdf` with a file of the same name.

## Run locally

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev       # http://localhost:4321/Akshit-Portfolio/
npm run build     # type-check, then build into dist/
npm run preview   # serve the built site
```

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to the `gh-pages` branch that GitHub Pages serves.

`npm run deploy` does the same from your machine.

## Structure

```
src/
  data/site.ts        all site content
  components/         one file per section (Hero, Project, Experience, ...)
  layouts/Base.astro  <head>: SEO, Open Graph, JSON-LD, theme
  styles/global.css   colour tokens (light and dark) and shared styles
  pages/              index and 404
public/               CV, favicons, Open Graph image, robots.txt
```

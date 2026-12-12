// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served by GitHub Pages at https://akshit-1313.github.io/Akshit-Portfolio/
export default defineConfig({
  site: 'https://akshit-1313.github.io',
  // PORTFOLIO_CHECK=1 builds to dist-check at the root, for the design checks that serve it locally.
  base: process.env.PORTFOLIO_CHECK ? '/' : '/Akshit-Portfolio',
  outDir: process.env.PORTFOLIO_CHECK ? './dist-check' : './dist',
  trailingSlash: 'ignore',
  integrations: [
    // One page: list only the home page URL (the canonical one, with its trailing slash).
    sitemap({ filter: (page) => page === 'https://akshit-1313.github.io/Akshit-Portfolio/' }),
  ],
});

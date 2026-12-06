// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Served by GitHub Pages at https://akshit-1313.github.io/Akshit-Portfolio/
export default defineConfig({
  site: 'https://akshit-1313.github.io',
  base: '/Akshit-Portfolio',
  trailingSlash: 'ignore',
  integrations: [
    // One page: list only the home page URL (the canonical one, with its trailing slash).
    sitemap({ filter: (page) => page === 'https://akshit-1313.github.io/Akshit-Portfolio/' }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

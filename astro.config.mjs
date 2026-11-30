import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sandani.builtx.dev',
  trailingSlash: 'never',
  integrations: [sitemap({ filter: (page) => !/\/404(\/|$)/.test(new URL(page).pathname) })],
  vite: { plugins: [tailwindcss()] },
});

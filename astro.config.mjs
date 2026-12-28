// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.js';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (url) => !['/colecao/', '/404/', '/404.html'].includes(new URL(url).pathname) }),
  ],
});

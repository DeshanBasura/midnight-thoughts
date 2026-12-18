// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// On GitHub Pages the deploy workflow sets SITE (e.g. https://you.github.io)
// and BASE_PATH (e.g. /your-repo, or empty for a user/org site).
const site = process.env.SITE || 'https://example.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'vesper' },
  },
  server: { port: 4747, host: '127.0.0.1' },
  devToolbar: { enabled: false },
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio estático: Vercel lo detecta y lo publica sin adaptador.
export default defineConfig({
  site: 'https://diagnostika.com.pe',
  integrations: [sitemap()],
});

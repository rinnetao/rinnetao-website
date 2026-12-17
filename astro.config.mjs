import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rinnetao.com',
  integrations: [tailwind(), mdx(), sitemap({
    // bito-fes-2027 は公開前（2026-12-19公開予定）。公開時にこの除外を外す。
    filter: (page) => !page.includes('aimura-cast-'),
  })],
});

import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rinnetao.com',
  integrations: [tailwind(), mdx(), sitemap({
    filter: (page) => !page.includes('aimura-cast-') && !page.includes('yaminabe-party-vol1'), // 闇鍋は12/5 18:00の告知後に外す
  })],
});

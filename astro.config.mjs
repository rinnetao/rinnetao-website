import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rinnetao.com',
  integrations: [tailwind(), mdx(), sitemap({
    // bito-fes-2027 は2027-01-03 18:00の告知まで除外（2026-12-18本人）。告知時に外す。
    // character はIP起用の路線を止めたため入口から外し、検索にも出さない（2026-12-21本人）。ページ自体は残す。
    filter: (page) => !page.includes('aimura-cast-') && !page.includes('bito-fes-2027') && !page.includes('/character'),
  })],
});

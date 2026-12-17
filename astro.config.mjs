import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LANGS, pageOf, pathFor, wikiPath } from './src/routes.mjs';

const site = 'https://mdib.technoir.cloud';

export default defineConfig({
  site,
  output: 'static',
  integrations: [sitemap({
    filter: (page) => !page.includes('/404'),
    // Slugs differ per language (/productos/ ↔ /en/products/), so the alternates come from src/routes.mjs.
    serialize(item) {
      const path = new URL(item.url).pathname;
      const at = pageOf(path);
      // Wiki entries keep the same slug in both languages.
      const slug = path.match(/^(?:\/en)?\/wiki\/([a-z0-9-]+)\/$/)?.[1];
      const url = (l) => new URL(at ? pathFor(l, at.page) : wikiPath(l, slug), site).href;
      if (at || slug) item.links = [...LANGS.map((l) => ({ lang: l, url: url(l) })), { lang: 'x-default', url: url('es') }];
      return item;
    },
  })],
  build: { format: 'directory' }
});

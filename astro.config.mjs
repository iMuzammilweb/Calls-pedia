import { defineConfig } from 'astro/config';
import site from './src/data/site.ts';

// The live domain comes from src/data/site.ts (used for canonical URLs, sitemap and schema).
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  server: { port: 4321 },
});

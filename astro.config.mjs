// @ts-check
import { defineConfig } from 'astro/config';

// Custom domain on GitHub Pages. yelinkim.com is the canonical URL (yelinkim.org redirects here).
// Because we serve from a custom domain, no `base` subpath is needed even on a project repo.
export default defineConfig({
  site: 'https://yelinkim.com',
  trailingSlash: 'ignore',
});

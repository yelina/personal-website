// @ts-check
import { defineConfig } from 'astro/config';

// When you pick a host, set `site` to your domain. yelinkim.org is the canonical URL.
// For GitHub Pages on a custom domain, `base` stays "/".
export default defineConfig({
  site: 'https://yelinkim.org',
  trailingSlash: 'ignore',
});

# yelinkim.org

Personal website for Yelin Kim — research (papers, talks, patents) and personal interests
(music, books, film). Built with [Astro](https://astro.build): static, near-zero JS, fast to
edit and deploy.

## Editing content (no markup needed)

All content lives in plain data files. Edit these and the site updates:

| What | File |
|------|------|
| Name, tagline, links, stats, summary | `src/data/profile.ts` |
| Publications, patents, talks, awards, experience, education | `src/data/research.ts` |
| Music / books / film | `src/data/personal.ts` |
| Full bio source of truth | `ABOUT_ME.md` (repo root) |

To add a publication, add an object to the right group's `items` array in
`src/data/research.ts`. Set `badge: 'CVPR Highlight'` for a label, `link: '...'` for a URL.

## Develop

```bash
npm install      # first time only
npm run dev      # local preview at http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Design

Editorial / academic-clean. Design tokens (colors, type scale, spacing) live in
`src/styles/global.css` under `:root` — change the palette or fonts in one place.

## Deploy (decide later)

The build output is a static `dist/` folder, so it works anywhere:

- **GitHub Pages** — push to GitHub, enable Pages, point `yelinkim.org` DNS at it. Add a
  `public/CNAME` file containing `yelinkim.org`.
- **Netlify / Vercel** — connect the repo; build command `npm run build`, output dir `dist`.

When you choose a host, confirm `site` in `astro.config.mjs` is `https://yelinkim.org`.

## Migrating from WordPress

This replaces the WordPress site. Keep the WordPress site live until DNS is switched to the
new host, then update the A/CNAME records for yelinkim.org and yelinkim.com.
# personal-website
# personal-website

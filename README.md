# Vaidehi Beauty Care website

Static [Astro](https://astro.build) site, deployed to Cloudflare as Workers static assets.

## Commands

| Command          | What it does                                              |
| ---------------- | --------------------------------------------------------- |
| `npm run dev`    | Local dev server                                          |
| `npm run check`  | Type-check `.astro` and `.ts` files                       |
| `npm run build`  | Build to `dist/` (images, fonts, sitemap, robots.txt)     |
| `npm run preview`| Build, then serve `dist/` with Wrangler as Cloudflare will |
| `npm run deploy` | Build and deploy with `wrangler deploy`                   |

## Where things live

- `src/pages/` has five pages: home, `services`, `bridal`, `about` (with the academy) and `contact`.
- `src/data/site.ts` holds the copy: contact details, studios, moments, reviews. `src/data/services.ts` is the full service menu. `pending` in `site.ts` lists facts still to confirm; anything left `null` stays hidden.
- `src/layouts/Page.astro` wraps every page in the shared utility bar, header, closing band, footer and floating call button. `src/layouts/Base.astro` has the head, SEO, JSON-LD and GTM.
- Animation uses [Motion](https://motion.dev) (`motion` package, vanilla API): the mobile menu sheet, the call chooser, the "What brings you in?" panel, the Bridal lightbox, and scroll reveals on elements marked `data-reveal` (`src/scripts/`). All of it is skipped under `prefers-reduced-motion`.
- `src/components/` holds the home page sections and the shared pieces, such as `CallChooser` (studio phones, plus WhatsApp to Deepa for bridal).
- Photos in `src/assets/photos/` are resized to AVIF/WebP at build time by `astro:assets`.
- Fonts (Bodoni Moda, Jost) are configured in `astro.config.mjs` and self-hosted at build time by the Astro Fonts API.
- `public/_redirects` sends retired Next.js URLs (`/gallery`, `/offers`) to their new homes; `public/_headers` sets caching.

// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.vaidehibeautycare.com',
  // Fully static: Cloudflare serves dist/ as Workers static assets (see wrangler.jsonc).
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap({ lastmod: new Date() })],
  image: {
    // Photos are optimized at build time with sharp; nothing is resized at request time.
    responsiveStyles: false,
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bodoni Moda',
      cssVariable: '--font-bodoni',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      // Keep the optical-size axis so large headlines get the high-contrast display cut.
      options: { experimental: { variableAxis: { opsz: [[6, 96]] } } },
    },
    {
      provider: fontProviders.google(),
      name: 'Jost',
      cssVariable: '--font-jost',
      weights: ['300 600'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});

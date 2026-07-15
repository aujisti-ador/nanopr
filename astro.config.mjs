// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical production origin. Update if the deploy target changes.
const SITE = 'https://nanoprocessor.net';

export default defineConfig({
  site: SITE,
  // Built-in i18n. English is the default and is served from the site root (no /en prefix).
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'bn'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          bn: 'bn',
        },
      },
    }),
  ],
  build: {
    // Inline small stylesheets to cut render-blocking requests for a faster LCP.
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  image: {
    // Allow local optimization pipeline (sharp) for responsive AVIF/WebP output.
    responsiveStyles: true,
  },
});

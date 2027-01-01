import { defineConfig, fontProviders } from 'astro/config';
// Astro's own Markdown processor: installed together with astro
import { satteri } from '@astrojs/markdown-satteri';

// The only place with the site's address. At launch: 'https://newlifedc.org' and '/'.
const SITE = 'https://newlifedc-web.github.io';
const BASE = '/website';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'ru', 'uk'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Downloaded at build time and served from our own site: visitors never contact Google
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Lora',
      cssVariable: '--font-lora',
      weights: [600, 700],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Segoe UI', 'system-ui', 'sans-serif'],
    },
  ],
  // Quotes and dashes stay exactly as the church wrote them
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  vite: {
    // Older phones included; Lightning CSS drops vendor prefixes without this
    build: { cssTarget: ['chrome100', 'safari15', 'firefox100'] },
  },
});

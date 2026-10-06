// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // Primary domain (decided 2026-10-06, reversing the 2026-08-19 plan for
  // shauna.dev): it matches Shauna's email and business cards. shauna.dev is a
  // Netlify domain alias that 301s here. Layout.astro and links.astro derive
  // every canonical, og:url and og:image from this value.
  site: 'https://shauna.digital',
  integrations: [mdx()],
});

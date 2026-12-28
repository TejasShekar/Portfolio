// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Canonical URLs and Open Graph tags in src/layouts/Shell.astro resolve against this.
  // Point it at a custom domain the day you attach one. Until then a wrong value here
  // tells search engines the canonical copy of every page lives somewhere you don't own.
  site: 'https://tejasshekar.vercel.app',
  devToolbar: { enabled: false },
});

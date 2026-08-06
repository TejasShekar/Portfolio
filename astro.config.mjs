// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  // Canonical URLs and Open Graph tags in src/layouts/Shell.astro resolve against this.
  // Point it at a custom domain the day you attach one — until then a wrong value here
  // tells search engines the canonical copy of every page lives somewhere you don't own.
  site: 'https://tejasshekar.vercel.app',

  // The dev toolbar sits exactly where the prototype variant switcher does.
  devToolbar: { enabled: false },

  // React is used by ONE component (PrototypeSwitcher) on /prototype/* only. When the A/B
  // test concludes and those routes go, this integration should go with them — that removes
  // the React runtime from the project entirely.
  integrations: [react()],
});

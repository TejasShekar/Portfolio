// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  // TODO: set to the real origin before going live — canonical URLs and Open Graph tags
  // in src/layouts/Shell.astro resolve against this.
  site: 'https://tejas.dev',

  // The dev toolbar sits exactly where the prototype variant switcher does.
  devToolbar: { enabled: false },

  // React is used by ONE component (PrototypeSwitcher) on /prototype/* only. When the A/B
  // test concludes and those routes go, this integration should go with them — that removes
  // the React runtime from the project entirely.
  integrations: [react()],
});

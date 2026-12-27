// Single source of truth for the two shipping designs plus the prototype-only ones.

/*
 * Remote Google Fonts stylesheets, kept only for prototype variants whose families are not
 * self-hosted. Archivo, Anton and Syne now live in `src/styles/fonts.css` and are served from
 * our own origin, so every variant built on them declares `null` here — a remote stylesheet
 * for those families would only re-declare faces we already have, and would put a
 * render-blocking third-party request back on the critical path.
 *
 * `a` and `b` are throwaway explorations. They keep the Google link rather than dragging six
 * more font files into the repo for pages that are `noindex` and scheduled for deletion.
 */
export const FONTS = {
  a: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Karla:wght@300..800&family=JetBrains+Mono:wght@400;500&display=swap',
  b: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap',
  c: null, // Anton + Syne — self-hosted
  d: null, // Archivo — self-hosted
  e: null, // Archivo + Anton — self-hosted
  f: null, // Anton + Syne — self-hosted
  h: null, // Anek Latin — self-hosted
} as const;

export type VariantKey = keyof typeof FONTS;

/*
 * Self-hosted files worth preloading, per variant.
 *
 * A @font-face is only discovered once the stylesheet declaring it has parsed, so without a
 * preload the font request starts a full round trip after the CSS lands. Listing them in the
 * document head lets the fetch begin immediately, in parallel with the CSS.
 *
 * Only faces that paint above the fold belong here — preloading is a priority boost, and
 * boosting everything boosts nothing. The latin-ext subsets are deliberately absent: they
 * cover characters that appear far down the page, if at all.
 */
export const PRELOAD_FONTS: Record<VariantKey, readonly string[]> = {
  a: [],
  b: [],
  c: ['/fonts/anton-latin.woff2'],
  d: ['/fonts/archivo-latin.woff2'],
  e: ['/fonts/archivo-latin.woff2', '/fonts/anton-latin.woff2'],
  f: ['/fonts/anton-latin.woff2', '/fonts/syne-latin.woff2'],
  h: ['/fonts/anek-latin.woff2'],
};

export const VARIANTS: { key: VariantKey; name: string; shipping: boolean }[] = [
  { key: 'a', name: 'Editorial Warmth', shipping: false },
  { key: 'b', name: 'Terminal Dark', shipping: false },
  { key: 'c', name: 'Brutalist Poster', shipping: false },
  { key: 'd', name: 'Motion Minimal', shipping: false },
  { key: 'e', name: 'Minimal + Punctuation', shipping: true },
  { key: 'f', name: 'Poster + Precision', shipping: true },
];

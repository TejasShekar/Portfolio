// Single source of truth for the two shipping designs plus the prototype-only ones.
// Keeps font URLs next to the variant they belong to so no page loads a stack it doesn't use.

export const FONTS = {
  a: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Karla:wght@300..800&family=JetBrains+Mono:wght@400;500&display=swap',
  b: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap',
  c: 'https://fonts.googleapis.com/css2?family=Anton&family=Syne:wght@400..800&display=swap',
  d: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap',
  e: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Anton&display=swap',
  f: 'https://fonts.googleapis.com/css2?family=Anton&family=Syne:wght@400..800&display=swap',
} as const;

export type VariantKey = keyof typeof FONTS;

export const VARIANTS: { key: VariantKey; name: string; shipping: boolean }[] = [
  { key: 'a', name: 'Editorial Warmth', shipping: false },
  { key: 'b', name: 'Terminal Dark', shipping: false },
  { key: 'c', name: 'Brutalist Poster', shipping: false },
  { key: 'd', name: 'Motion Minimal', shipping: false },
  { key: 'e', name: 'Minimal + Punctuation', shipping: true },
  { key: 'f', name: 'Poster + Precision', shipping: true },
];

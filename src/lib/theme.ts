// Switching between day and night by hand. `Shell.astro` applies the saved choice before the first paint and
// listens for the `theme` event; a choice that equals the system setting is forgotten, so the page follows it again.
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');

export const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches);

export function onTheme(run: () => void) {
  addEventListener('theme', run);
  system.addEventListener('change', run);
}

/** The new sky spreads from the point (x, y), which is the sun or the moon. */
export function flipTheme(x: number, y: number) {
  if (root.classList.contains('turning')) return;
  const next = isDark() ? 'light' : 'dark';
  const choice = (next === 'dark') === system.matches ? '' : next;
  try {
    if (choice) localStorage.setItem('theme', choice);
    else localStorage.removeItem('theme');
  } catch {} // storage is blocked: it still works on this page
  const change = () => void dispatchEvent(new CustomEvent('theme', { detail: choice }));

  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  const from = (bar: number) => root.style.setProperty('--sun', `${x}px ${y + bar}px`);
  from(0);
  root.classList.add('turning');
  const run = document.startViewTransition(change);
  // The picture of a view transition starts at the top of the screen, above a phone browser's address bar, while x and y start
  // below it. How far apart the two are shows on a thing that is in both: the theme button (`corner` in `World.astro`).
  run.ready.then(() => {
    const corner = document.querySelector('[data-flip]');
    const { transform } = getComputedStyle(root, '::view-transition-group(corner)');
    if (corner && transform.startsWith('matrix')) from(new DOMMatrix(transform).f - corner.getBoundingClientRect().top);
  }).catch(() => {});
  run.finished.catch(() => {}).then(() => root.classList.remove('turning'));
}

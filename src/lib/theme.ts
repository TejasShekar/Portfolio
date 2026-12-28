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
  root.style.setProperty('--sun', `${x}px ${y}px`);
  root.classList.add('turning');
  const run = document.startViewTransition(change);
  run.ready.catch(() => {});
  run.finished.catch(() => {}).then(() => root.classList.remove('turning'));
}

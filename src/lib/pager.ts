// Desktop paging for the home page: one wheel notch or trackpad flick moves one screen.
// Touch, keyboard and the scrollbar are left to CSS scroll snapping.

export type Wheel = { delta: number; time: number };

/** Tells a new gesture from the tail of the last one: trackpads keep sending events after a flick. */
export function gestures(settle = 700, quiet = 120) {
  let last: Wheel = { delta: 0, time: -Infinity };
  let busyUntil = -Infinity;
  return (now: Wheel): boolean => {
    const paused = now.time - last.time > quiet;
    const pushed = Math.abs(now.delta) > Math.abs(last.delta) * 1.6 || Math.sign(now.delta) !== Math.sign(last.delta);
    last = now;
    if (now.time < busyUntil || !(paused || pushed)) return false;
    busyUntil = now.time + settle;
    return true;
  };
}

export function pageByWheel(sections: HTMLElement[]) {
  const suits = matchMedia('(min-width: 1041px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
  const root = document.documentElement;
  const sync = () => root.classList.toggle('us-paged', suits.matches);
  suits.addEventListener('change', sync);
  sync();

  const isNew = gestures();
  let moving = 0;

  addEventListener('wheel', (e) => {
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!suits.matches || e.ctrlKey || sideways || (e.target as Element).closest('[data-terminal]')) return;

    const middle = innerHeight / 2;
    const at = sections.findIndex((s) => s.getBoundingClientRect().bottom > middle);
    const box = sections[at]?.getBoundingClientRect();
    if (!box) return;
    const down = e.deltaY > 0;

    // a section taller than the screen scrolls normally until its edge
    const more = down ? box.bottom > innerHeight + 4 : box.top < -4;
    if (more && e.timeStamp > moving) return;

    const target = sections[at + (down ? 1 : -1)];
    if (!target && e.timeStamp > moving) return;
    e.preventDefault();
    if (!isNew({ delta: e.deltaY, time: e.timeStamp }) || !target) return;
    moving = e.timeStamp + 700;

    const rect = target.getBoundingClientRect();
    // going up lands on the end of a tall section, where the reader left it
    const top = scrollY + (down ? rect.top : rect.bottom - innerHeight);
    scrollTo({ top, behavior: 'smooth' });
  }, { passive: false });
}

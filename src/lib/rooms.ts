// Shared wiring for the rooms on the home page. Each room is a short looping story: a list of steps
// that runs while the room is on screen. A room's copy travels in `data-copy`, so the client
// bundle never imports content.ts.
type Copy = Record<string, string>;
/** What to do, then how long to hold it (ms) before the next step. */
export type Step = [run: () => void, hold: number];

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key) => (Object.hasOwn(values, key) ? String(values[key]) : whole));

export type Note = { company: string; quote: string; full: string[]; from: string; relation: string; placeholder?: boolean };
/** A placeholder is only for laying out the page: a made-up recommendation must never be published. */
export const publishable = (notes: Note[], dev: boolean) => notes.filter((n) => dev || !n.placeholder);

export function playRoom(
  id: string,
  setup: (tools: { room: HTMLElement; copy: Copy; say: (text: string) => void }) => Step[],
) {
  const room = document.querySelector<HTMLElement>(`[data-room="${id}"]`);
  const status = room?.querySelector<HTMLElement>('[data-status]');
  const button = room?.querySelector<HTMLButtonElement>('[data-toggle]');
  if (!room || !status || !button) return;

  const steps = setup({ room, copy: JSON.parse(room.dataset.copy ?? '{}'), say: (text) => (status.textContent = text) });
  const { play = '', pause = '' } = button.dataset;
  // Reduced motion keeps the finished state on screen until the visitor presses play.
  let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let timer = 0;
  let next = 0;

  const tick = () => {
    const [run, hold] = steps[next];
    next = (next + 1) % steps.length;
    run();
    timer = window.setTimeout(tick, hold);
  };
  const update = () => {
    clearTimeout(timer);
    const playing = wanted && visible;
    room.classList.toggle('paused', !wanted);
    button.textContent = wanted ? pause : play;
    if (playing) timer = window.setTimeout(tick, 350);
  };

  button.addEventListener('click', () => {
    wanted = !wanted;
    update();
  });
  new IntersectionObserver(
    ([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      // leaving rewinds, so every visit starts the story from the beginning
      if (!visible && wanted) {
        steps[0][0]();
        next = 0;
      }
      update();
    },
    { threshold: 0.5 },
  ).observe(room.querySelector('svg')!);

  if (wanted) steps[0][0]();
  button.hidden = false;
  update();
}

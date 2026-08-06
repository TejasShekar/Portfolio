// Canvas contribution graph. Behaviour is shared; every variant passes its own palette.
//
// Hover smoothing: influence is NOT recomputed from scratch each frame. Each cell keeps a
// `current` value that eases toward its `target` every frame, so entering and leaving the
// canvas ramps in and out instead of snapping. Pointer position is eased too, which removes
// the jitter you get from raw pointermove coordinates.

type RGB = [number, number, number];

export type ContribCanvasOpts = {
  canvas: HTMLCanvasElement;
  grid: number[][];          // [column][row] -> level 0..4, or -1 for a padding slot
  base: RGB;                 // colour of a zero-contribution cell
  accent: RGB;               // colour of a level-4 cell
  emptyAlpha?: number;
  radius?: number;           // cursor influence radius in px
  ease?: number;             // 0..1 per frame; lower = slower, softer ramp
  reduced?: boolean;
};

const ROWS = 7;

export function initContribCanvas(o: ContribCanvasOpts) {
  const { canvas, grid, base, accent } = o;
  const emptyAlpha = o.emptyAlpha ?? 0.09;
  const radius = o.radius ?? 140;
  const ease = o.ease ?? 0.14;
  const ctx = canvas.getContext('2d');
  if (!ctx || !grid.length) return;

  const COLS = grid.length;
  // per-cell eased influence, flat for cache friendliness
  const influence = new Float32Array(COLS * ROWS);

  let cw = 0, ch = 0, cell = 0, gap = 0;
  let px = -9999, py = -9999;        // eased pointer
  let tx = -9999, ty = -9999;        // raw pointer target
  let inside = false;
  let progress = o.reduced ? 1 : 0;
  let started = !!o.reduced;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = rect.width;
    cell = Math.max(3, Math.floor((cw / COLS) * 0.78));
    gap = Math.max(1, cw / COLS - cell);
    ch = ROWS * (cell + gap);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.height = `${ch}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    tx = e.clientX - r.left;
    ty = e.clientY - r.top;
    // On first entry, jump the eased pointer to the real position rather than
    // sweeping it across the canvas from wherever it was left.
    if (!inside) { px = tx; py = ty; inside = true; }
  });
  canvas.addEventListener('pointerleave', () => { inside = false; });

  const draw = () => {
    ctx.clearRect(0, 0, cw, ch);
    const step = cell + gap;

    if (inside) {
      px += (tx - px) * 0.28;
      py += (ty - py) * 0.28;
    }

    for (let c = 0; c < COLS; c++) {
      const colP = Math.min(1, Math.max(0, progress * COLS * 1.5 - c));

      for (let r = 0; r < ROWS; r++) {
        const level = grid[c][r];
        const i = c * ROWS + r;

        // target influence: 0 whenever the pointer is away, so leaving eases out
        let target = 0;
        if (inside && level >= 0) {
          const cx = c * step + cell / 2;
          const cy = r * step + cell / 2;
          const d = Math.hypot(px - cx, py - cy);
          target = Math.max(0, 1 - d / radius);
          target *= target * (3 - 2 * target); // smoothstep — softer falloff at the edges
        }
        influence[i] += (target - influence[i]) * ease;

        if (level < 0 || colP <= 0) continue;
        const infl = influence[i];

        const cx = c * step + cell / 2;
        const cy = r * step + cell / 2;
        const size = cell * (0.62 + level * 0.095) * colP * (1 + infl * 0.85);
        const alpha = (level === 0 ? emptyAlpha : 0.25 + level * 0.19) * colP;
        const mix = Math.min(1, (level === 0 ? 0 : 0.35 + level * 0.16) + infl * 0.75);
        const col = base.map((v, k) => Math.round(v + (accent[k] - v) * mix));

        ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${Math.min(1, alpha + infl * 0.5)})`;
        ctx.fillRect(cx - size / 2, cy - size / 2, size, size);
      }
    }
    requestAnimationFrame(draw);
  };

  new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting || started) return;
    started = true;
    const t0 = performance.now();
    const grow = () => {
      progress = Math.min(1, (performance.now() - t0) / 1400);
      if (progress < 1) requestAnimationFrame(grow);
    };
    grow();
  }, { threshold: 0.2 }).observe(canvas);

  resize();
  window.addEventListener('resize', resize);
  draw();
}

/**
 * Blend-mode follower cursor.
 *
 * Deliberately NOT eased. An earlier version lerped toward the pointer at 0.18/frame, which
 * needs ~15 frames to converge and reads as drag. Writing the transform straight from the
 * pointermove event keeps it within a frame of the real cursor while preserving the
 * mix-blend-mode trick a native `cursor:` image can't do.
 */
export function initCursor(el: HTMLElement | null) {
  if (!el) return;
  if (!matchMedia('(pointer:fine)').matches) { el.style.display = 'none'; return; }

  el.style.willChange = 'transform';
  let raf = 0, x = 0, y = 0;

  const paint = () => { raf = 0; el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };

  addEventListener('pointermove', (e) => {
    // getCoalescedEvents gives every sample the OS captured between frames; the last one
    // is the most recent true position, which beats the throttled event on 120Hz pointers.
    const pts = (e as PointerEvent).getCoalescedEvents?.() ?? [];
    const last = pts.length ? pts[pts.length - 1] : e;
    x = last.clientX; y = last.clientY;
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });

  document.querySelectorAll('a, button, canvas').forEach((n) => {
    n.addEventListener('pointerenter', () => el.classList.add('big'));
    n.addEventListener('pointerleave', () => el.classList.remove('big'));
  });
}

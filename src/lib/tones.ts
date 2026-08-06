/**
 * Constraint-satisfying colour scatter for card grids.
 *
 * The problem is graph colouring: each card is a vertex, each "these two cards touch"
 * relationship is an edge, and we need an assignment where no edge joins two vertices of
 * the same colour. Greedy alone can paint itself into a corner, so this backtracks.
 *
 * The hard part is not the solver — it is knowing what "adjacent" means. In a CSS grid,
 * vertical adjacency is `i` and `i + columns`, so the answer depends on how many columns
 * are rendered, which depends on the viewport. A `repeat(auto-fit, minmax(300px, 1fr))`
 * track list therefore has NO fixed answer at build time. Caller must declare the exact
 * column counts its breakpoints can produce, and keep that list in sync with the CSS.
 */

/** Deterministic PRNG. A fixed seed keeps a build reproducible; bump it to reroll. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], rand: () => number): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

interface ScatterOptions {
  /** How many cards to colour. */
  count: number;
  /** Tone ids to choose from — these become the `c{n}` class suffix. */
  palette: readonly number[];
  /** Every column count the grid can render across its breakpoints. Mirror the CSS. */
  columns: readonly number[];
  /** Changing this reshuffles the poster; leaving it alone keeps builds identical. */
  seed: number;
}

/**
 * Returns one tone id per card such that no two orthogonally adjacent cards match, at any
 * of the declared column counts. Throws if the constraints are unsatisfiable — a build-time
 * failure is loud and cheap, whereas a silent fallback ships a grid with matching neighbours.
 */
export function scatterTones({ count, palette, columns, seed }: ScatterOptions): number[] {
  // Offset 1 is always forbidden: it is the horizontal neighbour in every multi-column
  // layout, and the vertical neighbour in a single-column one. Each declared column count
  // adds its own vertical offset. Forbidding offset 1 unconditionally also covers the
  // row-wrap case (`i` at the end of a row is not really beside `i + 1`) — conservative,
  // but a card that differs from a non-neighbour costs nothing.
  const offsets = [...new Set([1, ...columns])];

  // Pure randomness can legally return five cards of one tone. Capping each tone at its
  // even share keeps the spread deliberate — the constraint the eye actually reads.
  const cap = Math.ceil(count / palette.length);
  const used = new Map<number, number>();

  const rand = mulberry32(seed);
  const tones: number[] = new Array(count).fill(-1);

  const solve = (i: number): boolean => {
    if (i === count) return true;
    for (const tone of shuffled(palette, rand)) {
      if ((used.get(tone) ?? 0) >= cap) continue;
      if (offsets.some((o) => o <= i && tones[i - o] === tone)) continue;

      tones[i] = tone;
      used.set(tone, (used.get(tone) ?? 0) + 1);
      if (solve(i + 1)) return true;
      used.set(tone, used.get(tone)! - 1);
      tones[i] = -1;
    }
    return false;
  };

  if (!solve(0)) {
    throw new Error(
      `scatterTones: no valid colouring for ${count} cards with ${palette.length} tones ` +
        `at column counts [${columns.join(', ')}]. Add a tone or drop a breakpoint.`,
    );
  }
  return tones;
}

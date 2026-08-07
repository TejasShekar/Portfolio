import { describe, expect, it } from 'vitest';
import { scatterTones } from './tones';

/**
 * The property that matters is not "which colours" but "no two touching cards match, at every
 * column count the CSS can produce". So the test rebuilds the grid and checks adjacency
 * directly rather than asserting a golden array — a golden array would pass for the wrong
 * reasons and would have to be rewritten every time the seed changed.
 */
function adjacentPairs(tones: number[], columns: number) {
  const pairs: [number, number][] = [];
  for (let i = 0; i < tones.length; i++) {
    const r = Math.floor(i / columns);
    const c = i % columns;
    for (const j of [i + 1, i + columns]) {
      if (j >= tones.length) continue;
      const r2 = Math.floor(j / columns);
      const c2 = j % columns;
      const orthogonal = (r === r2 && Math.abs(c - c2) === 1) || (c === c2 && Math.abs(r - r2) === 1);
      if (orthogonal) pairs.push([i, j]);
    }
  }
  return pairs;
}

const PALETTE = [0, 1, 2, 3];
const COLUMNS = [1, 2, 4]; // must mirror CARD_COLUMNS / the .cards breakpoints in F

describe('scatterTones', () => {
  it('never puts the same tone in orthogonally adjacent cells, at any declared column count', () => {
    for (let seed = 1; seed <= 25; seed++) {
      const tones = scatterTones({ count: 7, palette: PALETTE, columns: COLUMNS, seed });
      for (const columns of COLUMNS) {
        for (const [a, b] of adjacentPairs(tones, columns)) {
          expect(tones[a], `seed ${seed}, ${columns} cols, cells ${a}~${b}`).not.toBe(tones[b]);
        }
      }
    }
  });

  it('spreads tones evenly rather than letting randomness clump them', () => {
    const tones = scatterTones({ count: 7, palette: PALETTE, columns: COLUMNS, seed: 4 });
    const counts = PALETTE.map((t) => tones.filter((x) => x === t).length);
    // 7 cards over 4 tones: nothing may exceed its even share, so 2/2/2/1 in some order
    expect(Math.max(...counts)).toBe(2);
    expect(counts.reduce((a, b) => a + b)).toBe(7);
  });

  it('is deterministic — the same seed must survive a rebuild', () => {
    const a = scatterTones({ count: 7, palette: PALETTE, columns: COLUMNS, seed: 4 });
    const b = scatterTones({ count: 7, palette: PALETTE, columns: COLUMNS, seed: 4 });
    expect(a).toEqual(b);
    // and different seeds must actually differ, or the seed is doing nothing
    expect(a).not.toEqual(scatterTones({ count: 7, palette: PALETTE, columns: COLUMNS, seed: 5 }));
  });

  it('assigns only tones from the palette', () => {
    const tones = scatterTones({ count: 7, palette: PALETTE, columns: COLUMNS, seed: 9 });
    expect(tones).toHaveLength(7);
    for (const t of tones) expect(PALETTE).toContain(t);
  });

  /*
   * The guard rail this whole module exists for. Four tones can satisfy at most three
   * forbidden offsets, so a third breakpoint makes the constraint unsatisfiable. It has to
   * fail the BUILD — a silent fallback would ship exactly the striped grid it replaced.
   */
  it('throws rather than degrading when the constraints cannot be met', () => {
    expect(() =>
      scatterTones({ count: 7, palette: PALETTE, columns: [1, 2, 3, 4], seed: 4 }),
    ).toThrow(/no valid colouring/i);
  });
});

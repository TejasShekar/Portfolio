// Build-time geometry for the street scene. Seeded, so every build draws the same street.

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Tree = {
  limbs: { d: string; w: number }[];
  blooms: { x: number; y: number; r: number; tone: number }[];
};

/** Tree in a 400×460 box, trunk base at (200, 460). Tones run 0 (shade) to 3 (sunlit). */
export function tree(seed: number): Tree {
  const rand = rng(seed);
  const limbs: Tree['limbs'] = [];
  const blooms: Tree['blooms'] = [];

  const grow = (x: number, y: number, angle: number, len: number, w: number, depth: number) => {
    const nx = x + Math.cos(angle) * len;
    const ny = y + Math.sin(angle) * len;
    const bend = (rand() - 0.5) * len * 0.35;
    const cx = (x + nx) / 2 - Math.sin(angle) * bend;
    const cy = (y + ny) / 2 + Math.cos(angle) * bend;
    limbs.push({ d: `M${x | 0} ${y | 0}Q${cx | 0} ${cy | 0} ${nx | 0} ${ny | 0}`, w: Math.round(w * 10) / 10 });
    if (depth <= 1) {
      for (let i = 0; i < (depth ? 5 : 9); i++) {
        const a = rand() * Math.PI * 2;
        const spread = rand() * 38;
        const r = 7 + rand() * 15;
        const dx = Math.cos(a) * spread;
        const dy = Math.sin(a) * spread * 0.75;
        const tone = Math.max(0, Math.min(3, Math.round(1.4 - dy / 16 - dx / 40 + (rand() - 0.5) * 1.4)));
        blooms.push({ x: (nx + dx) | 0, y: (ny + dy) | 0, r: r | 0, tone });
      }
    }
    if (depth === 0) return;
    const kids = depth > 3 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      const fan = (i / (kids - 1) - 0.5) * (depth > 3 ? 1.5 : 0.95);
      grow(nx, ny, angle + fan + (rand() - 0.5) * 0.3, len * (0.7 + rand() * 0.14), w * 0.62, depth - 1);
    }
  };
  grow(200, 460, -Math.PI / 2, 128, 17, 4);
  blooms.sort((a, b) => a.tone - b.tone);
  return { limbs, blooms };
}

/** Rooftops with water tanks, in a 1600×160 strip. */
export function skyline(seed: number): string {
  const rand = rng(seed);
  let d = '';
  for (let x = 0; x < 1600; ) {
    const w = (46 + rand() * 80) | 0;
    const h = (34 + rand() * 78) | 0;
    d += `M${x} 160V${160 - h}h${w}V160z`;
    if (rand() > 0.35) d += `M${x + ((w * 0.3) | 0)} ${160 - h}v-13h18v13z`;
    if (rand() > 0.7) d += `M${x + w - 9} ${160 - h}v-26h2v26z`;
    x += w + (rand() > 0.75 ? (rand() * 26) | 0 : 0);
  }
  return d;
}

/** Grass blades for a repeating tile, rooted at y = 26. */
export function grass(seed: number, width: number): string {
  const rand = rng(seed);
  let d = '';
  for (let x = 2; x < width - 4; x += 3 + rand() * 4) {
    const h = 7 + rand() * 17;
    const lean = (rand() - 0.5) * 9;
    d += `M${x | 0} 27l${lean.toFixed(1)} ${(-h).toFixed(1)}l${(3 - lean).toFixed(1)} ${h.toFixed(1)}z`;
  }
  return d;
}

/** Stones as percentage positions, so the scatter follows the section's size. */
export function stones(seed: number, count: number) {
  const rand = rng(seed);
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round(rand() * 100),
    y: Math.round(((i + rand()) / count) * 100),
    rx: (6 + rand() * 20) | 0,
    ry: (4 + rand() * 10) | 0,
    tilt: ((rand() - 0.5) * 40) | 0,
    light: rand() > 0.6,
  }));
}

// Build-time geometry for the big tree. The branches grow towards open space inside the crown
// (space colonisation), as real ones do, and carry thousands of short brush strokes as leaves.
// Seeded, so every build draws the same tree.

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Node = { x: number; y: number; up: number; kids: number[]; r: number };
type Ellipse = [cx: number, cy: number, rx: number, ry: number, points: number];

export type Tree = { bark: string; lit: string; /** strokes by tone, 0 = shade, 5 = full light; [fine, broad] */ leaves: [string, string][] };

/** The trunk goes on this far below its base. On a wide screen that is under the grass; on an upright one the crown hangs
 *  from the top and the ground is far down, so this is the part of the trunk that reaches it. */
const DEEP = 900;

/** Box 1000×1000, trunk base at (700, 1000). The crown runs over the edges on purpose. */
export function bigTree(seed: number): Tree {
  const rand = rng(seed);
  const spread = () => (rand() + rand() + rand()) / 1.5 - 1; // soft bell, -1 to 1

  // where the crown is: the main dome, a long arm to the left, and the far side
  const crown: Ellipse[] = [[700, 320, 350, 260, 270], [320, 220, 290, 110, 135], [1060, 390, 240, 220, 100], [500, 460, 150, 90, 40]];
  let goals = crown.flatMap(([cx, cy, rx, ry, n]) =>
    Array.from({ length: n }, () => {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand());
      return { x: cx + Math.cos(a) * d * rx, y: cy + Math.sin(a) * d * ry };
    }));

  // the trunk leans and bends before it forks
  const nodes: Node[] = [];
  const add = (x: number, y: number, up: number) => {
    nodes.push({ x, y, up, kids: [], r: 0 });
    if (up >= 0) nodes[up].kids.push(nodes.length - 1);
  };
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    add(700 + Math.sin(t * 3.4) * 34 - t * 18, 1004 - t * 290, i - 1);
  }

  const step = 13;
  for (let round = 0; round < 260 && goals.length; round++) {
    const pull = new Map<number, { x: number; y: number }>();
    goals = goals.filter((g) => {
      let best = -1;
      let near = 330;
      nodes.forEach((n, i) => {
        const d = Math.hypot(g.x - n.x, g.y - n.y);
        if (i > 18 && d < near) [near, best] = [d, i];
      });
      if (near < 24) return false;
      if (best >= 0) {
        const p = pull.get(best) ?? { x: 0, y: 0 };
        p.x += (g.x - nodes[best].x) / near;
        p.y += (g.y - nodes[best].y) / near;
        pull.set(best, p);
      }
      return true;
    });
    if (!pull.size) break;
    for (const [i, p] of pull) {
      if (nodes[i].kids.length > 2) continue;
      const wild = (rand() - 0.5) * 0.7;
      const a = Math.atan2(p.y, p.x) + wild;
      add(nodes[i].x + Math.cos(a) * step, nodes[i].y + Math.sin(a) * step, i);
    }
  }

  // a branch is as thick as the twigs it feeds; a lower exponent gives a heavier trunk
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i];
    n.r = n.kids.length ? n.kids.reduce((sum, k) => sum + nodes[k].r ** 1.78, 0) ** (1 / 1.78) : 1.5;
  }
  nodes.slice(0, 12).forEach((n, i) => (n.r *= 1 + (12 - i) ** 2 / 210)); // roots flare

  // follow the thickest child, so each branch is one long tapering shape
  let bark = '';
  let lit = '';
  const at = (n: number) => Math.round(n);
  const shape = (from: number, start: number) => {
    const line = from >= 0 ? [from] : [];
    for (let i = start; ; ) {
      line.push(i);
      const kids = [...nodes[i].kids].sort((a, b) => nodes[b].r - nodes[a].r);
      kids.slice(1).forEach((k) => shape(i, k));
      if (!kids.length) break;
      i = kids[0];
    }
    const kept = line.filter((_, i) => i % 2 === 0 || i === line.length - 1);
    if (kept.length < 2) return;
    const edge = (side: number, k = 1) => {
      const points = kept.map((id, i) => {
        const [a, b] = [nodes[kept[Math.max(0, i - 1)]], nodes[kept[Math.min(kept.length - 1, i + 1)]]];
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const r = (i === 0 && from >= 0 ? nodes[start].r : nodes[id].r) * side * k;
        return { x: nodes[id].x + ((b.y - a.y) / len) * r, y: nodes[id].y - ((b.x - a.x) / len) * r };
      });
      if (from >= 0) return points;
      // below its base the trunk still leans the same way, less and less, and ends upright
      const below = [1, 0.5, 0.17, 0.12, 0.08, 0.04].map((t) => ({ x: points[0].x - 26 * (1 - (1 - Math.min(1, t * 6)) ** 2) - side * k * 14 * t, y: points[0].y + t * DEEP }));
      return [...below, ...points];
    };
    const draw = (points: { x: number; y: number }[]) => {
      let [x, y] = [at(points[0].x), at(points[0].y)];
      let d = `M${x} ${y}l`;
      points.slice(1).forEach((p, i) => {
        const [nx, ny] = [at(p.x), at(p.y)];
        d += `${i && nx >= x ? ' ' : ''}${nx - x}${ny >= y ? ' ' : ''}${ny - y}`;
        [x, y] = [nx, ny];
      });
      return `${d}z`;
    };
    bark += draw([...edge(1), ...edge(-1).reverse()]);
    // the side facing the light, upper left
    const mid = nodes[kept[kept.length >> 1]];
    const first = nodes[kept[0]];
    if (nodes[start].r > 4) {
      const side = (mid.y - first.y) * -1 + (mid.x - first.x) * 1 > 0 ? 1 : -1;
      const cut = kept.findIndex((id) => nodes[id].r < 3);
      const end = cut < 0 ? kept.length : cut;
      if (end > 2) lit += draw([...edge(side, 0.92).slice(0, end), ...edge(side, 0.42).slice(0, end).reverse()]);
    }
  };
  shape(-1, 0);

  // leaves sit on the thin wood, in loose balls that are light on top and dark below
  const strokes: { x: number; y: number; tone: number; broad: boolean }[] = [];
  nodes.forEach((n, i) => {
    if (i < 27 || n.r > 4 || (n.kids.length && rand() < 0.62)) return;
    const size = 20 + rand() * 20;
    for (let k = 0; k < size * 0.95; k++) {
      const [dx, dy] = [spread() * size * 1.5, spread() * size * 1.15];
      const light = 2.7 - (dy / size) * 1.9 - (dx / size) * 0.9 - (n.y - 290) / 180 + spread() * 1.5;
      strokes.push({ x: n.x + dx, y: n.y + dy, tone: Math.max(0, Math.min(5, Math.round(light))), broad: rand() < 0.4 });
    }
  });
  const paint = (tone: number, broad: boolean) => {
    let [x, y] = [0, 0];
    return strokes.filter((s) => s.tone === tone && s.broad === broad).map((s) => {
      const [nx, ny] = [at(s.x), at(s.y)];
      const a = rand() * Math.PI;
      const len = 2 + rand() * 4;
      const [lx, ly] = [at(Math.cos(a) * len), at(Math.sin(a) * len)];
      const d = `m${nx - x} ${ny - y}l${lx} ${ly}`;
      [x, y] = [nx + lx, ny + ly];
      return d;
    }).join('').replace(/ -/g, '-').replace(/^m/, 'M');
  };
  return { bark, lit, leaves: Array.from({ length: 6 }, (_, t) => [paint(t, false), paint(t, true)]) };
}

/** Leaves on the grass, thicker under the crown. Box 1000×60. */
export function fallen(seed: number, count: number): string {
  const rand = rng(seed);
  return Array.from({ length: count }, () => {
    const x = 620 + ((rand() + rand() + rand()) / 1.5 - 1) * 520;
    return `M${x.toFixed(0)} ${(rand() ** 1.2 * 60).toFixed(1)}l${(1 + rand() * 3).toFixed(1)} ${(rand() - 0.5).toFixed(1)}`;
  }).join('');
}

/** Grass blades for a repeating tile, rooted at y = 40. */
export function grass(seed: number, width: number): string {
  const rand = rng(seed);
  let d = '';
  for (let x = 3; x < width - 6; x += 2 + rand() * 4) {
    const h = 9 + rand() ** 2 * 28;
    const lean = (rand() - 0.5) * 14;
    d += `M${x | 0} 41q${(lean * 0.2).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}q${(1.5 - lean * 0.5).toFixed(1)} ${(h * 0.4).toFixed(1)} ${(2.6 - lean).toFixed(1)} ${h.toFixed(1)}z`;
  }
  return d;
}

/** The rings of a cut log, a little uneven, as wood is. Box 200×200. */
export function rings(seed: number): string {
  const rand = rng(seed);
  const [a, b] = [rand() * 6, rand() * 6];
  let d = '';
  for (let r = 5; r < 97; r += 3 + rand() * 6.5) {
    const points = Array.from({ length: 48 }, (_, i) => {
      const t = (i / 48) * Math.PI * 2;
      const at = r * (1 + 0.05 * Math.sin(t * 2 + a) + 0.03 * Math.sin(t * 3 + b)) + (rand() - 0.5) * 0.8;
      return `${(100 + Math.cos(t) * at).toFixed(1)} ${(100 + Math.sin(t) * at).toFixed(1)}`;
    });
    d += `M${points.join('L')}z`;
  }
  return d;
}

// Contribution-graph maths. Shared by all variants because it's data, not design —
// every variant renders the result completely differently.

import raw from '../data/contributions.json';

export type Day = { date: string; count: number; level: number };

const CAPTURED_ON = raw.captured_on;

/** Every tracked day up to the capture date. Future days in the source are dropped. */
const days: Day[] = (raw.days as Day[]).filter((d) => d.date <= CAPTURED_ON);

export const capturedOn = CAPTURED_ON;
export const totals = raw.totals;
export const byYear = raw.by_year as Record<
  string,
  { contributions: number; active_days: number }
>;

export const years = Object.keys(byYear).sort();

const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Bucket days into GitHub-style columns: each column is one week, each row a
 * weekday (0 = Sunday). Leading/trailing slots are `null` so the grid stays square.
 */
export function weeks(from: string, to: string): (Day | null)[][] {
  const index = new Map(days.map((d) => [d.date, d]));

  const start = utc(from);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay()); // back to Sunday
  const end = utc(to);

  const cols: (Day | null)[][] = [];
  let col: (Day | null)[] = [];

  for (let cur = new Date(start); cur <= end; cur.setUTCDate(cur.getUTCDate() + 1)) {
    const key = iso(cur);
    col.push(key >= from && key <= to ? (index.get(key) ?? { date: key, count: 0, level: 0 }) : null);
    if (col.length === 7) {
      cols.push(col);
      col = [];
    }
  }
  if (col.length) {
    while (col.length < 7) col.push(null);
    cols.push(col);
  }
  return cols;
}

/** Month labels aligned to the week columns, for axis rendering. */
export function monthLabels(cols: (Day | null)[][]) {
  const out: { label: string; col: number }[] = [];
  let last = '';
  cols.forEach((week, i) => {
    const first = week.find(Boolean);
    if (!first) return;
    const m = utc(first.date).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
    if (m !== last) {
      out.push({ label: m, col: i });
      last = m;
    }
  });
  return out;
}

/** The rolling twelve months ending at capture. */
export function rollingYear() {
  const end = utc(CAPTURED_ON);
  const start = new Date(end);
  start.setUTCFullYear(start.getUTCFullYear() - 1);
  start.setUTCDate(start.getUTCDate() + 1);
  return weeks(iso(start), CAPTURED_ON);
}

/** Monthly totals — for variants that want a bar chart instead of a heatmap. */
export function monthlyTotals() {
  const buckets = new Map<string, number>();
  for (const d of days) {
    const key = d.date.slice(0, 7);
    buckets.set(key, (buckets.get(key) ?? 0) + d.count);
  }
  return [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }));
}

export const maxMonth = monthlyTotals().reduce((m, x) => Math.max(m, x.count), 0);

/** Weekday distribution — a genuinely interesting signal for an engineer's profile. */
export function weekdayProfile() {
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const sums = new Array(7).fill(0);
  for (const d of days) sums[utc(d.date).getUTCDay()] += d.count;
  const max = Math.max(...sums);
  return names.map((name, i) => ({ name, count: sums[i], pct: max ? sums[i] / max : 0 }));
}

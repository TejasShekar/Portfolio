/**
 * The command registry behind both the on-page terminal and `window.tejas`.
 * One vocabulary, two front-ends — so they can never drift apart.
 */
import { Trie } from './trie';

export type Tone = 'text' | 'dim' | 'accent' | 'error' | 'ok' | 'head';
export type Line = { text: string; tone?: Tone };

export type ShellData = {
  profile: {
    fullName: string;
    role: string;
    years: number;
    location: string;
    timezone: string;
    github: string;
    linkedin: string;
    handle: string;
  };
  projects: {
    id: string;
    index: string;
    title: string;
    kicker: string;
    summary: string;
    detail: string;
    org: string;
    period: string;
    stack: string[];
    metrics: { label: string; value: string }[];
  }[];
  experience: { company: string; title: string; period: string; note: string }[];
  stack: Record<string, string[]>;
  totals: {
    contributions: number;
    active_days: number;
    longest_streak: number;
    best_day: { date: string; count: number };
  };
  byYear: Record<string, { contributions: number; active_days: number }>;
  capturedOn: string;
  grid: number[][];
};

export type Command = {
  name: string;
  args?: string;
  desc: string;
  run: (args: string[], ctx: ShellData) => Line[];
};

const t = (text: string, tone?: Tone): Line => ({ text, tone });
const BLANK = t('');
const BLOCKS = [' ', '░', '▒', '▓', '█'];

/** Wrap prose to a column width without breaking words. */
function wrap(text: string, width = 76, indent = ''): Line[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > width) {
      lines.push(indent + cur.trim());
      cur = w;
    } else cur += ' ' + w;
  }
  if (cur.trim()) lines.push(indent + cur.trim());
  return lines.map((l) => t(l, 'dim'));
}

export const COMMANDS: Command[] = [
  {
    name: 'help',
    desc: 'list every command',
    run: () => [
      t('Available commands', 'head'),
      BLANK,
      ...COMMANDS.map((c) =>
        t(`  ${(c.name + (c.args ? ' ' + c.args : '')).padEnd(20)}${c.desc}`),
      ),
      BLANK,
      t('  Tab completes · ↑ ↓ walks history · Esc closes', 'dim'),
    ],
  },
  {
    name: 'whoami',
    desc: 'who I am, briefly',
    run: (_a, d) => [
      t(d.profile.fullName, 'head'),
      BLANK,
      t(`  role       ${d.profile.role}`),
      t(`  experience ${d.profile.years}+ years`),
      t(`  based      ${d.profile.location} (${d.profile.timezone})`),
      t(`  focus      micro-frontends · build systems · production ownership`),
      t(`  learning   Go, backend fundamentals`),
      BLANK,
      ...wrap(
        'Most of my work is the half of frontend nobody demos: the module boundaries, the build pipeline, the deploy path, and the pager.',
        76,
        '  ',
      ),
    ],
  },
  {
    name: 'ls',
    desc: 'list the highlights',
    run: (_a, d) => [
      t(`${d.projects.length} entries · all private repositories`, 'head'),
      BLANK,
      ...d.projects.map((p) =>
        t(`  ${p.index}  ${p.id.padEnd(11)} ${p.title}`),
      ),
      BLANK,
      t('  cat <name> for the full case', 'dim'),
    ],
  },
  {
    name: 'cat',
    args: '<name>',
    desc: 'read one highlight in full',
    run: (args, d) => {
      const key = (args[0] ?? '').toLowerCase();
      if (!key) return [t('usage: cat <name>   — try `ls` for names', 'error')];
      const p =
        d.projects.find((x) => x.id === key) ||
        d.projects.find((x) => x.index === key) ||
        d.projects.find((x) => x.title.toLowerCase().includes(key));
      if (!p) return [t(`cat: ${key}: no such entry — try \`ls\``, 'error')];
      return [
        t(p.title, 'head'),
        t(`  ${p.kicker} · ${p.org} · ${p.period}`, 'dim'),
        BLANK,
        ...wrap(p.summary, 76, '  ').map((l) => ({ ...l, tone: 'text' as Tone })),
        BLANK,
        ...wrap(p.detail, 76, '  '),
        BLANK,
        ...p.metrics.map((m) => t(`  ${m.value.padEnd(16)} ${m.label}`, 'accent')),
        BLANK,
        t(`  stack: ${p.stack.join(' · ')}`, 'dim'),
      ];
    },
  },
  {
    name: 'experience',
    desc: 'where I have worked',
    run: (_a, d) => [
      t('Experience', 'head'),
      BLANK,
      ...d.experience.flatMap((r) => [
        t(`  ${r.company} — ${r.title}`),
        t(`  ${r.period}`, 'dim'),
        ...wrap(r.note, 74, '    '),
        BLANK,
      ]),
    ],
  },
  {
    name: 'stack',
    desc: 'tools, grouped',
    run: (_a, d) => [
      t('Stack', 'head'),
      BLANK,
      ...Object.entries(d.stack).flatMap(([g, items]) => [
        t(`  ${g}`, 'accent'),
        t(`    ${items.join(' · ')}`, 'dim'),
      ]),
    ],
  },
  {
    name: 'stats',
    desc: 'contribution numbers',
    run: (_a, d) => {
      const max = Math.max(...Object.values(d.byYear).map((v) => v.contributions));
      return [
        t('Contributions', 'head'),
        BLANK,
        ...Object.entries(d.byYear).map(([y, v]) =>
          t(
            `  ${y}  ${String(v.contributions).padStart(5)}  ${String(v.active_days).padStart(3)}d  ${'█'.repeat(Math.round((v.contributions / max) * 24))}`,
          ),
        ),
        BLANK,
        t(
          `  total ${d.totals.contributions} · streak ${d.totals.longest_streak} · peak ${d.totals.best_day.count} (${d.totals.best_day.date})`,
          'accent',
        ),
        t(`  snapshot ${d.capturedOn} — stored locally, never fetched at runtime`, 'dim'),
      ];
    },
  },
  {
    name: 'graph',
    desc: 'the contribution graph, in here',
    run: (_a, d) => {
      const cols = d.grid.slice(-52);
      const rows: Line[] = [];
      for (let r = 0; r < 7; r++) {
        let line = '  ';
        for (let c = 0; c < cols.length; c++) {
          const lv = cols[c][r];
          line += lv < 0 ? ' ' : BLOCKS[lv];
        }
        rows.push(t(line, 'accent'));
      }
      return [
        t(`Last ${cols.length} weeks · captured ${d.capturedOn}`, 'head'),
        BLANK,
        ...rows,
        BLANK,
        t(`  ${BLOCKS.join(' ')}   less → more`, 'dim'),
      ];
    },
  },
  {
    name: 'contact',
    desc: 'how to reach me',
    run: (_a, d) => [
      t('Open to frontend roles', 'head'),
      BLANK,
      t(`  github    ${d.profile.github.replace('https://', '')}`, 'accent'),
      t(`  linkedin  ${d.profile.linkedin.replace('https://', '')}`),
      BLANK,
      t('  `open github` · `open linkedin`', 'dim'),
    ],
  },
  {
    name: 'open',
    args: '<target>',
    desc: 'open a link in a new tab',
    run: (args, d) => {
      const target = (args[0] ?? '').toLowerCase();
      /*
        A Map, not an object literal. `{github, linkedin}[target]` also resolves everything on
        Object.prototype, so `open constructor` and `open __proto__` both passed the truthiness
        guard and reached window.open() with a function and an object — `open toString` only
        failed by luck, because toLowerCase() mangles the name. Map has no prototype chain to
        walk, so unknown targets are unknown. Same reason `registry` above is a Map.
      */
      const targets = new Map([
        ['github', d.profile.github],
        ['linkedin', d.profile.linkedin],
      ]);
      const url = targets.get(target);
      if (!url) {
        return [t(`open: unknown target '${target || '∅'}' — github | linkedin`, 'error')];
      }
      if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener');
      return [t(`opening ${target}…`, 'ok')];
    },
  },
  {
    name: 'sudo',
    desc: 'nice try',
    run: (_a, d) => [
      t(`${d.profile.handle} is not in the sudoers file.`, 'error'),
      t('This incident has been reported.', 'error'),
    ],
  },
  {
    name: 'clear',
    desc: 'clear the screen',
    run: () => [],
  },
  {
    name: 'exit',
    desc: 'close the terminal',
    run: () => [t('bye.', 'dim')],
  },
];

/** Quote-aware tokeniser, so `cat "design system"` survives. */
export function tokenize(input: string): string[] {
  const out: string[] = [];
  let cur = '';
  let quote: '"' | "'" | null = null;
  for (const ch of input.trim()) {
    if (quote) {
      if (ch === quote) quote = null;
      else cur += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ' ') {
      if (cur) out.push(cur);
      cur = '';
    } else cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

export function createShell(data: ShellData) {
  const registry = new Map(COMMANDS.map((c) => [c.name, c]));

  // command names + `cat` targets, so Tab completes arguments too
  const trie = new Trie();
  COMMANDS.forEach((c) => trie.insert(c.name));
  const argTrie = new Trie();
  data.projects.forEach((p) => argTrie.insert(p.id));
  ['github', 'linkedin'].forEach((x) => argTrie.insert(x));

  const run = (input: string): { lines: Line[]; clear?: boolean; exit?: boolean } => {
    const [name, ...args] = tokenize(input);
    if (!name) return { lines: [] };
    const cmd = registry.get(name.toLowerCase());
    if (!cmd) {
      const near = trie.complete(name.toLowerCase().slice(0, 2));
      return {
        lines: [
          t(`command not found: ${name}`, 'error'),
          ...(near.length ? [t(`did you mean: ${near.join(', ')}?`, 'dim')] : [t('try `help`', 'dim')]),
        ],
      };
    }
    if (cmd.name === 'clear') return { lines: [], clear: true };
    if (cmd.name === 'exit') return { lines: cmd.run(args, data), exit: true };
    return { lines: cmd.run(args, data) };
  };

  /**
   * Bash-style Tab. Completes the command when the cursor is on the first word, otherwise
   * completes the argument. Returns the text to put in the input plus anything to print.
   */
  const complete = (input: string): { value: string; lines: Line[] } => {
    const trailingSpace = /\s$/.test(input);
    const parts = tokenize(input);
    const completingArg = parts.length > 1 || (parts.length === 1 && trailingSpace);
    const target = completingArg ? argTrie : trie;
    const word = completingArg ? (trailingSpace ? '' : parts[parts.length - 1]) : (parts[0] ?? '');

    const matches = target.complete(word);
    if (matches.length === 0) return { value: input, lines: [] };

    const filled = matches.length === 1 ? matches[0] : target.longestCommonPrefix(word);
    const head = completingArg ? parts.slice(0, trailingSpace ? parts.length : -1) : [];
    const value = [...head, filled].join(' ') + (matches.length === 1 ? ' ' : '');

    return {
      value,
      // one match → just fill it; several → fill to the shared prefix and show the options
      lines: matches.length > 1 ? [t(matches.join('   '), 'dim')] : [],
    };
  };

  return { run, complete, commands: COMMANDS, trie };
}

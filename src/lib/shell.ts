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
  /** Text columns the renderer has. Lines are wrapped here, so a narrow screen must say so. */
  cols?: number;
};

export type Command = {
  name: string;
  args?: string;
  desc: string;
  /** What Tab offers for the argument. A command without this takes none, so Tab offers nothing. */
  options?: (ctx: ShellData) => string[];
  run: (args: string[], ctx: ShellData) => Line[];
};

const t = (text: string, tone?: Tone): Line => ({ text, tone });
const BLANK = t('');
const BLOCKS = [' ', '░', '▒', '▓', '█'];

const columns = (d: ShellData) => Math.max(24, Math.min(d.cols ?? 78, 78));

/** Wrap prose to the renderer's width without breaking words. */
function wrap(d: ShellData, text: string, indent = '', tone: Tone = 'dim'): Line[] {
  const width = columns(d) - indent.length;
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
  return lines.map((l) => t(l, tone));
}

/** A label and its text side by side. Text that does not fit continues under itself. */
function row(d: ShellData, label: string, text: string, pad: number): Line[] {
  const [first, ...rest] = wrap(d, text, ' '.repeat(pad + 2), 'text');
  return [t(`  ${label.padEnd(pad)}${first.text.trimStart()}`), ...rest];
}

export const COMMANDS: Command[] = [
  {
    name: 'help',
    desc: 'list every command',
    run: (_a, d) => [
      t('Available commands', 'head'),
      BLANK,
      ...COMMANDS.flatMap((c) => row(d, c.name + (c.args ? ' ' + c.args : ''), c.desc, 15)),
      BLANK,
      t('  Tab completes · ↑ ↓ history · Esc closes', 'dim'),
    ],
  },
  {
    name: 'whoami',
    desc: 'who I am, briefly',
    run: (_a, d) => [
      t(d.profile.fullName, 'head'),
      BLANK,
      ...row(d, 'role', d.profile.role, 12),
      ...row(d, 'experience', `${d.profile.years}+ years`, 12),
      ...row(d, 'based', `${d.profile.location} (${d.profile.timezone})`, 12),
      ...row(d, 'focus', 'micro-frontends · build systems · production ownership', 12),
      ...row(d, 'learning', 'Go, backend fundamentals', 12),
      BLANK,
      ...wrap(
        d,
        'Most of my work sits under the interface: the module boundaries, the build pipeline, the deploy path, and the pager.',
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
      ...d.projects.flatMap((p) => row(d, `${p.index}  ${p.id}`, p.title, 15)),
      BLANK,
      t('  cat <name> for the full case', 'dim'),
    ],
  },
  {
    name: 'cat',
    args: '<name>',
    desc: 'read one highlight in full',
    options: (d) => d.projects.map((p) => p.id),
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
        ...wrap(d, p.summary, '  ', 'text'),
        BLANK,
        ...wrap(d, p.detail, '  '),
        BLANK,
        ...p.metrics.map((m) => t(`  ${m.value.padEnd(16)} ${m.label}`, 'accent')),
        BLANK,
        ...wrap(d, `stack: ${p.stack.join(' · ')}`, '  '),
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
        ...wrap(d, r.note, '    '),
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
        ...wrap(d, items.join(' · '), '    '),
      ]),
    ],
  },
  {
    name: 'stats',
    desc: 'contribution numbers',
    run: (_a, d) => {
      const bar = Math.min(24, columns(d) - 22);
      const max = Math.max(...Object.values(d.byYear).map((v) => v.contributions));
      return [
        t('Contributions', 'head'),
        BLANK,
        ...Object.entries(d.byYear).map(([y, v]) =>
          t(
            `  ${y}  ${String(v.contributions).padStart(5)}  ${String(v.active_days).padStart(3)}d  ${'█'.repeat(Math.round((v.contributions / max) * bar))}`,
          ),
        ),
        BLANK,
        ...wrap(
          d,
          `total ${d.totals.contributions} · streak ${d.totals.longest_streak} · peak ${d.totals.best_day.count} (${d.totals.best_day.date})`,
          '  ',
          'accent',
        ),
        ...wrap(d, `snapshot ${d.capturedOn} — stored locally, never fetched at runtime`, '  '),
      ];
    },
  },
  {
    name: 'graph',
    desc: 'the contribution graph, in here',
    run: (_a, d) => {
      const cols = d.grid.slice(-Math.min(52, columns(d) - 2));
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
    options: () => ['github', 'linkedin'],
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

  const trie = new Trie();
  COMMANDS.forEach((c) => trie.insert(c.name));
  // One set of arguments per command. A single shared set made `help <Tab>` offer project names.
  const argTries = new Map(
    COMMANDS.filter((c) => c.options).map((c) => {
      const words = new Trie();
      c.options!(data).forEach((w) => words.insert(w));
      return [c.name, words];
    }),
  );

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
    const nothing = { value: input, lines: [] };
    // everything before the last word is kept exactly as typed
    const [, before, word] = input.match(/^(.*?)(\S*)$/s)!;
    const typed = tokenize(before);
    if (typed.length > 1) return nothing; // every command takes one argument at most
    const words = typed.length ? argTries.get(typed[0].toLowerCase()) : trie;
    const prefix = word.toLowerCase();
    const matches = words?.complete(prefix) ?? [];
    if (!words || matches.length === 0) return nothing;

    // one match: fill it. Several: fill the shared prefix and show the options
    if (matches.length === 1) return { value: `${before}${matches[0]} `, lines: [] };
    return { value: before + words.longestCommonPrefix(prefix), lines: [t(matches.join('   '), 'dim')] };
  };

  return { run, complete, commands: COMMANDS, trie };
}

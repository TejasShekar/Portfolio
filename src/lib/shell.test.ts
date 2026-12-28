import { describe, expect, it } from 'vitest';
import { COMMANDS, createShell, tokenize, type ShellData } from './shell';
import { profile, projects, experience, stack } from '../data/content';
import { totals, byYear, capturedOn, rollingYear } from './contrib';

const data: ShellData = {
  profile,
  projects,
  experience,
  stack,
  totals,
  byYear,
  capturedOn,
  grid: rollingYear().map((w) => w.map((d) => (d ? d.level : -1))),
};

const shell = createShell(data);
const textOf = (input: string) => shell.run(input).lines.map((l) => l.text).join('\n');

describe('command registry', () => {
  /*
   * The registry is the single source of truth for both the on-page terminal and the console
   * egg. A command that throws or returns nothing would surface as an empty box in one and a
   * blank console in the other, with no error anywhere — so every command gets exercised.
   */
  it('every registered command runs and produces output', () => {
    for (const cmd of COMMANDS) {
      const args = cmd.args ? ` ${cmd.name === 'open' ? 'github' : projects[0].id}` : '';
      const res = shell.run(cmd.name + args);
      expect(res, cmd.name).toBeDefined();
      // `clear` legitimately returns no lines; everything else must say something
      if (!res.clear) expect(res.lines.length, `${cmd.name} produced no output`).toBeGreaterThan(0);
    }
  });

  it('never leaks undefined into rendered output', () => {
    for (const cmd of COMMANDS) {
      const out = textOf(cmd.name);
      expect(out, cmd.name).not.toMatch(/undefined|NaN|\[object Object\]/);
    }
  });

  it('reports unknown commands instead of throwing', () => {
    const res = shell.run('definitely-not-a-command');
    expect(res.lines[0].tone).toBe('error');
  });
});

describe('contact surface', () => {
  // The email address was removed deliberately; this is the regression guard for it.
  it('exposes no email address anywhere in the registry output', () => {
    for (const cmd of COMMANDS) {
      expect(textOf(cmd.name), cmd.name).not.toMatch(/@[\w.-]+\.\w+|mailto:/i);
    }
  });

  it('`open` accepts github and linkedin, and rejects email', () => {
    expect(shell.run('open github').lines[0].tone).toBe('ok');
    expect(shell.run('open linkedin').lines[0].tone).toBe('ok');
    expect(shell.run('open email').lines[0].tone).toBe('error');
  });
});

describe('lookups must not reach the prototype chain', () => {
  /*
   * `open` used an object literal, so `map[target]` also resolved everything on
   * Object.prototype: `open constructor` and `open __proto__` passed the truthiness guard
   * and called window.open() with a function and an object. `open toString` failed only by
   * luck, because toLowerCase() mangles the name. Harmless here — anyone who can call this
   * already has script execution — but it is the exact shape that becomes a real hole when
   * the same pattern indexes routes, permissions or config on a server.
   */
  const inherited = ['constructor', '__proto__', 'toString', 'valueOf', 'hasOwnProperty', 'prototype'];

  it('`open` rejects inherited property names', () => {
    for (const name of inherited) {
      const res = shell.run(`open ${name}`);
      expect(res.lines[0].tone, `open ${name}`).toBe('error');
    }
  });

  it('`open` never calls window.open for an inherited name', () => {
    const calls: unknown[] = [];
    const g = globalThis as { window?: unknown };
    const prior = g.window;
    g.window = { open: (u: unknown) => calls.push(u) };
    try {
      for (const name of inherited) shell.run(`open ${name}`);
    } finally {
      if (prior === undefined) delete g.window;
      else g.window = prior;
    }
    expect(calls).toEqual([]);
  });

  it('unknown commands do not resolve through the registry prototype', () => {
    for (const name of inherited) {
      expect(shell.run(name).lines[0].tone, name).toBe('error');
    }
  });
});

describe('console format-string safety', () => {
  /*
   * Several commands echo their argument back, and the console egg renders lines through
   * console.log. Building the format string by concatenation (`'%c' + text`) handed the
   * caller live specifiers — `cat %cFAKE` could restyle console output or fake a message.
   * consoleEgg now passes text as a %s substitution, which is never re-scanned. This test
   * guards the other half: that the registry keeps echoing input verbatim, so the fix has
   * to stay on the rendering side rather than being papered over by sanitising here.
   */
  it('echoes argument text verbatim, leaving escaping to the renderer', () => {
    expect(textOf('cat %cFAKE')).toContain('%cfake');
    expect(textOf('open %s%s')).toContain('%s%s');
  });
});

describe('tokenize', () => {
  it('splits on whitespace and drops empties', () => {
    expect(tokenize('  cat   project-01  ')).toEqual(['cat', 'project-01']);
    expect(tokenize('')).toEqual([]);
  });
});

describe('narrow screens', () => {
  it('keeps every line inside the columns it was given', () => {
    const narrow = createShell({ ...data, cols: 44 });
    for (const line of ['help', 'whoami', 'ls', 'experience', 'stack', 'stats', 'graph', 'contact', ...projects.map((p) => `cat ${p.id}`)]) {
      for (const l of narrow.run(line).lines.slice(1)) expect(l.text.length, `${line}: ${l.text}`).toBeLessThanOrEqual(44);
    }
  });
});

describe('tab completion', () => {
  it('completes a unique prefix and appends a space', () => {
    expect(shell.complete('who').value).toBe('whoami ');
  });

  it('fills to the shared prefix and lists candidates when ambiguous', () => {
    const { value, lines } = shell.complete('c');
    expect('contact'.startsWith(value.trim())).toBe(true);
    expect(lines.length).toBeGreaterThan(0);
  });

  it('offers nothing after a command that takes no argument', () => {
    for (const cmd of COMMANDS.filter((c) => !c.args)) {
      expect(shell.complete(`${cmd.name} `), cmd.name).toEqual({ value: `${cmd.name} `, lines: [] });
    }
  });

  it('offers each command only its own arguments', () => {
    expect(shell.complete('open ').lines[0].text.split(/\s+/)).toEqual(['github', 'linkedin']);
    expect(shell.complete('cat ').lines[0].text).not.toContain('github');
    expect(shell.complete('cat mf').value).toBe('cat mfe ');
    expect(shell.complete('cat mfe ').lines).toEqual([]);
  });

  it('only offers arguments that work', () => {
    for (const cmd of COMMANDS.filter((c) => c.args)) {
      expect(cmd.options, cmd.name).toBeDefined();
      for (const arg of cmd.options!(data)) expect(shell.run(`${cmd.name} ${arg}`).lines[0].tone, arg).not.toBe('error');
    }
  });

  it('leaves an unmatched prefix alone rather than clearing it', () => {
    expect(shell.complete('zzz').value).toContain('zzz');
  });
});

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

describe('tokenize', () => {
  it('splits on whitespace and drops empties', () => {
    expect(tokenize('  cat   project-01  ')).toEqual(['cat', 'project-01']);
    expect(tokenize('')).toEqual([]);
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

  it('leaves an unmatched prefix alone rather than clearing it', () => {
    expect(shell.complete('zzz').value).toContain('zzz');
  });
});

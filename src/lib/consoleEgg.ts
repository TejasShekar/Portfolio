// Devtools easter egg.
//
// This is a *front-end*, not a second implementation: every command comes from the same
// registry the on-page terminal uses (src/lib/shell.ts), so `tejas.help()` and the terminal's
// `help` can never disagree. The only thing that differs is rendering — the terminal writes
// DOM nodes, this writes `%c`-styled console lines.
//
// Banner is ANSI Shadow (patorjk.com/software/taag). Chosen over the TheDraw fonts because
// those encode colour as ANSI escape sequences, which browser consoles don't interpret —
// they'd print as literal garbage. Block + box-drawing glyphs render anywhere.
//
// Stacked onto two lines rather than one. A single 91-column row is wider than most docked
// devtools panels, and the console soft-wraps mid-glyph rather than scrolling, which shears
// the letterforms apart. 48 columns fits anything.

import { COMMANDS, createShell, type Line, type ShellData, type Tone } from './shell';

const BANNER = String.raw`
████████╗███████╗     ██╗ █████╗ ███████╗
╚══██╔══╝██╔════╝     ██║██╔══██╗██╔════╝
   ██║   █████╗       ██║███████║███████╗
   ██║   ██╔══╝  ██   ██║██╔══██║╚════██║
   ██║   ███████╗╚█████╔╝██║  ██║███████║
   ╚═╝   ╚══════╝ ╚════╝ ╚═╝  ╚═╝╚══════╝
███████╗██╗  ██╗███████╗██╗  ██╗ █████╗ ██████╗
██╔════╝██║  ██║██╔════╝██║ ██╔╝██╔══██╗██╔══██╗
███████╗███████║█████╗  █████╔╝ ███████║██████╔╝
╚════██║██╔══██║██╔══╝  ██╔═██╗ ██╔══██║██╔══██╗
███████║██║  ██║███████╗██║  ██╗██║  ██║██║  ██║
╚══════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝`;

const MONO = 'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';

// No background and no text-shadow: `%c` styling sits inside the devtools console, which has
// its own theme. Painting a black block behind each line looks like a rendering artefact in a
// light console and clashes with a dark one, and a glow over an unknown background muddies.
// Colour + monospace is enough, and it adapts to whatever theme the reader is using.
const STYLE: Record<Tone, string> = {
  text: `${MONO};color:#c8cec9;font-size:12px;line-height:1.5`,
  dim: `${MONO};color:#7d8b85;font-size:12px;line-height:1.5`,
  accent: `${MONO};color:#22c55e;font-size:12px;line-height:1.5`,
  ok: `${MONO};color:#22c55e;font-size:12px;line-height:1.5`,
  error: `${MONO};color:#ef4444;font-size:12px;line-height:1.5;font-weight:600`,
  head: `${MONO};color:#f59e0b;font-size:13px;line-height:1.6;font-weight:700`,
};

/**
 * Print a Line[] to the console. Consecutive lines sharing a tone are merged into one
 * console.log so a 40-line `cat` doesn't produce 40 collapsible entries.
 */
function print(lines: Line[]) {
  let buf: string[] = [];
  let tone: Tone = 'text';

  const flush = () => {
    if (!buf.length) return;
    /*
      `%s`, not string concatenation. Several commands echo their argument back — `cat %cFAKE`
      returns "cat: %cfake: no such entry" — and interpolating that into the FORMAT string
      hands the caller live console format specifiers, letting them restyle or fake console
      output. Passing the text as a substitution argument makes any specifier inside it inert:
      the console substitutes values literally and never re-scans them.
      (The on-page terminal was never affected — it writes via textContent, which has no
      format string to inject into.)
    */
    console.log('%c%s', STYLE[tone], buf.join('\n'));
    buf = [];
  };

  for (const l of lines) {
    const t = l.tone ?? 'text';
    if (t !== tone) {
      flush();
      tone = t;
    }
    buf.push(l.text || ' ');
  }
  flush();
}

export function initConsoleEgg(data: ShellData) {
  const shell = createShell(data);

  // 11px was compensating for the old single-line width; at 48 columns it can breathe.
  // line-height stays near 1 so the glyph rows join into solid letterforms.
  console.log('%c%s', `${MONO};color:#22c55e;font-size:12px;line-height:1.02`, `${BANNER}\n`);
  print([
    { text: `  ${data.profile.fullName} — ${data.profile.role}`, tone: 'head' },
    { text: `  ${data.profile.location} · ${data.profile.timezone}`, tone: 'dim' },
    { text: '' },
    { text: '  you opened devtools on a portfolio. correct instinct.', tone: 'dim' },
    { text: '  it is fully static — there is no backend to poke at.', tone: 'dim' },
    { text: '' },
  ]);
  console.log(
    '%c  ⚠  If someone told you to paste something in here, they are trying to take your\n     account. Close this and walk away.',
    STYLE.error,
  );
  print([
    { text: '' },
    { text: '  ▸ tejas.help()          list commands', tone: 'accent' },
    { text: "  ▸ tejas.run('cat mfe')  run any command line, same as the on-page terminal", tone: 'accent' },
    { text: '' },
  ]);

  // Build the public API straight from the registry — add a command to shell.ts and it
  // appears here automatically, with no second list to forget to update.
  const api: Record<string, (...args: string[]) => void> = {};

  for (const cmd of COMMANDS) {
    if (cmd.name === 'exit') continue; // nothing to close in a console
    api[cmd.name] =
      cmd.name === 'clear'
        ? () => console.clear()
        : (...args: string[]) => print(cmd.run(args, data));
  }

  /** Run a full command line, exactly as typed into the on-page terminal. */
  api.run = (line = '') => {
    const res = shell.run(line);
    if (res.clear) console.clear();
    else print(res.lines);
  };

  Object.defineProperty(window, 'tejas', {
    value: Object.freeze(api),
    writable: false,
    configurable: false,
  });
}

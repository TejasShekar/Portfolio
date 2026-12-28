# Portfolio — Tejas B Chandrashekar

Personal portfolio. A cross-section of a Bangalore street: the house is what people see, and
scrolling down goes underground through the career, one job at a time. Inside a job, its rooms scroll
sideways.

| Route | What it is |
|---|---|
| `/` | The illustrated story |
| `/text` | The résumé, one printable page (`noindex`) |
| `/llms.txt` | The same résumé for language models |

Fully static, with **no JavaScript framework runtime** and no third-party requests.

---

## Running it

```bash
bun install
bun run dev          # http://localhost:4321
bun run build        # → dist/, fully static, no adapter needed
bun run preview
```

Node 22 is required (see `.nvmrc`) — Astro 7's floor.

---

## Layout

```
src/
  data/
    content.ts          all copy, projects, experience — the only file to edit for content
    contributions.json  GitHub contribution snapshot (see below)
  lib/
    rooms.ts            the short looping story each room plays, and the placeholder guard
    pager.ts            desktop wheel paging: one gesture, one screen
    tabebuia.ts         build-time geometry: trees, skyline, grass, stones
    contrib.ts          contribution figures for the terminal
    modal.ts            opens a dialog and holds the page behind it still
    shell.ts            terminal command registry, tokeniser, completion
    shellData.ts        carries build-time figures to the browser as JSON
    trie.ts             prefix tree powering Tab completion
    consoleEgg.ts       devtools banner + window.tejas (a front-end over shell.ts)
  components/
    UnderSurface.astro  the home page: street, ground, pipe, order of sections
    under/              Company (one job, its rooms side by side), the rooms, Estate (house and trees), Skills, Water
    Terminal.astro      the REPL, and the console helper's starting point
  pages/                index, text (résumé), llms.txt
  layouts/Shell.astro   document shell, SEO, font preload
```

### Content

Everything user-facing lives in `src/data/content.ts`. Nothing else needs touching to
update copy or contact details. A new project also needs a place on the page: a room, or an entry in
`underSurface.finds.ids` with a drawing in `Find.astro`. A new room also goes in `underSurface.jobs`
(under its company) and needs a tab name in `underSurface.tabs`. Tests fail until all of this is done.
The résumé bullets are separate, in `resume`: a new job needs an entry there too.

#### Change copy

1. Edit `src/data/content.ts` on GitHub and choose **Create a new branch for this commit and
   start a pull request**.
2. Wait for CI, then check the Vercel preview link on the pull request.
3. Merge. Vercel deploys `main` by itself; there is no manual deploy step.

### The contribution graph

`src/data/contributions.json` is a **snapshot**, taken 2026-08-06 from the public,
unauthenticated endpoint `github.com/users/tejas-1206/contributions`.

`tejas-1206` was the **work** account, retired 2026-08-07. The site links to the personal
account (`TejasShekar`); the graph is the work account's full history, captured on its last
day. That's the entire reason it is a file and not a fetch: the account it came from no
longer exists, and even while it did, contributions to private organisation repositories
only render while the account retains access to those repos — once membership ends GitHub
stops counting them and the live graph goes retroactively sparse.

To re-capture:

```bash
curl -s "https://github.com/users/<login>/contributions?from=YYYY-01-01&to=YYYY-12-31"
```

then parse the `<td data-date data-level>` cells and their linked `<tool-tip>` counts.

---

## The terminal

`>_` in the header, or <kbd>Cmd/Ctrl</kbd>+<kbd>K</kbd>.

A real REPL: quote-aware tokeniser, history on <kbd>↑</kbd>/<kbd>↓</kbd>,
<kbd>Ctrl</kbd>+<kbd>C</kbd>/<kbd>L</kbd>, and <kbd>Tab</kbd> completion for both commands
and arguments, backed by a trie — walk to the prefix node, then take the longest common
prefix of everything below it, which is exactly what a shell does.

`window.tejas` in devtools is the **same registry**, rendered differently. Add a command to
`src/lib/shell.ts` and it appears in both surfaces automatically; there is no second list to
keep in sync. `tejas.run('cat mfe')` accepts the same string you would type into the page.

---

## Deployment

Static output, no adapter, no server — any static host works.

**Vercel** is configured: `vercel.json` sets the framework, build and install commands, the
output directory, immutable caching for fingerprinted `_astro/` assets, and baseline security
headers. Import the repo and it should need no dashboard configuration.

The one thing that isn't obvious: **`engines.node` must be `22.x`, not a range**. Astro 7
requires Node ≥ 22.12, but Vercel resolves `engines.node` against a fixed set of majors and
rejects ranges like `>=22.12.0` with a confusing "invalid Node.js version" error at build
time. `.nvmrc` is *not* consulted by Vercel — it only helps locally under nvm.

Before going live, set `site` in `astro.config.mjs` to the real origin so canonical URLs and
Open Graph tags resolve.

---

## Notes

`NOTES.md` carries the design decision record — what was explored, what was chosen, why, and
the bugs worth remembering.

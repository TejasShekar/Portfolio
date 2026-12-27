# Portfolio — Tejas B Chandrashekar

Personal portfolio. Two designs ship simultaneously and are being A/B tested on real
readers rather than settled by argument.

| Route | Design | Character |
|---|---|---|
| `/` | **Minimal + Punctuation** | Cream, Archivo variable, one orange accent. Calm base with three deliberate loud moments — a full-bleed marquee, hard-shadow stat blocks, and an inverted ink section for the work list. |
| `/poster` | **Poster + Precision** | Black, Anton condensed skewed 7°, acid/red/blue. Loud throughout, with one deliberately quiet cream section so the loudness has somewhere to land. |
| `/prototype` | index of all six explorations | `noindex` |
| `/prototype/[a–f]` | each exploration, with a switcher | `noindex` |

Both shipping routes render **no JavaScript framework runtime**. The only React on the site
is the prototype switcher, which goes away when the A/B test concludes.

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
    variants.ts         variant registry + per-variant font URLs
  lib/
    contrib.ts          derives heatmap / yearly / monthly / weekday aggregates
    contribCanvas.ts    canvas heatmap renderer + blend-mode follower cursor
    shell.ts            terminal command registry, tokeniser, completion
    trie.ts             prefix tree powering Tab completion
    consoleEgg.ts       devtools banner + window.tejas (a front-end over shell.ts)
  components/
    Terminal.astro      the REPL — presentation and input only
    PhotoPrinter.astro  scroll-triggered prop that "prints" the avatar
    PrototypeSwitcher.tsx   the one React island; prototype routes only
  variants/             six full designs; e and f are the shipping pair
  layouts/Shell.astro   document shell, SEO, per-variant font loading
```

### Content

Everything user-facing lives in `src/data/content.ts`. Nothing else needs touching to
update copy, add a project, or change contact details.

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

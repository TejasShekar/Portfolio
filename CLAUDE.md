# CLAUDE.md — working notes for this repo

Personal portfolio for Tejas B Chandrashekar. Astro 7 + TypeScript, fully static.
Read `README.md` first for structure; this file covers what isn't obvious from the code,
and the mistakes that are easy to repeat.

## Where this stands

Live at **https://tejasshekar.vercel.app** (Vercel, deploys from `main`). Two designs ship:
variant E (`src/variants/MinimalPunctuation.astro`) at `/`, variant F
(`src/variants/PosterPrecision.astro`) at `/poster`. `a`–`d` are earlier explorations kept
only for comparison at `/prototype/*`.

These are measured, not aspirational — treat them as the regression baseline and re-check
after any change to fonts, CSS delivery, or the client bundle:

| | `/` and `/poster` |
|---|---|
| Accessibility / Best Practices / SEO | 100 / 100 / 100, **0 failed audits** |
| LCP | 152 ms (TTFB 43 ms + render delay 109 ms) |
| CLS | 0.00 |
| Render-blocking savings still available | **0 ms** |
| Third-party origins | **0** — fonts are self-hosted in `public/fonts/` |
| JS transferred | 16.3 KB |
| JS in `dist/_astro` excluding the React chunk | 55,144 bytes |

If a change makes third-party origins non-zero, or puts anything render-blocking on the
critical path that isn't the site's own CSS, it has regressed the thing this site was tuned
for. `/prototype/*` is deliberately exempt: it scores lower because of its `noindex` and the
React runtime, and both die with the switcher.

## Outstanding

- **Delete prototypes `a`–`d`.** The single biggest remaining win: it removes
  `client.CS_NhApi.js` (184 KB), `PrototypeSwitcher.tsx`, `src/pages/prototype/` and the
  `@astrojs/react` integration — i.e. all React. It also stops the four dead variants taxing
  every cross-cutting edit; the email removal had to touch all seven files. Waiting only on
  Tejas confirming the A/B is settled.
- **Set the Vercel project's Node version to 22.x.** Cosmetic: `engines: { node: "22.x" }`
  in `package.json` already wins, so every build logs a warning that the dashboard value is
  being ignored. Fix it in the dashboard — do NOT delete `engines`, which would hand runtime
  control to a setting invisible from the code.

## Running

```bash
bun run dev -- --background # manage with: bun run astro dev stop | status | logs
bun run build             # must stay adapter-free and fully static
bun run test              # vitest, pure logic only — no DOM, no browser
```

**Never run `bun run build` while a dev server is up.** Both share `node_modules/.vite`, but
build sets `NODE_ENV=production`, so it rewrites the dev server's prebundled dependencies in
production mode. React notices: its `jsx-dev-runtime` entry is a `NODE_ENV` conditional whose
production half sets `exports.jsxDEV = void 0`, so hydration throws and React wipes the island
— the prototype switcher renders server-side, flashes, and vanishes. Recover with
`rm -rf node_modules/.vite` and restart.

Node 22 (`.nvmrc`). Under nvm: `. ~/.nvm/nvm.sh && nvm use`.

## Non-negotiables

- **Static output.** Never introduce `prerender = false` or an adapter. The `?variant=`
  query-param version of the prototype route did exactly that and made the site
  undeployable; it was replaced with `getStaticPaths` over a path param. Query strings
  cannot exist at build time — if you need per-URL variation, use a path segment.
- **No React on `/` or `/poster`.** The only React island is `PrototypeSwitcher.tsx`, confined
  to `/prototype/*`. Adding a React component to a shipping route pulls a ~180 KB runtime and
  defeats the reason Astro was chosen.
- **One command registry.** `src/lib/shell.ts` is the single source of truth for terminal
  commands. `Terminal.astro` and `consoleEgg.ts` are both *renderers* over it. Never add a
  command to one without the other — the shared registry exists to make that impossible.

## Content and claims

All copy lives in `src/data/content.ts`. Two standing rules:

- **No phone number, no email address, no résumé PDF in the repo.** All three were removed
  deliberately — this may become public and git history is forever. LinkedIn and GitHub are
  the entire contact path, and both are already-public profiles. `profile.email` no longer
  exists; do not reintroduce it, including in `mailto:` links or the shell's `open` targets.
- **Only claim work Tejas shipped himself.** The EKS preprod cutover is *not* his to claim:
  he did the analysis and the runbook, but the delivered work was done by others. This was
  asserted incorrectly once and had to be retracted. For the Onsurity design system, say he
  *contributed to its development* (the résumé wording); never claim sole ownership, or that
  he shipped the released version, which others reworked. Project 05 (Amplify/CloudFront →
  bare metal, completed before he left) and the npm→pnpm migration are confirmed his.

## Tests

`bun run test` covers the three pure modules where a regression would otherwise be silent:
`tones.ts` (the card colouring), `shellData.ts` (the payload escaping), `shell.ts` (the
command registry, plus a guard that no email address can reappear in its output). Deliberately
no DOM or component tests — everything visual in this repo has been verified by driving a real
browser, and a jsdom approximation would give false confidence about layout and cascade order,
which is precisely where the bugs have actually been.

The suite is mutation-checked: removing the adjacency constraint from `scatterTones`, dropping
the `<` escape from `serialise`, or reintroducing an email each make it fail. If you add a test
here, break the code on purpose once and confirm it goes red — a green test that cannot fail is
worse than no test, because it reads as coverage.

## Traps already hit here

Each of these cost real time and is still a live hazard in this codebase.

- **`1fr` / `flex: 1` won't shrink below content.** Grid tracks and flex items default their
  minimum to `auto` (= min-content). The 53-column heatmap blew the layout out sideways until
  `minmax(0, 1fr)`; the terminal body refused to scroll until `min-height: 0`.
- **Astro scopes styles to template elements.** Nodes created in JS never receive the
  `data-astro-cid-*` attribute, so a plain `.ln {}` rule silently doesn't apply. Anchor on a
  template element and use `:global()` — see `Terminal.astro`.
- **`filter` applies to the whole element**, `box-shadow` included. `grayscale()` on an `<img>`
  desaturates its accent-coloured shadow. Decoration on a wrapper, filter on the content.
- **Lenis owns the wheel.** `overflow: hidden` on `<html>` does not stop it, because it isn't
  using native scrolling. Overlays must call `window.__lenis.stop()` and mark their scrollable
  region `data-lenis-prevent`.
- **`overflow-x: hidden` hides bugs rather than fixing them.** It masked the hero name being
  clipped instead of scrolled. Audit overflow with it temporarily off.
- **Measure font metrics, don't guess.** Variable-font advance widths change with the `wdth`
  axis. Render a probe at 100px and read `getBoundingClientRect().width`.
- **Scroll-driven effects must not change layout.** The printer's feed height was derived from
  scroll progress *and* fed back into it — a loop. Animate `clip-path` or `transform`, never a
  property that resizes the element the measurement depends on.
- **`auto-fit` makes column count unknowable at build time.** The poster's card colours are
  solved as a graph colouring (`src/lib/tones.ts`), and vertical adjacency is `i + columns` —
  so the grid had to be pinned to explicit column counts. `CARD_COLUMNS` in
  `PosterPrecision.astro` must mirror the `.cards` breakpoints; the solver throws at build
  time if a new breakpoint makes the constraint unsatisfiable. Four tones support at most
  three distinct column counts.
- **Same-specificity conflicts are decided by source order, and the source hides that.** Two
  bugs shipped this way and neither was visible while reading the file. `.sheet { transform:
  none }` sat harmlessly in a media query until `transform` became the printer's hiding
  mechanism, at which point it silently won. A `prefers-reduced-motion` reset grouped with
  `.w`'s lost to the `.hero .marquee` rule 50 lines below it, because **a media query adds no
  specificity** — it gates, it does not weigh. Overrides belong adjacent to what they
  override. After changing *how* something works, dump every built rule touching that property
  and read it in cascade order: `grep -o "\.sel\[[^]]*\]{[^}]*}" dist/_astro/*.css`.
- **A bundler moving code looks exactly like a bundler removing it.** Cutting the `contrib`
  import from both variants made `contrib.DoyEDjRX.js` disappear and saved 41 bytes — the data
  had relocated into the Terminal chunk, which went 2,741 → 43,625. Chunk boundaries are an
  implementation detail that shifts whenever the import graph does. **Only the total means
  anything**: `find dist/_astro -name '*.js' -exec stat -f %z {} \; | paste -sd+ - | bc`.
- **Client-side imports hide in shared components.** The importer above was `Terminal.astro`,
  pulled in *by* the variants. When tracing what's in a bundle the unit is the module graph,
  not the file you're editing.
- **`bun run build` is not a typecheck.** Astro strips types without checking them, so a stale
  `profile.email` compiles clean and ships `mailto:undefined`. `astro check` needs a dep that
  isn't installed. For logic, execute the module — `node --experimental-strip-types` over a
  copy with relative imports given extensions, or a vitest file.
- **Astro does not scope `@keyframes` names.** Selectors get `data-astro-cid-*`; animation
  names stay global. Two `slide` and two `up` already exist across variants, harmless only
  because each page loads one variant's CSS. A shared component defining a common name would
  be silently hijacked.
- **`obj[userInput]` walks the prototype chain.** `open` indexed an object literal, so `open
  constructor` and `open __proto__` passed a truthiness guard and reached `window.open()`.
  `open toString` failed only because `.toLowerCase()` mangled it — a guard that passes by
  coincidence reads as working. Use a `Map` (as `registry` does), `Object.create(null)`, or
  `Object.hasOwn`.
- **Don't build console output by concatenating into the format string.** `console.log('%c' +
  text, style)` let `cat %cFAKE` inject live specifiers. `console.log('%c%s', style, text)`
  substitutes literally and never re-scans.
- **`astro:assets` requires `sharp`, and without it the build FAILS rather than degrading.**
  Tried and reverted: 30 MB of platform binaries on every install and every Vercel build to
  resize one image. `public/avatar-216.jpeg` is pre-generated instead — `bun run img:avatar`.
  Revisit only if this repo grows a real image set.
- **Derived UI state belongs in one slot, not in scrollback.** Tab-completion candidates were
  appended as output and needed ever-cleverer de-duplication; the fix was a single
  `.term-hint` element rewritten in place. If you're writing de-dup logic, check whether the
  thing should have had one instance all along.

## Verifying a change

Three separate defects in this repo survived "I loaded the page and it looked right". These
are the checks that actually caught things — worth the minutes:

1. **Read the built output, not the source.** Cascade order and chunk totals are both only
   visible in `dist/`. See the two traps above.
2. **Break it on purpose.** After adding a test or a guard, mutate the code and confirm it
   goes red. `expect(x).toBeDefined()` passes forever. The suite here is mutation-checked and
   new tests should be too.
3. **Execute, don't infer.** For anything logic-shaped, run it. The shell registry was
   verified by calling `createShell` against real content, not by reading it.
4. **Never run `bun run build` while a dev server is up** — see Running, above.
5. **Ask before starting or stopping servers.** Tejas runs `bun run dev` himself and expects to
   keep control of it. Use `bun run preview` on a spare port (4399) for verification and stop it
   when done. `lsof -nP -iTCP -sTCP:LISTEN | grep node` before building.
6. **Measure performance against the deployment, never localhost.** The font work was a
   network-latency win — two origins removed from the critical path — and is invisible
   locally. Use `performance_start_trace` on the live URL; the Lighthouse MCP tool excludes
   Performance. Close unrelated tabs first: a background Vercel dashboard once polluted a
   trace with a phantom 4,712 ms critical path.

## Prototype variants

`src/variants/` holds six designs. `e` (Minimal + Punctuation) and `f` (Poster + Precision)
ship at `/` and `/poster`; `a`–`d` are earlier explorations kept for comparison during the
A/B test. When the test concludes, delete the four losers, `PrototypeSwitcher.tsx`,
`src/pages/prototype/` and the `@astrojs/react` integration — that removes all React from the
project.

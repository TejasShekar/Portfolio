# CLAUDE.md — working notes for this repo

Personal portfolio for Tejas B Chandrashekar. Astro 7 + TypeScript, fully static.
Read `README.md` first for structure; this file covers what isn't obvious from the code,
and the mistakes that are easy to repeat.

## Running

```bash
pnpm dev --background     # manage with: pnpm astro dev stop | status | logs
pnpm build                # must stay adapter-free and fully static
pnpm test                 # vitest, pure logic only — no DOM, no browser
```

**Never run `pnpm build` while a dev server is up.** Both share `node_modules/.vite`, but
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
- **Only claim work Tejas shipped himself.** The EKS preprod cutover and the Onsurity design
  system are *not* his to claim: he did the analysis and the runbook, but the delivered work
  was done by others. This was asserted incorrectly once and had to be retracted. Project 05
  (Amplify/CloudFront → bare metal) and the npm→pnpm migration are confirmed his.

## Tests

`pnpm test` covers the three pure modules where a regression would otherwise be silent:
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
- **Derived UI state belongs in one slot, not in scrollback.** Tab-completion candidates were
  appended as output and needed ever-cleverer de-duplication; the fix was a single
  `.term-hint` element rewritten in place. If you're writing de-dup logic, check whether the
  thing should have had one instance all along.

## Prototype variants

`src/variants/` holds six designs. `e` (Minimal + Punctuation) and `f` (Poster + Precision)
ship at `/` and `/poster`; `a`–`d` are earlier explorations kept for comparison during the
A/B test. When the test concludes, delete the four losers, `PrototypeSwitcher.tsx`,
`src/pages/prototype/` and the `@astrojs/react` integration — that removes all React from the
project.

# Portfolio prototype — decision record

## Question being answered

**Which visual direction should the real portfolio take?**

Four directions were built rather than mocked, because the shortlist was drawn from
motion-heavy reference sites and none of it could be judged from static mockups.

## Reference sites analysed

| Site | Base | Accent | Display type | Length | Motion stack |
|---|---|---|---|---|---|
| iamgovinddinesh.framer.website | cream `#FFFCF0` | coral / blue / yellow | Acorn | 17 screens | Framer |
| jackiezhang.co.za | charcoal `#212121` | vermillion `#E35342` | Awesome Serif + Gochi Hand | 11 screens | GSAP + Lenis |
| dhruval.design | purple `#B200FF` | lime / magenta | Thunder condensed italic | 16 screens | — |
| matvoyce.tv | cream `#FFFEF8` | cyan `#00D3FF` | F37 Judge (single family) | 8.6 screens | GSAP + Lenis + Three.js |

Shared DNA: oversized display type as the primary device; a warm off-white or near-black
base (never neutral grey); one loud accent used without hedging; metadata set in mono or
small caps; and a personality layer separate from the work itself.

**Important caveat:** all four references are *designer* portfolios, where the site is the
artifact. This is an *engineer* portfolio, where the site is evidence — which is why it's
hand-built rather than assembled in Framer, and why the work section describes problems and
outcomes instead of showing screenshots (every repo is private).

## The four variants

Run `bun run dev`, open `/prototype?variant=a`, cycle with the arrow keys or the bottom bar.

- **A — Editorial Warmth** (`?variant=a`)
  Cream `#FDFBF5`, Fraunces variable serif (SOFT/WONK axes), terracotta `#C4543A`, hairline
  rules, SVG paper grain. Single editorial column. Contribution graph as a warm heatmap.

- **B — Terminal Dark** (`?variant=b`)
  Two-column app shell with a fixed rail, panes, and a vim-style status bar. IBM Plex Mono,
  amber phosphor `#FFB454`. Boot sequence on load. Data-dense — tables, monthly volume
  chart, weekday distribution. Work entries are collapsible records.

- **C — Brutalist Poster** (`?variant=c`)
  Full-bleed colour fields, Anton condensed skewed 7°, acid `#E4FF1A` / red `#FF3B1F` /
  blue `#2B47FF`, 6px hard offset shadows, scrolling marquee. A stack of posters.

- **D — Motion Minimal** (`?variant=d`)
  One typeface (Archivo variable, width axis), cream + single orange `#FF4D00`. Lenis smooth
  scroll, custom cursor, and the contribution graph rendered on `<canvas>` with a staggered
  intro and cursor-proximity response — the one deliberate flex.

## Round 2 — the merges

A, B, C, D all landed; B, C and D were the favourites. Two decisions were taken:

**1. The terminal is a MODE, not a gate.** Rejected the "split personality" entry screen —
the audience for a job-search portfolio is almost entirely technical, so a choose-your-path
screen spends part of a ~90-second visit on a decision carrying no information, and it
doubles the maintenance surface. Instead: the visual site loads immediately, and a persistent
`>_` in the header (plus `Cmd/Ctrl+K`) opens the real REPL. Both merge variants ship a
**stub overlay** so placement can be judged; the working REPL is built after the pick.

**2. Two merges built rather than argued about** (same decide-on-evidence loop as round 1):

- **E — Minimal + Punctuation** (`?variant=e`) — D's shell, C's devices. Cream/Archivo base
  with three loud moments: the full-bleed orange marquee, hard-shadow stat blocks, and a
  full-bleed ink work section that inverts the page mid-scroll.
- **F — Poster + Precision** (`?variant=f`) — C's shell, D's devices. Black/acid/Anton base
  with the canvas contribution graph rendered in acid, the follower cursor, Lenis smooth
  scroll, and one deliberately quiet cream About section for contrast.

## Also shipped this round

- `src/lib/contribCanvas.ts` — canvas graph + follower cursor, extracted from D so both
  merges share behaviour while keeping their own palettes.
- `src/lib/consoleEgg.ts` — devtools banner plus a frozen `window.tejas` with
  `help / whoami / work / stack / stats / hire / motivate / sudo`. Deliberately shares its
  command vocabulary with the planned REPL: **one registry, two front-ends.**

## Round 3 — real content, the About rebuild, and the printer

- **Content is now real.** `src/data/content.ts` is sourced from Tejas's CV: six projects with
  actual figures (7s→2s load, 8m→<2m build, ₹10L+ revenue unblocked, 8 codebases at 100%
  first-run), three roles, education, and the full stack. Earlier placeholder projects were
  replaced — the CV items are stronger than what memory alone produced.
  Contact is live: linkedin.com/in/tejasshekar and github.com/TejasShekar. No email
  address anywhere — see the standing rule in CLAUDE.md.
  **Public handle is `TejasShekar`** (personal). `tejas-1206` was the WORK account, retired
  2026-08-07 — which is precisely why its contribution history was snapshotted to a file
  rather than fetched live.

- **Cursor reverted to the blend-mode follower** after the native-CSS version lost the colour
  shift he liked. The lag was never the follower — it was a `lerp` at 0.18/frame (~15 frames to
  converge). Now written straight from `pointermove` using `getCoalescedEvents()`. Blend kept,
  drag gone.

- **About rebuilt in the dhruval.design shape**: a sticky prop that dispenses the photo on
  scroll, and prose punctuated by sticker groups instead of a skills column. The object is a
  **continuous-feed line printer** rather than his instant camera — tractor-feed paper, sprocket
  holes, blinking LEDs. `src/components/PhotoPrinter.astro`, themed per variant via CSS vars.

- **Experience section** added to both variants (Onsurity / Independent / Happay + education).

### Bugs worth remembering from this round

- **Scroll-driven feedback loop.** The feed window grew with `--out`, but it lived inside the
  section whose height determined `--out`. Taller feed → taller section → more progress → taller
  feed. Fixed height broke it. Rule: the thing you animate must not feed the measurement driving it.
- **Inverted reveal.** Translating the sheet slid its *bottom* edge in first, so the caption
  appeared before the photo. `clip-path: inset(0 0 X% 0)` reveals top-down and never touches layout.
- **`filter` desaturates the whole element**, box-shadow included — decoration belongs on a wrapper.
- **Invisible perforations** when page and paper colours are close; needs a darker ring behind the hole.
- **Progress measured on the wrong box** — a sticky element's own rect is too short to give a range;
  measure the section it travels through.

## Responsive status

Audited at 390px and at desktop. All variants: **0px horizontal overflow.** Bugs found and
fixed along the way — worth remembering:

- **B blew out 337px** because `grid-template-columns: 232px 1fr` floors at min-content and
  the 53-column heatmap forced the track ~690px wide. Fixed with `minmax(0, 1fr)` + `min-width: 0`.
- **C's third sticker was invisible** — cream text inherited from `.hero` onto a cream chip.
- **D's name was being silently clipped**, not scrolled, because `overflow-x: hidden` on the
  wrapper hides overflow instead of fixing it. Sizes are now derived from *measured* font
  metrics (Archivo wdth125/wght800: `TEJAS` = 4.04× font-size, `CHANDRASHEKAR` = 11.67×),
  not guessed.

## Verdict

**— not yet decided: E vs F —**

Record the winner here, then:
1. Delete `src/variants/` losers, `src/components/PrototypeSwitcher.tsx`, `src/pages/prototype.astro`.
2. Rewrite the winner properly as the real route (the variants were written under prototype
   constraints — no tests, minimal error handling, `prerender = false` only needed for the switcher).
3. Keep `src/lib/contrib.ts` and `src/data/contributions.json` — those are real.

## Data provenance

`src/data/contributions.json` was captured on **2026-08-06** from the public, unauthenticated
endpoint `https://github.com/users/tejas-1206/contributions` while org membership was still
active. 2,689 contributions across 393 active days (2024-01-01 → 2026-08-06).

This matters: contributions to private org repositories render on a public profile only while
the account retains access to those repos. After offboarding, GitHub stops counting them and
the live graph goes retroactively sparse. The portfolio renders from this local snapshot, so
it has no runtime dependency on GitHub at all.

## Content status

`src/data/content.ts` holds real substance drawn from actual work, with provisional wording.
Placeholders still to fill: none. Surname is deliberately absent
from every variant — supply it if you want it used.

## Round 4 — deployed, then tuned for real numbers

The site went live at https://tejasshekar.vercel.app and everything below was driven by
measuring it rather than by guessing. Current baseline lives in `CLAUDE.md`.

### Decisions made, so they aren't re-litigated

- **Fonts are self-hosted.** The Google Fonts stylesheet was 1 KB but blocked first render
  for 461 ms: a separate origin needing DNS + TCP + TLS before a byte moved, which then
  declared a *second* origin (`fonts.gstatic.com`, +273 ms) discovered only after the first
  answered. On the critical path, origins cost more than bytes. Prototypes `a`/`b` keep the
  remote sheet — they're scheduled for deletion and aren't worth six more font files.

- **Poster card colours are a graph colouring** (`src/lib/tones.ts`), not a formula. Any
  positional formula fails the same way: `(i * 3 + 1) % 4` has period 4, the grid rendered 4
  columns, so every column was permanently one colour. The grid is pinned to explicit column
  counts because `auto-fit` resolves against the viewport and so is unknowable at build time.

- **The printer ejects by transport, not by wipe.** Both were built behind `?eject=` and
  compared. `clip-path` opening downward reads as an image developing in place; translating
  the sheet reads as a machine moving paper, because the pixel at the slot changes each frame.
  Sizing is derived from the chassis viewBox — the sheet used to be wider than the machine it
  came out of.

- **E's hero marquee is hairlines, not a filled band.** Three candidates were built behind
  `?mq=` (hairline / accent rules / inverted slim). A solid field — orange *or* ink — does the
  same job as the `.work` ink inversion but 3000px earlier, which spends the surprise before
  you've scrolled once. Volume now lives in the letterforms. It also moved *inside* the hero:
  as a sibling after a 100svh section it sat entirely below the fold.

- **No email anywhere.** LinkedIn + GitHub are the whole contact path. The address is still in
  git history (`NOTES.md`, `content.ts`, pre-`b101ec7`) — accepted deliberately: private repo,
  personal Gmail, not a credential. Rewriting history was offered and declined.

- **Contribution figures ship as data, not as a bundle.** `Terminal.astro` emits one
  `[data-shell-data]` payload that both the terminal and the console egg read. Importing
  `lib/contrib` client-side pulled 1,096 daily records (703 zeros) to recompute four totals
  and a grid already fixed at build time: 96,136 → 55,121 bytes of JS.

### Security posture

Audited, and the answer is mostly structural: no server, no storage, no credentials, no user
data. Exactly one HTML sink exists — the escaped JSON payload in `Terminal.astro`. The
terminal writes through `textContent` only; four XSS payloads typed into it were verified
inert. `tejas.run()` dispatches over a fixed registry with no `eval`, no `Function` and no DOM
write, and `window.tejas` is frozen and non-configurable so it can't be swapped out to phish.

Two flaws found and fixed in `a21fbb3` (neither exploitable — the caller already has script
execution — but both are shapes that matter elsewhere): the prototype-chain lookup in `open`,
and console format-string injection via echoed arguments. Both have regression tests.

### Verdict on the A/B

Settled in practice: E ships at `/`, F at `/poster`. `a`–`d` have answered their question and
are now pure cost — see Outstanding in `CLAUDE.md`.

## Round 5: one design (December 2026)

The A/B ended with neither E nor F. The replacement tells the career as a story, drawn as a
cross-section of a street: the house is the interface, and each job is a level further down.
Reference: srejitk.com, for being a story rather than a list.

- **All earlier designs were deleted** (E, F, a to d, and the never-shipped paper design's page).
  React, Lenis, Anton, Archivo and Syne went with them. Everything above this line is history.
- **The lunch table appears twice**, full and then empty, because it says more than a paragraph.
- **Left out on purpose:** reasons for leaving that are private or critical of an employer, and any
  detail about current projects.
- **Font:** Anek Latin, cut to the widths, weights and characters used (112 KB to 62 KB).
  Re-cut it from the Fontsource package if a wider width or bolder weight is ever needed.

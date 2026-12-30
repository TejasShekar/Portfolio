# CLAUDE.md — working notes for this repo

Personal portfolio for Tejas B Chandrashekar. Astro 7 + TypeScript, fully static.
Read `README.md` first for structure; this file covers what isn't obvious from the code,
and the mistakes that are easy to repeat.

## Where this stands

Live at **https://tejasshekar.vercel.app** (Vercel, deploys from `main`). One design:

- `/`: the career as a story under one big tree: amber autumn in light, pink blossom by moonlight in dark. Tejas chose that pair. `src/components/letter/Letter.astro` is the page, copy is
  `letter` in `content.ts`. `Scene.astro` is the fixed world behind it: scroll moves the time of day.
  Light and dark follow the system setting. A tap on the sun or the moon switches them (easter egg, `World.astro`): the choice is
  saved, and forgotten again when it equals the system setting. In the dark the moon is the only light: no lamps.
  The first screen starts with the landscape alone, then the words come one by one (CSS only, any input ends it,
  and it is skipped when coming back). No numbers, no signature (that is at the end), no header. The terminal, the devtools helper
  and the contribution snapshot were removed in December 2026: they pulled people out of the story.
- `/resume` (`noindex`, `/text` redirects to it) and `/llms.txt`: the résumé, not the story. Both are built from `resume` and
  `experience` in `content.ts`. `/resume` should print on one A4 page. Its links are short names on screen and full addresses on paper.
  The two may differ in detail, never in facts: when one changes, check the other.

Earlier designs (minimal, poster, prototypes a to d, the street in cross-section) were removed in December 2026 and live in
git history. `/poster` and `/prototype/*` redirect to `/` (`vercel.json`).

Keep **0 third-party origins** and nothing render-blocking except the site's own CSS.

Baseline for `/` on the deployment (2026-12-30, Lighthouse 13.9, headless Brave, the middle of three runs). Compare new numbers with these:

| | Performance | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|
| Phone (simulated, slow 4G) | 98 | 1.2 s | 1.8 s | 130 ms | 0 |
| Desktop | 100 | 0.3 s | 0.4 s | 10 ms | 0 |

Accessibility, Best Practices and SEO are 100. 9 requests, 157 KB in all (86 KB of it fonts, 4 KB scripts), one origin.

## Outstanding

- **Test on Safari, Firefox and a real iPhone.** Everything so far was checked in Brave (Chromium) only, on a desktop and an Android phone.
- **Set the Vercel project's Node version to 22.x.** Cosmetic: `engines: { node: "22.x" }`
  in `package.json` already wins, so every build logs a warning that the dashboard value is
  being ignored. Fix it in the dashboard. Do NOT delete `engines`, which would hand runtime
  control to a setting invisible from the code.

## Running

```bash
bun run dev -- --background # manage with: bun run astro dev stop | status | logs
bun run build             # must stay adapter-free and fully static
bun run test              # vitest, pure logic only — no DOM, no browser
bun run check             # type check
```

Avoid `bun run build` while a dev server is up: both share `node_modules/.vite`. If the dev page
breaks afterwards, `rm -rf node_modules/.vite` and restart it.

Node 22 (`.nvmrc`). Under nvm: `. ~/.nvm/nvm.sh && nvm use`.

## Non-negotiables

- **Static output.** Never introduce `prerender = false` or an adapter. The `?variant=`
  query-param version of the prototype route did exactly that and made the site
  undeployable; it was replaced with `getStaticPaths` over a path param. Query strings
  cannot exist at build time — if you need per-URL variation, use a path segment.
- **No UI framework runtime.** Sections are Astro components with small scripts. A React island would
  add about 180 KB for nothing.
- **Placeholders never ship.** `publishable()` in `src/lib/notes.ts` drops recommendations marked
  `placeholder` from production builds. A made-up quote must never go live.
- **The page has its final height before any module script runs.** The browser goes to a `#section` before that, and stops short if the page grows
  later. What depends on the width is decided by a small inline script (`Row.astro`) or `@media (scripting)` (`Notes.astro`). `#contact` is a mark at
  the bottom of the last section, so it always goes to the end.
- **Reading more never changes the page height.** The sky follows the scroll position, so a taller page moves
  the sun. Long text opens in the one dialog (`Sheet.astro`), never in a fold inside the page.
- **Text must stay readable at every time of day.** Ink and soft text need 4.5:1 on every stop of all three
  skies, in both themes; a test checks it. The tree must not pass behind text: it moves aside after the first screen.
  On a narrow or upright screen the sun and the moon do pass behind text; at night the moon is dim
  then (`--veil`, a test checks the contrast). No shadow on the text: Tejas saw it as a drop shadow.
- **Upright screens share one layout**: `(max-width: 900px), (orientation: portrait)`. By width alone, a Surface Pro held upright (912px)
  got the desktop scene: a huge moon over a small tree. In the scene, `dvh` is only allowed in `--unbarred`, which moves the ground
  softly at the end of the page. Used directly, the ground jumps each time the browser's bar comes or goes.
- **Every screen tells the same story**, as Tejas wants it: first the tree, the ground and the mountains; then the ground sinks and the tree moves to the
  side, so we look at the sky and there is room to read, while the sun crosses it; at the end everything is back, at sunset, and the sun or the
  moon stands left of the trunk (`--x2`), never behind or after it. The tree never leaves upwards. Upright screens only change the numbers in `Scene.astro` (`--trunk`, `--aside`, `--down`, `--lift`, `--x0` to `--y2`), not the animation.
- **Tejas is a "Software Engineer" here, not a "Frontend Engineer".** Past job titles stay as they were. Do not
  write "full-stack" or "AI engineer" until there is shipped work to show for it.
- **Years of experience include freelancing** and equal the sum of the dates in `experience`. The résumé says how
  many were full-time and how many freelance. Keep both honest.
- **Work cards and recommendations must look different.** Work is straight, plain paper (`--card`); a
  recommendation is tinted post with a stamp (`--note`). A work card shows only a title and a subtitle that say
  what the work was and what it changed (a test limits the length). It does not open: how the work was done is for the interview. The dialog is only for recommendations.
- **Recommendations are one row on every screen**, like the work cards (`Row.astro`). A tap anywhere on one opens it, and the dialog holds everything
  said at that company, side by side: nobody should have to close one to read the next. The stamp is a leaf in both themes.
- **Pink only at night.** In light it read as girly, so light is amber and navy. Both keep the sharp ridges, the wood
  rings and the heavy trunk.
- **Links to act on have no box behind them.** They are words in the text colour with a thin line in `--link`
  under them. The line is the sign for "clickable": never underline anything else. Orange words were tried: too weak on the evening sky.
  It is the class `line` in `World.astro`, also used by the scroll link on the first screen. The line draws itself when the links appear and again on hover, where the words take its colour. No glow, no shadow. `Ctas.astro` draws all of them: use it, do not style a new one. Cards and papers have round corners.
- **Colours live in `lib/themes.ts`**, on `:root`. Never write `prefers-color-scheme` in a component: it would ignore the reader's own
  choice. Add a variable to both themes instead (a test compares them).
- **Sound is on by default.** The page tries to play at once; where the browser refuses, it starts at the first tap, click or key.
  The switch shows what is really heard, never the setting. Turning it off is remembered.
  Whenever it plays, its switch must be reachable. It is generated in `ambience.ts`: no audio files. There is no wind on
  purpose: three generated versions sounded like waves or a growling animal.
- **Text sizes are in `rem`**, also inside `clamp()`, so the page follows the text size a reader sets in the browser. `px` is for lines, corners,
  icons and touch targets. A box that holds text gets a `min-height`, never a fixed one. Test with a 24px root: nothing may be cut off.
- **Units.** Nothing in the flow of a page that scrolls may use `dvh`, not even the first screen: a phone hides its bar when the first scroll
  ends, `dvh` grows, and everything below jumps down (this shipped once). Use `svh` there. `dvh` is for the dialog and the 404 page, `lvh` for
  the scenery, `dvw` for widths. The one exception is `--fill` in `World.astro`: below the last words the page is longer by the height of the hidden
  bar, so its end is one and the same scroll position with and without the bar. Everything in `Scene.astro` that counts from the end leaves
  that length out (`--over`). For the same reason, no `max-height` media query that changes the layout of an upright phone.
- **The first screen has one link, "Scroll down".** "Say hello" and "Résumé" were there and were removed (December 2026, a mentor's advice): they
  let people leave before the story. Both are at the end of the page.
- **The ending never asks for a job.** It speaks as an expert who loves the craft and picks interesting problems, and it names a role and freelance
  work as possible next chapters. No "looking for" or "hiring".
- **On the page, call it a story, not a letter.** "Letter" is only a name in the code.
- **The icon is one drawing in three files:** `favicon.svg` (follows the system theme), `favicon.ico` and `apple-touch-icon.png`
  (day colours, made from the SVG). Change them together, and look at 16px.
- **Everything is in the HTML from the start.** Parts below the first screen are only hidden by a script (`.later`)
  until the reader reaches them. Do not load them later or use `content-visibility`: both change the page height.
- **Page transitions live in `Shell.astro`**, under the type `page`, so they never touch the in-page one
  (`lt-letter`). `/`, `/resume` and the 404 page share `World.astro`, so the tree stays while the paper changes.
- **The signature's font (Fabulouscity) is free for personal use only.** Tejas knows and is fine with that. Change
  the font before this site is used for anything commercial.
- **The signature is a font outline, on purpose.** Never make it look like Tejas's real one.
- **Recommendations are quoted, not edited.** `quote` must be whole sentences from `full`; a test checks.
  Never add the writers' names, photos or current employers: Tejas keeps them private.

## Content and claims

All copy lives in `src/data/content.ts`. Two standing rules:

- **No location.** Not on the page, not in the résumé, not in the description (December 2026, Tejas's wish).
- **No phone number, no email address, no résumé PDF in the repo.** All three were removed
  deliberately: the repo is public and git history is forever. LinkedIn and GitHub are
  the entire contact path, and both are already-public profiles. `profile.email` no longer
  exists; do not reintroduce it, including in `mailto:` links.
- **Only claim work Tejas shipped himself.** The EKS preprod cutover is *not* his to claim:
  he did the analysis and the runbook, but the delivered work was done by others. This was
  asserted incorrectly once and had to be retracted. For the Onsurity design system, say he
  *contributed to its development* (the résumé wording); never claim sole ownership, or that
  he shipped the released version, which others reworked. For the
  Hyperface TypeScript migration, say it was types only: the types came from the frontend code, not from schemas or
  the APIs. He led it and wrote half of the pull requests. Use only facts that are safe to share: no customer, bank
  or teammate names, no internal system names, no open security problems. Project 05 (Amplify/CloudFront →
  bare metal, completed before he left) and the npm→pnpm migration are confirmed his.

## Tests

`bun run test` covers the pure modules where a regression would otherwise be silent:
`letter.test.ts` (every project is shown exactly once and under the right company, no placeholder is
published, quotes are verbatim, years match the dates, text is readable on every sky, the line under links can be seen, no email or phone number in the content),
and `ambience.test.ts` (the generated sound).
Deliberately no DOM or component tests: everything visual in this repo has been verified by driving a
real browser, and a jsdom approximation would give false confidence about layout and cascade order,
which is precisely where the bugs have actually been.

The suite is mutation-checked: editing a quote, dropping a project from its job, or adding an email
address to the content each make it fail. If you add a test
here, break the code on purpose once and confirm it goes red — a green test that cannot fail is
worse than no test, because it reads as coverage.

## Traps already hit here

Each of these cost real time and is still a live hazard in this codebase.

- **`100vh` is taller than a phone's screen** while the browser's bars are visible. `min-height: 100vh` on `body` made the 404 page scroll with
  nothing below it.
- **`1fr` / `flex: 1` won't shrink below content.** Grid tracks and flex items default their
  minimum to `auto` (= min-content). Use `minmax(0, 1fr)`, and `min-height: 0` or `min-width: 0` on flex items.
- **Astro scopes styles to template elements.** Nodes created in JS never receive the
  `data-astro-cid-*` attribute, so a plain `.ln {}` rule silently doesn't apply. Anchor on a
  template element and use `:global()`. A node cloned from a template keeps its attribute (`Sheet.astro`
  relies on that).
- **`filter` applies to the whole element**, `box-shadow` included. `grayscale()` on an `<img>`
  desaturates its accent-coloured shadow. Decoration on a wrapper, filter on the content.
- **The CSS minifier breaks scroll-driven animations written with the `animation` shorthand.** It folds the
  timeline into it (browsers reject that) or adds a 0s duration (finished before the first scroll). Use
  separate properties with a real duration, and check the built page, not the dev server.
- **Scroll timelines are not everywhere.** `Scene.astro` has a second path (`data-at`) for browsers without
  them and for reduced motion. Change both together.
- **Chrome on a phone keeps drawing a finished scroll animation with old values.** A length that changes with the browser's bar
  (`--unbarred`) inside `@keyframes` left the grass over the contact links, while `getComputedStyle` gave the right number. Keep such lengths
  out of the keyframes (`--home` in `Scene.astro`), and check with a screenshot of a real phone. Whatever returns at the end is back a little `--early`.
- **A view transition on a phone does not see the browser's bars.** Chrome moves a page that is at its end up by the height of the lower bar
  (`--slack` gives it room), and measures from the top of the screen, above the address bar: `theme.ts` corrects the start of the ripple.
- **No scroll area inside a page section.** Nobody can tell which one the wheel will move. Long text
  opens in a dialog through `lib/modal.ts`, which holds the page still.
- **Test short windows too.** A 1366x768 laptop leaves about 600 to 650px for the page. The landing screen
  was checked only at full screen heights and lost its grass there.
- **Never wait for a dialog's `close` event inside `startViewTransition`.** The browser holds the event
  back until the update is done, so the transition times out.
- **Rotated text looks blurry.** Tilt the paper behind it (a pseudo-element), never the text.
- **Build the finished state first.** Room markup must read correctly without JS and with reduced
  motion; scripts only rewind and replay it. "A table for one" once showed a full table there.
- **`overflow-x: hidden` hides bugs rather than fixing them.** It masked the hero name being
  clipped instead of scrolled. Audit overflow with it temporarily off.
- **Measure font metrics, don't guess.** Variable-font advance widths change with the `wdth`
  axis. Render a probe at 100px and read `getBoundingClientRect().width`.
- **Scroll-driven effects must not change layout.** The printer's feed height was derived from
  scroll progress *and* fed back into it — a loop. Animate `clip-path` or `transform`, never a
  property that resizes the element the measurement depends on.
- **Same-specificity conflicts are decided by source order, and the source hides that.** Two
  bugs shipped this way and neither was visible while reading the file. `.sheet { transform:
  none }` sat harmlessly in a media query until `transform` became the printer's hiding
  mechanism, at which point it silently won. A `prefers-reduced-motion` reset grouped with
  `.w`'s lost to the `.hero .marquee` rule 50 lines below it, because **a media query adds no
  specificity** — it gates, it does not weigh. Overrides belong adjacent to what they
  override. After changing *how* something works, dump every built rule touching that property
  and read it in cascade order: `grep -o "\.sel\[[^]]*\]{[^}]*}" dist/_astro/*.css`.
- **A bundler moving code looks exactly like a bundler removing it.** A file can disappear while its content moves
  into another chunk. **Only the total means anything**: `cat dist/_astro/*.js | wc -c`. Shared components import
  client code too, so follow the module graph, not the file you are editing.
- **`bun run build` is not a typecheck.** Astro strips types without checking them, so a stale
  `profile.email` once compiled clean and shipped `mailto:undefined`. Run `bun run check` (CI does too).
  It needs TypeScript 6: `astro check` does not work with 7 yet.
- **Astro does not scope `@keyframes` names.** Selectors get `data-astro-cid-*`; animation
  names stay global. Prefix them (`lt-`, and `page-` in `Shell.astro`). A shared component defining a common name would
  be silently hijacked.
- **`obj[key]` walks the prototype chain.** With a key from outside, `constructor` or `__proto__` passes a truthiness
  check. Use a `Map` or `Object.hasOwn`.

## Verifying a change

Three separate defects in this repo survived "I loaded the page and it looked right". These
are the checks that actually caught things — worth the minutes:

1. **Read the built output, not the source.** Cascade order and chunk totals are both only
   visible in `dist/`. See the traps above.
2. **Break it on purpose.** After adding a test or a guard, mutate the code and confirm it
   goes red. `expect(x).toBeDefined()` passes forever. The suite here is mutation-checked and
   new tests should be too.
3. **Execute, don't infer.** For anything logic-shaped, run it. The removed shell registry was
   verified by calling it against real content, not by reading it.
4. **Never run `bun run build` while a dev server is up** — see Running, above.
5. **Ask before starting or stopping servers.** Tejas runs `bun run dev` himself and expects to
   keep control of it. Use `bun run preview` on a spare port (4399) for verification and stop it
   when done. `lsof -nP -iTCP -sTCP:LISTEN | grep node` before building.
6. **Measure performance against the deployment, never localhost.** The font work was a
   network-latency win — two origins removed from the critical path — and is invisible
   locally. Use `performance_start_trace` on the live URL; the Lighthouse MCP tool excludes
   Performance. Close unrelated tabs first: a background Vercel dashboard once polluted a
   trace with a phantom 4,712 ms critical path.

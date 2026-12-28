# Portfolio — Tejas B Chandrashekar

Personal portfolio. A walk through my story, under one big tree: amber autumn in the light theme, blossom by moonlight in the dark one. The sky changes while you
scroll. Light and dark follow the system, and there is a small secret in the sky that changes them.

| Route | What it is |
|---|---|
| `/` | The story |
| `/resume` | The résumé, one printable page (`noindex`) |
| anything else | `404.astro`, in the same scene |
| `/llms.txt` | The same résumé for language models |
| a private address | An earlier design, a street in cross-section. Not linked, `noindex`, and only built when `STREET_PATH` is set |

Fully static, with **no JavaScript framework runtime** and no third-party requests.

---

## Running it

```bash
bun install
bun run dev          # http://localhost:4321
bun run build        # → dist/, fully static, no adapter needed
bun run preview

bun run test         # unit tests
bun run check        # type check; the build does not do this
```

CI runs the tests, the type check and the build on every pull request (`.github/workflows/ci.yml`).

Node 22 is required (see `.nvmrc`) — Astro 7's floor.

---

## Layout

```
src/
  data/
    content.ts          all copy for the public pages, projects, experience
    street.ts           copy that only the street page has
  lib/
    tree.ts             build-time drawing of the tree, the grass, the fallen leaves and the wood rings
    notes.ts            the placeholder guard for recommendations
    themes.ts           the colours of both themes
    theme.ts            switching between them by hand
    ambience.ts         the ambient sound, generated in the browser; loaded once the browser lets it play
    rooms.ts, pager.ts, tabebuia.ts   only for the street page
    modal.ts            the dialog a recommendation grows into; holds the page behind it still
  components/
    letter/             Letter (the page), World (theme and scene, shared with /resume), Scene (tree, sky,
                        ground), Hello, Job, Notes, Sheet (the dialog a recommendation grows into), Signature,
                        Guide (the corner: sections and sound), Sound (the switch), Ctas (every call to action)
    under/              the street page
  pages/                index, resume, 404, llms.txt, [street] (the private page)
  layouts/Shell.astro   document shell, SEO, font preload
```

### The private page

The repo is public, so the address is not in it. Put `STREET_PATH=some-name` in `.env` (ignored by git) and in Vercel
under Settings, Environment Variables. The page is then at `/some-name`. Without it the page is not built.

### Content

Everything user-facing on the public pages lives in `src/data/content.ts`. Nothing else needs touching to
update copy or contact details. A new project also needs a `title` (the result), a `subtitle` (what was done and what it changed) and a place in
`letter.jobs`, under its company, and in `street.ts` (a room or a list). Tests fail until that is done.
The résumé bullets are separate, in `resume`: a new job needs an entry there too.

#### Change copy

1. Edit `src/data/content.ts` on GitHub and choose **Create a new branch for this commit and
   start a pull request**.
2. Wait for CI, then check the Vercel preview link on the pull request.
3. Merge. Vercel deploys `main` by itself; there is no manual deploy step.

---

## Deployment

Static output, no adapter, no server — any static host works.

**Vercel** is configured: `vercel.json` sets the framework, build and install commands, the
output directory, redirects from old addresses, a year of caching for `_astro/` and `fonts/`, and baseline
security headers. Font files have no fingerprint in their name: when a font changes, give the file a new name. Import the repo and it should need no dashboard configuration.

The one thing that isn't obvious: **`engines.node` must be `22.x`, not a range**. Astro 7
requires Node ≥ 22.12, but Vercel resolves `engines.node` against a fixed set of majors and
rejects ranges like `>=22.12.0` with a confusing "invalid Node.js version" error at build
time. `.nvmrc` is *not* consulted by Vercel — it only helps locally under nvm.

`site` in `astro.config.mjs` is the public address. Canonical URLs and Open Graph tags need it: change it with the domain.

---

## Notes

`NOTES.md` says which designs were tried, what was chosen and why.

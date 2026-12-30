# Portfolio — Tejas B Chandrashekar

Personal portfolio. A walk through my story, under one big tree: amber autumn in the light theme, blossom by moonlight in the dark one.
The sun or the moon crosses the sky while you scroll, and sets next to the tree at the end. Every screen size shows the same scene.
Light and dark follow the system, and there is a small secret in the sky that changes them.

Live at **https://tejasshekar.vercel.app**

| Route | What it is |
|---|---|
| `/` | The story |
| `/resume` | The résumé, one printable page (`noindex`) |
| anything else | `404.astro`, in the same scene |
| `/llms.txt` | The same résumé for language models |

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

Node 24 (see `.nvmrc`), the same major version as on Vercel.

---

## Layout

```
src/
  data/
    content.ts          all copy, projects, experience
  lib/
    tree.ts             build-time drawing of the tree, the grass, the fallen leaves and the wood rings
    notes.ts            the placeholder guard for recommendations
    themes.ts           the colours of both themes
    theme.ts            switching between them by hand
    ambience.ts         the ambient sound, generated in the browser; loaded once the browser lets it play
    modal.ts            the dialog a recommendation grows into; holds the page behind it still
  components/
    letter/
      Letter            the page
      World             type, sizes and the scene; shared with /resume and the 404 page
      Scene             the tree, the sky and the ground, moved by the scroll position
      Hello             the first screen
      Job               one job: the story, the work cards, the recommendations
      Row               cards side by side that scroll sideways
      Notes, Sheet      the recommendations, and the dialog they open in
      Ctas              every link to act on
      Guide, Sound      the corner: the list of sections, and the sound switch
      Signature         the drawn name at the end
  pages/                index, resume, 404, llms.txt
  layouts/Shell.astro   document shell, SEO, font preload, page transitions
  styles/               the font faces and a small reset
```

### Content

Everything user-facing lives in `src/data/content.ts`. Nothing else needs touching to
update copy or contact details. A new project also needs a `title` (the result), a `subtitle` (what was done and what it changed) and a place in
`letter.jobs`, under its company. Tests fail until that is done.
The résumé bullets are separate, in `resume`: a new job needs an entry there too, and the two must tell the same facts.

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

The one thing that isn't obvious: **`engines.node` must be one major version (`24.x`), not a range**.
Vercel resolves `engines.node` against a fixed set of majors and
rejects ranges like `>=22.12.0` with a confusing "invalid Node.js version" error at build
time. It also wins over the Node version in the Vercel dashboard: keep the two the same, or every build logs a warning.
`.nvmrc` is *not* consulted by Vercel. It is for CI and for version managers on your computer (nvm, or mise with `idiomatic_version_file_enable_tools`): change it together with `engines`.

`site` in `astro.config.mjs` is the public address. Canonical URLs and Open Graph tags need it: change it with the domain.

---

## Notes

`NOTES.md` says which designs were tried, what was chosen and why.

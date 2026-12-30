# Portfolio of Tejas B Chandrashekar

A walk through my story, under one big tree: amber autumn in the light theme, blossom by moonlight in the dark one.
The sky changes while you scroll, and there is a small secret in it.

**https://tejasshekar.vercel.app**

Built with Astro and TypeScript. Fully static, no framework runtime, no third-party requests.

| Route | What it is |
|---|---|
| `/` | The story |
| `/resume` | The résumé, one printable page |
| `/llms.txt` | The same résumé for language models |

## Running it

Needs Bun and Node 24 (`.nvmrc`).

```bash
bun install
bun run dev          # http://localhost:4321
bun run build        # → dist/
bun run preview      # serves dist/

bun run test         # unit tests
bun run check        # type check; the build does not do this
```

## Where things are

```
src/
  data/content.ts       all copy, projects and experience
  components/letter/    the page and its parts; Letter.astro is the start
  lib/                  the tree drawing, themes, sound, dialog, and the tests
  pages/                index, resume, 404, llms.txt
  layouts/Shell.astro   document shell, SEO, page transitions
```

## Changing the content

Edit `src/data/content.ts`; nothing else is needed.

- The story is in `letter`, the résumé bullets are in `resume`. The two must tell the same facts.
- A new project needs a `title`, a `subtitle` and a place in `letter.jobs`. The tests fail until it has them.

## Deployment

Vercel deploys `main` by itself. CI runs the tests, the type check and the build on every pull request. There are no preview deployments.

- **Node version:** set in `engines` (`package.json`) and `.nvmrc`; change both. `engines.node` must be one major version (`24.x`): Vercel rejects ranges.
- **Fonts** are cached for a year: when one changes, give the file a new name.
- **Domain:** `site` in `astro.config.mjs` must match it.

## More

- `NOTES.md`: which designs were tried, and why this one.
- `CLAUDE.md`: rules and traps for changing the code.

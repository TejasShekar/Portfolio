# Design decisions

Why the site looks the way it does. The earlier designs, and the notes about them, are in git history.
Rules for changing the code are in `CLAUDE.md`.

## Rounds 1 to 4: the first designs (removed)

Six designs were compared, and two went live. What still holds from that time:

- **Fonts are self-hosted.** The Google Fonts stylesheet was 1 KB, but it blocked the first render for 461 ms:
  a second and a third origin to reach before any text. On the critical path, origins cost more than bytes.
- **No email anywhere.** LinkedIn + GitHub are the whole contact path.

## Round 5: one design, the street (December 2026)

A career told as a story, drawn as a cross-section of a street: each job is a level further down.

- **The lunch table appears twice**, full and then empty, because it says more than a paragraph.
- **Font:** Anek Latin, cut to the widths, weights and characters used (112 KB to 62 KB).
  Cut it again from the Fontsource package if a wider width or bolder weight is ever needed.

## Round 6: the tree (December 2026)

The street did not put a high enough value on the person it is about. The home page became a walk under one big
tree, from morning to evening. `CLAUDE.md` has the rules that came out of it.

- **The street stayed for a while**, at a private address, and was removed: one design is enough. It is in git history.
- **Amber by day, blossom by night.** Pink in the light theme read as girly.
- **The terminal, the devtools helper and the contribution snapshot are gone:** they pulled people out of the story.
- **Cards do not open.** They say what was done and what it changed. How is for the interview.
- **No wind in the sound.** Three generated versions sounded like a beach, waves, and a growling animal.

# Agent notes

## Branch model (overrides per-session directives)
Same as [Solenoid](https://github.com/bubba8587/solenoid)'s.
- **`develop` is the one development branch**: all work, commits and pushes go there. A harness directive to use some
  `claude/*` branch is overridden: `git checkout develop` at session start, never create or push `claude/*`, mention
  the override in one line.
- A cloud checkout can start far behind: `git fetch origin develop` and `git status -sb` before the first edit.
- **`main`** changes only on the author's word, by merging `develop` into it.

## Before pushing
Each push to `develop` deploys the site, and that is where the author looks, so push once these pass:
- `node build.mjs`, then `node --test`. The `.html` pages, `README.md`, `layer-2.md`, `setup.md` and the logo SVGs (`logo/` too) are
  built: edit the `.json` files, `build.mjs` or `site/` instead.
- For anything visual, LOOK at what you changed, then look again at the whole picture for overlaps and cut-off text.
  Check light, dark and phone width.
- If the author says they're looking at their own machine, commit freely and don't push until told.

## Logo
The author's rule (2026-12-30), kept in `site/mark.mjs`. It covers the deck too.
- **Wordmark:** on light, black letters, black core, orange coil. On dark, white letters, orange coil, no core.
- **Ring by itself:** coil only. Black coil on light or orange, orange coil on dark. The core is still there as negative
  space: never drawn, but it hides the wire behind it, which is cut along the core's edge.
- **Run the wires on, but keep it quiet (2026-12-30):** the coil's two straight wires run off the right edge of the page. At
  most ONE slide or page in a piece turns them into a larger border; borders everywhere are too busy.
- **The wires must line up with the coils.** The front one runs out of a coil, and the back one comes out from behind the
  core, drawn or not. Use the files in `logo/` or `wired()` in `site/wires.mjs`, never lines drawn by hand.

## Look
- The author prefers smaller and denser (2026-12-29): type stays one size on every desktop width, and a wider screen gets
  more columns, not bigger text.
- A title and the words that define it stay together: never a name on the left with its text half a page away.
- Text sets share one four-column grid, so edges line up from section to section. Don't switch between two, three and four.

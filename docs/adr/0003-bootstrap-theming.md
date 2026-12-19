# ADR 0003: How Bootstrap gets the church's colours and fonts

- **Status:** proposed
- **Date:** 2026-12-16
- **Decided by:** not decided yet; proposed by a design reviewer for the church tech team; recorded by Claude (claude-fable-5-2)

## Context

ADR 0001 chose Bootstrap 5.3 from npm, "themed with our own tokens", and `CLAUDE.md` places the tokens in `src/styles/tokens.css`. The mockup does the same thing in miniature: it loads Bootstrap's compiled CSS and sets `--bs-primary`, `--bs-link-color` and friends in `style.css`.

That does not theme Bootstrap. Measured on the mockup (review of 2026-12-16):

- Links compute to `rgb(13, 110, 253)`: Bootstrap 5.3 colours links from `--bs-link-color-rgb`, not `--bs-link-color`.
- `.btn-outline-primary` computes to the same blue: each button variant carries its own hard-coded `--bs-btn-*` values.
- `.btn-primary` is navy only because the mockup overrides five of its variables by hand; its focus ring and active border are still Bootstrap's blue.
- A custom `.btn-gold` class gets no focus ring, because `--bs-btn-focus-shadow-rgb` is never defined for it.

So a tokens file alone leaves default blue wherever nobody thought to override it, and the failure is silent. The approach has to be chosen before the Astro project is scaffolded.

Options:

- **A. Compile Bootstrap from Sass with our values.** Set `$primary`, `$link-color`, `$body-color`, the font variables and so on, then import Bootstrap's `scss`. Every component, hover shade and focus ring is derived. Checked on 2026-12-16: Bootstrap 5.3.9 compiles with `sass` 1.109.0 and the output carries the navy and teal throughout; it does **not** compile with `sass` 2.1.0, the current release (`Undefined operation "red(#2e7d7a) > 0"` in Bootstrap's `_functions.scss`). So this option adds a dev dependency pinned to the Sass 1.x line, with its deprecation warnings silenced, until Bootstrap 6 (in alpha) is usable.
- **B. Keep Bootstrap's compiled CSS and override its CSS variables on purpose.** One file sets the root variables Bootstrap really reads (`--bs-link-color-rgb`, `--bs-link-hover-color-rgb`, `--bs-primary-rgb`, the body and font variables) and the full `--bs-btn-*` set for each button variant we use, including the focus ring. No new dependency. The risk is the one the mockup shows: a variant nobody overrode. A test closes it.
- **C. Use Bootstrap for layout only** (grid, spacing, reboot, utilities) and write our own small component classes on the tokens. Least CSS and no surprises, but it moves away from "the team knows Bootstrap".

## Decision

Proposed, for the tech team to accept or change:

- **Option B.** Bootstrap's compiled CSS from npm, plus one override file, `src/styles/bootstrap-theme.css`, loaded right after it. It maps our tokens onto Bootstrap's root variables and onto every component variant the base components use.
- **Only listed variants are allowed.** The override file is the list. Using a Bootstrap variant that is not in it (for example `.btn-outline-secondary`) means adding it there first.
- **Custom button classes define the whole variable set,** including `--bs-btn-focus-shadow-rgb`, so they get a focus ring.
- **A guard test.** One Playwright test loads the home page in both languages and fails if any link, button or focus ring still uses one of Bootstrap's default blues (for example `rgb(13, 110, 253)`).

## Consequences

- No Sass, no pinned legacy compiler, nothing new to approve under "ask before adding any dependency".
- Hover, active and focus shades are written by hand per variant instead of derived. For the three or four variants the designs use, that is about a dozen lines each.
- The guard test must exist before the first component is built, or the mockup's problem comes back.
- Revisit when Bootstrap 6 is released: if it themes fully through CSS variables, the override file shrinks; if the overrides have sprawled by then, reconsider option A.
- `DESIGN.md` keeps the rule "don't use raw hex values in components"; the override file is the one more place, besides `tokens.css`, where Bootstrap's own variable names appear.

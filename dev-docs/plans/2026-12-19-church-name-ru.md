---
title: Use the Russian church name «Новая жизнь» everywhere
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-19
---

# Use the Russian church name «Новая жизнь» everywhere

## Goal

The site and the project rules use the Russian church name Церковь «Новая жизнь» instead of Церковь «Новой Жизни».

## Context

- The case study wrote the name as «Новой Жизни»; the old site uses «Новая жизнь». This was an open question for the pastor. On 2026-12-19 the owner decided: Церковь «Новая жизнь», on the Russian and Ukrainian pages.
- The name in quotes does not decline: «церкви «Новая жизнь»».
- The English page shows the Russian name next to New Life Church, so it changes too (the rule "both names on every page" stays).
- The Ukrainian page keeps the Russian name as the church's official name, marked `lang="ru"`.

## Plan

1. Replace every form of the old name in the mockup pages (`en.html`, `ru.html`, `uk.html`: title, description, header, hero, sermon caption, about, footer) and in the start page `index.html`.
2. Update `CLAUDE.md`, `DESIGN.md` and the root `index.md`.
3. Leave `log.md` and older plans as they are: they record history.
4. Check all three pages in the browser at desktop and phone width; commit and push.

## Verification

- No form of «Новой Жизни» is left in the site files or rules; every page shows Церковь «Новая жизнь».
- No header wraps or overflow at 375 and 1280 px.

## Implementation notes

- Done as planned: 19 replacements in the mockup (EN 4, RU 8, UK 6) and the start page `index.html` (1); `CLAUDE.md` (2), `DESIGN.md` (1), root `index.md` (1). The declined form «церкви «Новой Жизни»» became «церкви «Новая жизнь»».
- `log.md` and earlier plans keep the old name: they are history.
- Verified: no «Новой Жизни» left in the three pages; at 375 and 1280 px no horizontal overflow and the header height is unchanged (118 / 61 px).

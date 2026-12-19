---
title: Name section 05 "Christianity" and add it to the main menu
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-19
---

# Name section 05 "Christianity" and add it to the main menu

## Goal

Section 05 of the mockup is titled «Христианство» / "Christianity" / «Християнство», and the main menu has a matching item right after «О нас» that jumps to it.

## Context

- Section 05 (cards "Why God?" and "Why Jesus?") had a placeholder title, «[Заголовок раздела]», an open question for the team.
- The owner chose the title and, out of four placement options (menu, third hero button, quiet link under the hero buttons, menu plus link), chose the main menu. The English and Ukrainian titles are translated by the agent at the owner's request.

## Plan

1. In `en.html`, `ru.html`, `uk.html`: set the section 05 title, drop its placeholder style, give the section `id="faith"`.
2. Add a menu item after «О нас» linking to `#faith`.
3. Check that the menu still fits on one line at 1200 and 1280 px in all three languages and that the link lands on the section heading below the sticky header.
4. Update `DESIGN.md` if it lists the title as open; commit, push, log.

## Verification

- Menu: «О нас · Христианство · События · Служения · Проповеди · Контакты» (and EN/UK equivalents) on one line at ≥ 1200 px; no overflow at 375 px.
- The link jumps to section 05 with the heading visible.

## Implementation notes

- Done as planned in `en.html`, `ru.html`, `uk.html`: section 05 has `id="faith"` and the title "Christianity" / «Христианство» / «Християнство» (placeholder style removed); the menu has a second item linking to `#faith`.
- Change from the plan: with six items the Russian header was 42 px too wide at 1200 px (the Give button went past the edge). `style.css` now tightens the menu link padding (Bootstrap's `--bs-navbar-nav-link-padding-x`, .25rem) and the gap of the header actions between 1200 and 1399 px. The older rule that set `padding-inline` on `.nav-link` never applied (Bootstrap's selector is more specific); left as is.
- `DESIGN.md` header and lists lines updated.
- Verified: EN, RU, UK at 375, 1200, 1280 and 1400 px: no overflow, header on one line (61 px) from 1200 px, collapsed below; the link lands on the section heading below the header (192 px from the top, header ends at 61 px).

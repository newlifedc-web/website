---
title: First menu item becomes "About us" and links to the About section
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-19
---

# First menu item becomes "About us" and links to the About section

## Goal

The first item of the mockup's main menu reads «О нас» / "About us" / «Про нас» and takes the visitor to section 03 «Кто мы» / "Who we are" / «Хто ми».

## Context

The item was «Я здесь впервые» / "I'm new" / «Я тут уперше» and pointed to the top of the page (`#new`). The owner asked to rename it and link it to the About section, and to translate the label into English and Ukrainian. The hero button «Я здесь впервые» (to `#visit`) stays as it is.

## Plan

1. In `en.html`, `ru.html`, `uk.html`: change the label of the first menu item and its link from `#new` to `#about`.
2. Check in the browser that the item jumps to the About section and the heading is not hidden under the sticky header, at desktop and phone width.
3. Commit and push; update `log.md`.

## Verification

- The menu shows «О нас» / "About us" / «Про нас»; a click scrolls to section 03 with its heading visible; the phone menu closes after the tap.

## Implementation notes

- Done as planned in `en.html`, `ru.html`, `uk.html`: the first menu item reads "About us" / «О нас» / «Про нас» and links to `#about`. The Ukrainian label was translated by the agent at the owner's request (the UK page is an AI draft anyway).
- The hero section keeps `id="new"`; the hero button «Я здесь впервые» still goes to `#visit`.
- The menu order no longer follows the page order (About is section 03, after Events); left as the owner asked.
- Verified: the link jumps to section 03 and its heading sits below the sticky header (192 px from the top at 1280 px; header ends at 61 px); the phone menu closes after the tap. The in-app test browser does not animate smooth scrolling, so the jump was checked with instant scrolling; real browsers scroll smoothly.

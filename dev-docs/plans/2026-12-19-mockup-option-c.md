---
title: Rebuild the home page mockup in design option C ("Bulletin")
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-19
---

# Rebuild the home page mockup in design option C ("Bulletin")

## Goal

The mockup pages (`en.html`, `ru.html`, `uk.html`) use the owner's chosen design, option C "Bulletin" from the mockup review's design options, while keeping every PayPal link, all four social links and the three languages.

## Context

- The mockup review (open PR from a contributor, `dev-docs/reviews/2026-12-16-home-page-mockup.md`) offered three directions, A, B and C, on a Claude design canvas. On 2026-12-19 the owner chose C and asked to apply it now, replacing the current layout.
- C keeps `DESIGN.md` (colours, Lora and Inter, navy header and hero): a narrow left rail and a wide column, numbered sections on hairline rules, the Sunday card set like a timetable, Camp Pearl under Events only, a language switch with native labels, and the switch and Give reachable on the phone without opening the menu.
- The canvas source could not be read, only viewed; the layout is rebuilt from the desktop view by hand.
- The review's measured build requirements are applied where they are cheap in a static mockup: brand colours on links and buttons (no Bootstrap blue), visible focus, `scroll-padding-top` for the sticky header, no `hyphens: auto` in running text, 44 px touch targets for the language switch and social icons.

## Plan

1. Rewrite `dev-docs/mockup/style.css` for C: rail-and-column sections, hairline rules, section numbers, timetable card, event rows, focus ring, brand link and button variables.
2. Rewrite `en.html`, `ru.html`, `uk.html` with the C structure. Texts are reused exactly from the current pages; nothing is newly translated. The faith section keeps C's visible placeholder title, since its wording is an open question for the team.
3. Keep: PayPal links (header and contact band), YouTube, Facebook, Instagram and Telegram links, language links between the three pages, draft banner, `noindex`.
4. Update `DESIGN.md` (layout pattern, footer with four icons), `CLAUDE.md` "Where things are now", the mockup `index.md`, `log.md`; sync the local review copies outside the repo.

## Out of scope

Real content decisions from the review (EN/RU wording differences, the charity's name, the faith section title), the Astro build, ADR 0003.

## Verification

- All three pages at 375, 768 and 1280 px: no horizontal overflow, header language switch and Give visible without opening the menu.
- Every PayPal and social link present on each page; language links point to the right files.
- Links and buttons computed colours are not Bootstrap's default blue.

## Implementation notes

- Done as planned. The option C canvas could not be read as code, only viewed, so the layout was rebuilt by hand from the expanded desktop frame; the phone layout follows the review's requirements rather than C's phone frame.
- The three pages are generated from one template with the previous pages' texts, so EN, RU and UK keep the same structure. No text was newly written except the faith section's placeholder title (`[Section title]` and its RU/UK equivalents), which marks an open question.
- Deviation: the menu collapses below 1200 px (not 992 px), because the Russian menu, language switch and Give do not fit on one line at 992–1199 px. Below that width, language and Give sit on a visible second header row.
- Files: `dev-docs/mockup/en.html`, `ru.html`, `uk.html`, `style.css`, `index.md`; `DESIGN.md`; `CLAUDE.md`; `index.md`; `log.md`; `README.md` (broken demo link fixed).
- Verified in a browser: all three pages at 320, 375, 768, 1100 and 1280 px have no horizontal overflow; language switch and Give are visible without opening the menu at every width; 2 PayPal links and 4 social links per page; language links point to the right files with the current page marked; no link or button computes to Bootstrap blue; language and social targets are at least 44 × 44 px. At 320 px the RU/UK header takes three short rows.
- Follow-ups: name the faith section; the review's open wording questions; ADR 0003 still to accept.

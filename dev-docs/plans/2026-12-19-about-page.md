---
title: Separate "About us" page in the mockup (EN, RU, UK)
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-19
---

# Separate "About us" page in the mockup (EN, RU, UK)

## Goal

The mockup has an "About us" page per language in the option C design, with the content of the old site's about page; the menu item "About us" and a new link "More about our church →" in section 03 of the home page open it.

## Context

- Old pages: `newlifedc.org/ru/about-us/` (Russian) and `newlifedc.org/about/` (English). The English text was written separately, not translated from the Russian, so each language keeps its own text exactly as given.
- The owner asked for the old content in the new design (fonts, colours, layout of option C).
- There is no Ukrainian original: the Ukrainian page is translated from the Russian by the agent, like the rest of the AI-draft UK mockup.
- The church name follows the 2026-12-19 decision: Церковь «Новая жизнь».

## Plan

1. Mockup files `en-about.html`, `ru-about.html`, `uk-about.html`, generated from the same template as the home pages (same header, contact band and footer).
2. Page content: page hero (navy, title), then numbered sections 01 "Who we are", 02 "Our people/community", 03 "Our pastor/leadership", 04 "Core values" (eight values as a numbered list), 05 Sunday times and address with directions, then the contact band.
3. Links: menu "About us" → the about page of the same language; other menu items on the about page go to the home page sections; the language switch on the about page goes to the other about pages; the brand goes home. Home section 03 gets "Подробнее о церкви →" / "More about our church →" / "Детальніше про церкву →".
4. The pastor's personal email from the old page is left out until the pastor agrees to publish it (rule: only the church's public contacts).
5. CSS in `style.css` for the page hero and the values list; `index.md`, `DESIGN.md`, `log.md`.
6. Show the owner before committing.

## Verification

- All three about pages at 375, 1200 and 1280 px: no overflow, header on one line from 1200 px; every menu, language and brand link goes to an existing page or section.
- Texts match the old pages (apart from the church name and the left-out email).

## Implementation notes

- Done as planned: `en-about.html`, `ru-about.html`, `uk-about.html` generated from the home template (same header, contact band, footer); menu "About us" and the new home link "Подробнее о церкви →" / "More about our church →" / "Детальніше про церкву →" open them; on the About page the language switch goes to the other About pages and the other menu items to the home page sections.
- Added after the owner's review (2026-12-19): the three photos of the old about page in sections 01–03 (`img/`): church building, congregation group photo (children included), pastor portrait. Text on the left, photo on the right; alt text per language. The owner decided to publish all three; the project rule asks for consent for photos of people and parents' consent for children, so this decision is recorded in `log.md` and `img/index.md`.
- Texts: RU and EN copied from the old pages exactly, apart from the church name «Новая жизнь» and the left-out pastor email (needs his OK). UK translated by the agent from the Russian.
- `style.css`: page hero, `.prose`, `.values-list`, `.about-photo`.
- Verified: all three pages at 375, 768, 1200 and 1280 px: no overflow, header on one line from 1200 px, every internal link resolves, photos load (e.g. 332 × 249 px at 1280 px; portrait 261 × 282 px).
- Follow-ups: the pastor confirms his biography text, the photos and whether to publish his email.

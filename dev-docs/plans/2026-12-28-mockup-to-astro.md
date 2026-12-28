---
title: Move every page of the mockup to the Astro site (EN and RU)
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-28
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-28
---

# Move every page of the mockup to the Astro site

## Goal

The new site shows everything the mockup shows, in English and Russian, and every text lives in a content file that can be edited without touching code.

## Context

- The scaffold (`2026-12-28-astro-scaffold.md`) holds a home page and two sample events. The owner expected to see the content moved from the old site in the past days, and asked to move all of it now instead of in January and February.
- The mockup keeps its pages and its address. It is the reference for texts, pictures and design.
- Ukrainian stays in the mockup: it is not part of version 1 until the team decides.
- Events are added and removed by hand (owner's decision of the same day).

## Plan

1. **Texts and pictures.** A one-off script reads the mockup's HTML and writes content files, so no text is retyped. Pictures move to `src/assets/`; their publication was approved for the mockup.
2. **Collections.** `ministries`, `articles` and `about` as Markdown; `home` and `welcome` (schedules, short lists) and photo `galleries` as YAML. Same fallback to the original language as events.
3. **Events.** Add the New Year's Eve celebration and the Youth Congress. A field `bodyLang` marks an announcement kept in its original language under a translated title.
4. **Pages.** Full home page (timetable, video, events with the next Sunday's date, about, ministries, Christianity carousel, how to help), About, "I'm new here", ministries, articles, photo gallery with a large view. Full menu.
5. **Checks.** A one-off script compares the text, links and pictures of every new page with its mockup page. Browser tests cover every page.
6. **Records.** Indexes, `log.md`, `CLAUDE.md`, schedule note in the v1 scope plan.

## Out of scope

- Changes to texts or design; open questions to the pastor stay open.
- Ukrainian, analytics, other photo galleries of the old site.
- Publishing: the owner looks at the result first.

## Verification

- Text comparison with the mockup: no missing words, links or pictures.
- `npm run check` and browser tests (axe, phone and desktop) pass.
- Every page type looked at in a browser in both languages.

## Implementation notes

- 15 pages per language, 30 in all, plus "not found". A script turned the mockup's HTML into the content files.
- The comparison found one lost sentence (Helping Hands, EN), now restored. What still differs is the form of dates: every date shows the year, and Russian times use 24 hours ("21:00" instead of "9:00 вечера") outside the pastor's own text.
- Astro's smart quotes are off, so quotes and dashes stay as the church wrote them.
- Numbers of the values on the About page are navy instead of teal: teal on cream had a contrast of 4.41, AA needs 4.5. The mockup still has the old colour.
- Tests replace YouTube's player with an empty page: its own accessibility faults are not ours.
- `helpNote`, `bodyLang`, `gallery` and `imageFirst` are new fields; `src/content.config.ts` explains them.
- Not checked: a real phone, and the publishing workflow (runs after the first push).

---
title: Ukrainian as the third language of the Astro site
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2027-01-01
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2027-01-01
---

# Ukrainian as the third language of the Astro site

## Goal

Every page of the new site exists in Ukrainian at `/uk/`, edited in Markdown like the other languages.

## Context

- The mockup had Ukrainian, the Astro site did not. The owner decided on 2027-01-01 to add it in full, which changes the version 1 scope.
- The mockup and the new site look alike, and people opened the old one by mistake.

## Plan

1. Add `uk` to the languages, interface texts, dates, content schema and routes.
2. Move the 15 Ukrainian mockup pages to content files; translate the two policies as drafts.
3. Name the real language in the "Available only in …" notice; Ukrainian falls back to Russian first.
4. Put a banner with a link to the new site on every mockup page, and point the start page to the new site.
5. Update tests, guides, `CLAUDE.md`, `DESIGN.md`, indexes and `log.md`.

## Out of scope

Proofreading by a fluent speaker. Translating announcements that the church wrote in Russian or English only.

## Verification

`npm run check`, browser tests in three languages, comparison of every Ukrainian page with the mockup, no sideways scrolling from 320 to 1280 px.

## Implementation notes

- The Ukrainian text is an AI draft; the banner on Ukrainian pages says so. It needs a fluent reader before launch.
- Announcements of events stay in their original language with a notice, as in the mockup.
- `src/lib/church-names.ts` replaces four copies of the same name order.

---
title: Apply the mockup polish of pull request 3 to all pages
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# Apply the mockup polish of pull request 3 to all pages

## Goal

The fixes of `2026-12-19-mockup-polish.md` (alignment, line breaks, contrast, focus rings) work on the current mockup, on every page and in every language.

## Context

Pull request 3 was made before the event, ministry, welcome and article pages and conflicts with them in five files. Its CSS, `DESIGN.md`, `scripts/` and plan merge cleanly.

## Plan

1. Take `style.css`, `DESIGN.md`, `index.md`, `scripts/` and the original plan from the clean part of the merge.
2. Apply the markup changes to all mockup pages: rail columns, button groups, arrows, footer, address and `lang` attributes.
3. Let `scripts/nbsp.mjs` handle every page of the mockup by default, and run it.
4. The focus ring becomes navy on light backgrounds (design layer: approved by the owner on 2026-12-25).
5. Show the owner locally before publishing; then close the pull request with a reference.

## Verification

- All pages at 320, 375, 768, 1024, 1200 and 1280 px without overflow; links resolve; the measured problems are gone; page text is unchanged apart from spaces.

## Implementation notes

- Applied as planned to all 45 mockup pages; the pull request itself was not merged.
- `scripts/nbsp.mjs` now takes every `.html` file of the mockup by default instead of three fixed files.
- Not carried over: the fixes for the old camp row and the two faith cards, which no longer exist in that form.
- Checked: page text (ignoring spaces) and links are identical to the published version on all 45 pages; no overflow at 320, 375, 768, 1024, 1200 and 1280 px; contact buttons equal on phones; the Give button ends at the content edge; the header has two rows at 320 px (RU and UK home pages); contrast of the translation note 5.38, section numbers on cream 10.46, focus ring on white 11.48.
- Not checked: a real phone, and axe-core.
- Follow-ups: close pull request 3 with a reference to this change; the open team decisions listed in `2026-12-19-mockup-polish.md`.

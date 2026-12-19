---
title: Replace the "NL" placeholder with the dove badge in the mockup header and footer
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-19
---

# Replace the "NL" placeholder with the dove badge in the mockup header and footer

## Goal

The mockup's header and footer show the church's dove-and-book mark in a gold circle instead of the "NL" placeholder, in all three languages, with the previous version easy to restore.

## Context

- `DESIGN.md` lists the logo as open: the mockup used an "NL" placeholder.
- The owner liked logo concept C: a gold circle with the dove and open book taken from the church's old logo, traced to a vector outline, the dove slightly bolder. The owner asked to put it in the header (top left) and the footer, to keep the old version for rollback, and to see the result before it is committed.
- The badge is decorative next to the church names, which stay as text (both names are required), so it gets an empty `alt`.

## Plan

1. Add `dev-docs/mockup/logo-badge.svg` (200 × 200 viewBox, gold circle, navy mark).
2. In `en.html`, `ru.html`, `uk.html`, replace the two "NL" marks (header and footer) with the badge image, 44 px; add its CSS to `style.css`.
3. Show the result to the owner before committing.
4. Before committing, tag the current `main` as `mockup-before-logo` and push the tag, so the "NL" version can be restored with one command.
5. Update the mockup `index.md`, `DESIGN.md` (Open: logo), `log.md`.

## Out of scope

Favicon and social avatars, the pastor's approval of the logo, a hand-drawn final version of the mark.

## Verification

- Header and footer show the badge on all three pages, at desktop and phone width, with no layout change or overflow.
- The tag `mockup-before-logo` exists on GitHub and points to the commit before this change.

## Implementation notes

- Done as planned. The owner saw the result locally before the commit and approved it.
- Tag `mockup-before-logo` (annotated) points to commit `1fd420e`, the option C mockup with the "NL" mark, and is pushed to GitHub. To restore the old mark in the mockup: `git checkout mockup-before-logo -- dev-docs/mockup/en.html dev-docs/mockup/ru.html dev-docs/mockup/uk.html dev-docs/mockup/style.css`, then commit.
- The badge was traced from the old logo image (500 × 145 px PNG) with marching squares; the dove outline is thickened with a 3.5-unit stroke, the book keeps thin page lines. Source files for other sizes and a navy version stay outside the repo until the logo is approved.
- Files: `dev-docs/mockup/logo-badge.svg` (new), `en.html`, `ru.html`, `uk.html`, `style.css`, `index.md`; `DESIGN.md`; `log.md`.
- Verified: on all three pages at 375 and 1280 px the badge loads in the header and footer (40 / 44 px), the header height is unchanged, no horizontal overflow.

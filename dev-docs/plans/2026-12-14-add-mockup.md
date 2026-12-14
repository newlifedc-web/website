---
title: Add the home page mockup to the repository
status: done # planned | in-progress | done | abandoned
requested_by: developer (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-14
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-14
---

# Add the home page mockup to the repository

## Goal

The team (Eddie included) can see the EN/RU home page mockup on GitHub, and `DESIGN.md` points to a copy inside the repository.

## Context

- The mockup of 2026-11-23 lived outside the repository in `../design-mockup/`, with share files (PDF, PNG) made for the pastor.
- The repository is public. The PNG/PDF screenshots contain a YouTube video frame showing children, which our photo rule forbids without parents' consent.

## Plan

1. Copy `en.html`, `ru.html`, `style.css` into `dev-docs/mockup/`; add its `index.md`.
2. Leave out the screenshots and the PDF.
3. Point `CLAUDE.md` and `DESIGN.md` to `dev-docs/mockup/`; update `dev-docs/index.md` and `log.md`.

## Out of scope

- No changes to the mockup's design or text.

## Verification

- Indexes complete; staged files scanned for personal data; the mockup opens from GitHub's file view.

## Implementation notes

- Done as planned. The copy in `dev-docs/mockup/` is now the one to edit; the folder outside the repository keeps only the share files for the pastor.

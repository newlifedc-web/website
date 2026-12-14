---
title: Record the owner's decisions on the open TBD items
status: done # planned | in-progress | done | abandoned
requested_by: developer (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-13
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-13
---

# Record the owner's decisions on the open TBD items

## Goal

The six items marked `TBD (owner)` in the guidelines are replaced by the owner's answers, and the decisions with their reasons are in an ADR.

## Context

The owner answered on 2026-12-13:

1. Merge approval: either tech-team member who is not the author.
2. Git until launch: commit directly to `main`.
3. Hosting: GitHub Pages.
4. A missing translation: show the original with a notice.
5. Accessibility: WCAG 2.2 AA, browser and accessibility tests in CI.
6. `Co-Authored-By` trailer: yes, on commits made with AI help.

## Plan

1. Write `docs/adr/0002-hosting-workflow-content.md`.
2. Update `CLAUDE.md` (team, stack, architecture, tests, git, identity), `DESIGN.md` (accessibility) and `docs/adr/0001-stack.md` (hosting no longer open).
3. Update `docs/adr/index.md`, this folder's `index.md`, `log.md`, and `../START-HERE.md` outside the repo.

## Out of scope

- How the pastor previews changes before they go live: GitHub Pages has no preview link per branch. Left open for the owner (see ADR 0002, Consequences).
- No tooling or config files.

## Verification

- No `TBD (owner)` left for these six items; indexes complete, links resolve.

## Implementation notes

- Done as planned. The only new open item is the pastor's preview method, which follows from choosing GitHub Pages.

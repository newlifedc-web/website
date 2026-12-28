---
title: Record the mockup review, its open questions and three design options
status: done # planned | in-progress | done | abandoned
requested_by: design reviewer
created_by: Claude (claude-fable-5-2)
created_at: 2026-12-16
implemented_by: Claude (claude-fable-5-2)
completed_at: 2026-12-16
---

# Record the mockup review, its open questions and three design options

## Goal

The team can read, in the repository, what a review of the public home page mockup found, which questions need a person's decision, and where to see three alternative design directions. Index summaries that went stale on 2026-12-14 are correct again.

## Context

- The mockup went public on GitHub Pages on 2026-12-14 for group review, and a Ukrainian page was added the same day.
- A reviewer was asked for design suggestions. The review also found content and tooling questions that do not depend on which design is chosen.
- The launch target has moved from the 2027-01-10 demo to Easter 2027, so findings tied to the old date are dropped.
- Hosting, Ukrainian at launch and the translation rule are being reconciled by the tech team; this change does not touch them.

## Plan

1. Add `dev-docs/reviews/` with an `index.md` and the review of 2026-12-16: link to the design options, what holds up, open questions, measured requirements for the build.
2. Add `docs/adr/0003-bootstrap-theming.md` with status `proposed`: the mockup shows that setting a few CSS variables does not theme Bootstrap; lay out the options with what was verified.
3. Correct stale index summaries: root `index.md` (start page links) and `dev-docs/index.md` (mockup languages).
4. Update affected `index.md` files and append to `log.md`.

## Out of scope

- No change to the mockup pages, `style.css` or `DESIGN.md`. Page-level fixes wait for the design decision.
- No change to `CLAUDE.md`, to earlier `log.md` entries or to earlier plans. The stale lines and the personal name found there are listed in the review for the tech team.
- No decision on hosting, Ukrainian, the translation rule or contributor commits: they are listed as questions.
- The design options are linked, not copied into the repository.

## Verification

- Every tracked file and folder is listed in its folder's `index.md`; all relative links resolve.
- The ADR's claims about Sass were checked by compiling Bootstrap 5.3.9 with `sass` 1.109.0 and 2.1.0.
- No personal names or emails in any changed file.

## Implementation notes

- Done as planned. Files added: `dev-docs/reviews/index.md`, `dev-docs/reviews/2026-12-16-home-page-mockup.md`, `docs/adr/0003-bootstrap-theming.md`, this plan. Files changed: `index.md`, `dev-docs/index.md`, `dev-docs/plans/index.md`, `docs/adr/index.md`, `log.md` (two entries appended).
- The commit comes from a reviewer's own GitHub account with a GitHub `noreply` address, not the church identity: a contributor has no access to the deploy key. The review lists this as a question for the team.
- 2026-12-19: rebased onto `main` after the launch-date commits of 2026-12-18. The note in the review about the launch date in `CLAUDE.md` was removed because the team had already fixed it. The pull request moved from a fork to a branch in this repository.
- Follow-ups: the team answers the review's open questions; ADR 0003 is accepted or changed before the Astro scaffold; a design direction is chosen before any page-level fix.

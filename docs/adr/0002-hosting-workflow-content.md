# ADR 0002: Hosting, git workflow, translations and accessibility

- **Status:** accepted
- **Date:** 2026-12-13
- **Decided by:** church tech team (developer); recorded by Claude Code (claude-opus-5-5)

## Context

ADR 0001 left hosting open, and the first version of `CLAUDE.md` marked several workflow choices as owner decisions:

- who approves merges;
- how to use git while the team has one GitHub account;
- what a visitor sees when a page exists in one language only;
- the accessibility target;
- whether AI-assisted commits carry a trailer.

## Decision

- **Hosting: GitHub Pages** with the custom domain `newlifedc.org`, deployed by GitHub Actions from `main` after the check passes. Simplest option from the case study; no extra account for builds.
- **Git until launch:** commits go directly to `main`; the local check must pass before every push.
- **Git from launch** (before the DNS switch): a branch per change → pull request → approved by **either tech-team member who is not the author** → merge to protected `main` = live. Each team member has their own GitHub account in the church organization.
- **Missing translation:** if an entry exists in one language only, the other language shows the original text with a notice ("Available only in Russian" / «Доступно только на английском»), using Astro's i18n fallback. Never a machine translation.
- **Accessibility: WCAG 2.2 AA.** Playwright end-to-end tests with axe checks run in CI on every push.
- **AI trailer:** commits made with an AI agent end with a `Co-Authored-By: Claude …` line naming the model. The commit author stays the church account.

## Consequences

- **Pastor preview is still open.** GitHub Pages publishes only `main`: there is no preview link per branch, which the case study asks for. Options to decide before launch:
  - screenshots or PDF, as with the mockup;
  - a local preview shown in person;
  - a second Pages site for drafts;
  - moving hosting to Cloudflare later (new ADR).
- Committing straight to `main` is fast now but gives no review; the rule ends at launch, and branch protection must be switched on then.
- E2E tests in CI make each run slower (a browser install), but are free on a public repository.
- Russian-only announcements stay visible to English-speaking visitors, with a clear notice.

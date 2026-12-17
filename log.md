# log.md

Append-only change log (newest at the bottom). Format and types: see "Repo wiki" in CLAUDE.md.

## [2026-12-13] plan | Project guidelines

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-13-project-guidelines.md

- Plan to adapt the shared project-guidelines kit to this project's stack.

## [2026-12-13] add | Project guidelines

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-13-project-guidelines.md

- `CLAUDE.md`: project rules adapted from the shared template to Astro 7, Markdown, Bootstrap 5.3, TypeScript 6.0, static hosting; owner decisions not yet made are marked TBD.
- `DESIGN.md`: design spec from the home page mockup (tokens, components, accessibility).
- `docs/adr/0001-stack.md`: stack decision; hosting left open.
- `index.md`, `log.md`, `dev-docs/plans/_template.md`, `docs/adr/0000-template.md`: repo wiki and templates.

## [2026-12-13] decision | Owner decisions on hosting, workflow, translations, accessibility

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-13-owner-decisions.md

- `docs/adr/0002-hosting-workflow-content.md`: GitHub Pages; direct to `main` until launch, then PRs approved by the other team member; original-with-notice for missing translations; WCAG 2.2 AA with axe in CI; `Co-Authored-By` trailer on AI-assisted commits.
- `CLAUDE.md`, `DESIGN.md`, `docs/adr/0001-stack.md`: TBD items replaced; new open item: how the pastor previews changes on GitHub Pages.

## [2026-12-14] add | Git setup with the church identity

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-14-git-setup.md

- `.gitignore`, `.gitattributes`, `.editorconfig`: repo hygiene from CLAUDE.md.
- Local git identity: `newlifedc-web` noreply address; global config untouched.
- `CLAUDE.md`: real GitHub account name and the deploy-key rule.

## [2026-12-14] implement | First push to GitHub

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-14-git-setup.md

- Pushed `main` to `github.com/newlifedc-web/website` (public) over a repository-only deploy key.
- Plan closed with implementation notes.

## [2026-12-14] add | Home page mockup

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-14-add-mockup.md

- `dev-docs/mockup/`: `en.html`, `ru.html`, `style.css` from the mockup of 2026-11-23. Screenshots and PDF left out: they show children in a video frame.
- `CLAUDE.md`, `DESIGN.md`: point to the mockup inside the repository.

## [2026-12-14] change | Mockup: give buttons link to PayPal

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none (small edit)

- `dev-docs/mockup/en.html`, `ru.html`: the four give buttons (header and contact section) open the church's PayPal Giving Fund page, https://www.paypal.com/fundraiser/charity/2238874, in a new tab.

## [2026-12-14] add | Public mockup link on GitHub Pages

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none (small change; Pages is switched on by the developer)

- `index.html`: start page for the Pages site with a draft notice and RU/EN links.
- `.nojekyll`: serve files as they are.
- `dev-docs/mockup/en.html`, `ru.html`, `style.css`: draft banner and `noindex`, since the link may be forwarded and must not compete with the real church site in search.

## [2026-12-14] change | Mockup: Telegram link in the footer

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none (small edit)

- `dev-docs/mockup/en.html`, `ru.html`: Telegram icon after Instagram, linking to the church's Telegram group.

## [2026-12-14] add | Mockup: Ukrainian page and event card fix

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none (mockup change at the owner's request for team testing)

- `dev-docs/mockup/uk.html`: Ukrainian home page. **AI draft translation of `ru.html`**, marked as such in its draft banner; a native speaker must proofread it. The church's official names stay in Russian and English (`lang="ru"` / `lang="en"`).
- `dev-docs/mockup/en.html`, `ru.html`: language switcher EN · RU · UA.
- `index.html`: "Українська" button on the start page.
- `dev-docs/mockup/style.css`, event cards in all pages: fix text overflowing the Dec 13 card in phone landscape (reported by Eddie): the text column can shrink, words hyphenate or wrap, and cards are two per row on medium screens.
- Verified in RU, EN, UK at 375, 844 and 1280 px: no overflow on the page or inside cards.

## [2026-12-14] decision | Ukrainian in the mockup

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none

- The owner asked to add Ukrainian to the mockup now so the team can test it. This is a mockup-only exception to "never machine-translate": the real site still uses human translations only. Whether Ukrainian is in version 1 (the case study puts it out of scope) is decided by the team and the pastor.

## [2026-12-18] decision | Launch target moved to Easter 2027

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none

- The owner confirmed that version 1 launches by Easter 2027 instead of the 2027-01-10 demo, so the team works without deadline pressure. `CLAUDE.md` Status updated.

## [2026-12-18] decision | Launch date: Easter, 2027-03-28

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: none

- The owner chose Western Easter, 2027-03-28, as the launch date. `CLAUDE.md` Status updated.

## [2026-12-18] plan | Version 1 scope and schedule to Easter 2027

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-18-v1-scope.md

- Nine stages from 2026-12-19 to the launch on 2027-03-28, each with a "done when"; one buffer week before the DNS switch.
- `CLAUDE.md` Status now points to this plan.

## [2026-12-16] plan | Mockup review follow-ups

By: Claude (claude-fable-5-2) for a design reviewer · Plan: dev-docs/plans/2026-12-16-mockup-review-follow-ups.md

- Plan to record the review of the home page mockup, its open questions, a proposed theming decision and a link to three design options.

## [2026-12-16] add | Mockup review, design options and proposed ADR 0003

By: Claude (claude-fable-5-2) for a design reviewer · Plan: dev-docs/plans/2026-12-16-mockup-review-follow-ups.md

- `dev-docs/reviews/`: new folder. `2026-12-16-home-page-mockup.md` links three design options (A · Gold line, B · Front door, C · Bulletin), lists what holds up, six open questions, edits left to the tech team and the measured requirements for the build.
- `docs/adr/0003-bootstrap-theming.md`: **proposed**, not accepted. Setting a few `--bs-*` variables does not theme Bootstrap 5.3; proposes one override file plus a guard test. Compiling from Sass was checked: Bootstrap 5.3.9 builds with `sass` 1.109.0 but not with `sass` 2.1.0.
- `index.md`, `dev-docs/index.md`: summaries now mention the Ukrainian mockup page and the reviews folder.
- Not changed: the mockup pages, `style.css`, `DESIGN.md`, `CLAUDE.md`, earlier log entries and plans. Hosting, Ukrainian at launch and the translation rule are left to the tech team.

## [2026-12-19] change | Review branch rebased onto main

By: Claude (claude-fable-5-2) for a design reviewer · Plan: dev-docs/plans/2026-12-16-mockup-review-follow-ups.md

- The two entries of 2026-12-16 above were written on a branch, so they land after the entries of 2026-12-18.
- `dev-docs/reviews/2026-12-16-home-page-mockup.md`: removed the note that `CLAUDE.md` "Status" still named 2027-01-10; the team updated that line on 2026-12-18.
- The pull request now comes from a branch in this repository instead of a fork.

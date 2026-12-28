---
title: Astro scaffold with quality gates and deploy from CI
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-28
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-28
---

# Astro scaffold with quality gates and deploy from CI

## Goal

A small but real Astro site in English and Russian builds from Markdown, passes every quality gate, and is published to GitHub Pages only from a green CI run. The mockup keeps its public address.

## Context

- Stage 2 of `2026-12-18-v1-scope.md` (Jan 4 – 17), started early at the owner's request.
- Stack: ADR 0001; hosting and workflow: ADR 0002. Design: `DESIGN.md` and the mockup (option C). The pastor's formal approval of the design is still open, so page templates stay out of this change.
- Pull request 2 holds ADR 0003 (Bootstrap theming, option B) and a mockup review. It conflicts with `main` in the indexes and the log.
- GitHub Pages now publishes the `main` branch as it is. The team uses the mockup at `/website/dev-docs/mockup/`.
- Until the DNS switch the site lives under `/website/`; after it, at the root of `newlifedc.org`. Links must work in both places.
- Versions checked on npm on 2026-12-28: Astro 7.5, Bootstrap 5.3.9, TypeScript 6.0.3, ESLint 10, Vitest 5, Playwright 1.66. Node 24.

## Plan

1. **Decisions.** Take the documents of pull request 2 into `main` by hand and set ADR 0003 to accepted (option B): Bootstrap's compiled CSS plus one file with our colours.
2. **Project files.** `package.json`, lockfile, `.nvmrc`, `astro.config.mjs` (static output, `/en/` and `/ru/`, site address and base path in one place), `tsconfig.json` (strictest), `.env.example`.
3. **Design layer.** `src/styles/tokens.css` from `DESIGN.md`, `src/styles/bootstrap-theme.css` per ADR 0003, Lora and Inter served from our own site instead of Google.
4. **Layout.** Page head, header with menu and language switch, footer; UI strings in `src/i18n/`; a 404 page.
5. **Events as proof that Markdown works.** An `events` collection with a schema, one helper module, the "Upcoming events" list on a simple home page and one page template. Two real entries: Camp Pearl (EN and RU) and the men's meeting (RU only, to show the "Available only in Russian" notice).
6. **Quality gates.** `npm run check` as described in `CLAUDE.md`, the index lint as `scripts/index-lint.mjs`, a pre-commit hook, unit tests for dates, links and language switching.
7. **Browser tests.** Playwright with axe for the home and event pages in both languages, and the guard test of ADR 0003 against Bootstrap's default blue.
8. **CI and deploy.** One GitHub Actions workflow: checks and browser tests on every push, then deploy from `main` only when green. A daily run rebuilds the site so that past events disappear.
9. **Keep the mockup.** The build copies `index.html` and `dev-docs/mockup/` into the result, so the team's links stay the same. The new site is at `/website/en/` and `/website/ru/`, with a draft banner and `noindex` until launch.
10. **Records.** `CLAUDE.md`, `README.md`, every affected `index.md`, `log.md`.

### Needs the owner's approval

- ADR 0003, option B.
- Two small development tools that are not in the stack table: `eslint-plugin-import-x` (import order) and `eslint-plugin-jsx-a11y-x` (accessibility rules; the original `eslint-plugin-jsx-a11y` does not support ESLint 10). They are not part of the published site.
- In the repository settings, once: **Settings → Pages → Source → GitHub Actions**. The owner does this after the first green run.

## Out of scope

- Templates for the other pages, content migration, galleries, YouTube, analytics (stages 3 – 5).
- Ukrainian: not decided for version 1. Adding a language later means one entry in the config, one strings file and one content folder.
- The pastor's draft links, the Cloudflare account and any DNS change.

## Verification

- `npm run check` and the browser tests pass locally and in CI.
- A broken event file (no date) fails the build.
- Both languages checked in a real browser at desktop and phone width against the mockup.
- After the switch to GitHub Actions, every mockup page still opens at its old address.

## Implementation notes

Built as planned; versions as in the plan. Pages: home and event page in both languages, 404.

Differences from the plan:

- No nightly rebuild and no hiding by date: after seeing the local version, the owner asked for events to be added and removed by hand. `hidden: true` takes an event off the home page, deleting its files removes it.
- No `.env.example`: the site reads no environment variables yet. Add it with the first one.
- One `404.astro` in both languages, because GitHub Pages serves a single 404 page for the whole site.
- The missing-translation rule is our own small helper (`src/lib/translations.ts`), not Astro's `i18n.fallback`: the page keeps its own language, menu and dates, and only the event text is in the other language.
- The menu holds Events and Contact only; the other items come with their pages, so no link is dead.
- Icons are inline SVG files from `bootstrap-icons` instead of its font: less to download.
- `scripts/postbuild.mjs` also runs the `nbsp` pass on the built pages.
- The men's meeting photo stays in the mockup for now; it moves with the content (stage 4).

Verified on 2026-12-28 on the developer's computer: `npm run check` passes (22 unit tests); 23 browser tests pass on desktop and phone sizes with axe (WCAG 2.2 AA), one is phone-only and skipped on desktop; an event file without a date is refused with "date: Required"; home and event pages looked at in a browser at 1280 and 375 px. Not verified yet: the workflow on GitHub and the public address, which need the push and the Pages setting; a real phone.

Follow-ups:

- Owner, once: Settings → Pages → Source → GitHub Actions. Without it the "publish" job fails.
- `npm audit` reports known problems in `svgo` (through Astro) and `markdownlint-cli2`. Both run only at build time on our own files; update when fixed versions appear.
- The "next Sunday" row of the mockup needs a date that changes by itself; without a nightly rebuild it can be set in the visitor's browser, as in the mockup.
- Dependabot is described in `CLAUDE.md` but not set up.
- At launch: `SITE` and `BASE` in `astro.config.mjs`, `DRAFT` in `src/site.ts`, a real start page instead of `index.html`, and no more mockup copy.

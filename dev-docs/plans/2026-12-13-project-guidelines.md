---
title: Project guidelines for the New Life website
status: done # planned | in-progress | done | abandoned
requested_by: developer (church tech team)
created_by: Claude Code (claude-opus-5-5)
created_at: 2026-12-13
implemented_by: Claude Code (claude-opus-5-5)
completed_at: 2026-12-13
---

# Project guidelines for the New Life website

## Goal

The future repository has rules for people and coding agents (`CLAUDE.md`), a repo wiki, templates and a stack ADR, adapted from the shared project-guidelines kit to our stack: Astro, Markdown, Bootstrap, GitHub.

## Context

- The developer supplied a technology-neutral guidelines kit (from another project) and asked for the same rules, made concrete for this project.
- Stack decisions so far: case study of 2026-10-31 and the developer's decisions recorded in `../START-HERE.md` (outside the repo).
- No repository exists yet. `newlife-site/` is the future repo root, so the case study, audio files and internal notes in the parent folder stay out of git.

## Plan

1. Create `newlife-site/` with the kit's structure: `CLAUDE.md`, `index.md`, `log.md`, `docs/adr/`, `dev-docs/plans/`.
2. Replace the kit's database, auth and server sections with what a static site needs: content collections, i18n, static build, no secrets.
3. Write `docs/adr/0001-stack.md` from the decided stack; mark open choices as open.
4. Write `DESIGN.md` from the approved-for-review mockup (`../design-mockup/`).
5. Check current versions on npm and the current Astro upgrade guides (v6, v7) for "Framework notes".
6. Mark every owner decision that is not made yet as `TBD (owner)`; don't invent it.
7. Update indexes and the log.

## Out of scope

- No `git init`, no `package.json`, no Astro project yet.
- No tooling config files (ESLint, Prettier, hooks, CI): the rules name them; they come with the Astro prototype plan.

## Verification

- Every file is listed in its folder's `index.md`; all links resolve.
- No personal names, personal emails or local user paths in any file.

## Implementation notes

- Done as planned. Versions checked on npm on 2026-12-13: astro 7.5.1, bootstrap 5.3.9, bootstrap-icons 1.13.2, typescript 7.0.2 (latest) but `@astrojs/check` 0.9.12 and `typescript-eslint` 8.75.0 support TypeScript up to 6.0.x, so TypeScript is pinned to 6.0.x.
- Astro upgrade guides read: v7 (Rust compiler, Sätteri Markdown, `compressHTML: 'jsx'`, Lightning CSS, `src/fetch.ts` reserved) and v6 (Zod 4 via `astro/zod`, legacy collections removed, `redirectToDefaultLocale` default false, Node 22).
- Owner decisions left as `TBD (owner)`: merge approver, git workflow while there is one account, accessibility target, hosting, the `Co-Authored-By` trailer.
- Index lint script does not exist yet; indexes were checked by hand.

# newlife-site/

Website of New Life Church (Церковь «Новая жизнь»), `newlifedc.org`: a static site built with Astro, Markdown and Bootstrap. Current state: the Astro base with events works; the other page templates come next (`dev-docs/plans/2026-12-18-v1-scope.md`). Start here and follow the folder indexes.

## Folders

- [dev-docs/](dev-docs/index.md) — implementation plans and other working documents for developers
- [docs/](docs/index.md) — technical docs: architecture decision records
- .github/ ([workflows/site.yml](.github/workflows/site.yml)) — checks on every push, publishing from `main` only when they pass
- public/ ([logo-badge.svg](public/logo-badge.svg)) — files served as they are: church mark, also the browser tab icon
- [scripts/](scripts/index.md) — repo scripts: index lint, non-breaking spaces, post-build step
- [src/](src/index.md) — source of the site
- [tests/](tests/index.md) — unit and browser tests

## Files

- [.editorconfig](.editorconfig) — editor settings: UTF-8, LF, two-space indent
- [.gitattributes](.gitattributes) — LF line endings for text, binary marking for images, fonts and PDFs
- [.gitignore](.gitignore) — dependencies, build output, local env files, editor and agent leftovers
- [.nojekyll](.nojekyll) — empty; tells GitHub Pages to serve files as they are, without Jekyll
- [index.html](index.html) — public start page until launch: draft notice and links to the RU, EN and UK mockup pages
- [.markdownlint-cli2.jsonc](.markdownlint-cli2.jsonc) — Markdown rules for website texts
- [.nvmrc](.nvmrc) — Node version
- [.prettierignore](.prettierignore), [.prettierrc.json](.prettierrc.json) — code formatting
- [astro.config.mjs](astro.config.mjs) — Astro settings; the only place with the site's address, languages and fonts
- [eslint.config.mjs](eslint.config.mjs) — code rules
- [package.json](package.json), [package-lock.json](package-lock.json) — commands and exact package versions
- [playwright.config.ts](playwright.config.ts) — browser tests, desktop and phone
- [tsconfig.json](tsconfig.json) — TypeScript, strictest
- [vitest.config.ts](vitest.config.ts) — unit tests
- [README.md](README.md) — GitHub front page: link to the public mockup
- [CLAUDE.md](CLAUDE.md) — rules for coding agents and people: stack, practices, plans, repo wiki, Astro 7 traps
- [DESIGN.md](DESIGN.md) — design spec: colour and font tokens, components, accessibility; read before UI work
- [log.md](log.md) — append-only change log

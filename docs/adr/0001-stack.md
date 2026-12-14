# ADR 0001: Static site with Astro, Markdown and Bootstrap

- **Status:** accepted; hosting decided in ADR 0002
- **Date:** 2026-12-13
- **Decided by:** pastor and church tech team (case study of 2026-10-31; design option chosen 2026-11-23); recorded by Claude Code (claude-opus-5-5)

## Context

The current site runs WordPress with the Divi theme on paid hosting. Several problems are rated high in the case study:

- The editor is slow and saves time out.
- The PHP version is unsupported, so the site gets no security updates.
- The host is slow to respond.
- Only one or two people can edit the site.

The church needs a site that is free to host, fast, secure and easy to hand over, in English and Russian, with the pastor approving content before it goes live.

Options considered for the design layer: (A) a custom Bootstrap theme, (B) the free Astro "Church Starter" theme (Tailwind CSS), (C) a Bootstrap copy of Church Starter.

## Decision

- **Static site, no CMS, no database, no server code.** Pages are Markdown files in GitHub; Astro builds HTML.
- **Astro 7.x** with content collections (Zod schemas) and built-in i18n routing: `/en/` and `/ru/`.
- **Design option A: custom Bootstrap 5.3**, installed from npm, themed with our own tokens. The team knows Bootstrap better than Tailwind.
- **TypeScript (strictest)**, pinned to 6.0.x until the Astro and ESLint tooling supports TypeScript 7.
- **Church-owned accounts only:** a GitHub account on the church address `Media@newlifedc.org` with a church organization; no personal accounts own anything.
- **YouTube:** embed the channel's uploads playlist in privacy-enhanced mode, so the newest service appears without manual edits or an API key.
- **Analytics:** Cloudflare Web Analytics, no cookies.
- **Hosting:** decided in ADR 0002 (GitHub Pages).

## Consequences

- Easier: no server to patch, no hosting bill, full history and undo through git, reviewable changes.
- Harder: every content change goes through a person who can use Markdown and git; members only send text and photos.
- We must keep the site free: check free-tier limits before storing large galleries (see open question on gallery storage).
- Interactive features (forms, comments, sign-in) would need a new ADR, since there is no server.
- Revisit TypeScript 7 when `@astrojs/check` and `typescript-eslint` support it.

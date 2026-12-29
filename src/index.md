# src/

Source of the Astro site. `pages/` and the folders inside `content/` and `assets/` have no index of their own: Astro would turn it into a page.

## Folders

- [assets/](assets/index.md) — pictures that Astro resizes and compresses
- [components/](components/index.md) — parts of pages; the protected design layer is in `components/base/`
- [content/](content/index.md) — all texts and the modules that read them
- [i18n/](i18n/index.md) — interface texts per language
- [layouts/](layouts/index.md) — the page frame: head, header, contact band, footer
- [lib/](lib/index.md) — small helpers for addresses, dates and translations
- pages, one file per page type: [home](pages/[lang]/index.astro), [about](pages/[lang]/about.astro), [welcome](pages/[lang]/welcome.astro), [ministry](pages/[lang]/ministries/[slug].astro), [article](pages/[lang]/articles/[slug].astro), [policy](pages/[lang]/policies/[slug].astro), [event](pages/[lang]/events/[slug].astro), ["not found"](pages/404.astro)
- [styles/](styles/index.md) — design tokens, Bootstrap theme, base styles

## Files

- [bootstrap.d.ts](bootstrap.d.ts) — types for the Bootstrap scripts we call
- [content.config.ts](content.config.ts) — collections and the fields each Markdown file must have
- [site.ts](site.ts) — church facts (address, phone, links) and the `DRAFT` switch

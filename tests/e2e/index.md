# tests/e2e/

Run `npm run build` first, then `npm run test:e2e`. Close `npm run preview` before that: Astro runs one preview server at a time.

## Files

- [events.spec.ts](events.spec.ts) — translation notice, language switch, links, phone menu, mockup address
- [home.spec.ts](home.spec.ts) — next Sunday's date, article carousel, photo gallery
- [pages.spec.ts](pages.spec.ts) — every page: axe (WCAG 2.2 AA), no sideways scroll, no Bootstrap blue, no failed requests
- [site-content.ts](site-content.ts) — reads the content folders, so tests follow the events that editors add and delete

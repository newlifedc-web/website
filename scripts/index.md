# scripts/

Repository scripts without dependencies.

## Files

- [index-lint.mjs](index-lint.mjs) — checks that every file is listed in its folder's `index.md` and that links resolve (`npm run index:lint`)
- [nbsp.mjs](nbsp.mjs) — binds short RU/UK words, the Russian church name and selected phrases with `&nbsp;` in visible HTML text
- [postbuild.mjs](postbuild.mjs) — after `astro build`: runs the `nbsp` pass on the new pages and adds the mockup to the result

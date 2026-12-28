[Demo link »](https://newlifedc-web.github.io/website/dev-docs/mockup/en.html)

## Working on the site

Needs Node 24.

```bash
npm ci          # once, and after package changes
npm run dev     # local site: http://localhost:4321/website/ru/
npm run check   # all checks, before every push
```

Every text is a file in `src/content/`; its [index](src/content/index.md) says which file is which page.

To add an event, copy a file in `src/content/events/ru/` (and `en/`), rename it and change the text. To take a past event off the home page, add the line `hidden: true` under its date; to remove it completely, delete its files. The site is published automatically when the checks pass.

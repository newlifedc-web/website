# src/content/

All texts of the site, and one module per collection that reads them. Edit the files in the folders; the pages follow. `src/content.config.ts` lists the fields each file may have.

## Folders

One Markdown file per page or section, in `en/`, `ru/` and `uk/`. The same file name in every language is the same page, and the name becomes the address. A missing translation is replaced by the text in another language with a notice.

- [events/](events) (example: `events/ru/camp-pearl.md`) — events. To take one off the home page, add `hidden: true` in every language file; to remove it completely, delete the files
- ministries/ ([example](ministries/ru/fortress.md)) — ministry pages and their cards
- articles/ ([example](articles/ru/why-god.md)) — articles about Christianity
- policies/ ([example](policies/ru/privacy.md)) — privacy and children's photos. Change `updated` with every change of the rules; `draft: true` shows that the pastor has not approved the text yet
- about/ ([example](about/ru/who-we-are.md)) — sections of the About page

One YAML file per language, or per gallery:

- home/ ([example](home/ru.yml)) — home page: Sunday times, section titles, values, ways to help
- welcome/ ([example](welcome/ru.yml)) — "I'm new here": weekly schedule, first Sunday, questions
- galleries/ ([example](galleries/camp-pearl-2025.yml)) — photo galleries with captions in every language

Links in YAML texts: `[text](https://…)` to another site, `[text](/events/camp-pearl/)` to our page in the same language.

## Files

- [about.ts](about.ts) — sections of the About page
- [articles.ts](articles.ts) — articles in carousel order
- [events.ts](events.ts) — all queries for events: translations, order, which ones the home page lists
- [ministries.ts](ministries.ts) — ministries in card order
- [policies.ts](policies.ts) — policies in footer order
- [single-pages.ts](single-pages.ts) — texts of the home and welcome pages

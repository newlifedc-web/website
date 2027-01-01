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

## [2026-12-19] change | Mockup redesigned in option C "Bulletin"

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-19-mockup-option-c.md

- The owner chose design option C from the mockup review's design options. `dev-docs/mockup/en.html`, `ru.html`, `uk.html` and `style.css` are rebuilt in that layout: left rail and wide column, numbered sections on hairline rules, Sunday timetable card, Camp Pearl under Events.
- Kept: PayPal links in the header and contact band, YouTube, Facebook, Instagram and Telegram links, the three languages (switch labels now EN · РУ · УК), draft banner, `noindex`. Texts are unchanged from the previous pages; the faith section keeps a visible placeholder title until the team names it.
- Applied the review's cheap build requirements: brand button variants (no Bootstrap blue), gold focus ring, `scroll-padding-top`, no hyphenation in running text, 44 px language and social targets, language switch and Give visible on phones without opening the menu, menu closes after a tap.
- `DESIGN.md` describes option C; `CLAUDE.md` and the mockup index updated.
- `README.md` (added by a team member): fixed the broken demo link (`ttps://`) and listed the file in the root index.

## [2026-12-19] change | Dove badge replaces the "NL" mark in the mockup

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-19-logo-badge.md

- `dev-docs/mockup/logo-badge.svg`: the dove and open book from the church's old logo, traced to a vector, in a gold circle (owner's choice of logo concept C).
- Header and footer of `en.html`, `ru.html`, `uk.html` show the badge instead of the "NL" placeholder; both church names stay as text.
- The previous version is tagged `mockup-before-logo` on GitHub for rollback. `DESIGN.md` "Open: logo" updated; the pastor has not approved the logo yet.

## [2026-12-19] decision | Russian church name: Церковь «Новая жизнь»

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-19-church-name-ru.md

- The owner decided the Russian name is Церковь «Новая жизнь» (not «Новой Жизни»), on the Russian and Ukrainian pages and next to New Life Church on the English page.
- Updated the mockup (`en.html`, `ru.html`, `uk.html`), the start page `index.html`, `CLAUDE.md`, `DESIGN.md` and `index.md`. Earlier log entries and plans keep the old name as history.

## [2026-12-19] change | Menu: "About us" instead of "I'm new"

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-19-menu-about.md

- First menu item of `en.html`, `ru.html`, `uk.html` renamed to "About us" / «О нас» / «Про нас» and linked to section 03 (`#about`) instead of the top of the page.

## [2026-12-19] change | Section 05 "Christianity" and a menu item for it

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-19-christianity-section.md

- Section 05 of `en.html`, `ru.html`, `uk.html` titled "Christianity" / «Христианство» / «Християнство» (was a placeholder); new menu item after "About us" links to it (owner chose the menu over a hero button).
- `style.css`: tighter menu spacing from 1200 to 1399 px so the six-item Russian menu fits one line. `DESIGN.md` updated.

## [2026-12-19] add | About page in the mockup (EN, RU, UK)

By: Claude Code (claude-opus-5-5) for the church tech team · Plan: dev-docs/plans/2026-12-19-about-page.md

- `dev-docs/mockup/en-about.html`, `ru-about.html`, `uk-about.html`: who we are, our people, our pastor, core values, Sunday times; texts from the old site's about pages (UK translated by the agent). The pastor's personal email is left out until he agrees.
- Menu "About us" and a new link in home section 03 open the About page of the same language.
- `dev-docs/mockup/img/`: three photos from the old about page (building, congregation with children, pastor).
- Decision: the owner approved publishing these three photos, which the old site already shows. The general photo consent rule is still open for the pastor.

## [2026-12-25] add | Real events and event pages in the mockup (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-events-and-event-pages.md

- Home pages: next Sunday's service first (date updates by itself), then the pastor's announcements of 2026-12-27 and Camp Pearl; past events disappear. The sample events and "sample dates" notes are gone.
- `dev-docs/mockup/<lang>-event-<slug>.html`: a page per event with facts, the supplied text and the picture.
- `dev-docs/mockup/img/`: two posters and a photo from the announcement slides.
- Decision: the owner approved publishing the men's meeting photo (recognisable adults in a private home). The general photo consent rule is still open for the pastor.

## [2026-12-25] add | Full Camp Pearl page with photo gallery (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-camp-pearl-page.md

- `dev-docs/mockup/<lang>-event-camp-pearl.html`: banner, gallery of 39 photos with a large view, and the "Register" button to the church's Google Form instead of the old page.
- `dev-docs/mockup/img/camp-pearl/`: the photos and thumbnails.
- Decision: the owner confirmed that consent for publishing the children's photos exists.

## [2026-12-25] add | Ministry pages and the new Ministries section (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-ministry-pages.md

- Home section 04 lists the owner's five ministries: Fortress, Sunday school, Family gatherings, Holiday musicals, Helping Hands. Each card opens `dev-docs/mockup/<lang>-ministry-<slug>.html`.
- Texts, photos and videos of the first four come from the old site; Helping Hands is a draft written by the agent at the owner's request and is marked so on the page.
- Leaders' private contacts from the old pages are left out.
- Decision: the owner confirmed that consent for publishing the ministry photos exists.

## [2026-12-25] add | "I'm new here" page with the weekly schedule (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-welcome-page.md

- `dev-docs/mockup/<lang>-welcome.html`: the usual week (facts from the owner), the first Sunday, life together, frequent questions (draft answers by the agent, marked so).
- The gold "I'm new here" button on the home pages opens this page.

## [2026-12-25] add | Christianity carousel and three articles (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-christianity-carousel.md

- Home section 05 is a looping carousel with arrows: Why God?, Why the Bible?, Why Jesus?
- `dev-docs/mockup/<lang>-article-<slug>.html`: articles copied exactly from the old site (EN, RU); UK is an agent draft.

## [2026-12-25] change | Helping Hands page uses the church's own list (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-helping-hands-original.md

- The agent's draft list is replaced with the ten kinds of help from the old site; UK is an agent draft.
- Two sections of the draft stay at the end at the owner's request. The old request form is not moved: the site has no server.

## [2026-12-25] change | Mockup polish of pull request 3 applied to all pages (EN, RU, UK)

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-25-apply-mockup-polish.md

- Alignment, line breaks, contrast and language marks from pull request 3 are on all 45 mockup pages; the pull request itself is not merged because it conflicts with newer pages.
- Decision (owner): the focus ring is navy on light backgrounds and white on navy, no longer gold; `DESIGN.md` updated.
- New `scripts/nbsp.mjs` from the pull request: binds short RU/UK words with non-breaking spaces; it now covers every mockup page.

## [2026-12-28] plan | Astro scaffold with quality gates and deploy from CI

By: Claude Code (claude-opus-5-6) for the church tech team · Plan: dev-docs/plans/2026-12-28-astro-scaffold.md

- Stage 2 of the version 1 schedule starts early at the owner's request. Waiting for the owner's approval of the plan.

## [2026-12-28] decision | ADR 0003 accepted; documents of pull request 2 taken over

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2026-12-28-astro-scaffold.md

- `docs/adr/0003-bootstrap-theming.md`: accepted by the owner (option B).
- `dev-docs/reviews/` and the plan `2026-12-16-mockup-review-follow-ups.md` copied from pull request 2, which conflicts with `main`.

## [2026-12-28] implement | Astro base: home page, events, checks, publishing workflow

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2026-12-28-astro-scaffold.md

- `src/`: layout, design layer, EN and RU texts, events from Markdown (Camp Pearl in both languages, men's meeting in Russian only).
- `package.json`, configs, `tests/`, `scripts/index-lint.mjs`: `npm run check` and browser tests with axe.
- `.github/workflows/site.yml`: checks on every push, publishing from green `main`.
- Events are added and removed by hand (`hidden: true` or deleting the files), at the owner's request; nothing disappears by date.
- `scripts/postbuild.mjs`: the mockup is added to the published site at its old address.

## [2026-12-28] implement | Every page of the mockup on the Astro site, EN and RU

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2026-12-28-mockup-to-astro.md

- `src/content/`: ministries, articles, about, home, welcome and the Camp Pearl gallery; two more events. Texts copied by script and compared with the mockup word by word.
- `src/pages/`, `src/components/`: about, welcome, ministry and article pages; full home page and menu.
- `src/assets/`: the photos of the mockup, already approved by the owner for publishing.
- Ukrainian stays in the mockup until the team decides.

## [2026-12-28] content | Place of the New Year's Eve celebration

By: Claude Code (claude-opus-5-6) for the owner

- `src/content/events/{en,ru}/new-year.md`: the celebration is at the church's address (confirmed by the owner).

## [2026-12-28] implement | Privacy policy and children's photos policy

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2026-12-28-policies.md

- `src/content/policies/`: two documents in EN and RU, marked as drafts until the pastor approves them.
- `src/pages/[lang]/policies/`, `Footer.astro`: their page and links from every page.
- `PageHero.astro`: titles with very long words are smaller on phones.

## [2027-01-01] implement | Guide for editors; tests follow the content

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2027-01-01-editing-guide.md

- `docs/editing-guide.{en,ru}.md`: how to edit texts, events, photos and the schedule on GitHub.
- `tests/e2e/`: tests read the content folders, so adding, hiding or deleting an event does not break them.

## [2027-01-01] implement | Ukrainian as the third language; banner on the old mockup

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2027-01-01-ukrainian.md

- `src/content/**/uk`, `src/i18n/uk.ts`: every page in Ukrainian, an AI draft to be proofread before launch.
- `TranslationNotice.astro`: names the language of the original text.
- `dev-docs/mockup/*.html`, `index.html`: links to the new site.
- `docs/editing-guide.{en,ru}.md`: three languages, meaning of `hidden`.

## [2027-01-01] implement | Sunday service in the events list by date

By: Claude Code (claude-opus-5-6) for the owner · Plan: dev-docs/plans/2027-01-01-events-by-date.md

- `EventList.astro`, `SundayRow.astro`, `src/lib/dates.ts`: one list in date order; the service moves by itself as weeks pass.
- `global.css`: title of the service in bold.

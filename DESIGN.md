# DESIGN.md

Design spec for the New Life Church site, design option C "Bulletin" (custom Bootstrap), chosen by the owner on 2026-12-19 from the mockup review's three design options. Source: the home page mockup ([dev-docs/mockup/](dev-docs/mockup/index.md)), not yet approved by the pastor. Read before any UI work.

## Principles

- Calm, warm, readable. Church first, not a startup landing page.
- Both church names are always visible: Церковь «Новая жизнь» and New Life Church.
- English, Russian and Ukrainian get the same layout; Russian and Ukrainian text runs about 15–20% longer, so nothing may depend on English text length.
- Phone first: most visitors arrive from Facebook, Telegram and WhatsApp links.

## Tokens (`src/styles/tokens.css`)

| Token          | Value     | Use                                    |
| -------------- | --------- | -------------------------------------- |
| `--nl-navy`    | `#1f3a5f` | primary: buttons, headings, links hover |
| `--nl-navy-dark` | `#142740` | header, footer, hero background      |
| `--nl-teal`    | `#2e7d7a` | links, icon tiles, accents             |
| `--nl-gold`    | `#c9a227` | main call to action, highlights        |
| `--nl-cream`   | `#f7f4ee` | alternate section background           |
| `--nl-ink`     | `#1b2533` | body text                              |
| `--nl-muted`   | `#5a6575` | secondary text                         |

Bootstrap's `--bs-primary`, body colour and link colours map to these tokens. Don't use raw hex values in components.

**Type:** headings in Lora (600/700), text in Inter (400/500/600), both with Cyrillic. Self-host the fonts in the real site (no Google Fonts request) for privacy and speed.

**Spacing:** Bootstrap's scale only. Sections use `3.5rem` vertical padding.

**Layout (option C):** every section is a narrow left rail (`col-lg-4 col-xl-3`: two-digit section number in Lora — teal on white, navy on cream — title, short lead or links) and a wide column (`col-lg-8 col-xl-9`) with the content. A 1 px navy hairline rule sits above each section's row (light on navy). Sections are numbered 01, 02 … in page order; the hero and the contact band are not numbered.

## Components (`src/components/base/`)

- **Header:** dark navy, sticky; logo mark plus both names (the page's language first); menu of six items (About us · Christianity · Events · Ministries · Sermons · Contact; from 1200 to 1399 px the item spacing tightens so the Russian menu fits one line); language switch with native labels EN · РУ · УК (current language marked with `aria-current`, 44 px targets); gold "Give" button. Below 1200 px the menu collapses, and the language switch and Give stay visible on a second row without opening it.
- **Hero:** navy gradient, no photos of people until the consent rule is decided. Rail: gold eyebrow and the mission, one sentence per line. Column: both names (second one lighter), two buttons, and the Sunday card set like a timetable (large Lora times, hairline rows) with a cream address panel and a directions button.
- **Section:** rail and column as above; white or cream background, alternating.
- **Lists and cards:** events as one bordered list of rows (navy date badge, title, meta, arrow); ministry cards with an icon tile (the first one full width, then two per row); section 05 "Christianity" (RU «Христианство», UK «Християнство») with faith cards on cream with a teal left border; the help list as hairline rows with check icons. About page: a shorter navy page hero (title and both names), numbered sections with text on the left and a rounded photo on the right (the portrait capped at 18 rem; photos stack under the text on phones), core values as numbered hairline rows in two columns, then the Sunday card and the contact band. Event page: the page hero with title and date line, a link back to all events in the left rail, the facts (date, time, place, cost) as hairline rows, the supplied text with a notice when it exists only in another language, then a button and the rounded poster or photo. In the events list the next Sunday service stands in its place by date, its title in bold (700); on the real site past events are taken off by hand (`hidden: true`). Ministries on the home page: four cards in two columns and Helping Hands full width; every card opens a ministry page built like an event page. Bible verses there use the display font with a gold line on the left; kinds of help are hairline rows with icon tiles. Weekly schedule ("I'm new here" page): hairline rows with the day on the left and times in the display font on the right; on phones the day goes above. Christianity on the home page: a carousel with one block at a time, round arrow buttons and dots below, looping, never moving by itself, all blocks the same height. Articles: plain sections with display-font headings; Bible quotes with a gold line on the left. Photo gallery: a grid of square rounded thumbnails on cream; the large view is full screen on navy with round 44 px previous/next buttons, arrow keys and Esc. Camp Pearl is an event, not a ministry card.
- **Video:** 16:9 frame with rounded corners, YouTube privacy-enhanced embed, lazy loaded.
- **Contact band:** navy, rail title "Have questions or need prayer?", then phone, email and gold "Give online" buttons.
- **Button groups:** stacked buttons fill the column width on phones (`d-grid`) and sit in a row above the breakpoint (`d-sm-flex` for two buttons, `d-md-flex` for the three contact buttons; the sermon rail returns to `d-lg-grid` at desktop width).
- **Footer:** both names, address, social icons (YouTube, Facebook, Instagram, Telegram), 44 px targets; stays stacked below 992 px.

## Accessibility

- Target: WCAG 2.2 AA (ADR 0002); axe checks run in CI.
- Contrast: text on navy is white; gold buttons use dark navy text; gold text only on plain navy; secondary text on cream uses `--nl-muted`; section numbers are teal on white and navy on cream.
- Links and buttons use the brand variants (`btn-navy`, `btn-outline-navy`, `btn-gold`, …) with the full `--bs-btn-*` set: no Bootstrap default blue anywhere (ADR 0003; the list of allowed variants is `src/styles/bootstrap-theme.css`).
- `scroll-padding-top` keeps anchored headings below the sticky header. No `hyphens: auto` in running text.
- `lang` on every page, and on fragments in the other language (the second church name, English addresses and phrases on RU/UK).
- Skip link, visible focus ring (3 px navy on light backgrounds including the Sunday card, white on navy), keyboard-usable menu, `alt` on every image, icons decorative (`aria-hidden`) unless they are the only label.
- Respect `prefers-reduced-motion`: no hover lifts or transitions when it is set.

## Open

- Logo: the mockup's header and footer use `dev-docs/mockup/logo-badge.svg` (since 2026-12-19): the dove and open book from the church's old logo, traced to a vector, dove slightly bolder, in a gold circle, 44 px (40 px on phones), with both names as text beside it. Not yet approved by the pastor. The previous "NL" placeholder is kept at the git tag `mockup-before-logo`.
- Photos of people: rule for consent (children especially) is TBD.
- Dark mode: not planned for version 1.

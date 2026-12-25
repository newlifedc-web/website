---
title: Polish the option C mockup (alignment, line breaks, contrast) in EN, RU and UK
status: done # planned | in-progress | done | abandoned
requested_by: a team member
created_by: Claude (claude-opus-5-5)
created_at: 2026-12-19
implemented_by: Gemini 4 Neon (gemini-4-neon-xhigh)
completed_at: 2026-12-19
---

# Polish the option C mockup (alignment, line breaks, contrast) in EN, RU and UK

## Goal

On every width from 320 to 1440 px and in all three languages, buttons that stack have the same width, edges line up, no heading or label breaks awkwardly, and every text colour and focus ring passes WCAG 2.2 AA.

## Context

- Option C went live on GitHub Pages on 2026-12-19 (`2026-12-19-mockup-option-c.md`). On a phone, a team member noticed that the three contact buttons stack at different widths.
- Audit of commit `1fd420e`, 2026-12-19, re-checked on `20db7d1` (dove badge, church name «Новая жизнь»), `360f156` (menu item "About us") and `eb787eb` (section 05 "Christianity" and a sixth menu item). Every finding still holds except 3.1, which `eb787eb` fixed; 2.1 is updated for the six-item menu. The numbers below are from `20db7d1`, the header numbers from `eb787eb`. Line numbers are from `eb787eb`.
  - **Renders:** `en.html`, `ru.html`, `uk.html` and the start page, in headless Chrome at 320, 360, 375, 390, 414, 430, 768, 1024, 1199, 1280 and 1440 px, plus a phone held sideways (844 × 390). Fonts and Bootstrap 5.3.3 were served from local copies of the same versions.
  - **Scripted checks:** button-group widths, left and right edges, header rows, tap targets, line breaks, anchor positions, focus rings, and axe-core 4.14.1.
  - **Visual review:** one reviewer per language went over every screenshot and measured each suspect in the browser.
- **Fine as is:** no horizontal scrolling anywhere; header items share a centre line; ministry cards are equal height per row; event badges are equal; no font fallback for і ї є ґ ’ « »; the start page has no issues.
- Almost every fix is in the shared `style.css` or is the same markup change on the three pages, which share one structure. Line numbers below are the same in all three files.
- **Not deciding the content:** wording and Ukrainian at launch stay open questions for the team.

## Plan

### 1. Buttons that don't line up (the reported problem)

Today each button is only as wide as its label, so a stack of buttons looks ragged. Below a breakpoint, make stacked buttons full width; above it, keep them in a row. Remove `d-flex` wherever `d-grid` is added: Bootstrap's `d-flex` comes later in its CSS and would win.

| Where (line) | Now | Change the `div` to |
| --- | --- | --- |
| Contact band (240) | Phones: 182 / 244 / 147 px (EN), 182 / 244 / 240 (RU, UK). 430–767 px: wraps 1 + 2 or 2 + 1 | `d-grid d-md-flex gap-2` |
| Hero (62) | Phones: 161 / 191 (EN), 205 / 241 (RU), 169 / 241 (UK) | `d-grid d-sm-flex gap-2 mb-4` |
| Sermon, left column (98) | 992 px and up: 147 / 113 (EN), 222 / 119 (RU), 207 / 107 (UK); RU «Прямая трансляция» wraps to two lines at 992–1199 | `d-grid d-sm-flex d-lg-grid gap-2` |

### 2. Header

1. **Russian header 6 px too wide at 1200–1399 px.** With six menu items (`eb787eb`), the rule that tightens the menu from 1200 to 1399 px (style.css:94) is not quite enough in Russian: «Пожертвовать» ends 6 px past the content edge at every width in that range. English and Ukrainian fit. In that rule, add `.site-header .container { column-gap: .75rem; }`. Tested: the Russian header fits with 13 px between the menu and the language switch, and the header stays 61 px tall in all three languages. Also delete `.site-header .nav-link { padding-inline: .5rem; }` from style.css:92: it never applies, because Bootstrap's own selector is more specific.
2. **Three header rows at 320–343 px (RU, UK).** The menu button drops onto its own row, the header grows to 166 px, and the Give button ends 1 px from the screen edge. Add `@media (max-width: 359.98px) { .brand-name { font-size: .95rem } .site-header .navbar-toggler { padding-inline: .5rem } .site-header .container { column-gap: .5rem } .header-actions { gap: .5rem } .header-actions .btn { --bs-btn-padding-x: .8rem } }`, together with item 3.
3. **"EN" indented 13 px from the logo** on the second header row below 1200 px. The 44 px tap box centres the label. In the existing `max-width: 1199.98px` block, add `.lang-switch { margin-left: -12px; }`.
4. **Second row off-centre:** 5 px above the Give button, 8 px below. Add `.header-actions { padding-top: .5rem; }`.
5. **Phone menu:**
   - Links are 40 px tall; add `.site-header .nav-link { padding-block: .625rem; }`.
   - The button keeps its "Open menu" label while the menu is open; use a neutral label ("Menu" / «Меню» / «Меню»), since `aria-expanded` already gives the state.
   - A grey ring stays on the button after a tap; add `.site-header .navbar-toggler:focus:not(:focus-visible) { box-shadow: none; }`.
6. **"I'm new here" hides part of the Sunday card.** The card's heading lands 6 px under the 118 px sticky header, and 54 px under it at 320 px in RU and UK. Set `scroll-padding-top: 8.5rem` below 1200 px, keep `5rem` from 1200, and correct the comment at style.css:26 ("~66 px").

### 3. Section layout

1. **Section 05 title: fixed on `main` by `eb787eb`**, which gave it a real title and dropped the `placeholder` class (Bootstrap's loading-skeleton class, which painted it as a grey bar). Delete the now unused `.section-title.placeholder` rule (style.css:125).
2. **The hairline sits too close to the section above.** It is 32 px below the previous section and 52 px above its own text; the intent is 56 above and 28 below. The rule is drawn at `top: 0` of a `.row.g-4`, which Bootstrap pulls up by 1.5rem. Add `top: var(--bs-gutter-y);` to `.section-rule::before`.
3. **Gap between the stacked left column and the content varies from 24 to 40 px below 992 px.** Add `.section-rule > .col-lg-3 > :last-child { margin-bottom: 0; }`.
4. **Left column too narrow at 992–1199 px (216 px).** Section titles break one word per line ("Last / Sunday's / message"), the Russian mission runs to 8 lines instead of 4, and «Прямая трансляция» wraps. Use `col-lg-4 col-xl-3` and `col-lg-8 col-xl-9` in every section (tested: the Russian mission goes back to 4 lines, the button fits, and nothing overflows). Also add `@media (min-width: 992px) and (max-width: 1199.98px) { .section-title, .contact h2 { font-size: 1.75rem; } }`.

### 4. Cards, lists and footer

1. **"Read more" links 24 px out of line** in the two faith cards (RU, UK, 768 px and up). Add `.faith-card { display: flex; flex-direction: column; } .faith-card .text-link { margin-top: auto; align-self: flex-start; }`.
2. **«Рождественска / я постановка» split mid-word at 320 px (RU).** Add `@media (max-width: 359.98px) { .event-row { padding-inline: 1rem; gap: .75rem; } }`.
3. **Month badges «июл» and «лип» are cramped:** 2.5 px of space each side in RU, against 16 px for «13». They also sit in the big number slot. Use `<span class="d d-word">` with `.event-date .d-word { font-size: 1.05rem; }` (line 136).
4. **Timetable labels wrap more than they need to.** The time column is fixed at 104 / 136 px, but the times are 75 / 94 px wide. Use `grid-template-columns: auto 1fr; gap: 1.25rem` (style.css:150 and 156); `tabular-nums` keeps the times aligned.
5. **Footer social icons are inset 13 px:** the first starts in from the logo on phones, and the last stops short of the right edge from 768 px. Add `.social { margin-left: -12px; }` below 992 px and `.social { margin-left: 0; margin-right: -12px; }` from 992 px.
6. **Footer cramped at 768–991 px**, including phones held sideways: the Russian name wraps, and so does "VA / 20165". Use `flex-lg-row align-items-lg-center` (line 253), so the footer stays stacked until 992 px.
7. **Wrapped lines fall back under the icon:** the footer address at 768–991 px and the video caption on phones. Use the Sunday card's pattern: `d-flex gap-2`, with the text in one `span` (lines 104 and 258).
8. **Underline runs 4 px past the text** in "All events" and "Read more", into the space before the arrow. Delete that space and put `ms-1` on the icon (lines 121, 197, 202).

### 5. Line breaks

1. **The pages contain no non-breaking spaces**, so in RU and UK short words hang at line ends: about 20 places per page at common widths. Examples: «Ждём вас в / воскресенье», «приходите в / воскресенье», «Чекаємо на вас у / неділю», «нас від / Бога». On the English page the church name splits as «Новая / жизнь» in the hero heading on phones, and on the Ukrainian page the range breaks as «7– / 16 років». Fix in RU and UK:
   - Put `&nbsp;` after one- and two-letter prepositions and conjunctions: RU в, и, с, к, о, у, а, на, по, за, из, от, до; UK в, у, і, й, з, та, на, до, від.
   - Bind `«Новая&nbsp;жизнь»` in all three pages, `Стерлинг,&nbsp;Вирджиния` and `Стерлінг,&nbsp;Вірджинія`, and `Слове&nbsp;—` / `Слові&nbsp;—`.
   - Wrap `7–16&nbsp;лет` / `7–16&nbsp;років` / `ages&nbsp;7–16` in `text-nowrap`.
   - Do **not** bind «Жемчужина» to 2027: at 320 px that group is wider than the column and splits mid-word.
   - Do the pass with a script, and keep it: the Astro build will need the same step for RU and UK.
2. **Heading widows** in all languages, such as "Have questions or need / prayer?" and «Запись воскресного / служения». Add `h1, h2, h3, .timetable .what, .hero .eyebrow, .event-row p { text-wrap: balance; } p, li { text-wrap: pretty; }`. Browsers without `text-wrap` support simply ignore it.
3. **The hero eyebrow starts a line with "·"** at 992–1199 px. Item 3.4 fixes this; the `&nbsp;` pass keeps the place name together.
4. **EN:** use `11:00&nbsp;am`, `main&nbsp;hall` and `fellowship&nbsp;hall` in the event details.

### 6. Colour and focus (WCAG 2.2 AA)

1. **"Translation into English is available…"** uses Bootstrap's `text-secondary` (#6c757d), which is 4.27:1 on cream. Use `--nl-muted` (5.38:1) and drop the raw Bootstrap colour (line 79).
2. **Section numbers 02, 04 and 06** are teal on cream at 4.41:1. Use navy on cream sections (10.5:1): `.section-cream .section-num { color: var(--nl-navy); }`. `DESIGN.md` currently says "teal" for all numbers; change it to "teal on white, navy on cream".
3. **Focus rings:**
   - "Get directions" gets a white ring on the cream card (1.1:1, invisible), because the `.on-navy` rule reaches into the white Sunday card.
   - The gold ring on white and cream sections is 2.4:1 and 2.2:1, under the 3:1 a focus indicator needs.
   - Fix: navy ring on light backgrounds, white ring on navy, with the Sunday card counted as light. Record this in `DESIGN.md`.
4. **Minor:** at 1200 px and up, the contact band's 170° gradient ends lighter than the footer at the bottom left, leaving a visible step. Use 180°.

### 7. Language tags and fonts

1. **Add the missing `lang` attributes:**
   - The English address in the Sunday card and the footer, on RU and UK.
   - «Feed My Hungry Children» and «yard sales» on RU (UK already has them).
   - «Жемчужина» (Russian) and "New Life Church" in the UK video caption.
   - On UK, move the « » quotes outside the `lang="en"` span.
2. **Lora 400 is not loaded**, so `.about-lead` and the section numbers render in Lora 600, and the About paragraph's bold first sentence differs only in colour. Either add 400 to the font request, or set `font-weight: 600` on purpose and drop the `strong`. A design choice; see Out of scope.

### 8. Records

Update `DESIGN.md`: rail `col-lg-4 col-xl-3` instead of `col-lg-3`, focus ring colours, numbers on cream, button stacking on phones. Set this plan to `done` with implementation notes, and append to `log.md`.

## Out of scope

Wording and translation questions from the review; whether Ukrainian ships in version 1; the Astro build.

Decisions for the team, not fixes:

- **Sticky header on phones:** it takes 118 px, 17–21% of a small phone's screen. Should the language-and-Give row scroll away, leaving only the brand row sticky?
- **The Ukrainian draft banner** wraps to four lines on phones. Shorten it?
- **Lora 400 or not** (item 7.2).
- **Tap targets:** should "All events" and "Read more" (20 px tall) get 44 px targets like the rest?

## Verification

Re-run the audit at the same widths in EN, RU and UK. It passes when:

- every stacked button group has equal widths;
- the header has two rows at 320 px, and Give ends at the content edge at every width;
- axe reports no contrast violations;
- every control has a visible focus ring;
- no RU or UK heading ends a line with a one-letter word;
- no page scrolls sideways.

Then check by hand on a real phone in all three languages, as `CLAUDE.md` requires.

## Implementation notes

- Implemented items 1, 2.1–2.6, 3.1–3.4, 4.1–4.8, 5.1–5.4, 6.1–6.4, 7.1 and 8 across `dev-docs/mockup/en.html`, `ru.html`, `uk.html`, `style.css` and `DESIGN.md`, plus the reusable script `scripts/nbsp.mjs` (indexed in `scripts/index.md` and root `index.md`).
- Small adjustments from the plan text (and why):
  - **2.1:** moved `@media (min-width: 1200px) and (max-width: 1399.98px)` below the base `.header-actions` rule so `.header-actions { gap: .5rem; }` is not overridden back to `.75rem` by cascade order.
  - **3.3:** used `.section-rule > :first-child > :last-child { margin-bottom: 0; }` instead of `.section-rule > .col-lg-3 > :last-child`, because item 3.4 replaces `col-lg-3` with `col-lg-4 col-xl-3`.
  - **3.4:** placed `@media (min-width: 992px) and (max-width: 1199.98px) { .section-title, .contact h2 { font-size: 1.75rem; } }` after `.contact h2` so `.contact h2`'s base `clamp()` rule does not override it.
  - **4.3:** set `line-height: calc(1.45rem * 1.05)` on `.event-date .d` so `.d-word` (`font-size: 1.05rem`) keeps the same slot height as the numeric badges (56 px instead of 49 px) at every width.
  - **5.1 & 5.3:** `scripts/nbsp.mjs` binds `" · "` separators to the preceding word (`&nbsp;· `) in all three languages so wrapped eyebrow, event-detail and banner lines never start with `·`, and binds ` —` to `&nbsp;—` before em-dashes generally in RU and UK (covering `Слове&nbsp;—` / `Слові&nbsp;—` as well as `служения&nbsp;—` / `служіння&nbsp;—`). The script operates on visible text nodes only while `<span class="text-nowrap">` stays in the HTML templates; left «Жемчужина» 2027 unbound as requested.
  - **6.1:** replaced Bootstrap's `text-secondary` with `.sunday-note { color: var(--nl-muted); }`.
  - **6.3:** added `.navbar-toggler:focus-visible` and `.on-navy button:focus-visible` so the mobile menu button on the navy header gets a white focus ring (not navy-on-navy) without Bootstrap's grey box-shadow, and updated `--bs-focus-ring-color` to navy (`rgba(31, 58, 95, .5)`).
- Skipped (out of scope / team decisions): sticky header height on phones, Ukrainian draft banner length, loading Lora 400 (item 7.2), 44 px text links, copy wording, and the faith section title.
- Files touched: `dev-docs/mockup/en.html`, `dev-docs/mockup/ru.html`, `dev-docs/mockup/uk.html`, `dev-docs/mockup/style.css`, `scripts/nbsp.mjs` (new), `scripts/index.md` (new), `index.md`, `DESIGN.md`, `dev-docs/plans/2026-12-19-mockup-polish.md`, `dev-docs/plans/index.md`, `log.md`.
- Verified locally: HTML parsing on all three pages, structural DOM parity across EN/RU/UK, CSS syntax and brace/declaration validation, `node scripts/nbsp.mjs --check` idempotence, and wiki `index.md` link checks.
- Follow-ups: re-run the headless Chrome + axe audit at 320–1440 px with Bootstrap and web fonts loaded (not available offline during this run) and check by hand on a real phone in EN, RU and UK.
- The separate About pages (`en-about.html`, `ru-about.html`, `uk-about.html`) arrived on `main` after the audit and still need their own review.

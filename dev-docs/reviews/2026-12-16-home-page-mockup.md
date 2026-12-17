# Review: home page mockup (2026-12-16)

Review of the public draft in [`dev-docs/mockup/`](../mockup/index.md) at commit `cdee475`, by a design reviewer with Claude (claude-fable-5-2).

How it was checked: the source was read in full; all three pages were rendered in headless Chrome at 320, 375, 768, 844 and 1280 px with local copies of the fonts, Bootstrap 5.3.3 and Bootstrap Icons 1.11.3; axe-core 4.14.1 was run on each page; keyboard focus, anchor links and the phone menu were exercised by script.

This note keeps only what still matters while the design direction is being chosen. Fixes that only patch the current mockup are listed at the end as not worth doing yet.

## Design options to compare

Three home page directions, each as a desktop page in English and the top of the phone page in Russian:

**<https://claude.ai/artifact/7cCqYHhFCcyTctHaz4pB8S>**

- **A · Gold line** — large left-aligned headline with both names, a thin gold rule under the header, a wide Sunday card overlapping the hero's lower edge.
- **B · Front door** — everything centred; one wide Sunday bar overlapping a rounded photo window (a photo-ready hero, no people).
- **C · Bulletin** — a narrow left rail and a wide column, numbered sections on hairline rules, the Sunday card set like a timetable.

All three keep `DESIGN.md`: the colour tokens, Lora and Inter, the dark navy header, the navy hero and the required cards. All three already include Camp Pearl under Events, a language switch with native labels (EN · РУ · УК), and a language switch and Give button that are reachable on the phone without opening the menu. The pieces are built to mix (for example A's hero with C's events list).

Limits: the video is a placeholder frame, and the phone views stop after Events.

## What holds up in the current mockup

- Service times, address, phone, email, giving link and social links match the current `newlifedc.org`.
- The three language pages share one structure; nothing overflows from 320 to 1280 px.
- `lang` is set on every page and on the church name in the other language; there is a skip link; `noindex` and the draft banner are on every page.
- axe reports one contrast failure (below) and the draft banner outside a landmark; nothing else.

## Open questions

These need a person's decision, not code.

### 1. English and Russian say different things

The mockup keeps supplied text as given, which is the rule. But the two languages differ in meaning in several places, and the design options show them side by side. Which wording is intended?

| Where              | English                                                         | Russian                                                                                        |
| ------------------ | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Sunday card, 12:45 | Adult Sunday school                                             | Воскресная школа для всех возрастов (Sunday school for all ages)                               |
| Helping Hands      | In a hard season? People from our church are ready to help.     | Поможем с семейными вопросами, иммиграцией, работой, ремонтом и переводами (a specific list)   |
| Family ministries  | Connect with other Russian-speaking families                    | Поддержка других русскоязычных семей (support for other families)                              |
| Young adults       | Young adults                                                    | Молодёжь (youth)                                                                               |
| First faith card   | Why God?                                                        | Наше восприятие Бога (Our understanding of God)                                                |
| Second faith card  | God's love and salvation                                        | Божью любовь и прощение (God's love and forgiveness)                                           |
| About us           | Washington, DC area; lists nationalities; "Tea and Bible study" | Вашингтон, Вирджиния и Мэриленд; no nationalities; чай и общение на русском языке (fellowship) |
| How you can help   | Visiting the elderly; annual Food Fest                          | Посещение русскоязычных пожилых людей; ежегодная церковная ярмарка (church fair)               |

### 2. Ukrainian

`uk.html` is an AI draft, public, and marked as such. `CLAUDE.md` puts Ukrainian out of scope for version 1 and forbids machine translation on the real site. The design options show a three-language switch because the mockup has one. Decide whether Ukrainian ships at launch; if it does, a native speaker should check tone as well as grammar, since the page keeps the church name in Russian.

### 3. "Feed My Hungry Children"

The volunteer list names this organisation in all three languages, copied from the current site. The well-known food-packing charity is "Feed My Starving Children". Confirm the name.

### 4. How Bootstrap gets the church's colours

Setting `--bs-primary` and `--bs-link-color` in `style.css` does not recolour Bootstrap 5.3's compiled components, so links and outline buttons in the mockup render in Bootstrap's default blue. The real site needs a deliberate approach before the Astro project is scaffolded. See [ADR 0003](../../docs/adr/0003-bootstrap-theming.md) (proposed).

### 5. Commits from contributors outside the tech team

`CLAUDE.md` says every commit uses the church identity and a repository deploy key. A reviewer's pull request cannot do that: it comes from the reviewer's own GitHub account. This pull request uses a GitHub `noreply` address so no personal email is published. Decide how such pull requests are merged (for example squash-merge so `main` keeps one identity) and write the rule down.

### 6. A title for the faith section

"Why God?" and "Why Jesus?" have no section title in the copy. Option C's layout needs one and shows a placeholder.

## Edits left to the tech team

These touch the project's rules file and its records, so this change does not make them.

- `CLAUDE.md`, "Status": still names the demo on 2027-01-10. If the launch target is now Easter 2027, the line should say so.
- `CLAUDE.md`, "Where things are now": the mockup row says "EN and RU"; there is also an AI-draft Ukrainian page, and now a `dev-docs/reviews/` folder.
- `log.md` (entry of 2026-12-14, "Mockup: Ukrainian page and event card fix") and `dev-docs/plans/2026-12-14-add-mockup.md` ("Goal") each contain a team member's first name. `CLAUDE.md` says no personal names in files. The log is append-only, so the team should decide whether to redact.
- `DESIGN.md`, "Footer": lists three social icons; the mockup has four since the Telegram icon was added.

## Requirements for the build

Each of these is a measured problem in the current mockup. The design options already handle them; they must survive implementation, whichever direction is chosen.

- **Brand colours on every component.** "Read more", "All videos" and "All events" compute to `rgb(13, 110, 253)`. "All events" on cream is 4.1:1, below the 4.5:1 target.
- **A visible focus ring.** The gold buttons show no ring at all (`--bs-btn-focus-shadow-rgb` is undefined for a custom button class, so the focus shadow is dropped). The menu links' ring is 1.3:1 against the header.
- **Anchors that clear the sticky header.** The header is 66 px tall. "I'm new here" scrolls the Sunday card so that its heading sits under the header; other sections land flush against it. One line fixes it: `html { scroll-padding-top: 5rem; }`.
- **Language and giving reachable on the phone.** Both are inside the collapsed menu, so a Russian reader who lands on the English page must find an English-labelled menu button first. The open menu also stays open after an in-page link is tapped and covers 305 px of a 700 px screen.
- **No hyphenation in running text.** `hyphens: auto` on every card paragraph breaks ordinary words («Спаси-теля», «им-миграцией») where there is room. Keep hyphenation for long words in narrow headings only.
- **Gold text only on plain navy.** Over the hero's gold glow the gold tagline measures 3.5–4.1:1 on phones.
- **Touch targets.** The language buttons are 39 × 28 px and the footer icons 22 × 34 px; aim for 44 px on the phone.

## Not worth fixing in the current mockup

If a new direction is chosen, these go away with the old page: the eight links to `#`, "All events" linking to itself, the `aria-label` on a plain `div` in the footer, and the menu button's label staying "Open menu" while open.

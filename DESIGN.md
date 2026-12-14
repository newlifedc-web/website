# DESIGN.md

Design spec for the New Life Church site, design option A (custom Bootstrap). Source: the home page mockup of 2026-11-23 ([dev-docs/mockup/](dev-docs/mockup/index.md)), not yet approved by the pastor. Read before any UI work.

## Principles

- Calm, warm, readable. Church first, not a startup landing page.
- Both church names are always visible: Церковь «Новой Жизни» and New Life Church.
- English and Russian get the same layout; Russian text runs about 15–20% longer, so nothing may depend on English text length.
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

**Spacing:** Bootstrap's scale only. Sections use `4rem` vertical padding.

## Components (`src/components/base/`)

- **Header:** dark navy, sticky; logo mark plus both names; menu; EN | RU switch (current language marked with `aria-current`); gold "Give" button.
- **Hero:** gradient navy background, no photos of people until the consent rule is decided; mission line; two buttons; Sunday times card with address and directions.
- **Section:** title (Lora, navy), lead text (muted), content; white or cream background, alternating.
- **Card:** event card with a date badge; ministry card with an icon tile; faith card with a teal left border.
- **Video:** 16:9 frame with rounded corners, YouTube privacy-enhanced embed, lazy loaded.
- **Footer:** both names, address, social icons (YouTube, Facebook, Instagram).

## Accessibility

- Target: WCAG 2.2 AA (ADR 0002); axe checks run in CI.
- Contrast: text on navy is white; gold buttons use dark navy text.
- `lang` on every page, and on fragments in the other language (the second church name).
- Skip link, visible focus ring, keyboard-usable menu, `alt` on every image, icons decorative (`aria-hidden`) unless they are the only label.
- Respect `prefers-reduced-motion`: no hover lifts or transitions when it is set.

## Open

- Logo: the mockup uses an "NL" placeholder mark. A real logo is TBD.
- Photos of people: rule for consent (children especially) is TBD.
- Dark mode: not planned for version 1.

---
title: Real events, a self-updating Sunday service and event pages in the mockup
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team), after the pastor's questions
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# Real events, a self-updating Sunday service and event pages in the mockup

## Goal

"Upcoming events" on the home page shows real events instead of samples, starts with next Sunday's service (its date updates by itself), and every arrow opens something: an event page, or the Sunday times.

## Context

- The pastor asked whether the arrows will open event details, whether more than three events fit, whether the Sunday service can be listed with an automatic weekly update, and sent the announcements for 2026-12-27.
- Announcements: New Year's Eve (Dec 31, 9 pm, Russian), men's meeting (Fri Jan 15, 6 pm, Russian), 5th Youth Congress in Tyler, Texas (Mar 11–13, 2027, English poster).
- Camp Pearl: the old site has the real 2027 dates, Aug 1–6, ages 7–14; the mockup said July, ages 7–16.
- ADR 0002: an entry that exists in one language is shown as is on the other languages with a notice, never machine-translated.

## Plan

1. Home pages: Sunday service first, then the four events; remove the two sample events and the "sample dates" notes (also in the banner and on the start page).
2. A small script in the mockup computes the next Sunday in America/New_York and hides events after their last day. On the real site a scheduled rebuild does this.
3. `dev-docs/mockup/events/<lang>-<slug>.html`: one page per event and language in the option C design: title, date, time, place, the text as supplied, the poster, a link back to all events, the contact band. Notice where the text exists only in another language.
4. Leave out the photo from the men's meeting slide (recognisable people in a private home, no consent). No home address is published.
5. Update `index.md` files, `DESIGN.md`, `log.md`. Show the owner before committing.

## Verification

- All home and event pages at 375, 768, 1200 and 1280 px: no overflow; every link and image resolves.
- The Sunday date and the hiding of past events are correct for several test dates, including Sunday itself and New Year.

## Implementation notes

- Pages are `dev-docs/mockup/<lang>-event-<slug>.html` (flat, like the About pages) instead of an `events/` folder: 4 events × 3 languages. The Sunday row links to the Sunday times on the home page.
- Titles, dates and topics on the other languages are agent translations (mockup only); the supplied texts are kept exactly, with a notice where they exist only in another language.
- Step 4 changed: the owner decided on 2026-12-25 to publish the photo from the men's meeting slide too, after being told that faces are recognisable and that the project rule asks for consent. Recorded in `log.md` and `img/index.md`. Consent of the people in it was not confirmed to the agent.
- The announcement's words "дома у Высоцких" are published as supplied, without an address.
- The "All events" link was removed: every event is on the home page. It returns with an events page on the real site.
- Camp Pearl corrected to Aug 1–6, ages 7–14 (old site).
- Verified: 15 pages at 320, 375, 768, 1200 and 1280 px without overflow, internal links and images resolve; next Sunday and hiding correct for 7 test times, including Sunday, late Sunday evening and New Year (America/New_York).
- Follow-ups: the place of the New Year's Eve celebration is not in the announcement; ask the pastor.

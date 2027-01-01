---
title: Sunday service in the events list by date
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2027-01-01
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2027-01-01
---

# Sunday service in the events list by date

## Goal

"Upcoming events" is one list in date order, the next Sunday service included, with the title of the service in bold.

## Context

The service was always the first row, so on January 1 the list showed January 3 above December 31. The owner chose one list by date. There is no nightly rebuild, so the order cannot be fixed at build time only.

## Plan

1. `startKey()` in `src/lib/dates.ts`: day and time as one sortable text.
2. `EventList.astro`: sort the service with the events; its script moves the row when the page opens.
3. `SundayRow.astro`, `global.css`: title in weight 700.
4. Unit test, browser test on three dates, `DESIGN.md`, indexes, `log.md`.

## Out of scope

Hiding past events automatically: people take them off by hand.

## Verification

`npm run check`, browser tests, a look at the list on a wide screen and a phone.

## Implementation notes

An event on the same Sunday comes before the service when it starts earlier or has no time.

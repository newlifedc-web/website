---
title: "I'm new here" page with the weekly schedule in the mockup
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# "I'm new here" page with the weekly schedule in the mockup

## Goal

The gold button "I'm new here" opens a page where a newcomer sees when to come, what to expect and what the church does together.

## Context

Facts given by the owner on 2026-12-25: Sunday service 11:00; Sunday school 12:15 and 12:45; lunch 13:15; Wednesday 19:00 Bible lesson at the church; Thursday 19:00 lesson at the pastor's home and online; Friday 19:00 Fortress; hiking is announced on the site and in the Telegram channel; IT and media ministry; a children's room, parking and a playground.

## Plan

1. `dev-docs/mockup/<lang>-welcome.html`: greeting and directions, the usual week, the first Sunday, life together, frequent questions, contact band.
2. The hero button on the home pages links to it. The Sunday card on the home page stays.
3. No home address and no meeting link for Thursday: people ask the church.
4. Questions and answers are written by the agent and marked as a draft for the pastor. Unknown facts (length of the service) are left out.
5. Show the owner locally before publishing.

## Verification

- Three languages at 320, 375, 768, 1200 and 1280 px; all links resolve.

## Implementation notes

- Done as planned. The owner approved publishing on 2026-12-25, including the line that the Thursday lesson is at the pastor's home; no address is given.
- Verified: three languages at 320, 375, 768, 1200 and 1280 px without overflow; internal links resolve.
- Follow-ups for the pastor: approve the draft answers and the "pastor's home" wording; say when Sunday school ends (it starts at 12:45, lunch is at 13:15) and how long the service lasts.

---
title: Ministry pages and the new Ministries section in the mockup
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# Ministry pages and the new Ministries section in the mockup

## Goal

Home section 04 "Find your place" (menu item "Ministries") lists five ministries named by the owner, in this order, and each card opens its own page: Youth ministry "Fortress", Sunday school for all ages, Family gatherings, Holiday musicals, Helping Hands.

## Context

- The owner asked to take everything for the first four from the old site: `/ru/fortress/`, `/ru/sunday-school-all-ages/`, `/ru/family-gathering/`, `/ru/musical-scenes/`. English versions exist for the first three.
- For Helping Hands the owner asked the agent to write the content. The old site has one sentence about it: help with family matters, immigration, work, repairs, translations.
- The old pages give leaders' names, private phones and an email. Rule: only the church's public contacts in the repo.
- Photos include small children; the rule asks for a parent's consent.

## Plan

1. `dev-docs/mockup/<lang>-ministry-<slug>.html` for five ministries and three languages, built like the event pages.
2. RU and EN texts copied exactly; UK, and EN for the musicals (no English source), translated by the agent as drafts.
3. Musicals: the four YouTube videos (privacy-enhanced embed) and the Voice of America link.
4. Helping Hands: draft text marked on the page as waiting for the pastor's approval; no invented hours, names or promises; immigration help is described as not legal advice.
5. Leaders' private contacts are replaced by the church's contact band.
6. Show the owner locally before publishing.

## Verification

- All 15 pages and the home pages at 320, 375, 768, 1200 and 1280 px; links, images and videos resolve.

## Implementation notes

- Done as planned: 15 pages. The former cards "Young adults" and "Family ministries" are covered by Fortress and Family gatherings.
- The old Fortress, Sunday school and musicals pages share one header photo; it is used once, on the Fortress page.
- The owner confirmed on 2026-12-25 that consent for these photos exists. The agent did not see it.
- Leaders' names, phones and email are not published; the pages show the church's phone and email.
- Verified: 18 pages (15 plus the home pages) at 320, 375, 768, 1200 and 1280 px without overflow; internal links and images resolve; the four videos show in the player.
- Follow-ups for the pastor: approve the Helping Hands text; confirm that times and room numbers are current.

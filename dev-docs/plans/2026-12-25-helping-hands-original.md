---
title: Helping Hands page with the original text from the old site
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# Helping Hands page with the original text from the old site

## Goal

Replace the agent's draft on `dev-docs/mockup/<lang>-ministry-helping-hands.html` with the church's own text.

## Context

The old site has a Helping Hands page (`/ru/ryka-pomoshi/`, `/helping-hands/`) with ten kinds of help and a request form. It was found after the draft was published.

## Plan

1. RU and EN texts copied exactly; UK translated by the agent (draft).
2. The request form is not moved: a static site cannot receive it. The sentences that point to the form are left out and the page leads to the church's phone and email. A Google Form, as for Camp Pearl, is a possible follow-up.
3. The "draft" tag and the draft's list of help are removed. The owner asked to keep two sections of the draft at the end: "How to ask for help" and "Would you like to help?".
4. Show the owner locally before publishing.

## Verification

- RU and EN text compared with the old page by script; three languages at five widths; links resolve.

## Implementation notes

- Done as planned. The home card text was updated to match the list.
- "How to ask for help" and "Would you like to help?" stay at the end at the owner's request; the agent wrote them.
- Verified: RU and EN list, lead and EN closing line match the old page (script); three languages at 320, 375, 768, 1200 and 1280 px without overflow; internal links resolve.
- Follow-ups for the pastor: is every kind of help still offered (the old page dates from about 2021), and who answers requests? A Google Form could replace the old request form.

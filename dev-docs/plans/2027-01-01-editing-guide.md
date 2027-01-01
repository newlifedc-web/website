---
title: Guide for editors (EN and RU) and tests that follow the content
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2027-01-01
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2027-01-01
---

# Guide for editors (EN and RU) and tests that follow the content

## Goal

A volunteer can correct a text, add or take off an event and add a photo on GitHub's website without help.

## Context

- The owner decided that people add and remove events by hand.
- The browser tests named the four events of today, and two index files linked to one of them. Deleting an event would have failed the check and blocked every later update of the site.

## Plan

1. `docs/editing-guide.{en,ru}.md`, linked from `docs/index.md`.
2. Tests read the content folders (`tests/e2e/site-content.ts`) instead of naming events.
3. Index files name event examples without linking to them.
4. Try the guide's steps and typical mistakes on a copy of the site.

## Out of scope

- Screenshots: after the live demo, when editors say where they get stuck.
- Changes to the site itself.

## Verification

- On a copy: new event with a photo, hidden event, two deleted events, changed text and schedule: full check and browser tests pass.
- On a copy: eleven typical mistakes in an event file and two in a YAML file; the guide lists the messages they give.

## Implementation notes

- The Camp Pearl page cannot be deleted alone: the welcome page links to it. The guide says so.
- A 24-hour time without quotes passes the check; quotes stay in the guide because they are safe for every value.

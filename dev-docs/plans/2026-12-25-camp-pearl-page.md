---
title: Full Camp Pearl page with photo gallery in the mockup
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# Full Camp Pearl page with photo gallery in the mockup

## Goal

The Camp Pearl event page holds everything the old site's page has (`newlifedc.org/ru/connect-us/camp-pearl/`), so nobody needs the old page: banner, text, registration button and all 39 photos.

## Context

- Texts RU and EN are already on the event pages, copied exactly; the button still pointed to the old page.
- Registration on the old site is a link to a Google Form (`bit.ly/4hXbOBc`).
- Nearly every photo shows recognisable children. The project rule asks for a parent's consent, the repo is public, and where galleries are stored is still an open decision for the owner.

## Plan

1. Banner and 39 photos: re-saved at up to 1280 px plus 480 px thumbnails.
2. Event page: banner, facts, text, "Register" button to the form, a gallery section (thumbnail grid, large view with previous/next, keyboard use).
3. Show the owner locally; publish photos of children only after the owner's explicit decision.

## Verification

- Three languages at 320, 375, 768 and 1280 px; all photos load; the large view opens, moves and closes with mouse and keyboard.

## Implementation notes

- Done as planned in EN, RU and UK. The gallery uses Bootstrap's modal and a small script; without JavaScript the thumbnails open the photo itself.
- Photos: about 10 MB plus 1.8 MB of thumbnails in the repo. This serves the mockup; where the real site keeps its galleries is still an open decision.
- The owner confirmed on 2026-12-25 that consent for the children's photos exists. The agent did not see it.
- Verified: three languages at 320, 375, 768 and 1280 px without overflow; all 78 image files load; large view opens, moves by arrow key, closes with Esc and returns focus to the photo.

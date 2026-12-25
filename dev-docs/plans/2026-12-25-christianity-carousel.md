---
title: Christianity carousel and three articles in the mockup
status: done # planned | in-progress | done | abandoned
requested_by: owner (church tech team)
created_by: Claude Code (claude-opus-5-6)
created_at: 2026-12-25
implemented_by: Claude Code (claude-opus-5-6)
completed_at: 2026-12-25
---

# Christianity carousel and three articles in the mockup

## Goal

Home section 05 "Christianity" becomes a set of blocks that visitors page through with arrows, in a loop. "Read more" opens an article: Why God? Why the Bible? Why Jesus?

## Context

- The articles are on the old site: `/ru/christianity/` and `/to-christianity/` (English original).
- Site text is copied exactly (CLAUDE.md), typos included; they are reported to the owner.
- The old page's header picture is a stock illustration with an unknown licence, so it is not used.

## Plan

1. `dev-docs/mockup/<lang>-article-{why-god,why-bible,why-jesus}.html`, built like the ministry pages. The old expandable blocks become plain sections, so the whole text is visible and searchable.
2. UK articles are agent translations (drafts), like the rest of the UK mockup.
3. Home section 05: Bootstrap's carousel, one block at a time, previous and next buttons and dots, looping, no automatic movement (WCAG 2.2.2). All blocks share one height, so the page does not jump.
4. Show the owner locally before publishing.

## Verification

- RU and EN article text compared with the old page by script.
- Arrows loop both ways, dots and keyboard work; three languages at 320, 375, 768, 1200 and 1280 px; links resolve.

## Implementation notes

- Done as planned. The Jesus block keeps the text already on the home page; the other two use the opening of their article.
- Verified: all RU and EN article text matches the old page (script), nothing left out except the "More" buttons. Arrows loop both ways and dots work. Twelve pages at 320, 375, 768, 1200 and 1280 px without overflow; internal links resolve. Keyboard use was not tested separately; the controls are native buttons.
- The owner approved publishing on 2026-12-25 with the texts as they are on the old site.
- Follow-ups for the pastor: the articles present the James Ossuary inscription as largely accepted, but its authenticity is disputed; typos in the English original ("trute", "diety's"); "Why Jesus?" is very short.
- Found on the way: the old site has a real Helping Hands page (`/ru/ryka-pomoshi/`, `/helping-hands/`). The published draft should be replaced with it.

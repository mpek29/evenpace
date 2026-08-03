# 4. Placeholder photography until real assets exist

- **Status:** accepted
- **Date:** 2026-08-03

## Context

Every photo in the handoff is an `<image-slot>` element: a drag-and-drop slot
carrying a `placeholder` attribute that reads like an art-direction brief
("trail runner on a ridge, moody light"), filled for the prototype with
royalty-free Unsplash stand-ins. The handoff's own README is explicit that
these are not final: "Source or commission final licensed photography
matching those briefs before shipping."

The easy shortcut is to hot-link the same Unsplash URLs the prototype uses.
It would make the app look finished sooner. It would also ship unlicensed
photography no one has committed to using long-term, add a network
dependency for something that should be a bundled asset, and make the
placeholder-ness of every hero image invisible until someone reads the
handoff.

## Decision

`src/ui/ImageSlot.tsx` renders a dark placeholder fill plus the brief text
itself, printed in the corner of the slot, wherever a real photo has not
shipped yet.

## Consequences

**What it buys.** Every image slot in the running app names the shot it's
waiting for, so sourcing photography is a checklist read off the screens
themselves rather than a re-read of the handoff. There is no runtime network
dependency on a third party's image host, and no licensing question to
answer before the first internal build.

**What it costs.** The app looks visibly unfinished in its photography until
real assets land, on purpose, rather than looking finished with placeholder
content that would need to be remembered and swapped later.

**Reversal.** Once licensed photography exists for a given slot, passing it
as `ImageSlot`'s image content (a follow-up prop, not yet added) replaces the
placeholder for that slot only, one at a time.

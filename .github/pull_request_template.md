## What and why

<!-- What changes, and what problem it solves. Link the issue if there is one. -->

## Checklist

- [ ] `npm run verify` passes
- [ ] New domain logic (`src/core/`) is covered by a test in the same file
- [ ] Dependencies still point inward (ESLint enforces this, no boundary rules were relaxed)

## If this touches `src/core/plan/`

- [ ] `generate-plan.test.ts` and/or `confidence.test.ts` cover the new behaviour
- [ ] `core/` coverage is still at or above the 90%/80% floor (`npm run test:coverage`)

## If this adds or changes a screen

- [ ] Matches the design handoff's copy, colours and spacing conventions (see `docs/architecture.md`)
- [ ] Real photography slots use `ImageSlot` with an art-direction `placeholder`, not a hotlinked stock image (see [ADR 0004](../docs/adr/0004-placeholder-photography-until-real-assets-exist.md))

## If this reverses a decision

- [ ] A superseding ADR was added to `docs/adr/` (existing records are immutable)

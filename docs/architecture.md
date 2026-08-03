# Architecture

## The problem

EvenPace turns four numbers — a distance, a target time, a VMA, and a start
date — into a week-by-week training plan with a pace attached to every
session. That arithmetic has to stay correct independent of anything: the
screen it's displayed on, the framework used to display it, the sport it's
eventually applied to (v1 is running; open water, cycling and triathlon are
planned).

So the domain math is kept in one place with no React Native in it, and
everything else — screens, navigation, on-device storage — is built as a
shell around that place. See [docs/adr/0003](adr/0003-layer-the-app-around-a-pure-domain.md)
for why.

## The layers

```
        ┌─────────────────────────────────────────────────┐
        │  navigation/    stacks, tabs, param types         │
        └───────────────────────┬─────────────────────────┘
                                │
        ┌───────────────────────▼─────────────────────────┐
        │  screens/       one file per screen, composes ui  │
        └───┬───────────────────┬───────────────────┬─────┘
            │                   │                   │
   ┌────────▼──────┐   ┌────────▼──────┐   ┌────────▼──────┐
   │  state/       │   │  ui/          │   │  data/        │
   │  zustand      │   │  presentational│  │  mock fixtures│
   │  stores       │   │  components   │   │               │
   └────────┬──────┘   └────────┬──────┘   └────────┬──────┘
            │                   │                   │
        ┌───▼───────────────────▼───────────────────▼─────┐
        │  core/    design/    icons/    platform/          │
        │  pure domain, tokens, icon set, device APIs       │
        └─────────────────────────────────────────────────┘
```

Dependencies point downward only, enforced by `no-restricted-imports` rules in
[`eslint.config.js`](../eslint.config.js) rather than by convention. An import
from `core/` to `state/` fails the build.

### `core/` (the domain)

Pace and VMA conversions, duration/date formatting, and the plan generator
itself (`core/plan/generate-plan.ts`), which turns a wizard's answers into
phased weeks of sessions. No React, no React Native, no `AsyncStorage`, no
knowledge that a screen exists — this directory could be lifted into a Node
CLI or a different client without touching it.

It also holds the judgement calls: `computeConfidence` docks points for a plan
shorter than a distance reasonably needs rather than silently promising 100%
readiness for a 5k trained in two weeks. See
[docs/adr/0007](adr/0007-confidence-is-computed-not-decorative.md).

Held to 90% statement / 80% branch coverage by [`jest.config.js`](../jest.config.js).
Every other layer is not — coverage of glue code mostly measures the tests.

### `design/` and `icons/` (tokens)

`design/` is the brand's constants — colours, type scale, spacing — taken
verbatim from the handoff's `Evenpace Design Identity.dc.html`. `icons/` is
the one seam onto the icon library (Lucide): screens ask for `BackIcon` or
`TabHomeIcon`, never `ChevronLeft` directly, so swapping icon sets stays a
one-file change. Neither directory depends on anything above it.

### `platform/` (the device)

`AsyncStorage` and `expo-font`, wrapped thin. `state/` never imports
`@react-native-async-storage/async-storage` directly — it imports
`platform/storage.ts` — so the persistence backend can change without
touching a store's logic.

### `ui/` (presentational components)

`Button`, `Card`, `ProgressRing`, `StepCrumb` and the rest: components that
take props and render, with no store reads and no navigation calls. A screen
wires them to data; `ui/` itself doesn't know a `TrainingPlan` exists.

### `data/` (fixtures)

Mock data for the parts of the product that need a backend EvenPace doesn't
have yet — a completed race's summary, for `Statistiques`. Typed the same way
real API responses eventually will be, so swapping the source later is a
`data/` change, not a screen rewrite.

### `state/` (application state)

Four small `zustand` stores: onboarding/auth, profile, the active plan, and
the in-progress wizard answers. `state/` is the only layer allowed to import
both `core/` (to run the plan generator) and `data/` or `platform/` (to seed
or persist itself).

### `screens/` and `navigation/` (composition)

`screens/` has one file (or a small folder, for the wizard's nine steps) per
screen from the handoff, composing `ui/` components with data read from
`state/`. `navigation/` wires screens into the stacks and tabs described in
the handoff's flow: a root stack (splash → onboarding → main tabs, with the
wizard and session detail presented on top), a bottom tab bar for the four
main sections, and a nested stack inside the Paramètres tab.

Neither is boundary-checked by ESLint — this is the composition root, the one
place allowed to see everything below it.

## Two decisions to know about

### The plan generator is deterministic, not templated

`generatePlan` doesn't pick a pre-written plan off a shelf; it derives every
week from the four inputs (distance, dates, VMA, target pace) using real pace
math (`core/vma.ts`, `core/pace.ts`). Two runners with the same inputs get the
same plan; change one input and every session downstream recomputes. See
[docs/adr/0006](adr/0006-generate-the-plan-dont-template-it.md).

### Photography is a placeholder by design, not by omission

Every image in the handoff is a drag-and-drop `<image-slot>` with an
art-direction brief, not a final asset (see the handoff's own README). Rather
than hot-linking the Unsplash stand-ins into a shipped app, `ui/ImageSlot.tsx`
renders a dark placeholder with that brief printed on it — visibly a gap, so
it can't be mistaken for a finished screen once real photography lands.

## Testing

| Layer             | Tested with                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `core/`           | Plain Jest unit tests. Fast, exhaustive, no RN.                                                |
| `ui/`, `screens/` | Typechecked and linted; bundled end-to-end by `expo export` in CI.                             |
| `navigation/`     | Not unit tested — it's wiring, verified by the bundle succeeding and by manual device testing. |

`core/` carries the coverage requirement because it carries the risk: a wrong
pace or a wrong week count is a wrong training plan. A missing `tabBarIcon`
prop is a visual bug, caught by eye long before it ships.

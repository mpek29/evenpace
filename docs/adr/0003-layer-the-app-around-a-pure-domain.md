# 3. Layer the app around a pure domain

- **Status:** accepted
- **Date:** 2026-08-03

## Context

Two kinds of code live in this repository, with different lifespans. The
plan-generation math (pace, VMA, phase splitting, confidence) is the product:
it changes when the training methodology changes, which is rare and
deliberate. The screens are the presentation of that math, and they change
constantly while the app is being built out and restyled.

The shortest path to a working screen is to compute a session's pace inline,
in the component that displays it. That version is fewer files. It also means
the plan math can only be tested by rendering a screen, and it means a
restyle of the Home screen risks quietly changing how a pace is computed,
because the two are in the same function.

## Decision

Layer the app with dependencies pointing inward only, from `navigation/` and
`screens/` down through `state/`, `ui/` and `data/`, down to `core/`,
`design/`, `icons/` and `platform/` at the centre. `core/` has no React
Native import in it anywhere.

`eslint.config.js` enforces this with `no-restricted-imports` per directory,
the same mechanism [lbc-prix-m2](https://github.com/mpek29/lbc-prix-m2/blob/main/eslint.config.js)
uses for its own inward-pointing layers. A rule nobody can break beats a rule
everybody agrees with.

## Consequences

**What it buys.** `core/` is tested in milliseconds with no React Native
renderer involved, and is held to a 90%/80% coverage floor because it carries
the risk: a wrong pace is a wrong training plan, not a wrong pixel. A screen
can be restyled completely without touching a single number it displays.

**What it costs.** More files and one extra indirection than a single
component would need: a `PlannedSession` computed in `core/` and read, not
recomputed, by the screen that shows it.

**Where it stops paying.** If EvenPace stays a single-screen prototype
forever, the layering is ceremony. It stops being ceremony the moment a
second sport (open water, cycling, triathlon) needs its own pace math beside
running's, because that math slots in next to `core/plan/` instead of into
the middle of a component.

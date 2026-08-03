# 7. Confidence is computed, not decorative

- **Status:** accepted
- **Date:** 2026-08-03

## Context

The handoff shows "Indice de confiance" as 100% "Au top !" on every wizard
screen it appears on, because every screenshot happens to show a plan long
enough for its distance. Nothing in the static mockup says what the number
does when the plan is too short for what it's asking, which is exactly the
case a real user hits when they pick a marathon and a 6-week start date.

Two options were on the table: hardcode a cheerful percentage that always
reads well in a screenshot, or compute one that can tell a runner their plan
is ambitious. A number that cannot go down is not a confidence score, it is
copy.

## Decision

`core/plan/confidence.ts` scores a plan against a rule-of-thumb minimum
number of weeks per distance (`RECOMMENDED_WEEKS_BY_DISTANCE`), adjusted for
how gently the chosen fitness level wants to ramp up
(`FITNESS_RAMP_WEEKS`). A plan at or above the recommendation scores 100;
each week short of it costs 10 points, floored at 30 so the number never
reads as "this cannot work", since a short plan is still a plan, just a more
demanding one.

## Consequences

**What it buys.** The Quel rythme and Phase d'évaluation wizard steps show a
number that responds to what the runner just entered, computed by
`useWizardStore.previewConfidence()` before the plan itself exists, and the
same function backs `TrainingPlan.confidence` once it does. `confidence.test.ts`
pins the exact scoring rule down, including the floor and the interpolation
between distance anchors, so a future change to the formula is a visible diff
in one file.

**What it costs.** The distance-to-weeks table is a coaching heuristic
(5k/10k: 6 weeks, half: 8, marathon: 12, documented in `confidence.ts`), not
a personalised or clinically validated recommendation. It is deliberately
conservative and easy to argue with, which is preferable to a number that
looks precise but is actually a constant.

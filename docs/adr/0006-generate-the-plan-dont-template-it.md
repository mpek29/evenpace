# 6. Generate the plan, don't template it

- **Status:** accepted
- **Date:** 2026-08-03

## Context

A training plan could be built two ways: pick the closest match from a small
library of pre-written plans ("10k, 6 weeks, beginner"), or derive every
session from the runner's own inputs. Templates are faster to write and
easier to hand-tune for one specific case. They also mean every runner whose
inputs don't land exactly on a template gets an approximation, silently, and
the wizard's own step 4 ("De 6 à 26 semaines") promises a duration the
runner chooses, not one of a handful of preset lengths.

## Decision

`core/plan/generate-plan.ts` computes a plan from four real numbers: race
distance, the two dates (which fix the number of weeks), current VMA, and
target time. Phase lengths (`splitPhases`), session paces
(`paceAtVmaPercent`, the target pace itself for `specifique` sessions) and
the confidence score are all derived, not looked up. Two runners who enter
the same four numbers get the same plan; a runner who changes their target
time sees every `specifique` session's pace recompute, because those paces
are read from `plan.targetPaceSecPerKm`, not copied at generation time.

## Consequences

**What it buys.** No template library to maintain or keep in sync as
distances and durations vary continuously. `generate-plan.test.ts` can assert
real invariants ("every week belongs to exactly one phase", "no session
falls outside the chosen training days") instead of snapshotting a handful of
fixed outputs.

**What it costs.** A generated plan is only as good as the model behind it.
The phase split (one évaluation week, roughly the last quarter as allure
spécifique, the rest as développement) and the VMA-percentage bands in
`core/vma.ts` are coaching rules of thumb, documented as such, not clinical
guidance. Refining them is a `core/` change with no screen affected, which is
the point of [ADR 0003](0003-layer-the-app-around-a-pure-domain.md).

import { formatPace } from '../pace';
import { computeConfidence } from './confidence';
import {
  computeTotalWeeks,
  generatePlan,
  MAX_PLAN_WEEKS,
  MIN_PLAN_WEEKS,
  splitPhases,
} from './generate-plan';
import type { PlanWizardInput } from './types';

const baseInput: PlanWizardInput = {
  raceName: 'Odysea Brest',
  distanceKm: 10,
  startDate: new Date(2026, 7, 2), // dimanche 2 août 2026
  raceDate: new Date(2026, 8, 13), // dimanche 13 septembre 2026
  targetTimeSeconds: 45 * 60,
  fitnessLevel: 'ready',
  trainingDays: [1, 3, 5], // lundi, mercredi, vendredi
  includeEvaluationPhase: true,
  currentVmaKmH: 14.79,
};

describe('computeTotalWeeks', () => {
  it('rounds up to whole weeks', () => {
    expect(computeTotalWeeks(baseInput.startDate, baseInput.raceDate)).toBe(6);
  });

  it('clamps to the wizard bounds', () => {
    const soon = new Date(2026, 7, 5);
    expect(computeTotalWeeks(new Date(2026, 7, 2), soon)).toBe(MIN_PLAN_WEEKS);

    const farAway = new Date(2028, 0, 1);
    expect(computeTotalWeeks(new Date(2026, 7, 2), farAway)).toBe(MAX_PLAN_WEEKS);
  });
});

describe('splitPhases', () => {
  it('covers every week exactly once, in order', () => {
    for (const totalWeeks of [MIN_PLAN_WEEKS, 10, 15, MAX_PLAN_WEEKS]) {
      for (const includeEvaluation of [true, false]) {
        const phases = splitPhases(totalWeeks, includeEvaluation);
        expect(phases[0].weekIndexStart).toBe(0);
        expect(phases[phases.length - 1].weekIndexEnd).toBe(totalWeeks - 1);
        for (let i = 1; i < phases.length; i += 1) {
          expect(phases[i].weekIndexStart).toBe(phases[i - 1].weekIndexEnd + 1);
        }
      }
    }
  });

  it('omits the évaluation phase when the wizard step was skipped', () => {
    const phases = splitPhases(8, false);
    expect(phases.map((p) => p.id)).not.toContain('evaluation');
  });

  it('gives every phase at least one week', () => {
    const phases = splitPhases(MIN_PLAN_WEEKS, true);
    for (const phase of phases) {
      expect(phase.weekIndexEnd).toBeGreaterThanOrEqual(phase.weekIndexStart);
    }
  });
});

describe('generatePlan', () => {
  it('produces one week per calendar week of the plan', () => {
    const plan = generatePlan(baseInput);
    expect(plan.weeks).toHaveLength(plan.totalWeeks);
    expect(plan.weeks[0].startDate).toEqual(baseInput.startDate);
  });

  it('only schedules sessions on the chosen training days', () => {
    const plan = generatePlan(baseInput);
    for (const week of plan.weeks) {
      for (const s of week.sessions) {
        expect(baseInput.trainingDays).toContain(
          s.date.getDay() as (typeof baseInput.trainingDays)[number],
        );
      }
    }
  });

  it('marks the very first session as the évaluation test when the phase runs', () => {
    const plan = generatePlan(baseInput);
    const evaluationWeek = plan.weeks.find((w) => w.phaseId === 'evaluation');
    expect(evaluationWeek?.sessions[0].type).toBe('evaluation');
  });

  it('has no évaluation week when the wizard step is skipped', () => {
    const plan = generatePlan({ ...baseInput, includeEvaluationPhase: false });
    expect(plan.weeks.every((w) => w.phaseId !== 'evaluation')).toBe(true);
  });

  it('uses the wizard target time as the allure spécifique pace', () => {
    const plan = generatePlan(baseInput);
    const specifiqueSession = plan.weeks
      .flatMap((w) => w.sessions)
      .find((s) => s.type === 'specifique');
    expect(specifiqueSession).toBeDefined();
    expect(formatPace(specifiqueSession!.paceSecPerKm)).toBe(formatPace(plan.targetPaceSecPerKm));
  });

  it('derives a target pace from VMA when no chrono was given', () => {
    const plan = generatePlan({ ...baseInput, targetTimeSeconds: null });
    expect(plan.targetTimeSeconds).toBeGreaterThan(0);
    expect(plan.targetPaceSecPerKm).toBeGreaterThan(0);
  });

  it('matches the confidence score computed independently', () => {
    const plan = generatePlan(baseInput);
    expect(plan.confidence).toBe(
      computeConfidence(baseInput.distanceKm, plan.totalWeeks, baseInput.fitnessLevel),
    );
  });

  it('rejects an empty training-day selection', () => {
    expect(() => generatePlan({ ...baseInput, trainingDays: [] })).toThrow(RangeError);
  });

  it('rejects a non-positive VMA', () => {
    expect(() => generatePlan({ ...baseInput, currentVmaKmH: 0 })).toThrow(RangeError);
  });
});

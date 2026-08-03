import { generatePlan } from './generate-plan';
import { findSessionForDate, findWeekForDate, weekTotals } from './query';
import type { PlanWizardInput } from './types';

const input: PlanWizardInput = {
  raceName: 'Odysea Brest',
  distanceKm: 10,
  startDate: new Date(2026, 7, 2),
  raceDate: new Date(2026, 8, 13),
  targetTimeSeconds: 45 * 60,
  fitnessLevel: 'ready',
  trainingDays: [1, 3, 5],
  includeEvaluationPhase: true,
  currentVmaKmH: 14.79,
};

describe('findWeekForDate', () => {
  it('finds the week containing a date', () => {
    const plan = generatePlan(input);
    const week = findWeekForDate(plan, new Date(2026, 7, 5));
    expect(week?.index).toBe(0);
  });

  it('returns undefined outside the plan', () => {
    const plan = generatePlan(input);
    expect(findWeekForDate(plan, new Date(2020, 0, 1))).toBeUndefined();
  });
});

describe('findSessionForDate', () => {
  it('finds a session scheduled on a training day', () => {
    const plan = generatePlan(input);
    // 2026-08-03 is the Monday of week 0, one of the chosen training days.
    const session = findSessionForDate(plan, new Date(2026, 7, 3));
    expect(session).toBeDefined();
  });

  it('returns undefined on a rest day', () => {
    const plan = generatePlan(input);
    // 2026-08-02 is the Sunday the plan starts on; not a training day.
    expect(findSessionForDate(plan, new Date(2026, 7, 2))).toBeUndefined();
  });
});

describe('weekTotals', () => {
  it('sums duration and distance across the week', () => {
    const plan = generatePlan(input);
    const totals = weekTotals(plan.weeks[0]);
    const expectedDuration = plan.weeks[0].sessions.reduce((sum, s) => sum + s.durationSeconds, 0);
    expect(totals.durationSeconds).toBe(expectedDuration);
    expect(totals.distanceKm).toBeGreaterThan(0);
  });
});

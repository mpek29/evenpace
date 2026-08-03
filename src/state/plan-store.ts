import { create } from 'zustand';

import { generatePlan, type TrainingPlan } from '@/core';

/**
 * Seeds the store with the plan from the design handoff itself (Odysea
 * Brest, 10 km, 45'00" target) so Home/Planning/Stats have real content on
 * first launch instead of an empty state. Not persisted: without a backend
 * yet, a cold start regenerating this demo plan is preferable to teaching
 * `TrainingPlan`'s `Date` fields to survive JSON round-trips for data that
 * is not real user data anyway.
 */
const DEMO_PLAN = generatePlan({
  raceName: 'Odysea Brest',
  distanceKm: 10,
  startDate: new Date(2026, 7, 2),
  raceDate: new Date(2026, 8, 13),
  targetTimeSeconds: 45 * 60,
  fitnessLevel: 'ready',
  trainingDays: [1, 3, 5],
  includeEvaluationPhase: true,
  currentVmaKmH: 14.79,
});

interface PlanState {
  plan: TrainingPlan | null;
  setPlan: (plan: TrainingPlan) => void;
  clearPlan: () => void;
}

export const usePlanStore = create<PlanState>((set) => ({
  plan: DEMO_PLAN,
  setPlan: (plan) => set({ plan }),
  clearPlan: () => set({ plan: null }),
}));

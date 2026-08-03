import { create } from 'zustand';

import {
  addDays,
  computeConfidence,
  computeTotalWeeks,
  generatePlan,
  type FitnessLevel,
  type PlanWizardInput,
  type WeekDay,
} from '@/core';

import { usePlanStore } from './plan-store';
import { useProfileStore } from './profile-store';

type WizardAnswers = {
  raceName: string;
  distanceKm: number | null;
  raceDate: Date | null;
  startDate: Date | null;
  targetHours: number;
  targetMinutes: number;
  targetSeconds: number;
  skipChrono: boolean;
  fitnessLevel: FitnessLevel | null;
  trainingDays: WeekDay[];
  includeEvaluationPhase: boolean;
};

const INITIAL_ANSWERS: WizardAnswers = {
  raceName: '',
  distanceKm: 10,
  raceDate: null,
  startDate: addDays(new Date(), 0),
  targetHours: 0,
  targetMinutes: 45,
  targetSeconds: 0,
  skipChrono: false,
  fitnessLevel: null,
  trainingDays: [],
  includeEvaluationPhase: true,
};

interface WizardState {
  answers: WizardAnswers;
  setAnswer: <K extends keyof WizardAnswers>(key: K, value: WizardAnswers[K]) => void;
  toggleTrainingDay: (day: WeekDay) => void;
  reset: () => void;
  isReadyToGenerate: () => boolean;
  generateAndSave: () => void;
  /** "Indice de confiance" shown live on the rythme/évaluation steps, before the plan exists. */
  previewConfidence: () => number;
}

export const useWizardStore = create<WizardState>((set, get) => ({
  answers: INITIAL_ANSWERS,

  setAnswer: (key, value) => set((state) => ({ answers: { ...state.answers, [key]: value } })),

  toggleTrainingDay: (day) =>
    set((state) => {
      const trainingDays = state.answers.trainingDays.includes(day)
        ? state.answers.trainingDays.filter((d) => d !== day)
        : [...state.answers.trainingDays, day];
      return { answers: { ...state.answers, trainingDays } };
    }),

  reset: () => set({ answers: INITIAL_ANSWERS }),

  isReadyToGenerate: () => {
    const a = get().answers;
    return Boolean(
      a.raceName &&
      a.distanceKm &&
      a.raceDate &&
      a.startDate &&
      a.fitnessLevel &&
      a.trainingDays.length > 0,
    );
  },

  generateAndSave: () => {
    const a = get().answers;
    if (
      !a.distanceKm ||
      !a.raceDate ||
      !a.startDate ||
      !a.fitnessLevel ||
      a.trainingDays.length === 0
    ) {
      throw new Error('generateAndSave called before the wizard answers were complete');
    }
    const targetTimeSeconds = a.skipChrono
      ? null
      : a.targetHours * 3600 + a.targetMinutes * 60 + a.targetSeconds;

    const input: PlanWizardInput = {
      raceName: a.raceName || 'Ma course',
      distanceKm: a.distanceKm,
      raceDate: a.raceDate,
      startDate: a.startDate,
      targetTimeSeconds,
      fitnessLevel: a.fitnessLevel,
      trainingDays: a.trainingDays,
      includeEvaluationPhase: a.includeEvaluationPhase,
      currentVmaKmH: useProfileStore.getState().vmaKmH,
    };
    usePlanStore.getState().setPlan(generatePlan(input));
  },

  previewConfidence: () => {
    const a = get().answers;
    if (!a.distanceKm || !a.raceDate || !a.startDate || !a.fitnessLevel) {
      return 100;
    }
    const totalWeeks = computeTotalWeeks(a.startDate, a.raceDate);
    return computeConfidence(a.distanceKm, totalWeeks, a.fitnessLevel);
  },
}));

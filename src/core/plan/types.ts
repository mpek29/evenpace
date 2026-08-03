export type FitnessLevel = 'ready' | 'returning' | 'gentle';

export type WeekDay = 0 | 1 | 2 | 3 | 4 | 5 | 6; // Date#getDay(): 0 = dimanche

export type SessionType = 'evaluation' | 'endurance' | 'specifique' | 'vma';

export type PhaseId = 'evaluation' | 'developpement' | 'allure-specifique';

export interface PlanWizardInput {
  raceName: string;
  distanceKm: number;
  raceDate: Date;
  startDate: Date;
  /** `null` means "no chrono yet", per the wizard's "passe pour le définir plus tard". */
  targetTimeSeconds: number | null;
  fitnessLevel: FitnessLevel;
  trainingDays: WeekDay[];
  includeEvaluationPhase: boolean;
  currentVmaKmH: number;
}

export interface PlannedSession {
  date: Date;
  type: SessionType;
  title: string;
  paceSecPerKm: number;
  distanceKm: number;
  durationSeconds: number;
}

export interface PlanPhase {
  id: PhaseId;
  weekIndexStart: number;
  weekIndexEnd: number;
}

export interface PlanWeek {
  index: number;
  startDate: Date;
  endDate: Date;
  phaseId: PhaseId;
  sessions: PlannedSession[];
  /** Set on allure-spécifique weeks carrying interval work, not the taper week. */
  intensity?: 'intense';
}

export interface TrainingPlan {
  raceName: string;
  distanceKm: number;
  raceDate: Date;
  startDate: Date;
  targetTimeSeconds: number;
  targetPaceSecPerKm: number;
  totalWeeks: number;
  phases: PlanPhase[];
  weeks: PlanWeek[];
  confidence: number;
}

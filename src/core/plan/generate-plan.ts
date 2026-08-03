import { addDays, daysBetween } from '../format-date';
import { paceFromTime } from '../pace';
import { paceAtVmaPercent, VMA_PERCENT } from '../vma';
import { computeConfidence } from './confidence';
import type {
  PhaseId,
  PlanPhase,
  PlannedSession,
  PlanWeek,
  PlanWizardInput,
  SessionType,
  TrainingPlan,
  WeekDay,
} from './types';

export const MIN_PLAN_WEEKS = 6;
export const MAX_PLAN_WEEKS = 26;

/** Weeks between start and race date, clamped to what the wizard offers (6–26). */
export function computeTotalWeeks(startDate: Date, raceDate: Date): number {
  const weeks = Math.ceil(daysBetween(startDate, raceDate) / 7);
  return Math.min(MAX_PLAN_WEEKS, Math.max(MIN_PLAN_WEEKS, weeks));
}

/**
 * Splits the plan into up to three phases: an optional evaluation week,
 * a development block that builds the aerobic base, and an allure-spécifique
 * block that converts fitness into race-pace readiness. The last two always
 * get at least one week each; on a 6-week plan that means the évaluation
 * week is the trade-off, which is why it is optional in the wizard.
 */
export function splitPhases(totalWeeks: number, includeEvaluation: boolean): PlanPhase[] {
  const evaluationWeeks = includeEvaluation ? 1 : 0;
  const remaining = totalWeeks - evaluationWeeks;
  const specifiqueWeeks = Math.min(3, Math.max(1, Math.round(remaining * 0.3)));
  const developpementWeeks = remaining - specifiqueWeeks;

  const phases: PlanPhase[] = [];
  let cursor = 0;
  if (evaluationWeeks > 0) {
    phases.push({ id: 'evaluation', weekIndexStart: cursor, weekIndexEnd: cursor });
    cursor += 1;
  }
  phases.push({
    id: 'developpement',
    weekIndexStart: cursor,
    weekIndexEnd: cursor + developpementWeeks - 1,
  });
  cursor += developpementWeeks;
  phases.push({
    id: 'allure-specifique',
    weekIndexStart: cursor,
    weekIndexEnd: cursor + specifiqueWeeks - 1,
  });
  return phases;
}

function phaseAtWeek(phases: PlanPhase[], weekIndex: number): PhaseId {
  const phase = phases.find((p) => weekIndex >= p.weekIndexStart && weekIndex <= p.weekIndexEnd);
  if (!phase) {
    throw new RangeError(`weekIndex ${weekIndex} falls outside every phase`);
  }
  return phase.id;
}

function session(
  date: Date,
  type: SessionType,
  title: string,
  paceSecPerKm: number,
  durationSeconds: number,
): PlannedSession {
  return {
    date,
    type,
    title,
    paceSecPerKm,
    durationSeconds,
    distanceKm: Math.round((durationSeconds / paceSecPerKm) * 100) / 100,
  };
}

function weekDatesFor(trainingDays: WeekDay[], weekStart: Date): Date[] {
  const sorted = [...trainingDays].sort((a, b) => a - b);
  return sorted.map((day) => {
    const offset = (day - weekStart.getDay() + 7) % 7;
    return addDays(weekStart, offset);
  });
}

function evaluationWeekSessions(
  dates: Date[],
  isFirstEvaluationWeek: boolean,
  vmaKmH: number,
): PlannedSession[] {
  const endurancePace = paceAtVmaPercent(vmaKmH, VMA_PERCENT.endurance);
  return dates.map((date, index) => {
    if (isFirstEvaluationWeek && index === 0) {
      return session(date, 'evaluation', 'Footing 40min', endurancePace, 40 * 60);
    }
    return session(date, 'endurance', 'Footing 40min', endurancePace, 40 * 60);
  });
}

function developpementWeekSessions(
  dates: Date[],
  weekIndexInPhase: number,
  vmaKmH: number,
): PlannedSession[] {
  const endurancePace = paceAtVmaPercent(vmaKmH, VMA_PERCENT.endurance);
  const intervalPace = paceAtVmaPercent(vmaKmH, VMA_PERCENT.interval);
  // Every third week, the middle session becomes a VMA stimulus instead of
  // another easy run; the last selected day of the week is the long run.
  const isVmaWeek = weekIndexInPhase % 3 === 2;
  const middleIndex = Math.floor(dates.length / 2);

  return dates.map((date, index) => {
    const isLongRun = index === dates.length - 1 && dates.length > 1;
    if (isVmaWeek && index === middleIndex && dates.length > 1) {
      return session(date, 'vma', '8 x 400m VMA', intervalPace, 32 * 60);
    }
    if (isLongRun) {
      return session(date, 'endurance', 'Sortie longue', endurancePace, 60 * 60);
    }
    return session(date, 'endurance', 'Footing 40min', endurancePace, 40 * 60);
  });
}

function allureSpecifiqueWeekSessions(
  dates: Date[],
  weekIndexInPhase: number,
  totalWeeksInPhase: number,
  isLastPlanWeek: boolean,
  vmaKmH: number,
  targetPaceSecPerKm: number,
  raceDistanceKm: number,
): PlannedSession[] {
  const endurancePace = paceAtVmaPercent(vmaKmH, VMA_PERCENT.endurance);
  const middleIndex = Math.floor(dates.length / 2);
  const isFinalWeek = weekIndexInPhase === totalWeeksInPhase - 1;

  return dates.map((date, index) => {
    if (index !== middleIndex || dates.length === 1) {
      const duration = isLastPlanWeek ? 25 * 60 : 45 * 60;
      return session(date, 'endurance', 'Footing 40min', endurancePace, duration);
    }
    if (isFinalWeek) {
      // Taper: a short tempo at race pace rather than another long interval block.
      const tempoKm = Math.max(3, Math.round(raceDistanceKm * 0.3));
      return session(
        date,
        'specifique',
        `${tempoKm} km allure spécifique`,
        targetPaceSecPerKm,
        Math.round(tempoKm * targetPaceSecPerKm),
      );
    }
    const reps = 3 + weekIndexInPhase;
    return session(
      date,
      'specifique',
      `${reps} x 1000m allure spé`,
      targetPaceSecPerKm,
      Math.round(reps * targetPaceSecPerKm + reps * 90),
    );
  });
}

export function generatePlan(input: PlanWizardInput): TrainingPlan {
  if (input.trainingDays.length === 0) {
    throw new RangeError('trainingDays must contain at least one day');
  }
  if (input.currentVmaKmH <= 0) {
    throw new RangeError('currentVmaKmH must be greater than zero');
  }

  const totalWeeks = computeTotalWeeks(input.startDate, input.raceDate);
  const phases = splitPhases(totalWeeks, input.includeEvaluationPhase);

  const targetPaceSecPerKm =
    input.targetTimeSeconds !== null
      ? paceFromTime(input.targetTimeSeconds, input.distanceKm)
      : paceAtVmaPercent(input.currentVmaKmH, 85);
  const targetTimeSeconds =
    input.targetTimeSeconds ?? Math.round(targetPaceSecPerKm * input.distanceKm);

  const weeks: PlanWeek[] = [];
  for (let weekIndex = 0; weekIndex < totalWeeks; weekIndex += 1) {
    const startDate = addDays(input.startDate, weekIndex * 7);
    const endDate = addDays(startDate, 6);
    const phaseId = phaseAtWeek(phases, weekIndex);
    const dates = weekDatesFor(input.trainingDays, startDate);

    let sessions: PlannedSession[];
    let intensity: 'intense' | undefined;
    if (phaseId === 'evaluation') {
      const evaluationPhase = phases.find((p) => p.id === 'evaluation');
      sessions = evaluationWeekSessions(
        dates,
        weekIndex === evaluationPhase?.weekIndexStart,
        input.currentVmaKmH,
      );
    } else if (phaseId === 'developpement') {
      const developpementPhase = phases.find((p) => p.id === 'developpement')!;
      sessions = developpementWeekSessions(
        dates,
        weekIndex - developpementPhase.weekIndexStart,
        input.currentVmaKmH,
      );
    } else {
      const specifiquePhase = phases.find((p) => p.id === 'allure-specifique')!;
      const totalWeeksInPhase = specifiquePhase.weekIndexEnd - specifiquePhase.weekIndexStart + 1;
      const isTaperWeek = weekIndex === totalWeeks - 1;
      sessions = allureSpecifiqueWeekSessions(
        dates,
        weekIndex - specifiquePhase.weekIndexStart,
        totalWeeksInPhase,
        isTaperWeek,
        input.currentVmaKmH,
        targetPaceSecPerKm,
        input.distanceKm,
      );
      intensity = isTaperWeek ? undefined : 'intense';
    }

    weeks.push({ index: weekIndex, startDate, endDate, phaseId, sessions, intensity });
  }

  const confidence = computeConfidence(input.distanceKm, totalWeeks, input.fitnessLevel);

  return {
    raceName: input.raceName,
    distanceKm: input.distanceKm,
    raceDate: input.raceDate,
    startDate: input.startDate,
    targetTimeSeconds,
    targetPaceSecPerKm,
    totalWeeks,
    phases,
    weeks,
    confidence,
  };
}

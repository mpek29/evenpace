import type { PlannedSession, PlanWeek, TrainingPlan } from './types';

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function findWeekForDate(plan: TrainingPlan, date: Date): PlanWeek | undefined {
  return plan.weeks.find((week) => date >= week.startDate && date <= week.endDate);
}

export function findSessionForDate(plan: TrainingPlan, date: Date): PlannedSession | undefined {
  const week = findWeekForDate(plan, date);
  return week?.sessions.find((session) => isSameDay(session.date, date));
}

export interface WeekTotals {
  durationSeconds: number;
  distanceKm: number;
}

export function weekTotals(week: PlanWeek): WeekTotals {
  return week.sessions.reduce<WeekTotals>(
    (totals, s) => ({
      durationSeconds: totals.durationSeconds + s.durationSeconds,
      distanceKm: Math.round((totals.distanceKm + s.distanceKm) * 100) / 100,
    }),
    { durationSeconds: 0, distanceKm: 0 },
  );
}

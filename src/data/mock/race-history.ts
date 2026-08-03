export interface PastRace {
  name: string;
  date: Date;
  distanceKm: number;
  finishTimeSeconds: number;
  sessionsPlanned: number;
  sessionsCompleted: number;
  debriefingsPlanned: number;
  debriefingsCompleted: number;
  totalDistanceKm: number;
  totalTrainingSeconds: number;
}

/**
 * A completed plan's summary, the shape "Statistiques — plan choisi" reads
 * from once a real backend exists. Seeded from the design handoff's own
 * example so that screen has real content instead of an empty state.
 */
export const PAST_RACES: readonly PastRace[] = [
  {
    name: 'La solidaire de Brest 2025',
    date: new Date(2025, 2, 30),
    distanceKm: 10,
    finishTimeSeconds: 43 * 60,
    sessionsPlanned: 45,
    sessionsCompleted: 33,
    debriefingsPlanned: 33,
    debriefingsCompleted: 33,
    totalDistanceKm: 310.61,
    totalTrainingSeconds: 28 * 3600 + 51 * 60,
  },
];

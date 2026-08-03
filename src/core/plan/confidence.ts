import type { FitnessLevel } from './types';

/**
 * Rule-of-thumb minimum weeks to prepare each race distance without undue
 * injury risk, the kind a coach would sketch on a napkin. Interpolated
 * linearly between the anchor points below for any distance in between.
 */
const RECOMMENDED_WEEKS_BY_DISTANCE: readonly (readonly [distanceKm: number, weeks: number])[] = [
  [5, 6],
  [10, 6],
  [21.1, 8],
  [42.2, 12],
];

function recommendedWeeksForDistance(distanceKm: number): number {
  const points = RECOMMENDED_WEEKS_BY_DISTANCE;
  if (distanceKm <= points[0][0]) {
    return points[0][1];
  }
  const last = points[points.length - 1];
  if (distanceKm >= last[0]) {
    // Beyond the marathon anchor, scale with distance rather than flatten out.
    return Math.round(last[1] * (distanceKm / last[0]));
  }
  for (let i = 0; i < points.length - 1; i += 1) {
    const [fromKm, fromWeeks] = points[i];
    const [toKm, toWeeks] = points[i + 1];
    if (distanceKm >= fromKm && distanceKm <= toKm) {
      const ratio = (distanceKm - fromKm) / (toKm - fromKm);
      return Math.round(fromWeeks + ratio * (toWeeks - fromWeeks));
    }
  }
  return points[0][1];
}

/** Additional weeks a fitness level needs beyond the distance's baseline. */
const FITNESS_RAMP_WEEKS: Record<FitnessLevel, number> = {
  ready: 0,
  returning: 1,
  gentle: 2,
};

/**
 * "Indice de confiance": how comfortably the chosen plan length covers the
 * distance and starting fitness. Full plans (`totalWeeks` at or above the
 * recommendation) score 100; each short week costs 10 points, floored at 30
 * so the number never reads as "this plan cannot work".
 */
export function computeConfidence(
  distanceKm: number,
  totalWeeks: number,
  fitnessLevel: FitnessLevel,
): number {
  const recommended = recommendedWeeksForDistance(distanceKm) + FITNESS_RAMP_WEEKS[fitnessLevel];
  const shortfall = Math.max(0, recommended - totalWeeks);
  return Math.max(30, 100 - shortfall * 10);
}

/** The short encouragement line shown next to the percentage. */
export function confidenceLabel(confidence: number): string {
  if (confidence >= 85) {
    return 'Au top !';
  }
  if (confidence >= 65) {
    return 'En bonne voie';
  }
  return 'Prudence';
}

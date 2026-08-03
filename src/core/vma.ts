import { paceFromTime } from './pace';

/**
 * VMA ("vitesse maximale aérobie") is the speed, in km/h, a runner can hold
 * at maximal aerobic effort. Training paces are conventionally expressed as
 * a percentage of it. These bands are the ones `generate-plan.ts` assigns to
 * non-race-pace sessions; `specifique` sessions use the race's own target
 * pace instead, since that is what the wizard is solving for.
 */
export const VMA_PERCENT = {
  recovery: 60,
  endurance: 70,
  steady: 80,
  interval: 100,
} as const;

export function speedToPace(speedKmH: number): number {
  if (speedKmH <= 0) {
    throw new RangeError('speedKmH must be greater than zero');
  }
  return 3600 / speedKmH;
}

export function paceToSpeed(paceSecPerKm: number): number {
  if (paceSecPerKm <= 0) {
    throw new RangeError('paceSecPerKm must be greater than zero');
  }
  return 3600 / paceSecPerKm;
}

/** Pace, in seconds/km, held at a given percentage of VMA. */
export function paceAtVmaPercent(vmaKmH: number, percent: number): number {
  if (vmaKmH <= 0) {
    throw new RangeError('vmaKmH must be greater than zero');
  }
  if (percent <= 0) {
    throw new RangeError('percent must be greater than zero');
  }
  return speedToPace((vmaKmH * percent) / 100);
}

/**
 * Seeds a starting VMA from the average speed of a past performance. This is
 * only accurate for a near-maximal effort of a few minutes; treated as an
 * approximation to prefill "Modifier ma VMA" with, not a lab measurement.
 * The runner can always correct it by hand on that screen.
 */
export function estimateVmaFromPerformance(totalSeconds: number, distanceKm: number): number {
  const paceSecPerKm = paceFromTime(totalSeconds, distanceKm);
  const speedKmH = paceToSpeed(paceSecPerKm);
  return Math.round(speedKmH * 100) / 100;
}

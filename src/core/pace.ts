/**
 * Pace is always represented as seconds per kilometre internally: it is the
 * one unit every screen (chips, wizard, planning rows) can format from
 * without re-deriving it, and it composes with `duration.ts` for free.
 */
export function paceFromTime(totalSeconds: number, distanceKm: number): number {
  if (distanceKm <= 0) {
    throw new RangeError('distanceKm must be greater than zero');
  }
  return totalSeconds / distanceKm;
}

export function timeFromPace(paceSecPerKm: number, distanceKm: number): number {
  return paceSecPerKm * distanceKm;
}

/** `4'30"` — no unit suffix, for labels that add their own "/km". */
export function formatPaceValue(paceSecPerKm: number): string {
  const rounded = Math.max(0, Math.round(paceSecPerKm));
  const minutes = Math.floor(rounded / 60);
  const seconds = rounded % 60;
  return `${minutes}'${String(seconds).padStart(2, '0')}"`;
}

/** `4'30"/km` — the form used everywhere a pace stands on its own. */
export function formatPace(paceSecPerKm: number): string {
  return `${formatPaceValue(paceSecPerKm)}/km`;
}

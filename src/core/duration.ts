function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function splitSeconds(totalSeconds: number): { hours: number; minutes: number; seconds: number } {
  const rounded = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;
  return { hours, minutes, seconds };
}

/**
 * "H'MM'SS"" with the hour always shown, even at zero: `0h43'00"`,
 * `1h03'35"`. Used wherever a precise chrono is read back, e.g. a race
 * result or a session's exact duration.
 */
export function formatChrono(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitSeconds(totalSeconds);
  return `${hours}h${pad(minutes)}'${pad(seconds)}"`;
}

/**
 * `MM'SS"` when under an hour, otherwise the same as {@link formatChrono}.
 * Used for compact chips (session duration, target chrono) where a leading
 * `0h` would be noise.
 */
export function formatShortDuration(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitSeconds(totalSeconds);
  if (hours === 0) {
    return `${minutes}'${pad(seconds)}"`;
  }
  return formatChrono(totalSeconds);
}

/**
 * `HhMM`, no seconds: `1h49`, `28h51`. Used for aggregate/weekly totals
 * where second-level precision would not mean anything.
 */
export function formatHoursMinutes(totalSeconds: number): string {
  const { hours, minutes } = splitSeconds(totalSeconds);
  return `${hours}h${pad(minutes)}`;
}

export function hoursMinutesSecondsToSeconds(
  hours: number,
  minutes: number,
  seconds: number,
): number {
  return hours * 3600 + minutes * 60 + seconds;
}

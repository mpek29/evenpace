const WEEKDAY_SHORT = ['DIM.', 'LUN.', 'MAR.', 'MER.', 'JEU.', 'VEN.', 'SAM.'] as const;
const WEEKDAY_LETTER = ['D', 'L', 'M', 'M', 'J', 'V', 'S'] as const;
const MONTH_FULL = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
] as const;
const MONTH_SHORT = [
  'jan.',
  'fév.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
] as const;

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** `LUN.` — the three-letter uppercase weekday used on the home day badge. */
export function weekdayShort(date: Date): string {
  return WEEKDAY_SHORT[date.getDay()];
}

/** `L` — the single-letter weekday used on the calendar header row. */
export function weekdayLetter(date: Date): string {
  return WEEKDAY_LETTER[date.getDay()];
}

/** `13 septembre 2026` — full French date, used in wizard recaps. */
export function formatFullDate(date: Date): string {
  return `${date.getDate()} ${MONTH_FULL[date.getMonth()]} ${date.getFullYear()}`;
}

/** `Août 2026` — capitalised month + year, used by the calendar navigator. */
export function formatMonthYear(date: Date): string {
  const month = MONTH_FULL[date.getMonth()];
  return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${date.getFullYear()}`;
}

/** `2 au 9 août` — a week's date range, sharing the month when both ends fall in it. */
export function formatWeekRange(start: Date, end: Date): string {
  const sameMonth =
    start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  if (sameMonth) {
    return `${start.getDate()} au ${end.getDate()} ${MONTH_SHORT[end.getMonth()]}`;
  }
  return `${start.getDate()} ${MONTH_SHORT[start.getMonth()]} au ${end.getDate()} ${MONTH_SHORT[end.getMonth()]}`;
}

/** `J-41`, `J-1`, `Jour J` — countdown to a race date, from a reference "today". */
export function formatCountdown(targetDate: Date, today: Date = new Date()): string {
  const days = Math.round(
    (startOfDay(targetDate).getTime() - startOfDay(today).getTime()) / (24 * 60 * 60 * 1000),
  );
  if (days === 0) {
    return 'Jour J';
  }
  return `J${days > 0 ? '-' : '+'}${Math.abs(days)}`;
}

/** Whole calendar days between two dates, ignoring time of day. */
export function daysBetween(from: Date, to: Date): number {
  return Math.round(
    (startOfDay(to).getTime() - startOfDay(from).getTime()) / (24 * 60 * 60 * 1000),
  );
}

export function addDays(date: Date, days: number): Date {
  const result = startOfDay(date);
  result.setDate(result.getDate() + days);
  return result;
}

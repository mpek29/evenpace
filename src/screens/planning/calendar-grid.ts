export interface CalendarDay {
  date: Date;
  inCurrentMonth: boolean;
}

/** Monday-first weeks covering `month` (0-indexed), padded with adjacent-month days. */
export function buildMonthGrid(year: number, month: number): CalendarDay[][] {
  const firstOfMonth = new Date(year, month, 1);
  const mondayOffset = (firstOfMonth.getDay() + 6) % 7; // getDay(): 0 = Sunday
  const gridStart = new Date(year, month, 1 - mondayOffset);

  const days: CalendarDay[] = [];
  const cursor = new Date(gridStart);
  // 6 rows always covers a month regardless of where it starts/ends.
  for (let i = 0; i < 42; i += 1) {
    days.push({ date: new Date(cursor), inCurrentMonth: cursor.getMonth() === month });
    cursor.setDate(cursor.getDate() + 1);
  }

  const weeks: CalendarDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  // Drop a trailing week that is entirely padding (short months only need 5 rows).
  const lastWeek = weeks[weeks.length - 1];
  if (lastWeek.every((day) => !day.inCurrentMonth)) {
    weeks.pop();
  }
  return weeks;
}

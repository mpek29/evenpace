import {
  addDays,
  daysBetween,
  formatCountdown,
  formatFullDate,
  formatMonthYear,
  formatWeekRange,
  weekdayLetter,
  weekdayShort,
} from './format-date';

describe('weekdayShort / weekdayLetter', () => {
  it('reads Monday for 2026-08-03', () => {
    const monday = new Date(2026, 7, 3);
    expect(weekdayShort(monday)).toBe('LUN.');
    expect(weekdayLetter(monday)).toBe('L');
  });
});

describe('formatFullDate', () => {
  it('spells the month in French', () => {
    expect(formatFullDate(new Date(2026, 8, 13))).toBe('13 septembre 2026');
  });
});

describe('formatMonthYear', () => {
  it('capitalises the month', () => {
    expect(formatMonthYear(new Date(2026, 7, 15))).toBe('Août 2026');
  });
});

describe('formatWeekRange', () => {
  it('shares the month when both ends fall in it', () => {
    expect(formatWeekRange(new Date(2026, 7, 3), new Date(2026, 7, 9))).toBe('3 au 9 août');
  });

  it('names both months when the week crosses one', () => {
    expect(formatWeekRange(new Date(2026, 6, 29), new Date(2026, 7, 4))).toBe('29 juil. au 4 août');
  });
});

describe('formatCountdown', () => {
  const today = new Date(2026, 7, 3);

  it('counts forward for a future date', () => {
    expect(formatCountdown(new Date(2026, 8, 13), today)).toBe('J-41');
  });

  it('says Jour J on the day itself', () => {
    expect(formatCountdown(today, today)).toBe('Jour J');
  });

  it('counts backward once the date has passed', () => {
    expect(formatCountdown(new Date(2026, 7, 1), today)).toBe('J+2');
  });
});

describe('daysBetween', () => {
  it('counts whole calendar days regardless of time of day', () => {
    const from = new Date(2026, 7, 3, 23, 0);
    const to = new Date(2026, 7, 5, 1, 0);
    expect(daysBetween(from, to)).toBe(2);
  });
});

describe('addDays', () => {
  it('advances by the given number of days', () => {
    expect(addDays(new Date(2026, 7, 3), 7)).toEqual(new Date(2026, 7, 10));
  });

  it('accepts negative offsets', () => {
    expect(addDays(new Date(2026, 7, 3), -3)).toEqual(new Date(2026, 6, 31));
  });
});

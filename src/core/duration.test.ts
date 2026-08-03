import {
  formatChrono,
  formatHoursMinutes,
  formatShortDuration,
  hoursMinutesSecondsToSeconds,
} from './duration';

describe('formatChrono', () => {
  it('always shows the hour, even at zero', () => {
    expect(formatChrono(43 * 60)).toBe('0h43\'00"');
  });

  it('formats an hour-plus duration', () => {
    expect(formatChrono(3600 + 3 * 60 + 35)).toBe('1h03\'35"');
  });

  it('rounds to the nearest second', () => {
    expect(formatChrono(59.6)).toBe('0h01\'00"');
  });
});

describe('formatShortDuration', () => {
  it('drops the hour under 60 minutes', () => {
    expect(formatShortDuration(45 * 60)).toBe('45\'00"');
    expect(formatShortDuration(40 * 60)).toBe('40\'00"');
  });

  it('falls back to formatChrono at an hour or more', () => {
    expect(formatShortDuration(3600 + 3 * 60 + 35)).toBe('1h03\'35"');
  });

  it('handles zero', () => {
    expect(formatShortDuration(0)).toBe('0\'00"');
  });
});

describe('formatHoursMinutes', () => {
  it('drops seconds', () => {
    expect(formatHoursMinutes(hoursMinutesSecondsToSeconds(1, 49, 40))).toBe('1h49');
    expect(formatHoursMinutes(hoursMinutesSecondsToSeconds(28, 51, 0))).toBe('28h51');
  });

  it('pads single-digit minutes', () => {
    expect(formatHoursMinutes(hoursMinutesSecondsToSeconds(2, 5, 0))).toBe('2h05');
  });
});

describe('hoursMinutesSecondsToSeconds', () => {
  it('combines the three units', () => {
    expect(hoursMinutesSecondsToSeconds(1, 3, 35)).toBe(3600 + 180 + 35);
  });
});

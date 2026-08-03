import { formatPace, formatPaceValue, paceFromTime, timeFromPace } from './pace';

describe('paceFromTime', () => {
  it('divides time by distance', () => {
    expect(paceFromTime(45 * 60, 10)).toBe(270);
  });

  it('rejects a non-positive distance', () => {
    expect(() => paceFromTime(600, 0)).toThrow(RangeError);
    expect(() => paceFromTime(600, -1)).toThrow(RangeError);
  });
});

describe('timeFromPace', () => {
  it('is the inverse of paceFromTime', () => {
    const pace = paceFromTime(45 * 60, 10);
    expect(timeFromPace(pace, 10)).toBeCloseTo(45 * 60);
  });
});

describe('formatPaceValue', () => {
  it('formats minutes and seconds', () => {
    expect(formatPaceValue(270)).toBe('4\'30"');
  });

  it('pads seconds under 10', () => {
    expect(formatPaceValue(304)).toBe('5\'04"');
  });

  it('rounds to the nearest second', () => {
    expect(formatPaceValue(269.6)).toBe('4\'30"');
  });
});

describe('formatPace', () => {
  it('appends the /km unit', () => {
    expect(formatPace(270)).toBe('4\'30"/km');
  });
});

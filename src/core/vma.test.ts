import { estimateVmaFromPerformance, paceAtVmaPercent, paceToSpeed, speedToPace } from './vma';

describe('speedToPace / paceToSpeed', () => {
  it('round-trip each other', () => {
    expect(speedToPace(12)).toBeCloseTo(300);
    expect(paceToSpeed(300)).toBeCloseTo(12);
  });

  it('reject non-positive input', () => {
    expect(() => speedToPace(0)).toThrow(RangeError);
    expect(() => paceToSpeed(-5)).toThrow(RangeError);
  });
});

describe('paceAtVmaPercent', () => {
  it('returns 100% VMA as the pace equivalent to full speed', () => {
    expect(paceAtVmaPercent(15, 100)).toBeCloseTo(speedToPace(15));
  });

  it('slower percentages give a slower (larger) pace', () => {
    const endurance = paceAtVmaPercent(15, 70);
    const interval = paceAtVmaPercent(15, 100);
    expect(endurance).toBeGreaterThan(interval);
  });

  it('rejects a non-positive VMA or percent', () => {
    expect(() => paceAtVmaPercent(0, 70)).toThrow(RangeError);
    expect(() => paceAtVmaPercent(15, 0)).toThrow(RangeError);
  });
});

describe('estimateVmaFromPerformance', () => {
  it('derives VMA from average speed of the effort', () => {
    // 10 km in 45 minutes is a 13.33 km/h average.
    expect(estimateVmaFromPerformance(45 * 60, 10)).toBeCloseTo(13.33, 2);
  });
});

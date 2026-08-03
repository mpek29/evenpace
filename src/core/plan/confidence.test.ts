import { computeConfidence, confidenceLabel } from './confidence';

describe('computeConfidence', () => {
  it('scores 100 when the plan meets the recommended length', () => {
    expect(computeConfidence(10, 6, 'ready')).toBe(100);
    expect(computeConfidence(42.2, 12, 'ready')).toBe(100);
  });

  it('scores 100 for a plan longer than recommended', () => {
    expect(computeConfidence(10, 20, 'ready')).toBe(100);
  });

  it('docks 10 points per week short of the recommendation', () => {
    expect(computeConfidence(10, 4, 'ready')).toBe(80);
  });

  it('accounts for a gentler fitness ramp needing more weeks', () => {
    expect(computeConfidence(10, 6, 'gentle')).toBe(80);
    expect(computeConfidence(10, 8, 'gentle')).toBe(100);
  });

  it('never drops below the floor', () => {
    expect(computeConfidence(42.2, 1, 'gentle')).toBe(30);
  });

  it('interpolates between the half and marathon anchors', () => {
    // Roughly midway between 21.1 km (8 weeks) and 42.2 km (12 weeks).
    expect(computeConfidence(30, 10, 'ready')).toBe(100);
    expect(computeConfidence(30, 9, 'ready')).toBe(90);
  });
});

describe('confidenceLabel', () => {
  it('labels the three bands', () => {
    expect(confidenceLabel(100)).toBe('Au top !');
    expect(confidenceLabel(85)).toBe('Au top !');
    expect(confidenceLabel(70)).toBe('En bonne voie');
    expect(confidenceLabel(40)).toBe('Prudence');
  });
});

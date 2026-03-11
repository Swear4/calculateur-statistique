import { calculateBasicStats, performMeanTest, performTwoMeansTest } from './testUtils';

// --- calculateBasicStats ---

test('basic stats on [10, 20, 30]', () => {
  const r = calculateBasicStats([10, 20, 30]);
  expect(r.mean).toBeCloseTo(20);
  expect(r.n).toBe(3);
  expect(r.variance).toBeCloseTo(100);
  expect(r.stdDev).toBeCloseTo(10);
});

test('basic stats returns null for empty array', () => {
  expect(calculateBasicStats([])).toBeNull();
});

// --- performMeanTest (Z-test, variance known) ---

test('z-test two-sided: reject H0 when mean is far from hypothesis', () => {
  const result = performMeanTest({
    sampleMean: 105,
    sampleStdDev: 10,
    sampleSize: 30,
    hypothesizedMean: 100,
    varianceKnown: 'known',
    populationVariance: 100,
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.testType).toBe('Z');
  expect(result.decision).toBe('Rejeter H₀');
  expect(result.pValue).toBeLessThan(0.05);
});

test('z-test two-sided: do not reject H0 when mean is close', () => {
  const result = performMeanTest({
    sampleMean: 100.5,
    sampleStdDev: 10,
    sampleSize: 30,
    hypothesizedMean: 100,
    varianceKnown: 'known',
    populationVariance: 100,
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.decision).toBe('Ne pas rejeter H₀');
  expect(result.pValue).toBeGreaterThan(0.05);
});

// --- performMeanTest (t-test, variance unknown) ---

test('t-test uses n-1 degrees of freedom', () => {
  const result = performMeanTest({
    sampleMean: 50,
    sampleStdDev: 5,
    sampleSize: 25,
    hypothesizedMean: 50,
    varianceKnown: 'unknown',
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.testType).toBe('t');
  expect(result.df).toBe(24);
});

// --- performMeanTest (confidence interval) ---

test('confidence interval contains hypothesized mean when not rejected', () => {
  const result = performMeanTest({
    sampleMean: 100,
    sampleStdDev: 10,
    sampleSize: 50,
    hypothesizedMean: 100,
    varianceKnown: 'unknown',
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.ciLower).toBeLessThan(100);
  expect(result.ciUpper).toBeGreaterThan(100);
});

// --- performTwoMeansTest ---

test('two-means pooled t-test: equal samples give non-significant result', () => {
  const result = performTwoMeansTest({
    sample1: { mean: 50, stdDev: 10, size: 30 },
    sample2: { mean: 50, stdDev: 10, size: 30 },
    varianceOption: 'equal',
    hypothesizedDiff: 0,
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.testStatistic).toBeCloseTo(0);
  expect(result.decision).toBe('Ne pas rejeter H₀');
});

test('two-means Welch test: large difference is significant', () => {
  const result = performTwoMeansTest({
    sample1: { mean: 100, stdDev: 5, size: 50 },
    sample2: { mean: 80, stdDev: 5, size: 50 },
    varianceOption: 'unequal',
    hypothesizedDiff: 0,
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.decision).toBe('Rejeter H₀');
  expect(result.pValue).toBeLessThan(0.001);
});

test('two-means z-test with known variances', () => {
  const result = performTwoMeansTest({
    sample1: { mean: 50, stdDev: 10, size: 40 },
    sample2: { mean: 50, stdDev: 10, size: 40 },
    varianceOption: 'known',
    knownVariance1: 100,
    knownVariance2: 100,
    hypothesizedDiff: 0,
    alternative: 'two-sided',
    alpha: 0.05
  });
  expect(result.testType).toBe('Z');
  expect(result.decision).toBe('Ne pas rejeter H₀');
});

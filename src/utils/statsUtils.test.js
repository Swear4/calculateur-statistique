import { parseUnivariate, parseBivariate, calculateDescriptiveStats, calculateHistogramData } from './statsUtils';

// --- parseUnivariate ---

test('parse comma-separated values', () => {
  expect(parseUnivariate('1, 2, 3, 4, 5')).toEqual([1, 2, 3, 4, 5]);
});

test('parse newline-separated values', () => {
  expect(parseUnivariate('10\n20\n30')).toEqual([10, 20, 30]);
});

test('parse space-separated values', () => {
  expect(parseUnivariate('7 8 9')).toEqual([7, 8, 9]);
});

test('ignore invalid entries', () => {
  expect(parseUnivariate('1, abc, 3')).toEqual([1, 3]);
});

// --- parseBivariate ---

test('parse bivariate x,y pairs', () => {
  const result = parseBivariate('1,2\n3,4\n5,6');
  expect(result.x).toEqual([1, 3, 5]);
  expect(result.y).toEqual([2, 4, 6]);
});

test('skip malformed bivariate lines', () => {
  const result = parseBivariate('1,2\nbad\n5,6');
  expect(result.x).toEqual([1, 5]);
  expect(result.y).toEqual([2, 6]);
});

// --- calculateDescriptiveStats ---

test('mean of [1,2,3,4,5] is 3', () => {
  const r = calculateDescriptiveStats([1, 2, 3, 4, 5]);
  expect(r.mean).toBeCloseTo(3);
});

test('variance of [1,2,3,4,5] is 2.5 (sample variance)', () => {
  const r = calculateDescriptiveStats([1, 2, 3, 4, 5]);
  expect(r.variance).toBeCloseTo(2.5);
});

test('stdDev of [1,2,3,4,5]', () => {
  const r = calculateDescriptiveStats([1, 2, 3, 4, 5]);
  expect(r.stdDev).toBeCloseTo(Math.sqrt(2.5));
});

test('median of odd-length array', () => {
  const r = calculateDescriptiveStats([3, 1, 5, 2, 4]);
  expect(r.median).toBe(3);
});

test('median of even-length array', () => {
  const r = calculateDescriptiveStats([1, 2, 3, 4]);
  expect(r.median).toBe(2.5);
});

test('min/max/range', () => {
  const r = calculateDescriptiveStats([10, 20, 30, 40, 50]);
  expect(r.min).toBe(10);
  expect(r.max).toBe(50);
  expect(r.range).toBe(40);
});

test('n is correct', () => {
  const r = calculateDescriptiveStats([1, 2, 3]);
  expect(r.n).toBe(3);
});

test('mode returns most frequent value', () => {
  const r = calculateDescriptiveStats([1, 2, 2, 3, 3, 3]);
  expect(r.mode).toContain(3);
});

// --- calculateHistogramData ---

test('sturges binning produces correct number of bins', () => {
  const data = Array.from({ length: 100 }, (_, i) => i);
  const h = calculateHistogramData(data, 'sturges');
  const expected = Math.ceil(1 + Math.log2(100));
  expect(h.numBins).toBe(expected);
});

test('custom bin count is respected', () => {
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const h = calculateHistogramData(data, 'custom', 3);
  expect(h.numBins).toBe(3);
});

test('all data points are counted in histogram bins', () => {
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const h = calculateHistogramData(data, 'sturges');
  const total = h.bins.reduce((a, b) => a + b, 0);
  expect(total).toBe(data.length);
});

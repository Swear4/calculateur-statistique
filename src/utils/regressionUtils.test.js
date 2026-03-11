import { calculateRegression } from './regressionUtils';

const sampleData = {
  x: [1, 2, 3, 4, 5],
  y: [2.1, 3.9, 6.2, 7.8, 10.1]
};

// --- Coefficients ---

test('beta1 is positive for positively correlated data', () => {
  const r = calculateRegression(sampleData);
  expect(r.beta1).toBeGreaterThan(0);
});

test('beta0 + beta1 * meanX ≈ meanY', () => {
  const r = calculateRegression(sampleData);
  expect(r.beta0 + r.beta1 * r.meanX).toBeCloseTo(r.meanY);
});

// --- R² ---

test('R² is between 0 and 1', () => {
  const r = calculateRegression(sampleData);
  expect(r.r_squared).toBeGreaterThanOrEqual(0);
  expect(r.r_squared).toBeLessThanOrEqual(1);
});

test('strong linear data has high R²', () => {
  const r = calculateRegression(sampleData);
  expect(r.r_squared).toBeGreaterThan(0.95);
});

// --- ANOVA decomposition ---

test('SST = SSR + SSE', () => {
  const r = calculateRegression(sampleData);
  expect(r.SSR + r.SSE).toBeCloseTo(r.SST, 8);
});

// --- Residuals ---

test('residuals sum to approximately zero', () => {
  const r = calculateRegression(sampleData);
  const sumResiduals = r.residuals.reduce((a, b) => a + b, 0);
  expect(sumResiduals).toBeCloseTo(0, 8);
});

test('number of residuals equals number of observations', () => {
  const r = calculateRegression(sampleData);
  expect(r.residuals.length).toBe(sampleData.x.length);
});

// --- Prediction ---

test('prediction at x0 returns a value', () => {
  const r = calculateRegression(sampleData, 0.05, 3);
  expect(r.y0_pred).toBeCloseTo(r.beta0 + r.beta1 * 3);
});

test('prediction interval is wider than confidence interval', () => {
  const r = calculateRegression(sampleData, 0.05, 3);
  const ciWidth = r.CI_y0_upper - r.CI_y0_lower;
  const piWidth = r.PI_y0_upper - r.PI_y0_lower;
  expect(piWidth).toBeGreaterThan(ciWidth);
});

// --- Perfect fit edge case ---

test('perfect linear data gives R² = 1', () => {
  const perfect = { x: [1, 2, 3, 4], y: [2, 4, 6, 8] };
  const r = calculateRegression(perfect);
  expect(r.r_squared).toBeCloseTo(1);
  expect(r.beta1).toBeCloseTo(2);
  expect(r.beta0).toBeCloseTo(0);
});

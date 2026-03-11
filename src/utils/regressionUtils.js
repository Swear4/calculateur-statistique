import { jStat } from 'jstat';

export function calculateRegression(data, alpha = 0.05, x0 = null) {
  const n = data.x.length;
  
  const sumX = data.x.reduce((acc, val) => acc + val, 0);
  const sumY = data.y.reduce((acc, val) => acc + val, 0);
  const meanX = sumX / n;
  const meanY = sumY / n;
  
  const sumXY = data.x.reduce((acc, val, idx) => acc + val * data.y[idx], 0);
  const sumX2 = data.x.reduce((acc, val) => acc + val * val, 0);
  const sumY2 = data.y.reduce((acc, val) => acc + val * val, 0);
  
  const SSxx = sumX2 - n * meanX * meanX;
  const SSxy = sumXY - n * meanX * meanY;
  const SSyy = sumY2 - n * meanY * meanY;
  
  const beta1 = SSxy / SSxx;
  const beta0 = meanY - beta1 * meanX;
  
  const predictions = data.x.map(x => beta0 + beta1 * x);
  const residuals = data.y.map((y, i) => y - predictions[i]);
  
  const SSR = beta1 * SSxy;
  const SSE = residuals.reduce((acc, r) => acc + r * r, 0);
  const SST = SSyy;
  
  const MSR = SSR / 1;
  const MSE = SSE / (n - 2);
  
  const r_squared = SSR / SST;
  const adjusted_r_squared = 1 - (1 - r_squared) * (n - 1) / (n - 2);
  const sigma_hat = Math.sqrt(MSE);
  const covariance = SSxy / (n - 1);
  const stdDevX = Math.sqrt(SSxx / (n - 1));
  const stdDevY = Math.sqrt(SSyy / (n - 1));
  const correlation = covariance / (stdDevX * stdDevY);
  
  const F_stat = MSR / MSE;
  const p_value_model = 1 - jStat.centralF.cdf(F_stat, 1, n - 2);
  
  const SE_beta0 = sigma_hat * Math.sqrt(1/n + meanX*meanX/SSxx);
  const SE_beta1 = sigma_hat / Math.sqrt(SSxx);
  
  const t_stat_beta0 = beta0 / SE_beta0;
  const t_stat_beta1 = beta1 / SE_beta1;
  
  const t_crit_two_sided = jStat.studentt.inv(1 - alpha/2, n - 2);
  const p_value_beta0 = 2 * (1 - jStat.studentt.cdf(Math.abs(t_stat_beta0), n - 2));
  const p_value_beta1 = 2 * (1 - jStat.studentt.cdf(Math.abs(t_stat_beta1), n - 2));
  
  const CI_beta0_lower = beta0 - t_crit_two_sided * SE_beta0;
  const CI_beta0_upper = beta0 + t_crit_two_sided * SE_beta0;
  const CI_beta1_lower = beta1 - t_crit_two_sided * SE_beta1;
  const CI_beta1_upper = beta1 + t_crit_two_sided * SE_beta1;
  
  const standardized_residuals = residuals.map(r => r / sigma_hat);
  
  let y0_pred, SE_y0, CI_y0_lower, CI_y0_upper, PI_y0_lower, PI_y0_upper;
  
  if (x0 !== null) {
    y0_pred = beta0 + beta1 * x0;
    
    SE_y0 = sigma_hat * Math.sqrt(1/n + Math.pow(x0 - meanX, 2) / SSxx);
    
    CI_y0_lower = y0_pred - t_crit_two_sided * SE_y0;
    CI_y0_upper = y0_pred + t_crit_two_sided * SE_y0;
    
    const SE_pred = sigma_hat * Math.sqrt(1 + 1/n + Math.pow(x0 - meanX, 2) / SSxx);
    
    PI_y0_lower = y0_pred - t_crit_two_sided * SE_pred;
    PI_y0_upper = y0_pred + t_crit_two_sided * SE_pred;
  }
  
  let correlation_interpretation;
  const absCorrelation = Math.abs(correlation);
  
  if (absCorrelation < 0.3) {
    correlation_interpretation = 'Corrélation faible';
  } else if (absCorrelation < 0.7) {
    correlation_interpretation = 'Corrélation modérée';
  } else if (absCorrelation < 0.9) {
    correlation_interpretation = 'Corrélation forte';
  } else {
    correlation_interpretation = 'Corrélation très forte';
  }
  
  return {
    data,
    n,
    meanX,
    meanY,
    beta0,
    beta1,
    predictions,
    residuals,
    standardized_residuals,
    SSR,
    SSE,
    SST,
    MSR,
    MSE,
    r_squared,
    adjusted_r_squared,
    sigma_hat,
    covariance,
    stdDevX,
    stdDevY,
    correlation,
    correlation_interpretation,
    F_stat,
    p_value_model,
    SE_beta0,
    SE_beta1,
    t_stat_beta0,
    t_stat_beta1,
    t_crit_two_sided,
    p_value_beta0,
    p_value_beta1,
    CI_beta0_lower,
    CI_beta0_upper,
    CI_beta1_lower,
    CI_beta1_upper,
    alpha,
    x0: x0,
    y0_pred,
    SE_y0,
    CI_y0_lower,
    CI_y0_upper,
    PI_y0_lower,
    PI_y0_upper
  };
}
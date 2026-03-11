import { jStat } from 'jstat';
import { parseUnivariate } from './statsUtils';

export function parseNumericData(dataText) {
  return parseUnivariate(dataText);
}

export function calculateBasicStats(data) {
  if (!data || data.length === 0) return null;
  
  const n = data.length;
  const mean = data.reduce((acc, val) => acc + val, 0) / n;
  const squaredDiffs = data.map(x => Math.pow(x - mean, 2));
  const variance = squaredDiffs.reduce((acc, val) => acc + val, 0) / (n - 1);
  const stdDev = Math.sqrt(variance);
  
  return { mean, stdDev, variance, n };
}

export function performMeanTest(params) {
  const {
    sampleMean,
    sampleStdDev,
    sampleSize,
    hypothesizedMean,
    varianceKnown,
    populationVariance,
    alternative,
    alpha
  } = params;
  
  let testStatistic, pValue, criticalValue;
  let standardError, df;
  
  if (varianceKnown === 'known') {
    standardError = Math.sqrt(populationVariance / sampleSize);
    testStatistic = (sampleMean - hypothesizedMean) / standardError;
    df = Infinity;
    
    if (alternative === 'two-sided') {
      pValue = 2 * (1 - jStat.normal.cdf(Math.abs(testStatistic), 0, 1));
      criticalValue = jStat.normal.inv(1 - alpha/2, 0, 1);
    } else if (alternative === 'greater') {
      pValue = 1 - jStat.normal.cdf(testStatistic, 0, 1);
      criticalValue = jStat.normal.inv(1 - alpha, 0, 1);
    } else {
      pValue = jStat.normal.cdf(testStatistic, 0, 1);
      criticalValue = jStat.normal.inv(alpha, 0, 1);
    }
  } else {
    standardError = sampleStdDev / Math.sqrt(sampleSize);
    testStatistic = (sampleMean - hypothesizedMean) / standardError;
    df = sampleSize - 1;
    
    if (alternative === 'two-sided') {
      pValue = 2 * (1 - jStat.studentt.cdf(Math.abs(testStatistic), df));
      criticalValue = jStat.studentt.inv(1 - alpha/2, df);
    } else if (alternative === 'greater') {
      pValue = 1 - jStat.studentt.cdf(testStatistic, df);
      criticalValue = jStat.studentt.inv(1 - alpha, df);
    } else {
      pValue = jStat.studentt.cdf(testStatistic, df);
      criticalValue = jStat.studentt.inv(alpha, df);
    }
  }
  
  let decision;
  if (alternative === 'two-sided') {
    decision = Math.abs(testStatistic) > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
  } else if (alternative === 'greater') {
    decision = testStatistic > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
  } else {
    decision = testStatistic < criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
  }
  
  let ciMultiplier;
  if (varianceKnown === 'known') {
    ciMultiplier = jStat.normal.inv(1 - alpha/2, 0, 1);
  } else {
    ciMultiplier = jStat.studentt.inv(1 - alpha/2, df);
  }
  
  const ciLower = sampleMean - ciMultiplier * standardError;
  const ciUpper = sampleMean + ciMultiplier * standardError;
  
  return {
    testType: varianceKnown === 'known' ? 'Z' : 't',
    sampleMean,
    sampleStdDev,
    sampleSize,
    hypothesizedMean,
    alternative,
    alpha,
    testStatistic,
    pValue,
    criticalValue,
    decision,
    ciLower,
    ciUpper,
    df,
    standardError
  };
}

export function calculatePower(params) {
  const {
    testType,
    hypothesizedMean,
    trueMean,
    sampleSize,
    varianceKnown,
    sampleStdDev,
    populationVariance,
    alternative,
    alpha
  } = params;
  
  const delta = Math.abs(trueMean - hypothesizedMean);
  let beta = 0;
  let requiredSampleSize = 0;
  const sigma = varianceKnown === 'known' ? Math.sqrt(populationVariance) : sampleStdDev;
  
  if (testType === 'Z') {
    if (alternative === 'two-sided') {
      const z1 = jStat.normal.inv(1 - alpha/2, 0, 1) - (delta * Math.sqrt(sampleSize)) / sigma;
      const z2 = -jStat.normal.inv(1 - alpha/2, 0, 1) - (delta * Math.sqrt(sampleSize)) / sigma;
      beta = jStat.normal.cdf(z1, 0, 1) - jStat.normal.cdf(z2, 0, 1);
      
      const zAlpha = jStat.normal.inv(1 - alpha/2, 0, 1);
      const zBeta = jStat.normal.inv(1 - (1 - 0.8), 0, 1);
      requiredSampleSize = Math.ceil(Math.pow((zAlpha + zBeta) * sigma / delta, 2));
    } else if (alternative === 'greater') {
      const z = jStat.normal.inv(1 - alpha, 0, 1) - (delta * Math.sqrt(sampleSize)) / sigma;
      beta = jStat.normal.cdf(z, 0, 1);
      
      const zAlpha = jStat.normal.inv(1 - alpha, 0, 1);
      const zBeta = jStat.normal.inv(1 - (1 - 0.8), 0, 1);
      requiredSampleSize = Math.ceil(Math.pow((zAlpha + zBeta) * sigma / delta, 2));
    } else {
      const z = jStat.normal.inv(alpha, 0, 1) - (delta * Math.sqrt(sampleSize)) / sigma;
      beta = 1 - jStat.normal.cdf(z, 0, 1);
      
      const zAlpha = jStat.normal.inv(1 - alpha, 0, 1);
      const zBeta = jStat.normal.inv(1 - (1 - 0.8), 0, 1);
      requiredSampleSize = Math.ceil(Math.pow((zAlpha + zBeta) * sigma / delta, 2));
    }
  } else {
    const df = sampleSize - 1;
    
    if (alternative === 'two-sided') {
      const t1 = jStat.studentt.inv(1 - alpha/2, df) - (delta * Math.sqrt(sampleSize)) / sigma;
      const t2 = -jStat.studentt.inv(1 - alpha/2, df) - (delta * Math.sqrt(sampleSize)) / sigma;
      beta = jStat.studentt.cdf(t1, df) - jStat.studentt.cdf(t2, df);
      
      const tAlpha = jStat.studentt.inv(1 - alpha/2, df);
      const tBeta = jStat.studentt.inv(1 - (1 - 0.8), df);
      requiredSampleSize = Math.ceil(Math.pow((tAlpha + tBeta) * sigma / delta, 2));
    } else if (alternative === 'greater') {
      const t = jStat.studentt.inv(1 - alpha, df) - (delta * Math.sqrt(sampleSize)) / sigma;
      beta = jStat.studentt.cdf(t, df);
      
      const tAlpha = jStat.studentt.inv(1 - alpha, df);
      const tBeta = jStat.studentt.inv(1 - (1 - 0.8), df);
      requiredSampleSize = Math.ceil(Math.pow((tAlpha + tBeta) * sigma / delta, 2));
    } else {
      const t = jStat.studentt.inv(alpha, df) - (delta * Math.sqrt(sampleSize)) / sigma;
      beta = 1 - jStat.studentt.cdf(t, df);
      
      const tAlpha = jStat.studentt.inv(1 - alpha, df);
      const tBeta = jStat.studentt.inv(1 - (1 - 0.8), df);
      requiredSampleSize = Math.ceil(Math.pow((tAlpha + tBeta) * sigma / delta, 2));
    }
  }
  
  const power = 1 - beta;
  
  return {
    trueMean,
    delta,
    beta,
    power,
    requiredSampleSize
  };
}

export function parseContingencyTable(text) {
  if (!text.trim()) return null;
  
  const rows = text.trim().split('\n');
  const table = [];
  
  for (const row of rows) {
    if (!row.trim()) continue;
    
    const values = row.trim().split(/\s+/);
    const numericValues = values.map(v => parseInt(v, 10));
    
    if (numericValues.some(v => isNaN(v))) {
      return null;
    }
    
    table.push(numericValues);
  }
  
  if (table.length > 0) {
    const numCols = table[0].length;
    for (let i = 1; i < table.length; i++) {
      if (table[i].length !== numCols) {
        return null;
      }
    }
  }
  
  return table;
}

export function performIndependenceTest(params) {
  const { contingencyTable, alpha, rowNames, colNames } = params;
  
  const rowSums = [];
  const colSums = [];
  let total = 0;
  
  for (let i = 0; i < contingencyTable.length; i++) {
    let rowSum = 0;
    for (let j = 0; j < contingencyTable[i].length; j++) {
      rowSum += contingencyTable[i][j];
    }
    rowSums.push(rowSum);
    total += rowSum;
  }
  
  for (let j = 0; j < contingencyTable[0].length; j++) {
    let colSum = 0;
    for (let i = 0; i < contingencyTable.length; i++) {
      colSum += contingencyTable[i][j];
    }
    colSums.push(colSum);
  }
  
  const expectedCounts = [];
  const chiSquareContributions = [];
  let chiSquareStat = 0;
  
  for (let i = 0; i < contingencyTable.length; i++) {
    expectedCounts.push([]);
    chiSquareContributions.push([]);
    
    for (let j = 0; j < contingencyTable[i].length; j++) {
      const observed = contingencyTable[i][j];
      const expected = (rowSums[i] * colSums[j]) / total;
      
      expectedCounts[i][j] = expected;
      
      const contribution = Math.pow(observed - expected, 2) / expected;
      chiSquareContributions[i][j] = contribution;
      chiSquareStat += contribution;
    }
  }
  
  const df = (contingencyTable.length - 1) * (contingencyTable[0].length - 1);
  
  const pValue = 1 - jStat.chisquare.cdf(chiSquareStat, df);
  
  const criticalValue = jStat.chisquare.inv(1 - alpha, df);
  
  const decision = chiSquareStat > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
  
  return {
    contingencyTable,
    rowNames,
    colNames,
    rowSums,
    colSums,
    total,
    expectedCounts,
    chiSquareContributions,
    chiSquareStat,
    df,
    pValue,
    alpha,
    criticalValue,
    decision
  };
}

export function performTwoMeansTest(params) {
    const {
      sample1,
      sample2,
      varianceOption,
      knownVariance1,
      knownVariance2,
      hypothesizedDiff,
      alternative,
      alpha
    } = params;
    
    let testStatistic, pValue, criticalValue, df, decision, ciLower, ciUpper;
    
    const meanDiff = sample1.mean - sample2.mean;
    
    if (varianceOption === 'known') {
      const standardError = Math.sqrt(knownVariance1 / sample1.size + knownVariance2 / sample2.size);
      testStatistic = (meanDiff - hypothesizedDiff) / standardError;
      df = Infinity;
      
      if (alternative === 'two-sided') {
        pValue = 2 * (1 - jStat.normal.cdf(Math.abs(testStatistic), 0, 1));
        criticalValue = jStat.normal.inv(1 - alpha/2, 0, 1);
        decision = Math.abs(testStatistic) > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      } else if (alternative === 'greater') {
        pValue = 1 - jStat.normal.cdf(testStatistic, 0, 1);
        criticalValue = jStat.normal.inv(1 - alpha, 0, 1);
        decision = testStatistic > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      } else {
        pValue = jStat.normal.cdf(testStatistic, 0, 1);
        criticalValue = jStat.normal.inv(alpha, 0, 1);
        decision = testStatistic < criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      }
      
      const zCritical = jStat.normal.inv(1 - alpha/2, 0, 1);
      ciLower = meanDiff - zCritical * standardError;
      ciUpper = meanDiff + zCritical * standardError;
    } 
    else if (varianceOption === 'equal') {
      const n1 = sample1.size;
      const n2 = sample2.size;
      const s1Squared = sample1.stdDev * sample1.stdDev;
      const s2Squared = sample2.stdDev * sample2.stdDev;
      
      const pooledVariance = ((n1 - 1) * s1Squared + (n2 - 1) * s2Squared) / (n1 + n2 - 2);
      const standardError = Math.sqrt(pooledVariance * (1/n1 + 1/n2));
      
      testStatistic = (meanDiff - hypothesizedDiff) / standardError;
      df = n1 + n2 - 2;
      
      if (alternative === 'two-sided') {
        pValue = 2 * (1 - jStat.studentt.cdf(Math.abs(testStatistic), df));
        criticalValue = jStat.studentt.inv(1 - alpha/2, df);
        decision = Math.abs(testStatistic) > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      } else if (alternative === 'greater') {
        pValue = 1 - jStat.studentt.cdf(testStatistic, df);
        criticalValue = jStat.studentt.inv(1 - alpha, df);
        decision = testStatistic > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      } else {
        pValue = jStat.studentt.cdf(testStatistic, df);
        criticalValue = jStat.studentt.inv(alpha, df);
        decision = testStatistic < criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      }
      
      const tCritical = jStat.studentt.inv(1 - alpha/2, df);
      ciLower = meanDiff - tCritical * standardError;
      ciUpper = meanDiff + tCritical * standardError;
    } 
    else {
      const n1 = sample1.size;
      const n2 = sample2.size;
      const s1Squared = sample1.stdDev * sample1.stdDev;
      const s2Squared = sample2.stdDev * sample2.stdDev;
      
      const term1 = s1Squared / n1;
      const term2 = s2Squared / n2;
      const standardError = Math.sqrt(term1 + term2);
      
      testStatistic = (meanDiff - hypothesizedDiff) / standardError;
      
      df = Math.pow(term1 + term2, 2) / (Math.pow(term1, 2) / (n1 - 1) + Math.pow(term2, 2) / (n2 - 1));
      
      if (alternative === 'two-sided') {
        pValue = 2 * (1 - jStat.studentt.cdf(Math.abs(testStatistic), df));
        criticalValue = jStat.studentt.inv(1 - alpha/2, df);
        decision = Math.abs(testStatistic) > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      } else if (alternative === 'greater') {
        pValue = 1 - jStat.studentt.cdf(testStatistic, df);
        criticalValue = jStat.studentt.inv(1 - alpha, df);
        decision = testStatistic > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      } else {
        pValue = jStat.studentt.cdf(testStatistic, df);
        criticalValue = jStat.studentt.inv(alpha, df);
        decision = testStatistic < criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
      }
      
      const tCritical = jStat.studentt.inv(1 - alpha/2, df);
      ciLower = meanDiff - tCritical * standardError;
      ciUpper = meanDiff + tCritical * standardError;
    }
    
    return {
      sample1,
      sample2,
      meanDiff,
      hypothesizedDiff,
      varianceOption,
      testType: varianceOption === 'known' ? 'Z' : 't',
      testStatistic,
      df,
      pValue,
      criticalValue,
      alternative,
      alpha,
      decision,
      ciLower,
      ciUpper
    };
  }
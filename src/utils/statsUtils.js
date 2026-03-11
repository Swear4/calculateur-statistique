import { jStat } from 'jstat';

export function parseUnivariate(dataInput) {
  const cleanInput = dataInput.replace(/\s+/g, ' ').trim();
  let numbers = [];
  
  if (dataInput.includes('\n')) {
    const lines = dataInput.split('\n');
    for (const line of lines) {
      if (line.trim() === '') continue;
      const value = parseFloat(line.trim());
      if (!isNaN(value)) {
        numbers.push(value);
      }
    }
  } 
  else if (cleanInput.includes(',')) {
    const values = cleanInput.split(',');
    for (const value of values) {
      const num = parseFloat(value.trim());
      if (!isNaN(num)) {
        numbers.push(num);
      }
    }
  } 
  else {
    const values = cleanInput.split(' ');
    for (const value of values) {
      const num = parseFloat(value.trim());
      if (!isNaN(num)) {
        numbers.push(num);
      }
    }
  }
  
  return numbers;
}

export function parseBivariate(dataInput) {
  const lines = dataInput.split('\n');
  const data = {
    x: [],
    y: []
  };
  
  for (const line of lines) {
    if (line.trim() === '') continue;
    
    const parts = line.split(',');
    if (parts.length !== 2) {
      continue;
    }
    
    const x = parseFloat(parts[0].trim());
    const y = parseFloat(parts[1].trim());
    
    if (!isNaN(x) && !isNaN(y)) {
      data.x.push(x);
      data.y.push(y);
    }
  }
  
  return data;
}

export function calculateDescriptiveStats(data) {
  const sortedData = [...data].sort((a, b) => a - b);
  const n = data.length;
  
  const sum = data.reduce((acc, val) => acc + val, 0);
  const mean = sum / n;
  const squaredDiffs = data.map(x => Math.pow(x - mean, 2));
  const sumSquaredDiffs = squaredDiffs.reduce((acc, val) => acc + val, 0);
  const variance = sumSquaredDiffs / (n - 1);
  const stdDev = Math.sqrt(variance);
  const min = sortedData[0];
  const max = sortedData[n - 1];
  const range = max - min;
  
  let median;
  if (n % 2 === 0) {
    median = (sortedData[n/2 - 1] + sortedData[n/2]) / 2;
  } else {
    median = sortedData[Math.floor(n/2)];
  }
  
  let q1;
  if ((n + 1) % 4 === 0) {
    q1 = sortedData[(n+1)/4 - 1];
  } else {
    const pos = Math.floor((n+1)/4);
    q1 = (sortedData[pos - 1] + sortedData[pos]) / 2;
  }
  
  let q3;
  if (3 * (n + 1) % 4 === 0) {
    q3 = sortedData[3*(n+1)/4 - 1];
  } else {
    const pos = Math.floor(3*(n+1)/4);
    q3 = (sortedData[pos - 1] + sortedData[pos]) / 2;
  }
  
  const iqr = q3 - q1;
  
  const counts = {};
  let mode = [];
  let maxCount = 0;
  
  for (const value of data) {
    counts[value] = (counts[value] || 0) + 1;
    if (counts[value] > maxCount) {
      maxCount = counts[value];
      mode = [value];
    } else if (counts[value] === maxCount) {
      mode.push(value);
    }
  }
  
  const hazenFreqs = sortedData.map((val, idx) => ({
    value: val,
    hazen: (idx + 0.5) / n
  }));
  
  return {
    n,
    mean,
    variance,
    stdDev,
    median,
    q1,
    q3,
    iqr,
    min,
    max,
    range,
    mode,
    sortedData,
    hazenFreqs
  };
}

export function calculateHistogramData(data, binMethod, customBins) {
  const sortedData = [...data].sort((a, b) => a - b);
  const n = data.length;
  const min = sortedData[0];
  const max = sortedData[sortedData.length - 1];
  
  let numBins;
  
  switch (binMethod) {
    case 'sturges':
      numBins = Math.ceil(1 + Math.log2(data.length));
      break;
    case 'sqrt':
      numBins = Math.ceil(Math.sqrt(data.length));
      break;
    case 'custom':
      numBins = parseInt(customBins);
      break;
    default:
      numBins = 5;
  }
  
  const binWidth = (max - min) / numBins;
  
  const bins = Array(numBins).fill(0);
  const binLimits = [];
  
  for (let i = 0; i < numBins; i++) {
    const lowerBound = min + i * binWidth;
    const upperBound = min + (i + 1) * binWidth;
    binLimits.push({ 
      lower: lowerBound, 
      upper: upperBound, 
      center: (lowerBound + upperBound) / 2 
    });
  }
  
  for (const value of data) {
    for (let i = 0; i < numBins; i++) {
      if (i === numBins - 1) {
        if (value >= binLimits[i].lower && value <= binLimits[i].upper) {
          bins[i]++;
          break;
        }
      } else if (value >= binLimits[i].lower && value < binLimits[i].upper) {
        bins[i]++;
        break;
      }
    }
  }
  
  const frequencies = bins.map(count => count / n);
  const densities = bins.map(count => count / (n * binWidth));
  
  return {
    bins,
    binLimits,
    frequencies,
    densities,
    numBins
  };
}

export function calculateConfidenceIntervals(data, confidenceLevel) {
  const n = data.length;
  const mean = data.reduce((acc, val) => acc + val, 0) / n;
  const squaredDiffs = data.map(x => Math.pow(x - mean, 2));
  const sumSquaredDiffs = squaredDiffs.reduce((acc, val) => acc + val, 0);
  const variance = sumSquaredDiffs / (n - 1);
  const stdDev = Math.sqrt(variance);
  const standardError = stdDev / Math.sqrt(n);
  
  const alpha = 1 - confidenceLevel/100;
  
  const tCritical = jStat.studentt.inv(1 - alpha/2, n - 1);
  const marginOfError = tCritical * standardError;
  
  const ciLower = mean - marginOfError;
  const ciUpper = mean + marginOfError;
  
  const tCriticalOneSided = jStat.studentt.inv(1 - alpha, n - 1);
  const marginOfErrorOneSided = tCriticalOneSided * standardError;
  
  const ciLowerOneSided = mean - marginOfErrorOneSided;
  const ciUpperOneSided = mean + marginOfErrorOneSided;
  
  const errors = [0.5, 0.25, 0.1, 0.05, 0.01].map(e => {
    const zAlpha = jStat.normal.inv(1 - alpha/2, 0, 1);
    const sampleSize = Math.ceil(Math.pow(zAlpha * stdDev / e, 2));
    return { error: e, n: sampleSize };
  });
  
  return {
    mean,
    stdDev,
    standardError,
    tCritical,
    marginOfError,
    ciLower,
    ciUpper,
    ciLowerOneSided,
    ciUpperOneSided,
    errors
  };
}

export function calculateBivariateStats(data) {
  const n = data.x.length;
  
  const sumX = data.x.reduce((acc, val) => acc + val, 0);
  const sumY = data.y.reduce((acc, val) => acc + val, 0);
  const meanX = sumX / n;
  const meanY = sumY / n;
  
  const sumX2 = data.x.reduce((acc, val) => acc + val * val, 0);
  const sumY2 = data.y.reduce((acc, val) => acc + val * val, 0);
  const sumXY = data.x.reduce((acc, val, idx) => acc + val * data.y[idx], 0);
  
  const varianceX = (sumX2 - n * meanX * meanX) / (n - 1);
  const varianceY = (sumY2 - n * meanY * meanY) / (n - 1);
  const stdDevX = Math.sqrt(varianceX);
  const stdDevY = Math.sqrt(varianceY);
  
  const covariance = (sumXY - n * meanX * meanY) / (n - 1);
  const correlation = covariance / (stdDevX * stdDevY);
  
  const SSxx = sumX2 - n * meanX * meanX;
  const SSxy = sumXY - n * meanX * meanY;
  
  const beta1 = SSxy / SSxx;
  const beta0 = meanY - beta1 * meanX;
  
  const SSyy = sumY2 - n * meanY * meanY;
  const SSE = SSyy - beta1 * SSxy;
  const Rsquared = 1 - SSE / SSyy;
  
  return {
    n,
    meanX,
    meanY,
    varianceX,
    varianceY,
    stdDevX,
    stdDevY,
    covariance,
    correlation,
    beta0,
    beta1,
    Rsquared
  };
}

export function interpretCorrelation(r) {
  const absR = Math.abs(r);
  
  if (absR < 0.3) {
    return 'Faible corrélation';
  } else if (absR < 0.7) {
    return 'Corrélation modérée';
  } else if (absR < 0.9) {
    return 'Forte corrélation';
  } else {
    return 'Corrélation très forte';
  }
}
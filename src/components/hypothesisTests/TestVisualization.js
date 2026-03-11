import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { jStat } from 'jstat';

function TestVisualization({ results, testType, activeTab }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!results) return;

    const timer = setTimeout(() => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      
      if (testType === 'mean-test' || testType === 'two-means-test') {
        createDistributionChart(ctx, results);
      } else if (testType === 'independence-test' || testType === 'goodness-of-fit') {
        createChiSquareChart(ctx, results);
      }
    }, 50);

    return () => {
      clearTimeout(timer);
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [results, testType, activeTab]);

  if (!results) {
    return <p>La visualisation apparaîtra ici après le calcul.</p>;
  }

  const createDistributionChart = (ctx, results) => {
    const isZTest = results.testType === 'Z';
    const distribution = isZTest ? jStat.normal : jStat.studentt;
    const distributionParams = isZTest ? [0, 1] : [results.df];
    
    const xMin = -4;
    const xMax = 4;
    const step = (xMax - xMin) / 100;
    
    const xValues = [];
    const yValues = [];
    
    for (let x = xMin; x <= xMax; x += step) {
      xValues.push(x);
      yValues.push(isZTest ? 
        distribution.pdf(x, ...distributionParams) : 
        distribution.pdf(x, ...distributionParams));
    }
    
    let criticalRegionData = [];
    
    if (results.alternative === 'two-sided') {
      for (let x = xMin; x <= -Math.abs(results.criticalValue); x += step) {
        criticalRegionData.push({
          x, 
          y: isZTest ? 
            distribution.pdf(x, ...distributionParams) : 
            distribution.pdf(x, ...distributionParams)
        });
      }
      
      for (let x = Math.abs(results.criticalValue); x <= xMax; x += step) {
        criticalRegionData.push({
          x, 
          y: isZTest ? 
            distribution.pdf(x, ...distributionParams) : 
            distribution.pdf(x, ...distributionParams)
        });
      }
    } else if (results.alternative === 'greater') {
      for (let x = results.criticalValue; x <= xMax; x += step) {
        criticalRegionData.push({
          x, 
          y: isZTest ? 
            distribution.pdf(x, ...distributionParams) : 
            distribution.pdf(x, ...distributionParams)
        });
      }
    } else {
      for (let x = xMin; x <= results.criticalValue; x += step) {
        criticalRegionData.push({
          x, 
          y: isZTest ? 
            distribution.pdf(x, ...distributionParams) : 
            distribution.pdf(x, ...distributionParams)
        });
      }
    }
    
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        datasets: [
          {
            label: `Distribution ${results.testType}`,
            data: xValues.map((x, i) => ({x, y: yValues[i]})),
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 2,
            fill: false,
            pointRadius: 0
          },
          {
            label: 'Région critique',
            data: criticalRegionData,
            backgroundColor: 'rgba(255, 99, 132, 0.3)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2,
            fill: true,
            pointRadius: 0
          },
          {
            label: 'Statistique de test',
            data: [{x: results.testStatistic, y: 0}, {
              x: results.testStatistic, 
              y: isZTest ? 
                distribution.pdf(results.testStatistic, ...distributionParams) : 
                distribution.pdf(results.testStatistic, ...distributionParams)
            }],
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: 'rgba(75, 192, 192, 1)'
          }
        ]
      },
      options: {
        scales: {
          x: {
            type: 'linear',
            position: 'bottom',
            title: {
              display: true,
              text: results.testType
            }
          },
          y: {
            title: {
              display: true,
              text: 'Densité de probabilité'
            }
          }
        },
        plugins: {
          title: {
            display: true,
            text: `Distribution ${results.testType} (α = ${results.alpha})`
          },
          legend: {
            position: 'top',
          }
        }
      }
    });
  };

  const createChiSquareChart = (ctx, results) => {
    const xMin = 0;
    const xMax = Math.max(results.chiSquareStat * 2, results.criticalValue * 1.5);
    const step = xMax / 100;
    
    const xValues = [];
    const yValues = [];
    
    for (let x = xMin; x <= xMax; x += step) {
      xValues.push(x);
      yValues.push(jStat.chisquare.pdf(x, results.df));
    }
    
    let criticalRegionData = [];
    for (let x = results.criticalValue; x <= xMax; x += step) {
      criticalRegionData.push({x, y: jStat.chisquare.pdf(x, results.df)});
    }
    
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        datasets: [
          {
            label: `Distribution χ² (df = ${results.df})`,
            data: xValues.map((x, i) => ({x, y: yValues[i]})),
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 2,
            fill: false,
            pointRadius: 0
          },
          {
            label: 'Région critique',
            data: criticalRegionData,
            backgroundColor: 'rgba(255, 99, 132, 0.3)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2,
            fill: true,
            pointRadius: 0
          },
          {
            label: 'Statistique de test',
            data: [{x: results.chiSquareStat, y: 0}, {
              x: results.chiSquareStat, 
              y: jStat.chisquare.pdf(results.chiSquareStat, results.df)
            }],
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: 'rgba(75, 192, 192, 1)'
          }
        ]
      },
      options: {
        scales: {
          x: {
            type: 'linear',
            position: 'bottom',
            title: {
              display: true,
              text: 'χ²'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Densité de probabilité'
            }
          }
        },
        plugins: {
          title: {
            display: true,
            text: `Distribution χ² (df = ${results.df})`
          },
          legend: {
            position: 'top',
          }
        }
      }
    });
  };

  return (
    <div className="canvas-container">
      <canvas ref={chartRef} height="400"></canvas>
    </div>
  );
}

export default TestVisualization;
import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

function RegressionChart({ results, activeTab }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!results) return;
    
    const timer = setTimeout(() => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      
      const scatterData = results.data.x.map((x, i) => ({
        x: x,
        y: results.data.y[i]
      }));
      
      const minX = Math.min(...results.data.x);
      const maxX = Math.max(...results.data.x);
      
      const regressionLine = [
        { x: minX, y: results.beta0 + results.beta1 * minX },
        { x: maxX, y: results.beta0 + results.beta1 * maxX }
      ];

      const datasets = [
        {
          label: 'Données observées',
          data: scatterData,
          backgroundColor: 'rgba(52, 152, 219, 0.7)',
          borderColor: 'rgba(52, 152, 219, 1)',
          borderWidth: 1,
          pointRadius: 6
        },
        {
          label: 'Droite de régression',
          data: regressionLine,
          type: 'line',
          fill: false,
          borderColor: 'rgba(231, 76, 60, 1)',
          borderWidth: 2,
          pointRadius: 0,
          tension: 0
        }
      ];

      if (results.x0 !== null) {
        datasets.push({
          label: 'Point de prédiction',
          data: [{ x: results.x0, y: results.y0_pred }],
          backgroundColor: 'rgba(46, 204, 113, 1)',
          borderColor: 'rgba(46, 204, 113, 1)',
          borderWidth: 2,
          pointRadius: 8,
          pointStyle: 'rectRot'
        });

        const confidenceData = [
          { x: results.x0, y: results.CI_y0_lower },
          { x: results.x0, y: results.CI_y0_upper }
        ];

        datasets.push({
          label: 'Intervalle de confiance',
          data: confidenceData,
          showLine: true,
          fill: false,
          backgroundColor: 'rgba(46, 204, 113, 0.2)',
          borderColor: 'rgba(46, 204, 113, 1)',
          borderWidth: 2,
          pointRadius: 5,
          borderDash: [5, 5]
        });

        const predictionData = [
          { x: results.x0, y: results.PI_y0_lower },
          { x: results.x0, y: results.PI_y0_upper }
        ];

        datasets.push({
          label: 'Intervalle de prédiction',
          data: predictionData,
          showLine: true,
          fill: false,
          backgroundColor: 'rgba(243, 156, 18, 0.2)',
          borderColor: 'rgba(243, 156, 18, 1)',
          borderWidth: 2,
          pointRadius: 5,
          borderDash: [2, 2]
        });
      }

      chartInstance.current = new Chart(ctx, {
        type: 'scatter',
        data: {
          datasets: datasets
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              title: {
                display: true,
                text: 'Variable indépendante (X)'
              },
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            },
            y: {
              title: {
                display: true,
                text: 'Variable dépendante (Y)'
              },
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            }
          },
          plugins: {
            title: {
              display: true,
              text: 'Diagramme de dispersion et droite de régression',
              font: { size: 16 }
            },
            legend: {
              position: 'top'
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return `(${context.parsed.x.toFixed(2)}, ${context.parsed.y.toFixed(2)})`;
                }
              }
            }
          }
        }
      });
    }, 50);
    
    return () => {
      clearTimeout(timer);
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [results, activeTab]);

  if (!results) {
    return <p>Le graphique apparaîtra ici après le calcul.</p>;
  }

  return (
    <div className="chart-container">
      <canvas ref={chartRef} height="400"></canvas>
    </div>
  );
}

export default RegressionChart;
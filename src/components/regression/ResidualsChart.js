import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

function ResidualsChart({ results, activeTab }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!results) return;

    const timer = setTimeout(() => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      
      const residualData = results.data.x.map((x, i) => ({
        x: x,
        y: results.standardized_residuals[i]
      }));
      
      const zeroLine = Array.from({ length: 100 }).map((_, i) => {
        const x = results.data.x[0] + (i / 99) * (results.data.x[results.data.x.length - 1] - results.data.x[0]);
        return { x, y: 0 };
      });
      
      const plusTwoLine = zeroLine.map(point => ({ x: point.x, y: 2 }));
      const minusTwoLine = zeroLine.map(point => ({ x: point.x, y: -2 }));
      
      const plusThreeLine = zeroLine.map(point => ({ x: point.x, y: 3 }));
      const minusThreeLine = zeroLine.map(point => ({ x: point.x, y: -3 }));

      chartInstance.current = new Chart(ctx, {
        type: 'scatter',
        data: {
          datasets: [
            {
              label: 'Résidus standardisés',
              data: residualData,
              backgroundColor: 'rgba(52, 152, 219, 0.7)',
              borderColor: 'rgba(52, 152, 219, 1)',
              borderWidth: 1,
              pointRadius: 6
            },
            {
              label: 'Ligne zéro',
              data: zeroLine,
              type: 'line',
              borderColor: 'rgba(0, 0, 0, 0.5)',
              borderWidth: 1,
              pointRadius: 0,
              fill: false
            },
            {
              label: '+2 écarts-types',
              data: plusTwoLine,
              type: 'line',
              borderColor: 'rgba(255, 152, 0, 0.5)',
              borderWidth: 1,
              borderDash: [5, 5],
              pointRadius: 0,
              fill: false
            },
            {
              label: '-2 écarts-types',
              data: minusTwoLine,
              type: 'line',
              borderColor: 'rgba(255, 152, 0, 0.5)',
              borderWidth: 1,
              borderDash: [5, 5],
              pointRadius: 0,
              fill: false
            },
            {
              label: '+3 écarts-types',
              data: plusThreeLine,
              type: 'line',
              borderColor: 'rgba(255, 0, 0, 0.5)',
              borderWidth: 1,
              borderDash: [2, 2],
              pointRadius: 0,
              fill: false
            },
            {
              label: '-3 écarts-types',
              data: minusThreeLine,
              type: 'line',
              borderColor: 'rgba(255, 0, 0, 0.5)',
              borderWidth: 1,
              borderDash: [2, 2],
              pointRadius: 0,
              fill: false
            }
          ]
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
                text: 'Résidus standardisés'
              },
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            }
          },
          plugins: {
            title: {
              display: true,
              text: 'Analyse des résidus standardisés',
              font: { size: 16 }
            },
            legend: {
              position: 'top'
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const datasetIndex = context.datasetIndex;
                  
                  if (datasetIndex === 0) {
                    return `Résidu: ${context.parsed.y.toFixed(2)}`;
                  }
                  return context.dataset.label;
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
    return <p>L'analyse des résidus apparaîtra ici après le calcul.</p>;
  }

  return (
    <div>
      <h3>Analyse des résidus</h3>
      <p>
        Ce graphique permet de vérifier l'homoscédasticité (variance constante des résidus) et de détecter d'éventuelles valeurs aberrantes.
        Les points en dehors des lignes ±2 (orange) sont potentiellement atypiques, et ceux en dehors des lignes ±3 (rouge) sont considérés comme aberrants.
      </p>
      <div className="chart-container">
        <canvas ref={chartRef} height="400"></canvas>
      </div>
    </div>
  );
}

export default ResidualsChart;
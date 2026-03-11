import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { jStat } from 'jstat';

function QQPlot({ data, distribution, activeTab }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!data || !distribution) return;

    const timer = setTimeout(() => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      
      const sortedData = [...data].sort((a, b) => a - b);
      const n = data.length;
      
      const hazenFreqs = Array(n).fill(0).map((_, i) => (i + 0.5) / n);
      
      const mean = data.reduce((acc, val) => acc + val, 0) / n;
      const squaredDiffs = data.map(x => Math.pow(x - mean, 2));
      const variance = squaredDiffs.reduce((acc, val) => acc + val, 0) / (n - 1);
      const stdDev = Math.sqrt(variance);
      
      let theoreticalQuantiles;
      let distLabel;
      
      switch (distribution) {
        case 'normal':
          theoreticalQuantiles = hazenFreqs.map(p => jStat.normal.inv(p, mean, stdDev));
          distLabel = 'Normale';
          break;
        case 'uniform':
          const min = Math.min(...data);
          const max = Math.max(...data);
          theoreticalQuantiles = hazenFreqs.map(p => jStat.uniform.inv(p, min, max));
          distLabel = 'Uniforme';
          break;
        case 'exponential':
          const lambda = 1 / mean;
          theoreticalQuantiles = hazenFreqs.map(p => jStat.exponential.inv(p, lambda));
          distLabel = 'Exponentielle';
          break;
        default:
          theoreticalQuantiles = hazenFreqs.map(p => jStat.normal.inv(p, mean, stdDev));
          distLabel = 'Normale';
      }
      
      const minTheoretical = Math.min(...theoreticalQuantiles);
      const maxTheoretical = Math.max(...theoreticalQuantiles);
      const minEmpirical = Math.min(...sortedData);
      const maxEmpirical = Math.max(...sortedData);
      const minValue = Math.min(minTheoretical, minEmpirical);
      const maxValue = Math.max(maxTheoretical, maxEmpirical);
      
      const refLine = [
        { x: minValue, y: minValue },
        { x: maxValue, y: maxValue }
      ];
      
      const ctx = chartRef.current.getContext('2d');
      
      chartInstance.current = new Chart(ctx, {
        type: 'scatter',
        data: {
          datasets: [
            {
              label: 'Q-Q Plot',
              data: sortedData.map((val, i) => ({
                x: theoreticalQuantiles[i],
                y: val
              })),
              backgroundColor: 'rgba(75, 192, 192, 0.5)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1,
              pointRadius: 4
            },
            {
              label: 'Référence (y = x)',
              data: refLine,
              showLine: true,
              fill: false,
              borderColor: 'rgba(255, 99, 132, 1)',
              borderWidth: 2,
              pointRadius: 0
            }
          ]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              title: {
                display: true,
                text: `Quantiles théoriques (Distribution ${distLabel})`
              }
            },
            y: {
              title: {
                display: true,
                text: 'Quantiles empiriques'
              }
            }
          },
          plugins: {
            title: {
              display: true,
              text: `Diagramme Q-Q (Distribution ${distLabel})`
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
  }, [data, distribution, activeTab]);

  if (!data || !distribution) {
    return <p>Le diagramme Q-Q apparaîtra ici après le calcul.</p>;
  }

  return (
    <div className="canvas-container">
      <canvas ref={chartRef} height="400"></canvas>
    </div>
  );
}

export default QQPlot;
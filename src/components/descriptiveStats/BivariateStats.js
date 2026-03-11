import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { interpretCorrelation } from '../../utils/statsUtils';

function BivariateStats({ results, data }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!results || !data) return;
    
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    
    const ctx = chartRef.current.getContext('2d');
    
    const minX = Math.min(...data.x);
    const maxX = Math.max(...data.x);
    
    const regressionLine = [
      { x: minX, y: results.beta0 + results.beta1 * minX },
      { x: maxX, y: results.beta0 + results.beta1 * maxX }
    ];
    
    chartInstance.current = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Données',
            data: data.x.map((x, i) => ({ x, y: data.y[i] })),
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
            pointRadius: 6
          },
          {
            label: 'Droite de régression',
            data: regressionLine,
            type: 'line',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2,
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          x: {
            title: {
              display: true,
              text: 'Variable X'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Variable Y'
            }
          }
        },
        plugins: {
          title: {
            display: true,
            text: 'Nuage de points et droite de régression'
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
    
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [results, data]);

  if (!results || !data) {
    return <p>Les statistiques bivariées apparaîtront ici après le calcul.</p>;
  }

  return (
    <div>
      <div className="canvas-container">
        <canvas ref={chartRef} height="400"></canvas>
      </div>
      
      <h3>Statistiques bivariées</h3>
      <table className="result-table">
        <thead>
          <tr>
            <th colSpan="3">Statistiques de base</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Statistique</td>
            <td>Variable X</td>
            <td>Variable Y</td>
          </tr>
          <tr>
            <td>Nombre d'observations (n)</td>
            <td colSpan="2">{results.n}</td>
          </tr>
          <tr>
            <td>Moyenne</td>
            <td>{results.meanX.toFixed(4)}</td>
            <td>{results.meanY.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Variance</td>
            <td>{results.varianceX.toFixed(4)}</td>
            <td>{results.varianceY.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type</td>
            <td>{results.stdDevX.toFixed(4)}</td>
            <td>{results.stdDevY.toFixed(4)}</td>
          </tr>
        </tbody>
      </table>
      
      <table className="result-table">
        <thead>
          <tr>
            <th colSpan="2">Analyse de corrélation et régression</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Covariance</td>
            <td>{results.covariance.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Coefficient de corrélation (r)</td>
            <td>{results.correlation.toFixed(4)} - {interpretCorrelation(results.correlation)}</td>
          </tr>
          <tr>
            <td>Équation de régression</td>
            <td>y = {results.beta0.toFixed(4)} {results.beta1 >= 0 ? '+' : ''} {results.beta1.toFixed(4)} × x</td>
          </tr>
          <tr>
            <td>Coefficient de détermination (R²)</td>
            <td>{results.Rsquared.toFixed(4)} ({(results.Rsquared*100).toFixed(2)}%)</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default BivariateStats;
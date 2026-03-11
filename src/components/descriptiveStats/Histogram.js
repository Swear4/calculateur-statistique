import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

function Histogram({ histogramData, activeTab }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!histogramData) return;
    
    const timer = setTimeout(() => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      
      const ctx = chartRef.current.getContext('2d');
      
      chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: histogramData.binLimits.map(bin => bin.center.toFixed(2)),
          datasets: [{
            label: 'Fréquence',
            data: histogramData.frequencies,
            backgroundColor: 'rgba(75, 192, 192, 0.5)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Fréquence'
              }
            },
            x: {
              title: {
                display: true,
                text: 'Valeur'
              }
            }
          },
          plugins: {
            title: {
              display: true,
              text: 'Histogramme'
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
  }, [histogramData, activeTab]);

  if (!histogramData) {
    return <p>L'histogramme apparaîtra ici après le calcul.</p>;
  }

  return (
    <div>
      <div className="canvas-container">
        <canvas ref={chartRef} height="400"></canvas>
      </div>
      
      <h3>Tableau d'effectifs</h3>
      <table className="result-table">
        <thead>
          <tr>
            <th>Classe</th>
            <th>Limite inférieure</th>
            <th>Limite supérieure</th>
            <th>Centre</th>
            <th>Effectif</th>
            <th>Fréquence</th>
            <th>Densité</th>
          </tr>
        </thead>
        <tbody>
          {histogramData.binLimits.map((bin, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{bin.lower.toFixed(4)}</td>
              <td>{bin.upper.toFixed(4)}</td>
              <td>{bin.center.toFixed(4)}</td>
              <td>{histogramData.bins[index]}</td>
              <td>{histogramData.frequencies[index].toFixed(4)}</td>
              <td>{histogramData.densities[index].toFixed(4)}</td>
            </tr>
          ))}
          <tr>
            <td colSpan="4" style={{ textAlign: 'right' }}><strong>Total</strong></td>
            <td><strong>{histogramData.bins.reduce((sum, count) => sum + count, 0)}</strong></td>
            <td><strong>1.0000</strong></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Histogram;
import BivariateStats from './BivariateStats';

function DescriptiveStatsComponent({ results }) {
  if (!results) {
    return <p>Entrez vos données et cliquez sur "Calculer" pour voir les résultats.</p>;
  }

  if (results.dataType === 'bivariate' || results.isBivariate) {
    return <BivariateStats results={results} data={results.data} />;
  }
  
  const { 
    n, mean, variance, stdDev, median, q1, q3, iqr, 
    min, max, range, mode, hazenFreqs 
  } = results;
  
  const modeText = mode.length === 1 ? 
    mode[0].toFixed(4) : 
    mode.map(m => m.toFixed(4)).join(', ');
  
  return (
    <div>
      <table className="result-table">
        <thead>
          <tr>
            <th colSpan="2">Statistiques descriptives</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Nombre d'observations (n)</td>
            <td>{n}</td>
          </tr>
          <tr>
            <td>Minimum</td>
            <td>{min.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Maximum</td>
            <td>{max.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Étendue</td>
            <td>{range.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Moyenne (x̄)</td>
            <td>{mean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Variance (s²)</td>
            <td>{variance.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type (s)</td>
            <td>{stdDev.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Premier quartile (Q1)</td>
            <td>{q1.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Médiane (Q2)</td>
            <td>{median.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Troisième quartile (Q3)</td>
            <td>{q3.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Intervalle interquartile (IQR)</td>
            <td>{iqr.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Mode</td>
            <td>{modeText}</td>
          </tr>
        </tbody>
      </table>
      
      <h3>Fréquences de Hazen (20 premières valeurs)</h3>
      <table className="result-table">
        <thead>
          <tr>
            <th>Indice (i)</th>
            <th>Valeur x(i)</th>
            <th>Fréquence de Hazen ((i-0.5)/n)</th>
          </tr>
        </thead>
        <tbody>
          {hazenFreqs.slice(0, 20).map((freq, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{freq.value.toFixed(4)}</td>
              <td>{freq.hazen.toFixed(4)}</td>
            </tr>
          ))}
          {n > 20 && (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center' }}>
                ... et {n - 20} autres observations
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DescriptiveStatsComponent;
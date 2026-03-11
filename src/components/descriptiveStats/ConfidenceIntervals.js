function ConfidenceIntervals({ intervals }) {
  if (!intervals) {
    return <p>Les intervalles de confiance apparaîtront ici après le calcul.</p>;
  }

  const confidenceLevel = ((1 - (intervals.ciUpper - intervals.ciLower) / (2 * intervals.standardError)) * 100).toFixed(1);

  return (
    <div>
      <table className="result-table">
        <thead>
          <tr>
            <th colSpan="2">Intervalles de confiance pour la moyenne (niveau {confidenceLevel}%)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Moyenne (x̄)</td>
            <td>{intervals.mean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type (s)</td>
            <td>{intervals.stdDev.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Erreur-type (s/√n)</td>
            <td>{intervals.standardError.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Valeur critique t (α/2 = {(0.05/2).toFixed(4)}, ddl = {intervals.mean.length - 1})</td>
            <td>{intervals.tCritical.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Marge d'erreur</td>
            <td>{intervals.marginOfError.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Intervalle de confiance (bilatéral)</td>
            <td>[{intervals.ciLower.toFixed(4)}, {intervals.ciUpper.toFixed(4)}]</td>
          </tr>
          <tr>
            <td>Borne inférieure (unilatéral)</td>
            <td>{intervals.ciLowerOneSided.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Borne supérieure (unilatéral)</td>
            <td>{intervals.ciUpperOneSided.toFixed(4)}</td>
          </tr>
        </tbody>
      </table>
      
      <h3>Taille d'échantillon nécessaire</h3>
      <table className="result-table">
        <thead>
          <tr>
            <th>Marge d'erreur maximale</th>
            <th>Taille d'échantillon nécessaire</th>
          </tr>
        </thead>
        <tbody>
          {intervals.errors.map((error, index) => (
            <tr key={index}>
              <td>{error.error.toFixed(2)}</td>
              <td>{error.n}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <h3>Méthodes d'estimation</h3>
      <table className="result-table">
        <thead>
          <tr>
            <th>Méthode</th>
            <th>Formule</th>
            <th>Résultat</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Méthode des moments</td>
            <td>x̄ = (1/n)∑xi</td>
            <td>{intervals.mean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Méthode du maximum de vraisemblance (Normale)</td>
            <td>μ̂ = x̄<br/>σ̂² = (1/n)∑(xi-x̄)²</td>
            <td>
              μ̂ = {intervals.mean.toFixed(4)}<br/>
              σ̂² = {(intervals.stdDev * intervals.stdDev * (intervals.mean.length - 1) / intervals.mean.length).toFixed(4)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ConfidenceIntervals;
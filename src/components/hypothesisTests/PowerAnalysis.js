import React from 'react';

function PowerAnalysis({ results }) {
  if (!results || !results.power) {
    return <p>L'analyse de puissance apparaîtra ici après le calcul.</p>;
  }

  return (
    <div>
      <h3>Analyse de la puissance du test</h3>
      
      <table className="result-table">
        <thead>
          <tr>
            <th colSpan="2">Paramètres et résultats</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Hypothèse nulle (H₀)</td>
            <td>μ = {results.hypothesizedMean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Vraie valeur de μ (hypothétique)</td>
            <td>{results.trueMean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Différence à détecter</td>
            <td>{Math.abs(results.trueMean - results.hypothesizedMean).toFixed(4)}</td>
          </tr>
          <tr>
            <td>Seuil de signification (α)</td>
            <td>{results.alpha.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Probabilité d'erreur de type II (β)</td>
            <td>{results.beta.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Puissance (1-β)</td>
            <td>{results.power.toFixed(4)} ({(results.power * 100).toFixed(1)}%)</td>
          </tr>
          <tr>
            <td>Taille d'échantillon actuelle</td>
            <td>{results.sampleSize}</td>
          </tr>
          <tr>
            <td>Taille d'échantillon nécessaire pour une puissance de 0.8</td>
            <td>{results.requiredSampleSize}</td>
          </tr>
        </tbody>
      </table>
      
      <h4>Interprétation</h4>
      <div className="formula">
        <p>La puissance d'un test est sa capacité à rejeter H₀ quand H₀ est fausse.</p>
        <p>Une puissance de {(results.power * 100).toFixed(1)}% signifie que le test a {(results.power * 100).toFixed(1)}% de chances de détecter l'effet si celui-ci existe réellement.</p>
        {results.power < 0.8 ? (
          <p>Cette puissance est considérée comme <strong>insuffisante</strong> (généralement, on recherche une puissance d'au moins 80%).</p>
        ) : (
          <p>Cette puissance est considérée comme <strong>adéquate</strong> (généralement, on recherche une puissance d'au moins 80%).</p>
        )}
        <p>Pour atteindre une puissance de 80% avec les mêmes paramètres, il faudrait un échantillon de taille {results.requiredSampleSize}.</p>
      </div>
    </div>
  );
}

export default PowerAnalysis;
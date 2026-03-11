import React from 'react';

function RegressionSummary({ results }) {
  if (!results) {
    return <p>Les résultats apparaîtront ici après le calcul.</p>;
  }

  return (
    <div>
      <h3>Équation de régression</h3>
      <div className="equation-box">
        <span className="equation">ŷ = {results.beta0.toFixed(4)} + {results.beta1.toFixed(4)} × x</span>
      </div>
      
      <h3>Coefficients et significativité</h3>
      <table className="result-table">
        <thead>
          <tr>
            <th>Paramètre</th>
            <th>Estimateur</th>
            <th>Écart-type</th>
            <th>Stat. t</th>
            <th>p-valeur</th>
            <th>Significativité</th>
            <th>IC {((1-results.alpha)*100).toFixed(0)}%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>β₀ (Ordonnée)</td>
            <td>{results.beta0.toFixed(4)}</td>
            <td>{results.SE_beta0.toFixed(4)}</td>
            <td>{results.t_stat_beta0.toFixed(4)}</td>
            <td>{results.p_value_beta0.toFixed(6)}</td>
            <td>
              <span className={`badge ${Math.abs(results.t_stat_beta0) > results.t_crit_two_sided ? 'badge-success' : 'badge-warning'}`}>
                {Math.abs(results.t_stat_beta0) > results.t_crit_two_sided ? 'Significatif' : 'Non significatif'}
              </span>
            </td>
            <td>[{results.CI_beta0_lower.toFixed(4)}, {results.CI_beta0_upper.toFixed(4)}]</td>
          </tr>
          <tr>
            <td>β₁ (Pente)</td>
            <td>{results.beta1.toFixed(4)}</td>
            <td>{results.SE_beta1.toFixed(4)}</td>
            <td>{results.t_stat_beta1.toFixed(4)}</td>
            <td>{results.p_value_beta1.toFixed(6)}</td>
            <td>
              <span className={`badge ${Math.abs(results.t_stat_beta1) > results.t_crit_two_sided ? 'badge-success' : 'badge-warning'}`}>
                {Math.abs(results.t_stat_beta1) > results.t_crit_two_sided ? 'Significatif' : 'Non significatif'}
              </span>
            </td>
            <td>[{results.CI_beta1_lower.toFixed(4)}, {results.CI_beta1_upper.toFixed(4)}]</td>
          </tr>
        </tbody>
      </table>
      
      <h3>Qualité de l'ajustement</h3>
      <table className="result-table">
        <tbody>
          <tr>
            <td>Coefficient de détermination (R²)</td>
            <td>{results.r_squared.toFixed(4)} ({(results.r_squared*100).toFixed(2)}%)</td>
          </tr>
          <tr>
            <td>R² ajusté</td>
            <td>{results.adjusted_r_squared.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type des résidus (σ̂)</td>
            <td>{results.sigma_hat.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Coef. de corrélation (r)</td>
            <td>{results.correlation.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Interprétation</td>
            <td>{results.correlation_interpretation}</td>
          </tr>
        </tbody>
      </table>
      
      {results.x0 !== null && (
        <div className="prediction-section">
          <h3>Prédiction pour x₀ = {results.x0.toFixed(4)}</h3>
          <div className="predicted-value">
            <p>ŷ₀ = {results.y0_pred.toFixed(4)}</p>
          </div>
          <table className="result-table">
            <thead>
              <tr>
                <th>Type d'intervalle</th>
                <th>Borne inférieure</th>
                <th>Borne supérieure</th>
                <th>Interprétation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Intervalle de confiance (moyenne)</td>
                <td>{results.CI_y0_lower.toFixed(4)}</td>
                <td>{results.CI_y0_upper.toFixed(4)}</td>
                <td>Pour la valeur moyenne de Y quand X = {results.x0.toFixed(4)}</td>
              </tr>
              <tr>
                <td>Intervalle de prédiction</td>
                <td>{results.PI_y0_lower.toFixed(4)}</td>
                <td>{results.PI_y0_upper.toFixed(4)}</td>
                <td>Pour une nouvelle observation individuelle</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RegressionSummary;
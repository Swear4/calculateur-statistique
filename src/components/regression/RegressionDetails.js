import React from 'react';

function RegressionDetails({ results }) {
  if (!results) {
    return <p>Les détails apparaîtront ici après le calcul.</p>;
  }

  return (
    <div>
      <h3>Analyse de variance (ANOVA)</h3>
      <table className="result-table anova-table">
        <thead>
          <tr>
            <th>Source</th>
            <th>ddl</th>
            <th>SC</th>
            <th>CM</th>
            <th>F</th>
            <th>p-valeur</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Régression</td>
            <td>1</td>
            <td>{results.SSR.toFixed(4)}</td>
            <td>{results.MSR.toFixed(4)}</td>
            <td>{results.F_stat.toFixed(4)}</td>
            <td>{results.p_value_model.toFixed(6)}</td>
          </tr>
          <tr>
            <td>Résidus</td>
            <td>{results.n - 2}</td>
            <td>{results.SSE.toFixed(4)}</td>
            <td>{results.MSE.toFixed(4)}</td>
            <td></td>
            <td></td>
          </tr>
          <tr className="highlight">
            <td>Total</td>
            <td>{results.n - 1}</td>
            <td>{results.SST.toFixed(4)}</td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>
      
      <h3>Statistiques détaillées</h3>
      <table className="result-table">
        <tbody>
          <tr>
            <th colSpan="2">Statistiques de base</th>
          </tr>
          <tr>
            <td>Nombre d'observations (n)</td>
            <td>{results.n}</td>
          </tr>
          <tr>
            <td>Moyenne de X (x̄)</td>
            <td>{results.meanX.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Moyenne de Y (ȳ)</td>
            <td>{results.meanY.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type de X (s_x)</td>
            <td>{results.stdDevX.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type de Y (s_y)</td>
            <td>{results.stdDevY.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Covariance (s_xy)</td>
            <td>{results.covariance.toFixed(4)}</td>
          </tr>
        </tbody>
      </table>
      
      <table className="result-table">
        <tbody>
          <tr>
            <th colSpan="2">Formules utilisées</th>
          </tr>
          <tr>
            <td>Pente (β₁)</td>
            <td>Σ[(x_i - x̄)(y_i - ȳ)] / Σ(x_i - x̄)² = {results.beta1.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Ordonnée à l'origine (β₀)</td>
            <td>ȳ - β₁x̄ = {results.beta0.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type résiduel (σ̂)</td>
            <td>√[Σe_i² / (n - 2)] = {results.sigma_hat.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type de β₀</td>
            <td>σ̂ × √[1/n + x̄²/Σ(x_i - x̄)²] = {results.SE_beta0.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type de β₁</td>
            <td>σ̂ / √Σ(x_i - x̄)² = {results.SE_beta1.toFixed(4)}</td>
          </tr>
          <tr>
            <td>R²</td>
            <td>SSR / SST = 1 - SSE / SST = {results.r_squared.toFixed(4)}</td>
          </tr>
        </tbody>
      </table>
      
      <h3>Données et ajustements</h3>
      <div className="observations-table">
        <table className="result-table">
          <thead>
            <tr>
              <th>i</th>
              <th>x_i</th>
              <th>y_i</th>
              <th>ŷ_i (Prédit)</th>
              <th>e_i (Résidu)</th>
              <th>e_i standardisé</th>
            </tr>
          </thead>
          <tbody>
            {results.data.x.map((x, i) => {
              const y = results.data.y[i];
              const yPred = results.predictions[i];
              const residual = results.residuals[i];
              const stdResidual = results.standardized_residuals[i];
              
              let badgeClass = 'badge-success';
              if (Math.abs(stdResidual) > 2) {
                badgeClass = 'badge-warning';
              }
              if (Math.abs(stdResidual) > 3) {
                badgeClass = 'badge-danger';
              }
              
              return (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{x.toFixed(4)}</td>
                  <td>{y.toFixed(4)}</td>
                  <td>{yPred.toFixed(4)}</td>
                  <td>{residual.toFixed(4)}</td>
                  <td>
                    <span className={`badge ${badgeClass}`}>
                      {stdResidual.toFixed(4)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RegressionDetails;
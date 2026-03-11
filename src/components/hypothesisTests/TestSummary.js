import React from 'react';

function TestSummary({ results, testType }) {
  if (!results) {
    return <p>Les résultats apparaîtront ici après le calcul.</p>;
  }

  if (testType === 'mean-test') {
    return <MeanTestSummary results={results} />;
  } else if (testType === 'two-means-test') {
    return <TwoMeansTestSummary results={results} />;
  } else if (testType === 'goodness-of-fit') {
    return <GoodnessOfFitSummary results={results} />;
  } else if (testType === 'independence-test') {
    return <IndependenceTestSummary results={results} />;
  }

  return <p>Type de test non reconnu.</p>;
}

function MeanTestSummary({ results }) {
  const alternativeText = {
    'two-sided': 'μ ≠ μ₀',
    'greater': 'μ > μ₀',
    'less': 'μ < μ₀'
  };

  const testName = results.testType === 'Z' ? 'Test Z sur une moyenne' : 'Test t sur une moyenne';

  return (
    <div>
      <h3>{testName}</h3>
      <table className="result-table">
        <tbody>
          <tr>
            <td>Hypothèse nulle (H₀)</td>
            <td>μ = {results.hypothesizedMean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Hypothèse alternative (H₁)</td>
            <td>{alternativeText[results.alternative]}</td>
          </tr>
          <tr>
            <td>Seuil de signification (α)</td>
            <td>{results.alpha.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Taille de l'échantillon (n)</td>
            <td>{results.sampleSize}</td>
          </tr>
          <tr>
            <td>Moyenne de l'échantillon (x̄)</td>
            <td>{results.sampleMean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type de l'échantillon (s)</td>
            <td>{results.sampleStdDev.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Erreur-type</td>
            <td>{results.standardError.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Statistique de test ({results.testType})</td>
            <td>{results.testStatistic.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Valeur p</td>
            <td>{results.pValue.toFixed(6)}</td>
          </tr>
          <tr className="result-decision">
            <td>Décision</td>
            <td><strong>{results.decision}</strong> (α = {results.alpha.toFixed(2)})</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function TwoMeansTestSummary({ results }) {
    const alternativeText = {
      'two-sided': 'μ₁ - μ₂ ≠ ' + results.hypothesizedDiff,
      'greater': 'μ₁ - μ₂ > ' + results.hypothesizedDiff,
      'less': 'μ₁ - μ₂ < ' + results.hypothesizedDiff
    };
  
    const testName = results.varianceOption === 'equal' ? 'Test t groupé (variances égales)' : 
                   results.varianceOption === 'unequal' ? 'Test t de Welch (variances inégales)' : 
                   'Test Z (variances connues)';
  
    return (
      <div>
        <h3>{testName}</h3>
        <table className="result-table">
          <tbody>
            <tr>
              <td>Hypothèse nulle (H₀)</td>
              <td>μ₁ - μ₂ = {results.hypothesizedDiff}</td>
            </tr>
            <tr>
              <td>Hypothèse alternative (H₁)</td>
              <td>{alternativeText[results.alternative]}</td>
            </tr>
            <tr>
              <td>Seuil de signification (α)</td>
              <td>{results.alpha.toFixed(4)}</td>
            </tr>
            <tr>
              <td>Statistique de test ({results.testType})</td>
              <td>{results.testStatistic.toFixed(4)}</td>
            </tr>
            <tr>
              <td>Degrés de liberté</td>
              <td>{results.df === Infinity ? "∞" : results.df.toFixed(2)}</td>
            </tr>
            <tr>
              <td>Valeur p</td>
              <td>{results.pValue.toFixed(6)}</td>
            </tr>
            <tr className="result-decision">
              <td>Décision</td>
              <td><strong>{results.decision}</strong> (α = {results.alpha.toFixed(2)})</td>
            </tr>
            <tr>
              <td>Intervalle de confiance ({(1-results.alpha)*100}%)</td>
              <td>[{results.ciLower.toFixed(4)}, {results.ciUpper.toFixed(4)}]</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

function GoodnessOfFitSummary({ results }) {
    const distributionNames = {
      'uniform': 'Uniforme',
      'normal': 'Normale',
      'poisson': 'Poisson',
      'binomial': 'Binomiale',
      'custom': 'Personnalisée'
    };
  
    return (
      <div>
        <h3>Test d'Ajustement (Chi-deux)</h3>
        <table className="result-table">
          <tbody>
            <tr>
              <td>Hypothèse nulle (H₀)</td>
              <td>Les données suivent la distribution {results.distribution ? distributionNames[results.distribution] || results.distribution : 'spécifiée'}</td>
            </tr>
            <tr>
              <td>Hypothèse alternative (H₁)</td>
              <td>Les données ne suivent pas la distribution {results.distribution ? distributionNames[results.distribution] || results.distribution : 'spécifiée'}</td>
            </tr>
            <tr>
              <td>Seuil de signification (α)</td>
              <td>{results.alpha.toFixed(4)}</td>
            </tr>
            <tr>
              <td>Nombre de classes (k)</td>
              <td>{results.observedCounts.length}</td>
            </tr>
            <tr>
              <td>Nombre de paramètres estimés (r)</td>
              <td>{results.observedCounts.length - 1 - results.df}</td>
            </tr>
            <tr>
              <td>Degrés de liberté (df = k-1-r)</td>
              <td>{results.df}</td>
            </tr>
            <tr>
              <td>Statistique du Chi-deux (χ²)</td>
              <td>{results.chiSquareStat.toFixed(4)}</td>
            </tr>
            <tr>
              <td>Valeur critique</td>
              <td>{results.criticalValue.toFixed(4)}</td>
            </tr>
            <tr>
              <td>Valeur p</td>
              <td>{results.pValue.toFixed(6)}</td>
            </tr>
            <tr className="result-decision">
              <td>Décision</td>
              <td><strong>{results.decision}</strong> (α = {results.alpha.toFixed(2)})</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

function IndependenceTestSummary({ results }) {
  return (
    <div>
      <h3>Test d'Indépendance (Chi-deux)</h3>
      <table className="result-table">
        <tbody>
          <tr>
            <td>Hypothèse nulle (H₀)</td>
            <td>Les variables sont indépendantes</td>
          </tr>
          <tr>
            <td>Hypothèse alternative (H₁)</td>
            <td>Les variables sont dépendantes</td>
          </tr>
          <tr>
            <td>Seuil de signification (α)</td>
            <td>{results.alpha.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Degrés de liberté (df)</td>
            <td>{results.df}</td>
          </tr>
          <tr>
            <td>Statistique du Chi-deux (χ²)</td>
            <td>{results.chiSquareStat.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Valeur critique</td>
            <td>{results.criticalValue.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Valeur p</td>
            <td>{results.pValue.toFixed(6)}</td>
          </tr>
          <tr className="result-decision">
            <td>Décision</td>
            <td><strong>{results.decision}</strong> (α = {results.alpha.toFixed(2)})</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default TestSummary;
import React from 'react';

function TestDetails({ results, testType }) {
  if (!results) {
    return <p>Les détails apparaîtront ici après le calcul.</p>;
  }

  if (testType === 'mean-test') {
    return <MeanTestDetails results={results} />;
  } else if (testType === 'two-means-test') {
    return <TwoMeansTestDetails results={results} />;
  } else if (testType === 'goodness-of-fit') {
    return <GoodnessOfFitDetails results={results} />;
  } else if (testType === 'independence-test') {
    return <IndependenceTestDetails results={results} />;
  }
  
  return <p>Détails non disponibles pour ce type de test.</p>;
}

function MeanTestDetails({ results }) {
  let criticalValueText;
  if (results.alternative === 'two-sided') {
    criticalValueText = `±${results.criticalValue.toFixed(4)}`;
  } else if (results.alternative === 'greater') {
    criticalValueText = `${results.criticalValue.toFixed(4)}`;
  } else {
    criticalValueText = `${results.criticalValue.toFixed(4)}`;
  }

  const testName = results.testType === 'Z' ? 'Test Z sur une moyenne' : 'Test t sur une moyenne';

  return (
    <div>
      <h3>Détails du {testName}</h3>
      
      <h4>Formules utilisées</h4>
      <div className="formula">
        <p>Statistique de test: {results.testType} = (x̄ - μ₀) / SE</p>
        <p>Erreur-type (SE): {results.testType === 'Z' ? 'σ' : 's'} / √n = {results.standardError.toFixed(4)}</p>
        <p>Degrés de liberté: {results.df}</p>
        <p>Valeur critique (α = {results.alpha.toFixed(2)}): {criticalValueText}</p>
        <p>Intervalle de confiance: x̄ ± {results.testType === 'Z' ? 'z' : 't'}(α/2) × SE</p>
      </div>
      
      <h4>Calcul de la puissance</h4>
      <div className="formula">
        <p>Pour détecter une vraie valeur μ = {results.trueMean.toFixed(4)}</p>
        <p>Différence à détecter: |μ - μ₀| = {Math.abs(results.trueMean - results.hypothesizedMean).toFixed(4)}</p>
        <p>Puissance (1-β): {results.power.toFixed(4)}</p>
        <p>Taille d'échantillon requise pour une puissance de {(results.power).toFixed(2)}: {results.requiredSampleSize}</p>
      </div>
    </div>
  );
}

function TwoMeansTestDetails({ results }) {
  if (!results || !results.sample1 || !results.sample2) {
    return <p>Données incomplètes pour afficher les détails du test.</p>;
  }

  const { sample1, sample2 } = results;
  
  let criticalValueText;
  if (results.alternative === 'two-sided') {
    criticalValueText = `±${results.criticalValue.toFixed(4)}`;
  } else {
    criticalValueText = `${results.criticalValue.toFixed(4)}`;
  }

  const testName = results.varianceOption === 'equal' ? 'Test t groupé (variances égales)' : 
               results.varianceOption === 'unequal' ? 'Test t de Welch (variances inégales)' : 
               'Test Z (variances connues)';

  return (
    <div>
      <h3>Détails du {testName}</h3>
      
      <h4>Statistiques des échantillons</h4>
      <table className="result-table">
        <thead>
          <tr>
            <th>Statistique</th>
            <th>Échantillon 1</th>
            <th>Échantillon 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Taille (n)</td>
            <td>{sample1.size}</td>
            <td>{sample2.size}</td>
          </tr>
          <tr>
            <td>Moyenne (x̄)</td>
            <td>{sample1.mean.toFixed(4)}</td>
            <td>{sample2.mean.toFixed(4)}</td>
          </tr>
          <tr>
            <td>Écart-type (s)</td>
            <td>{sample1.stdDev.toFixed(4)}</td>
            <td>{sample2.stdDev.toFixed(4)}</td>
          </tr>
        </tbody>
      </table>
      
      <h4>Formules utilisées</h4>
      <div className="formula">
        <p>Différence des moyennes: x̄₁ - x̄₂ = {results.meanDiff.toFixed(4)}</p>
        <p>Différence hypothétique: d₀ = {results.hypothesizedDiff}</p>
        <p>Degrés de liberté: {results.df === Infinity ? "∞" : results.df.toFixed(2)}</p>
        <p>Valeur critique (α = {results.alpha.toFixed(2)}): {criticalValueText}</p>
      </div>
      
      <h4>Intervalle de confiance</h4>
      <div className="formula">
        <p>IC {((1-results.alpha)*100).toFixed(0)}% pour μ₁ - μ₂: [{results.ciLower.toFixed(4)}, {results.ciUpper.toFixed(4)}]</p>
        <p>Interprétation: Avec une confiance de {((1-results.alpha)*100).toFixed(0)}%, la vraie différence entre les moyennes se trouve dans cet intervalle.</p>
      </div>
    </div>
  );
}

function GoodnessOfFitDetails({ results }) {
  const distributionNames = {
    'uniform': 'Uniforme',
    'normal': 'Normale',
    'poisson': 'Poisson',
    'binomial': 'Binomiale',
    'custom': 'Personnalisée'
  };

  return (
    <div>
      <h3>Détails du Test d'Ajustement (Chi-deux)</h3>
      
      <h4>Fréquences observées et attendues</h4>
      <table className="result-table">
        <thead>
          <tr>
            <th>Classe</th>
            <th>Effectif observé (O)</th>
            <th>Proportion théorique (p)</th>
            <th>Effectif attendu (E)</th>
            <th>Contribution χ² = (O-E)²/E</th>
          </tr>
        </thead>
        <tbody>
          {results.observedCounts.map((observed, i) => (
            <tr key={i}>
              <td>Classe {i+1}</td>
              <td>{observed}</td>
              <td>{results.expectedProportions[i].toFixed(4)}</td>
              <td>{results.expectedCounts[i].toFixed(2)}</td>
              <td>{results.chiSquareContributions[i].toFixed(4)}</td>
            </tr>
          ))}
          <tr className="highlight">
            <td><strong>Total</strong></td>
            <td><strong>{results.totalObserved}</strong></td>
            <td><strong>1.0000</strong></td>
            <td><strong>{results.totalObserved.toFixed(2)}</strong></td>
            <td><strong>{results.chiSquareStat.toFixed(4)}</strong></td>
          </tr>
        </tbody>
      </table>
      
      <h4>Distribution théorique</h4>
      <p>Distribution: {results.distribution ? distributionNames[results.distribution] || results.distribution : 'Personnalisée'}</p>
      
      <h4>Formule</h4>
      <div className="formula">
        <p>Statistique du chi-deux: χ² = Σ (O - E)² / E = {results.chiSquareStat.toFixed(4)}</p>
        <p>Degrés de liberté: df = k - 1 - r = {results.df}</p>
        <p>où k est le nombre de classes et r est le nombre de paramètres estimés</p>
        <p>Valeur critique (α = {results.alpha.toFixed(2)}): {results.criticalValue.toFixed(4)}</p>
        <p>Valeur p: {results.pValue.toFixed(6)}</p>
      </div>
      
      <h4>Conditions d'applicabilité</h4>
      <div className="formula">
        <p>Pour que le test du χ² soit valide, on recommande que:</p>
        <ul>
          <li>Toutes les fréquences attendues soient ≥ 1</li>
          <li>Au moins 80% des fréquences attendues soient ≥ 5</li>
        </ul>
        {Math.min(...results.expectedCounts) < 5 && (
          <p className="warning">Attention: Certaines fréquences attendues sont inférieures à 5, ce qui peut affecter la validité du test.</p>
        )}
      </div>
    </div>
  );
}

function IndependenceTestDetails({ results }) {
  return (
    <div>
      <h3>Détails du Test d'Indépendance (Chi-deux)</h3>
      
      <h4>Tableau de contingence observé</h4>
      <table className="result-table">
        <thead>
          <tr>
            <th></th>
            {results.colNames.map((name, index) => (
              <th key={index}>{name}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {results.contingencyTable.map((row, i) => (
            <tr key={i}>
              <th>{results.rowNames[i]}</th>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
              <td><strong>{results.rowSums[i]}</strong></td>
            </tr>
          ))}
          <tr className="highlight">
            <th>Total</th>
            {results.colSums.map((sum, index) => (
              <td key={index}><strong>{sum}</strong></td>
            ))}
            <td><strong>{results.total}</strong></td>
          </tr>
        </tbody>
      </table>
      
      <h4>Tableau des fréquences attendues</h4>
      <table className="result-table">
        <thead>
          <tr>
            <th></th>
            {results.colNames.map((name, index) => (
              <th key={index}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.expectedCounts.map((row, i) => (
            <tr key={i}>
              <th>{results.rowNames[i]}</th>
              {row.map((expected, j) => (
                <td key={j}>{expected.toFixed(2)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      <h4>Contributions au Chi-deux</h4>
      <table className="result-table">
        <thead>
          <tr>
            <th></th>
            {results.colNames.map((name, index) => (
              <th key={index}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.chiSquareContributions.map((row, i) => (
            <tr key={i}>
              <th>{results.rowNames[i]}</th>
              {row.map((contribution, j) => (
                <td key={j}>{contribution.toFixed(4)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      <h4>Formule</h4>
      <div className="formula">
        <p>Statistique du chi-deux: χ² = Σ (O - E)² / E = {results.chiSquareStat.toFixed(4)}</p>
        <p>Degrés de liberté: df = (r - 1) × (c - 1) = {results.df}</p>
        <p>où r est le nombre de lignes et c est le nombre de colonnes</p>
      </div>
    </div>
  );
}

export default TestDetails;
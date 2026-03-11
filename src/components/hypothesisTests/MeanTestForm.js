import React, { useState } from 'react';
import { parseNumericData, calculateBasicStats, performMeanTest, calculatePower } from '../../utils/testUtils';

function MeanTestForm({ onTestComplete }) {
  const [inputType, setInputType] = useState('sample');
  const [varianceKnown, setVarianceKnown] = useState('known');
  const [sampleData, setSampleData] = useState('');
  const [sampleMean, setSampleMean] = useState('');
  const [sampleStdDev, setSampleStdDev] = useState('');
  const [sampleSize, setSampleSize] = useState(30);
  const [populationVariance, setPopulationVariance] = useState(1);
  const [hypothesizedMean, setHypothesizedMean] = useState(0);
  const [alternative, setAlternative] = useState('two-sided');
  const [alpha, setAlpha] = useState(0.05);
  const [trueMean, setTrueMean] = useState(0.5);
  const [targetPower, setTargetPower] = useState(0.8);

  const handleInputTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handleVarianceKnownChange = (e) => {
    setVarianceKnown(e.target.value);
  };

  const handleSubmit = () => {
    let testParams = {};
    
    if (inputType === 'sample') {
      const data = parseNumericData(sampleData);
      if (!data || data.length === 0) {
        alert("Veuillez entrer des données valides.");
        return;
      }
      
      const stats = calculateBasicStats(data);
      testParams = {
        sampleMean: stats.mean,
        sampleStdDev: stats.stdDev,
        sampleSize: stats.n
      };
    } else {
      const meanValue = parseFloat(sampleMean);
      const stdDevValue = parseFloat(sampleStdDev);
      const sizeValue = parseInt(sampleSize, 10);
      
      if (isNaN(meanValue) || isNaN(stdDevValue) || isNaN(sizeValue) || sizeValue < 2) {
        alert("Veuillez entrer des statistiques valides.");
        return;
      }
      
      testParams = {
        sampleMean: meanValue,
        sampleStdDev: stdDevValue,
        sampleSize: sizeValue
      };
    }
    
    testParams = {
      ...testParams,
      hypothesizedMean,
      varianceKnown,
      populationVariance,
      alternative,
      alpha
    };
    
    const testResults = performMeanTest(testParams);
    
    const powerResults = calculatePower({
      testType: testResults.testType,
      hypothesizedMean,
      trueMean,
      sampleSize: testParams.sampleSize,
      varianceKnown,
      sampleStdDev: testParams.sampleStdDev,
      populationVariance,
      alternative,
      alpha
    });
    
    onTestComplete({
      ...testResults,
      ...powerResults
    });
  };

  return (
    <div>
      <h3>Test sur une moyenne</h3>
      
      <div className="form-group">
        <label>Type d'entrée:</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              name="mean-input-type" 
              value="sample" 
              checked={inputType === 'sample'} 
              onChange={handleInputTypeChange} 
            />
            Échantillon
          </label>
          <label>
            <input 
              type="radio" 
              name="mean-input-type" 
              value="stats" 
              checked={inputType === 'stats'} 
              onChange={handleInputTypeChange} 
            />
            Statistiques
          </label>
        </div>
      </div>
      
      {inputType === 'sample' ? (
        <div className="form-group">
          <label htmlFor="mean-sample-data">Données de l'échantillon (une valeur par ligne ou séparées par des virgules):</label>
          <textarea 
            id="mean-sample-data" 
            rows="5" 
            style={{ width: '100%' }} 
            value={sampleData}
            onChange={(e) => setSampleData(e.target.value)}
          />
        </div>
      ) : (
        <div>
          <div className="form-group">
            <label htmlFor="mean-sample-mean">Moyenne de l'échantillon (x̄):</label>
            <input 
              type="number" 
              id="mean-sample-mean" 
              step="any" 
              value={sampleMean}
              onChange={(e) => setSampleMean(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="mean-sample-stddev">Écart-type de l'échantillon (s):</label>
            <input 
              type="number" 
              id="mean-sample-stddev" 
              step="any" 
              min="0" 
              value={sampleStdDev}
              onChange={(e) => setSampleStdDev(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="mean-sample-size">Taille de l'échantillon (n):</label>
            <input 
              type="number" 
              id="mean-sample-size" 
              min="2" 
              value={sampleSize}
              onChange={(e) => setSampleSize(parseInt(e.target.value, 10))}
            />
          </div>
        </div>
      )}
      
      <div className="form-group">
        <label htmlFor="mean-variance-known">Variance de la population:</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              name="mean-variance-known" 
              value="known" 
              checked={varianceKnown === 'known'} 
              onChange={handleVarianceKnownChange} 
            />
            Connue (σ²)
          </label>
          <label>
            <input 
              type="radio" 
              name="mean-variance-known" 
              value="unknown" 
              checked={varianceKnown === 'unknown'} 
              onChange={handleVarianceKnownChange} 
            />
            Inconnue (s²)
          </label>
        </div>
      </div>
      
      {varianceKnown === 'known' && (
        <div className="form-group">
          <label htmlFor="mean-population-variance">Variance de la population (σ²):</label>
          <input 
            type="number" 
            id="mean-population-variance" 
            step="any" 
            min="0" 
            value={populationVariance}
            onChange={(e) => setPopulationVariance(parseFloat(e.target.value))}
          />
        </div>
      )}
      
      <div className="form-group">
        <label htmlFor="mean-hypothesized">Valeur hypothétique (μ0):</label>
        <input 
          type="number" 
          id="mean-hypothesized" 
          step="any" 
          value={hypothesizedMean}
          onChange={(e) => setHypothesizedMean(parseFloat(e.target.value))}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="mean-alternative">Hypothèse alternative:</label>
        <select 
          id="mean-alternative"
          value={alternative}
          onChange={(e) => setAlternative(e.target.value)}
        >
          <option value="two-sided">μ ≠ μ0 (bilatérale)</option>
          <option value="greater">μ &gt; μ0 (unilatérale à droite)</option>
          <option value="less">μ &lt; μ0 (unilatérale à gauche)</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="mean-alpha">Seuil de signification (α):</label>
        <input 
          type="number" 
          id="mean-alpha" 
          step="0.01" 
          min="0.01" 
          max="0.99" 
          value={alpha}
          onChange={(e) => setAlpha(parseFloat(e.target.value))}
        />
      </div>
      
      <div className="form-group" id="mean-power-section">
        <h4>Calcul de la puissance</h4>
        <div className="form-group">
          <label htmlFor="mean-true-value">Vraie valeur de μ (pour calculer β):</label>
          <input 
            type="number" 
            id="mean-true-value" 
            step="any" 
            value={trueMean}
            onChange={(e) => setTrueMean(parseFloat(e.target.value))}
          />
        </div>
        <div className="form-group">
          <label htmlFor="mean-target-power">Puissance cible (1-β) (pour calculer n):</label>
          <input 
            type="number" 
            id="mean-target-power" 
            step="0.01" 
            min="0.01" 
            max="0.99" 
            value={targetPower}
            onChange={(e) => setTargetPower(parseFloat(e.target.value))}
          />
        </div>
      </div>
      
      <button onClick={handleSubmit}>Calculer</button>
    </div>
  );
}

export default MeanTestForm;
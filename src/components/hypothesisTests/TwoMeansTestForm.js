import React, { useState } from 'react';
import { parseNumericData, calculateBasicStats, performTwoMeansTest } from '../../utils/testUtils';

function TwoMeansTestForm({ onTestComplete }) {
  const [inputType, setInputType] = useState('sample');
  const [varianceOption, setVarianceOption] = useState('equal');
  const [sample1Data, setSample1Data] = useState('');
  const [sample2Data, setSample2Data] = useState('');
  const [sample1Mean, setSample1Mean] = useState('');
  const [sample1StdDev, setSample1StdDev] = useState('');
  const [sample1Size, setSample1Size] = useState(30);
  const [sample2Mean, setSample2Mean] = useState('');
  const [sample2StdDev, setSample2StdDev] = useState('');
  const [sample2Size, setSample2Size] = useState(30);
  const [knownVariance1, setKnownVariance1] = useState(1);
  const [knownVariance2, setKnownVariance2] = useState(1);
  const [hypothesizedDiff, setHypothesizedDiff] = useState(0);
  const [alternative, setAlternative] = useState('two-sided');
  const [alpha, setAlpha] = useState(0.05);

  const handleInputTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handleVarianceOptionChange = (e) => {
    setVarianceOption(e.target.value);
  };

  const handleSubmit = () => {
    let testParams = {
      sample1: {},
      sample2: {}
    };
    
    if (inputType === 'sample') {
      const data1 = parseNumericData(sample1Data);
      const data2 = parseNumericData(sample2Data);
      
      if (!data1 || data1.length === 0 || !data2 || data2.length === 0) {
        alert("Veuillez entrer des données valides pour les deux échantillons.");
        return;
      }
      
      const stats1 = calculateBasicStats(data1);
      const stats2 = calculateBasicStats(data2);
      
      testParams.sample1 = {
        mean: stats1.mean,
        stdDev: stats1.stdDev,
        size: stats1.n
      };
      
      testParams.sample2 = {
        mean: stats2.mean,
        stdDev: stats2.stdDev,
        size: stats2.n
      };
    } else {
      const mean1 = parseFloat(sample1Mean);
      const stdDev1 = parseFloat(sample1StdDev);
      const size1 = parseInt(sample1Size, 10);
      
      const mean2 = parseFloat(sample2Mean);
      const stdDev2 = parseFloat(sample2StdDev);
      const size2 = parseInt(sample2Size, 10);
      
      if (isNaN(mean1) || isNaN(stdDev1) || isNaN(size1) ||
          isNaN(mean2) || isNaN(stdDev2) || isNaN(size2) ||
          size1 < 2 || size2 < 2) {
        alert("Veuillez entrer des statistiques valides pour les deux échantillons.");
        return;
      }
      
      testParams.sample1 = {
        mean: mean1,
        stdDev: stdDev1,
        size: size1
      };
      
      testParams.sample2 = {
        mean: mean2,
        stdDev: stdDev2,
        size: size2
      };
    }
    
    if (varianceOption === 'known') {
      const variance1 = parseFloat(knownVariance1);
      const variance2 = parseFloat(knownVariance2);
      
      if (isNaN(variance1) || variance1 <= 0 || isNaN(variance2) || variance2 <= 0) {
        alert("Veuillez entrer des variances valides.");
        return;
      }
      
      testParams.knownVariance1 = variance1;
      testParams.knownVariance2 = variance2;
    }
    
    testParams = {
      ...testParams,
      varianceOption,
      hypothesizedDiff: parseFloat(hypothesizedDiff),
      alternative,
      alpha: parseFloat(alpha)
    };
    
    const result = performTwoMeansTest(testParams);

    onTestComplete({
      testType: 'two-means-test',
      ...result
    });
  };

  return (
    <div>
      <h3>Test sur deux moyennes</h3>
      
      <div className="form-group">
        <label>Type d'entrée:</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              name="two-means-input-type" 
              value="sample" 
              checked={inputType === 'sample'} 
              onChange={handleInputTypeChange} 
            />
            Échantillons
          </label>
          <label>
            <input 
              type="radio" 
              name="two-means-input-type" 
              value="stats" 
              checked={inputType === 'stats'} 
              onChange={handleInputTypeChange} 
            />
            Statistiques
          </label>
        </div>
      </div>
      
      {inputType === 'sample' ? (
        <div>
          <div className="form-group">
            <label htmlFor="two-means-sample1-data">Données échantillon 1 (une valeur par ligne ou séparées par des virgules):</label>
            <textarea 
              id="two-means-sample1-data" 
              rows="4" 
              style={{ width: '100%' }} 
              value={sample1Data}
              onChange={(e) => setSample1Data(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-sample2-data">Données échantillon 2 (une valeur par ligne ou séparées par des virgules):</label>
            <textarea 
              id="two-means-sample2-data" 
              rows="4" 
              style={{ width: '100%' }} 
              value={sample2Data}
              onChange={(e) => setSample2Data(e.target.value)}
            />
          </div>
        </div>
      ) : (
        <div>
          <div className="form-group">
            <label htmlFor="two-means-sample1-mean">Moyenne échantillon 1 (x̄1):</label>
            <input 
              type="number" 
              id="two-means-sample1-mean" 
              step="any" 
              value={sample1Mean}
              onChange={(e) => setSample1Mean(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-sample1-stddev">Écart-type échantillon 1 (s1):</label>
            <input 
              type="number" 
              id="two-means-sample1-stddev" 
              step="any" 
              min="0" 
              value={sample1StdDev}
              onChange={(e) => setSample1StdDev(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-sample1-size">Taille échantillon 1 (n1):</label>
            <input 
              type="number" 
              id="two-means-sample1-size" 
              min="2" 
              value={sample1Size}
              onChange={(e) => setSample1Size(parseInt(e.target.value, 10))}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-sample2-mean">Moyenne échantillon 2 (x̄2):</label>
            <input 
              type="number" 
              id="two-means-sample2-mean" 
              step="any" 
              value={sample2Mean}
              onChange={(e) => setSample2Mean(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-sample2-stddev">Écart-type échantillon 2 (s2):</label>
            <input 
              type="number" 
              id="two-means-sample2-stddev" 
              step="any" 
              min="0" 
              value={sample2StdDev}
              onChange={(e) => setSample2StdDev(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-sample2-size">Taille échantillon 2 (n2):</label>
            <input 
              type="number" 
              id="two-means-sample2-size" 
              min="2" 
              value={sample2Size}
              onChange={(e) => setSample2Size(parseInt(e.target.value, 10))}
            />
          </div>
        </div>
      )}
      
      <div className="form-group">
        <label htmlFor="two-means-variance-option">Option pour les variances:</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              name="two-means-variance-option" 
              value="equal" 
              checked={varianceOption === 'equal'} 
              onChange={handleVarianceOptionChange} 
            />
            Égales (Test t groupé)
          </label>
          <label>
            <input 
              type="radio" 
              name="two-means-variance-option" 
              value="unequal" 
              checked={varianceOption === 'unequal'} 
              onChange={handleVarianceOptionChange} 
            />
            Inégales (Test t de Welch)
          </label>
          <label>
            <input 
              type="radio" 
              name="two-means-variance-option" 
              value="known" 
              checked={varianceOption === 'known'} 
              onChange={handleVarianceOptionChange} 
            />
            Connues (Test Z)
          </label>
        </div>
      </div>
      
      {varianceOption === 'known' && (
        <div>
          <div className="form-group">
            <label htmlFor="two-means-known-variance1">Variance connue échantillon 1 (σ²1):</label>
            <input 
              type="number" 
              id="two-means-known-variance1" 
              step="any" 
              min="0" 
              value={knownVariance1}
              onChange={(e) => setKnownVariance1(parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label htmlFor="two-means-known-variance2">Variance connue échantillon 2 (σ²2):</label>
            <input 
              type="number" 
              id="two-means-known-variance2" 
              step="any" 
              min="0" 
              value={knownVariance2}
              onChange={(e) => setKnownVariance2(parseFloat(e.target.value))}
            />
          </div>
        </div>
      )}
      
      <div className="form-group">
        <label htmlFor="two-means-diff">Différence hypothétique (μ1 - μ2 = d0):</label>
        <input 
          type="number" 
          id="two-means-diff" 
          step="any" 
          value={hypothesizedDiff}
          onChange={(e) => setHypothesizedDiff(parseFloat(e.target.value))}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="two-means-alternative">Hypothèse alternative:</label>
        <select 
          id="two-means-alternative"
          value={alternative}
          onChange={(e) => setAlternative(e.target.value)}
        >
          <option value="two-sided">μ1 - μ2 ≠ d0 (bilatérale)</option>
          <option value="greater">μ1 - μ2 &gt; d0 (unilatérale à droite)</option>
          <option value="less">μ1 - μ2 &lt; d0 (unilatérale à gauche)</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="two-means-alpha">Seuil de signification (α):</label>
        <input 
          type="number" 
          id="two-means-alpha" 
          step="0.01" 
          min="0.01" 
          max="0.99" 
          value={alpha}
          onChange={(e) => setAlpha(parseFloat(e.target.value))}
        />
      </div>
      
      <button onClick={handleSubmit}>Calculer</button>
    </div>
  );
}

export default TwoMeansTestForm;
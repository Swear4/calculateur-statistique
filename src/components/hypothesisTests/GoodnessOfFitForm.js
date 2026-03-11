import React, { useState } from 'react';
import { jStat } from 'jstat';
import { parseNumericData } from '../../utils/testUtils';

function GoodnessOfFitForm({ onTestComplete }) {
  const [inputType, setInputType] = useState('class');
  const [numClasses, setNumClasses] = useState(5);
  const [classesData, setClassesData] = useState(Array(5).fill().map(() => ({ observed: 0, probability: 0 })));
  const [rawData, setRawData] = useState('');
  const [distribution, setDistribution] = useState('uniform');
  const [numEstimated, setNumEstimated] = useState(0);
  const [alpha, setAlpha] = useState(0.05);
  
  const [uniformMin, setUniformMin] = useState(0);
  const [uniformMax, setUniformMax] = useState(1);
  const [normalMean, setNormalMean] = useState(0);
  const [normalStdDev, setNormalStdDev] = useState(1);
  const [poissonLambda, setPoissonLambda] = useState(1);
  const [binomialN, setBinomialN] = useState(10);
  const [binomialP, setBinomialP] = useState(0.5);

  const updateClassesRows = () => {
    if (numClasses < 2) {
      alert("Le nombre de classes doit être au moins 2.");
      return;
    }
    setClassesData(Array(numClasses).fill().map(() => ({ observed: 0, probability: 0 })));
  };

  const handleInputTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handleObservedChange = (index, value) => {
    const newClassesData = [...classesData];
    newClassesData[index].observed = parseInt(value) || 0;
    setClassesData(newClassesData);
  };

  const handleProbabilityChange = (index, value) => {
    const newClassesData = [...classesData];
    newClassesData[index].probability = parseFloat(value) || 0;
    setClassesData(newClassesData);
  };

  const handleSubmit = () => {
    let observedCounts = [];
    let expectedProportions = [];
    
    if (inputType === 'class') {
      const sumProb = classesData.reduce((sum, cls) => sum + cls.probability, 0);
      if (Math.abs(sumProb - 1) > 0.01) {
        alert(`La somme des probabilités est ${sumProb.toFixed(3)}, elle devrait être égale à 1.`);
        return;
      }
      
      observedCounts = classesData.map(cls => cls.observed);
      expectedProportions = classesData.map(cls => cls.probability);
    } else {
      const data = parseNumericData(rawData);
      if (!data || data.length === 0) {
        alert("Veuillez entrer des données valides.");
        return;
      }
      const sorted = [...data].sort((a, b) => a - b);
      const min = sorted[0];
      const max = sorted[sorted.length - 1];
      const k = Math.max(2, Math.ceil(Math.sqrt(data.length)));
      const binWidth = (max - min) / k;

      observedCounts = Array(k).fill(0);
      for (const val of data) {
        let idx = Math.floor((val - min) / binWidth);
        if (idx >= k) idx = k - 1;
        observedCounts[idx]++;
      }

      expectedProportions = Array(k).fill(1 / k);
    }
    
    const totalObserved = observedCounts.reduce((sum, count) => sum + count, 0);
    const expectedCounts = expectedProportions.map(p => p * totalObserved);
    
    let chiSquareStat = 0;
    const chiSquareContributions = [];
    
    for (let i = 0; i < observedCounts.length; i++) {
      const observed = observedCounts[i];
      const expected = expectedCounts[i];
      const contribution = Math.pow(observed - expected, 2) / expected;
      chiSquareContributions.push(contribution);
      chiSquareStat += contribution;
    }
    
    const df = observedCounts.length - 1 - parseInt(numEstimated);
    
    const pValue = 1 - jStat.chisquare.cdf(chiSquareStat, df);
    const criticalValue = jStat.chisquare.inv(1 - parseFloat(alpha), df);
    
    const decision = chiSquareStat > criticalValue ? "Rejeter H₀" : "Ne pas rejeter H₀";
    
    onTestComplete({
      testType: 'goodness-of-fit',
      observedCounts,
      expectedProportions,
      expectedCounts,
      chiSquareContributions,
      chiSquareStat,
      df,
      pValue,
      alpha: parseFloat(alpha),
      criticalValue,
      decision,
      distribution,
      totalObserved
    });
  };

  return (
    <div>
      <h3>Test d'ajustement (Chi-deux)</h3>
      
      <div className="form-group">
        <label>Type d'entrée:</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              name="goodness-input-type" 
              value="class" 
              checked={inputType === 'class'} 
              onChange={handleInputTypeChange} 
            />
            Classes
          </label>
          <label>
            <input 
              type="radio" 
              name="goodness-input-type" 
              value="raw" 
              checked={inputType === 'raw'} 
              onChange={handleInputTypeChange} 
            />
            Données brutes
          </label>
        </div>
      </div>
      
      {inputType === 'class' ? (
        <div id="class-input">
          <div className="form-group">
            <label htmlFor="num-classes">Nombre de classes:</label>
            <input 
              type="number" 
              id="num-classes" 
              min="2" 
              value={numClasses} 
              onChange={(e) => setNumClasses(parseInt(e.target.value))} 
            />
            <button type="button" onClick={updateClassesRows}>Créer tableau</button>
          </div>
          
          <div className="contingency-table">
            <table>
              <thead>
                <tr>
                  <th>Classe</th>
                  <th>Effectif observé (O)</th>
                  <th>Probabilité théorique (p)</th>
                </tr>
              </thead>
              <tbody>
                {classesData.map((cls, i) => (
                  <tr key={i}>
                    <td>Classe {i+1}</td>
                    <td>
                      <input 
                        type="number" 
                        min="0" 
                        value={cls.observed} 
                        onChange={(e) => handleObservedChange(i, e.target.value)} 
                      />
                    </td>
                    <td>
                      <input 
                        type="number" 
                        min="0" 
                        max="1" 
                        step="0.01" 
                        value={cls.probability} 
                        onChange={(e) => handleProbabilityChange(i, e.target.value)} 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div id="raw-input">
          <div className="form-group">
            <label htmlFor="raw-data">Données brutes (une valeur par ligne ou séparées par des virgules):</label>
            <textarea 
              id="raw-data" 
              rows="5" 
              style={{ width: '100%' }} 
              value={rawData}
              onChange={(e) => setRawData(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="distribution">Distribution théorique:</label>
            <select 
              id="distribution"
              value={distribution}
              onChange={(e) => setDistribution(e.target.value)}
            >
              <option value="uniform">Uniforme</option>
              <option value="normal">Normale</option>
              <option value="poisson">Poisson</option>
              <option value="binomial">Binomiale</option>
            </select>
          </div>
          
          {distribution === 'uniform' && (
            <div className="form-group">
              <label htmlFor="uniform-min">Minimum:</label>
              <input 
                type="number" 
                id="uniform-min" 
                step="any" 
                value={uniformMin}
                onChange={(e) => setUniformMin(parseFloat(e.target.value))}
              />
              <label htmlFor="uniform-max">Maximum:</label>
              <input 
                type="number" 
                id="uniform-max" 
                step="any" 
                value={uniformMax}
                onChange={(e) => setUniformMax(parseFloat(e.target.value))}
              />
            </div>
          )}
          
          {distribution === 'normal' && (
            <div className="form-group">
              <label htmlFor="normal-mean">Moyenne (μ):</label>
              <input 
                type="number" 
                id="normal-mean" 
                step="any" 
                value={normalMean}
                onChange={(e) => setNormalMean(parseFloat(e.target.value))}
              />
              <label htmlFor="normal-stddev">Écart-type (σ):</label>
              <input 
                type="number" 
                id="normal-stddev" 
                step="any" 
                min="0" 
                value={normalStdDev}
                onChange={(e) => setNormalStdDev(parseFloat(e.target.value))}
              />
            </div>
          )}
          
          {distribution === 'poisson' && (
            <div className="form-group">
              <label htmlFor="poisson-lambda">Lambda (λ):</label>
              <input 
                type="number" 
                id="poisson-lambda" 
                step="any" 
                min="0" 
                value={poissonLambda}
                onChange={(e) => setPoissonLambda(parseFloat(e.target.value))}
              />
            </div>
          )}
          
          {distribution === 'binomial' && (
            <div className="form-group">
              <label htmlFor="binomial-n">Nombre d'essais (n):</label>
              <input 
                type="number" 
                id="binomial-n" 
                min="1" 
                value={binomialN}
                onChange={(e) => setBinomialN(parseInt(e.target.value))}
              />
              <label htmlFor="binomial-p">Probabilité de succès (p):</label>
              <input 
                type="number" 
                id="binomial-p" 
                step="0.01" 
                min="0" 
                max="1" 
                value={binomialP}
                onChange={(e) => setBinomialP(parseFloat(e.target.value))}
              />
            </div>
          )}
        </div>
      )}
      
      <div className="form-group">
        <label htmlFor="num-estimated">Nombre de paramètres estimés (r):</label>
        <input 
          type="number" 
          id="num-estimated" 
          min="0" 
          value={numEstimated}
          onChange={(e) => setNumEstimated(parseInt(e.target.value))}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="goodness-alpha">Seuil de signification (α):</label>
        <input 
          type="number" 
          id="goodness-alpha" 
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

export default GoodnessOfFitForm;
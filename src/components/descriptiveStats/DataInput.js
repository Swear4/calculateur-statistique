import { useState } from 'react';

function DataInput({ onCalculate }) {
  const [dataInput, setDataInput] = useState('');
  const [dataType] = useState('univariate');
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [binMethod, setBinMethod] = useState('sturges');
  const [customBins, setCustomBins] = useState('');
  const [distribution, setDistribution] = useState('normal');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate({
      dataInput,
      dataType,
      confidenceLevel,
      binMethod,
      customBins,
      distribution
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <div className="form-group">
        <label htmlFor="data-input">Données {dataType === 'bivariate' ? '(x,y par ligne ou x,y,x,y...)' : '(une valeur par ligne ou séparées par des virgules)'}:</label>
        <textarea
          id="data-input"
          rows="6"
          value={dataInput}
          onChange={(e) => setDataInput(e.target.value)}
          placeholder={dataType === 'bivariate' ? "1.2,3.4\n2.3,4.5\n3.4,5.6" : "1.2\n2.3\n3.4\n4.5\n5.6"}
        />
      </div>

      {dataType === 'univariate' && (
        <>
          <div className="form-group">
            <label htmlFor="confidence-level">Niveau de confiance:</label>
            <select
              id="confidence-level"
              value={confidenceLevel}
              onChange={(e) => setConfidenceLevel(parseFloat(e.target.value))}
            >
              <option value="0.90">90%</option>
              <option value="0.95">95%</option>
              <option value="0.99">99%</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="bin-method">Méthode pour l'histogramme:</label>
            <select
              id="bin-method"
              value={binMethod}
              onChange={(e) => setBinMethod(e.target.value)}
            >
              <option value="sturges">Sturges</option>
              <option value="scott">Scott</option>
              <option value="freedman">Freedman-Diaconis</option>
              <option value="custom">Personnalisé</option>
            </select>
          </div>

          {binMethod === 'custom' && (
            <div className="form-group">
              <label htmlFor="custom-bins">Nombre de classes:</label>
              <input
                type="number"
                id="custom-bins"
                min="2"
                value={customBins}
                onChange={(e) => setCustomBins(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="distribution">Distribution (pour Q-Q plot):</label>
            <select
              id="distribution"
              value={distribution}
              onChange={(e) => setDistribution(e.target.value)}
            >
              <option value="normal">Normale</option>
              <option value="uniform">Uniforme</option>
            </select>
          </div>
        </>
      )}

      <button type="submit">Calculer</button>
    </form>
  );
}

export default DataInput;
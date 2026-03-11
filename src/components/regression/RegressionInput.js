import React, { useState } from 'react';
import { calculateRegression } from '../../utils/regressionUtils';

function RegressionInput({ onCalculate }) {
  const [dataInput, setDataInput] = useState('');
  const [alpha, setAlpha] = useState(0.05);
  const [x0, setX0] = useState('');

  const parseData = () => {
    if (!dataInput.trim()) {
      alert("Veuillez entrer des données!");
      return;
    }

    const lines = dataInput.split('\n');
    const data = {
      x: [],
      y: []
    };

    for (const line of lines) {
      if (line.trim() === '') continue;
      
      const parts = line.split(',');
      if (parts.length !== 2) {
        alert(`Format incorrect sur la ligne: ${line}\nUtilisez le format x,y`);
        return;
      }

      const x = parseFloat(parts[0].trim());
      const y = parseFloat(parts[1].trim());

      if (isNaN(x) || isNaN(y)) {
        alert(`Valeurs non numériques sur la ligne: ${line}`);
        return;
      }

      data.x.push(x);
      data.y.push(y);
    }

    if (data.x.length === 0) {
      alert("Aucune donnée valide trouvée!");
      return;
    }

    if (data.x.length <= 2) {
      alert("Il faut au moins 3 observations pour une régression linéaire.");
      return;
    }

    const predictionX = x0 ? parseFloat(x0) : null;
    
    const results = calculateRegression(data, alpha, predictionX);
    
    onCalculate(results);
  };

  const clearData = () => {
    setDataInput('');
    setX0('');
  };

  const addExampleData = () => {
    setDataInput('1, 2.1\n2, 3.9\n3, 5.2\n4, 7.8\n5, 8.3\n6, 9.6\n7, 11.2\n8, 13.4\n9, 12.9\n10, 15.6');
  };

  return (
    <div className="input-section">
      <h2>Entrée des données</h2>
      
      <div className="form-group">
        <label htmlFor="data-input">Données au format x,y (une paire par ligne):</label>
        <textarea 
          id="data-input" 
          rows="10" 
          placeholder="Exemple:
1.2, 3.4
2.5, 7.8
..."
          value={dataInput}
          onChange={(e) => setDataInput(e.target.value)}
        />
      </div>
      
      <div className="form-group">
        <div className="two-columns">
          <div>
            <label htmlFor="alpha-input">Seuil α:</label>
            <input 
              type="number" 
              id="alpha-input" 
              value={alpha} 
              min="0.01" 
              max="0.1" 
              step="0.01"
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
            />
          </div>
          <div>
            <label htmlFor="x0-input">x₀ (pour prédiction):</label>
            <input 
              type="number" 
              id="x0-input" 
              placeholder="Valeur x"
              value={x0}
              onChange={(e) => setX0(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="button-group">
        <button onClick={parseData} className="btn">Calculer</button>
        <button onClick={clearData} className="btn btn-secondary">Effacer</button>
        <button onClick={addExampleData} className="btn btn-secondary">Exemple</button>
      </div>
    </div>
  );
}

export default RegressionInput;
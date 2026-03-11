import React, { useState } from 'react';
import { parseContingencyTable } from '../../utils/testUtils';

function IndependenceTestForm({ onTestComplete }) {
  const [inputType, setInputType] = useState('table');
  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(2);
  const [tableData, setTableData] = useState([]);
  const [textData, setTextData] = useState('');
  const [rowNames, setRowNames] = useState('');
  const [colNames, setColNames] = useState('');
  const [alpha, setAlpha] = useState(0.05);

  const updateContingencyTable = () => {
    const newTableData = Array(rows).fill().map(() => Array(cols).fill(0));
    setTableData(newTableData);
  };

  const handleCellChange = (rowIndex, colIndex, value) => {
    const newTableData = [...tableData];
    newTableData[rowIndex][colIndex] = parseInt(value, 10) || 0;
    setTableData(newTableData);
  };

  const handleInputTypeChange = (e) => {
    setInputType(e.target.value);
    if (e.target.value === 'table' && tableData.length === 0) {
      updateContingencyTable();
    }
  };

  const handleSubmit = () => {
    let contingencyTable;

    if (inputType === 'table') {
      contingencyTable = tableData;
    } else {
      contingencyTable = parseContingencyTable(textData);
      if (!contingencyTable || contingencyTable.length === 0) {
        alert("Veuillez entrer un tableau de contingence valide.");
        return;
      }
    }

    const rowNamesArray = rowNames ? rowNames.split(',').map(name => name.trim()) : 
      Array(contingencyTable.length).fill().map((_, i) => `Ligne ${i+1}`);

    const colNamesArray = colNames ? colNames.split(',').map(name => name.trim()) : 
      Array(contingencyTable[0].length).fill().map((_, i) => `Colonne ${i+1}`);

    if (rowNamesArray.length !== contingencyTable.length) {
      alert(`Le nombre de noms de lignes (${rowNamesArray.length}) ne correspond pas au nombre de lignes du tableau (${contingencyTable.length}).`);
      return;
    }

    if (colNamesArray.length !== contingencyTable[0].length) {
      alert(`Le nombre de noms de colonnes (${colNamesArray.length}) ne correspond pas au nombre de colonnes du tableau (${contingencyTable[0].length}).`);
      return;
    }

    onTestComplete({
      testType: 'independence',
      contingencyTable,
      rowNames: rowNamesArray,
      colNames: colNamesArray,
      alpha: parseFloat(alpha)
    });
  };

  return (
    <div>
      <h3>Test d'indépendance (Chi-deux)</h3>
      
      <div className="form-group">
        <label>Mode d'entrée:</label>
        <div className="radio-group">
          <label>
            <input 
              type="radio" 
              name="independence-input-type" 
              value="table" 
              checked={inputType === 'table'} 
              onChange={handleInputTypeChange} 
            />
            Tableau interactif
          </label>
          <label>
            <input 
              type="radio" 
              name="independence-input-type" 
              value="text" 
              checked={inputType === 'text'} 
              onChange={handleInputTypeChange} 
            />
            Tableau texte
          </label>
        </div>
      </div>
      
      {inputType === 'table' ? (
        <div id="table-input">
          <div className="form-group">
            <label htmlFor="rows-input">Nombre de lignes (r):</label>
            <input 
              type="number" 
              id="rows-input" 
              min="2" 
              value={rows} 
              onChange={(e) => setRows(parseInt(e.target.value))} 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="cols-input">Nombre de colonnes (s):</label>
            <input 
              type="number" 
              id="cols-input" 
              min="2" 
              value={cols} 
              onChange={(e) => setCols(parseInt(e.target.value))} 
            />
          </div>
          
          <button type="button" onClick={updateContingencyTable}>Créer tableau</button>
          
          {tableData.length > 0 && (
            <div className="contingency-table">
              <table>
                <thead>
                  <tr>
                    <th>Catégorie</th>
                    {Array(cols).fill().map((_, j) => (
                      <th key={j}>Colonne {j+1}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <tr key={i}>
                      <th>Ligne {i+1}</th>
                      {row.map((cell, j) => (
                        <td key={j}>
                          <input 
                            type="number" 
                            min="0" 
                            value={cell} 
                            onChange={(e) => handleCellChange(i, j, e.target.value)} 
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="row-names">Noms des lignes (séparés par des virgules):</label>
            <input 
              type="text" 
              id="row-names" 
              value={rowNames} 
              onChange={(e) => setRowNames(e.target.value)} 
              placeholder="Ex: Fumeurs, Non-fumeurs" 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="col-names">Noms des colonnes (séparés par des virgules):</label>
            <input 
              type="text" 
              id="col-names" 
              value={colNames} 
              onChange={(e) => setColNames(e.target.value)} 
              placeholder="Ex: Groupe A, Groupe B, Groupe C" 
            />
          </div>
        </div>
      ) : (
        <div id="text-input" className="contingency-input">
          <label htmlFor="text-data">Entrez votre tableau de contingence:</label>
          <textarea 
            id="text-data" 
            value={textData} 
            onChange={(e) => setTextData(e.target.value)} 
            placeholder="Exemple:
10 20 20 10
30 30 40 40

Format: une ligne par catégorie de ligne, valeurs séparées par des espaces ou des tabulations" 
          />
          
          <div className="form-group">
            <label htmlFor="row-names-text">Noms des lignes (optionnel, séparés par des virgules):</label>
            <input 
              type="text" 
              id="row-names-text" 
              value={rowNames} 
              onChange={(e) => setRowNames(e.target.value)} 
              placeholder="Ex: Fumeurs, Non-fumeurs" 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="col-names-text">Noms des colonnes (optionnel, séparés par des virgules):</label>
            <input 
              type="text" 
              id="col-names-text" 
              value={colNames} 
              onChange={(e) => setColNames(e.target.value)} 
              placeholder="Ex: Groupe A, Groupe B, Groupe C" 
            />
          </div>
        </div>
      )}
      
      <div className="form-group">
        <label htmlFor="alpha-input">Seuil de signification (α):</label>
        <input 
          type="number" 
          id="alpha-input" 
          step="0.01" 
          min="0.01" 
          max="0.99" 
          value={alpha} 
          onChange={(e) => setAlpha(e.target.value)} 
        />
      </div>
      
      <button onClick={handleSubmit}>Calculer</button>
    </div>
  );
}

export default IndependenceTestForm;
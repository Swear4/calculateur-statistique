import React from 'react';

function TestTypeSelector({ selectedType, onTypeChange }) {
  const handleChange = (e) => {
    onTypeChange(e.target.value);
  };

  return (
    <div className="form-group">
      <label htmlFor="test-type">Type de test:</label>
      <select 
        id="test-type" 
        value={selectedType} 
        onChange={handleChange}
      >
        <option value="mean-test">Test sur une moyenne</option>
        <option value="two-means-test">Test sur deux moyennes</option>
        <option value="goodness-of-fit">Test d'ajustement (Chi-deux)</option>
        <option value="independence-test">Test d'indépendance (Chi-deux)</option>
      </select>
    </div>
  );
}

export default TestTypeSelector;
import React, { useState } from 'react';
import Navigation from '../components/common/Navigation';
import RegressionInput from '../components/regression/RegressionInput';
import RegressionSummary from '../components/regression/RegressionSummary';
import RegressionDetails from '../components/regression/RegressionDetails';
import RegressionChart from '../components/regression/RegressionChart';
import ResidualsChart from '../components/regression/ResidualsChart';
import '../styles/regression.css';

function RegressionAnalysis() {
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');

  const handleCalculate = (regressionResults) => {
    setResults(regressionResults);
    setActiveTab('summary');

    setTimeout(() => {
      const resultsSection = document.getElementById('results-section');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
        resultsSection.classList.add('highlight-results');
        setTimeout(() => {
          resultsSection.classList.remove('highlight-results');
        }, 1500);
      }
    }, 0);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <Navigation />
      <h1>Analyse de Régression Linéaire Simple</h1>
      
      <div className="container">
        <RegressionInput onCalculate={handleCalculate} />
        
        <div className="results-section" id="results-section">
          <h2>Résultats</h2>
          
          {results ? (
            <>
              <div className="tabs">
                <button 
                  className={`tab-button ${activeTab === 'summary' ? 'active' : ''}`}
                  onClick={() => handleTabChange('summary')}
                >
                  Résumé
                </button>
                <button 
                  className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
                  onClick={() => handleTabChange('details')}
                >
                  Détails
                </button>
                <button 
                  className={`tab-button ${activeTab === 'regression' ? 'active' : ''}`}
                  onClick={() => handleTabChange('regression')}
                >
                  Graphique
                </button>
                <button 
                  className={`tab-button ${activeTab === 'residuals' ? 'active' : ''}`}
                  onClick={() => handleTabChange('residuals')}
                >
                  Résidus
                </button>
              </div>
              
              <div className={`tab-content ${activeTab === 'summary' ? 'active' : ''}`}>
                <RegressionSummary results={results} />
              </div>
              
              <div className={`tab-content ${activeTab === 'details' ? 'active' : ''}`}>
                <RegressionDetails results={results} />
              </div>
              
              <div className={`tab-content ${activeTab === 'regression' ? 'active' : ''}`}>
                <RegressionChart results={results} activeTab={activeTab} />
              </div>
              
              <div className={`tab-content ${activeTab === 'residuals' ? 'active' : ''}`}>
                <ResidualsChart results={results} activeTab={activeTab}/>
              </div>
            </>
          ) : (
            <p>Entrez vos données et cliquez sur "Calculer" pour voir les résultats.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default RegressionAnalysis;
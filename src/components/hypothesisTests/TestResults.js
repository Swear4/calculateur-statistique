import React from 'react';
import TestSummary from './TestSummary';
import TestDetails from './TestDetails';
import TestVisualization from './TestVisualization';
import PowerAnalysis from './PowerAnalysis';

function TestResults({ results, testType, activeTab, onTabChange }) {
  if (!results) {
    return (
      <div>
        <p>Entrez vos données et cliquez sur "Calculer" pour voir les résultats.</p>
      </div>
    );
  }

  const showPowerTab = testType === 'mean-test';

  return (
    <div>
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => onTabChange('summary')}
        >
          Résumé
        </button>
        <button 
          className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
          onClick={() => onTabChange('details')}
        >
          Détails
        </button>
        <button 
          className={`tab-button ${activeTab === 'visualization' ? 'active' : ''}`}
          onClick={() => onTabChange('visualization')}
        >
          Visualisation
        </button>
        {showPowerTab && (
          <button 
            className={`tab-button ${activeTab === 'power' ? 'active' : ''}`}
            onClick={() => onTabChange('power')}
          >
            Puissance
          </button>
        )}
      </div>
      
      <div className={`tab-content ${activeTab === 'summary' ? 'active' : ''}`}>
        <TestSummary results={results} testType={testType} />
      </div>
      
      <div className={`tab-content ${activeTab === 'details' ? 'active' : ''}`}>
        <TestDetails results={results} testType={testType} />
      </div>
      
      <div className={`tab-content ${activeTab === 'visualization' ? 'active' : ''}`}>
        <TestVisualization results={results} testType={testType} activeTab={activeTab}/>
      </div>
      
      {showPowerTab && (
        <div className={`tab-content ${activeTab === 'power' ? 'active' : ''}`}>
          <PowerAnalysis results={results} />
        </div>
      )}
    </div>
  );
}

export default TestResults;
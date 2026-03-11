import React, { useState } from 'react';
import Navigation from '../components/common/Navigation';
import TestTypeSelector from '../components/hypothesisTests/TestTypeSelector';
import MeanTestForm from '../components/hypothesisTests/MeanTestForm';
import TwoMeansTestForm from '../components/hypothesisTests/TwoMeansTestForm';
import GoodnessOfFitForm from '../components/hypothesisTests/GoodnessOfFitForm';
import IndependenceTestForm from '../components/hypothesisTests/IndependenceTestForm';
import TestResults from '../components/hypothesisTests/TestResults';
import '../styles/hypothesisTests.css';

function HypothesisTests() {
  const [testType, setTestType] = useState('mean-test');
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');

  const handleTestTypeChange = (type) => {
    setTestType(type);
    setResults(null);
  };

  const handleTestComplete = (testResults) => {
    setResults(testResults);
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

  const renderTestForm = () => {
    switch (testType) {
      case 'mean-test':
        return <MeanTestForm onTestComplete={handleTestComplete} />;
      case 'two-means-test':
        return <TwoMeansTestForm onTestComplete={handleTestComplete} />;
      case 'goodness-of-fit':
        return <GoodnessOfFitForm onTestComplete={handleTestComplete} />;
      case 'independence-test':
        return <IndependenceTestForm onTestComplete={handleTestComplete} />;
      default:
        return <MeanTestForm onTestComplete={handleTestComplete} />;
    }
  };

  return (
    <>
      <Navigation />
      <h1>Calculateur de Tests d'Hypothèses</h1>

      <div className="container">
        <div className="input-section">
          <h2>Sélectionner un type de test</h2>
          <TestTypeSelector
            selectedType={testType}
            onTypeChange={handleTestTypeChange}
          />

          {renderTestForm()}
        </div>

        <div className="results-section" id = "results-section">
          <h2>Résultats</h2>
          <TestResults
            results={results}
            testType={testType}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>
    </>
  );
}

export default HypothesisTests;
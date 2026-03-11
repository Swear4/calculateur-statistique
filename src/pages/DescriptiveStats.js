import { useState } from 'react';
import Navigation from '../components/common/Navigation';
import DataInput from '../components/descriptiveStats/DataInput';
import DescriptiveStatsComponent from '../components/descriptiveStats/DescriptiveStats';
import Histogram from '../components/descriptiveStats/Histogram';
import QQPlot from '../components/descriptiveStats/QQPlot';
import ConfidenceIntervals from '../components/descriptiveStats/ConfidenceIntervals';
import BivariateStats from '../components/descriptiveStats/BivariateStats';
import {
  parseUnivariate,
  parseBivariate,
  calculateDescriptiveStats,
  calculateHistogramData,
  calculateConfidenceIntervals,
  calculateBivariateStats
} from '../utils/statsUtils';
import '../styles/descriptiveStats.css';

function DescriptiveStats() {
  const [activeTab, setActiveTab] = useState('descriptive');
  const [results, setResults] = useState({
    descriptiveStats: null,
    histogramData: null,
    confidenceIntervals: null,
    bivariateStats: null
  });
  
  const handleCalculate = (inputData) => {
  const { dataInput, dataType, confidenceLevel, binMethod, customBins, distribution } = inputData;
  
  if (dataType === 'univariate') {
    const data = parseUnivariate(dataInput);
    
    if (data.length === 0) {
      alert("Aucune donnée valide trouvée!");
      return;
    }
    
    const descriptiveStats = calculateDescriptiveStats(data);
    const histogramData = calculateHistogramData(data, binMethod, customBins);
    const confidenceIntervals = calculateConfidenceIntervals(data, confidenceLevel);
    
    setResults({
      data,
      descriptiveStats,
      histogramData,
      confidenceIntervals,
      distribution,
      bivariateStats: null,
      dataType: 'univariate'
    });

    setActiveTab('descriptive');
    
  } else {
    const data = parseBivariate(dataInput);
    
    if (data.x.length === 0) {
      alert("Aucune donnée valide trouvée!");
      return;
    }
    
    const bivariateStats = calculateBivariateStats(data);
    
    setResults({
      data,
      descriptiveStats: bivariateStats,
      histogramData: { isBivariate: true, dataX: data.x, dataY: data.y },
      confidenceIntervals: { isBivariate: true },
      distribution,
      bivariateStats,
      dataType: 'bivariate'
    });
  }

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
      <h1>Calculateur de Statistiques Descriptives</h1>
      
      <div className="container">
        <DataInput onCalculate={handleCalculate} />
        
        <div className="results-section" id = "results-section">
          <h2>Résultats</h2>
          
          <div className="tabs">
            <button 
              className={`tab-button ${activeTab === 'descriptive' ? 'active' : ''}`}
              onClick={() => handleTabChange('descriptive')}
            >
              Statistiques descriptives
            </button>
            <button 
              className={`tab-button ${activeTab === 'histogram' ? 'active' : ''}`}
              onClick={() => handleTabChange('histogram')}
            >
              Histogramme
            </button>
            <button 
              className={`tab-button ${activeTab === 'qqplot' ? 'active' : ''}`}
              onClick={() => handleTabChange('qqplot')}
            >
              Diagramme Q-Q
            </button>
            <button 
              className={`tab-button ${activeTab === 'confidence' ? 'active' : ''}`}
              onClick={() => handleTabChange('confidence')}
            >
              Intervalles de confiance
            </button>
          </div>
          
          <div className={`tab-content ${activeTab === 'descriptive' ? 'active' : ''}`}>
            <DescriptiveStatsComponent results={results.descriptiveStats} />
          </div>
          
          <div className={`tab-content ${activeTab === 'histogram' ? 'active' : ''}`}>
            <Histogram histogramData={results.histogramData} data={results.data} activeTab={activeTab} />
          </div>
          
          <div className={`tab-content ${activeTab === 'qqplot' ? 'active' : ''}`}>
            <QQPlot data={results.data} distribution={results.distribution} activeTab={activeTab} />
          </div>
          
          <div className={`tab-content ${activeTab === 'confidence' ? 'active' : ''}`}>
            <ConfidenceIntervals intervals={results.confidenceIntervals} />
          </div>
          
          <div className={`tab-content ${activeTab === 'bivariate' ? 'active' : ''}`}>
            <BivariateStats results={results.bivariateStats} data={results.data} />
          </div>
        </div>
      </div>
    </>
  );
}

export default DescriptiveStats;
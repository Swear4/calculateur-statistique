import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DescriptiveStats from './pages/DescriptiveStats';
import HypothesisTests from './pages/HypothesisTests';
import RegressionAnalysis from './pages/RegressionAnalysis';
import './styles/animations.css';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Navigate to="/descriptive-stats" replace />} />
        <Route path="/descriptive-stats" element={<DescriptiveStats />} />
        <Route path="/hypothesis-tests" element={<HypothesisTests />} />
        <Route path="/regression" element={<RegressionAnalysis />} />
      </Routes>
    </div>
  );
}

export default App;
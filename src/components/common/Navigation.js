import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../styles/navigation.css';

function Navigation() {
  const location = useLocation();
  
  return (
    <div className="nav-container">
      <div className="nav-links">
        <Link 
          to="/descriptive-stats" 
          className={`nav-link ${location.pathname === '/descriptive-stats' ? 'active' : ''}`}
        >
          Statistiques Descriptives
        </Link>
        <Link 
          to="/hypothesis-tests" 
          className={`nav-link ${location.pathname === '/hypothesis-tests' ? 'active' : ''}`}
        >
          Tests d'Hypothèses
        </Link>
        <Link 
          to="/regression" 
          className={`nav-link ${location.pathname === '/regression' ? 'active' : ''}`}
        >
          Régression Linéaire
        </Link>
      </div>
    </div>
  );
}

export default Navigation;
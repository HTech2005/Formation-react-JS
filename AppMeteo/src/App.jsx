import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Details from './pages/Details';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.5rem', opacity: 0.8 }}>Météo Explorer ☁️</h1>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/details/:cityName" element={<Details />} />
          </Routes>
        </main>

        <footer style={{ marginTop: 'auto', textAlign: 'center', padding: '2rem', opacity: 0.5, fontSize: '0.8rem' }}>
          Application Démo - Modules 5 à 9
        </footer>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// PAGES SIMULÉES
function Home() { return <div className="page-box"><h3>🏠 Accueil</h3><p>Bienvenue sur la page d'accueil de la démo.</p></div>; }
function About() { return <div className="page-box"><h3>ℹ️ À Propos</h3><p>Ceci est une démonstration du Routing avec React Router.</p></div>; }
function Contact() { return <div className="page-box"><h3>📞 Contact</h3><p>Contactez-nous via ce formulaire imaginaire.</p></div>; }

function Module9_Routing() {
  return (
    <div className="module-content">
      <h2>Module 9 : Routing (Navigation)</h2>

      <section className="demo-section">
        <p>Le Routing permet de changer de "page" sans recharger tout le navigateur.</p>
        
        {/* Note : Dans une vraie app, le Router est au niveau de App.jsx */}
        {/* Ici on l'isole pour la démonstration pédagogique */}
        <Router>
          <nav className="mini-nav">
            <Link to="/" className="mini-link">Accueil</Link>
            <Link to="/about" className="mini-link">À Propos</Link>
            <Link to="/contact" className="mini-link">Contact</Link>
          </nav>

          <div className="route-display">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        </Router>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>React Router :</strong> Utilise l'API History du navigateur pour synchroniser l'URL avec l'interface utilisateur.
        </p>
      </footer>
    </div>
  );
}

export default Module9_Routing;

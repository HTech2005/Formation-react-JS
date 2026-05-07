import React from 'react';

function Module0_Intro() {
  return (
    <div className="module-content">
      <h2>Introduction Générale</h2>
      
      <section className="demo-section">
        <p className="lead-text">
          React JS est aujourd'hui la bibliothèque JavaScript de référence pour construire des interfaces utilisateur 
          modernes et réactives. Développée par Meta (Facebook), elle a révolutionné le développement web 
          en introduisant des concepts innovants comme le DOM virtuel et les composants réutilisables.
        </p>
        
        <div className="info-grid">
          <div className="info-card">
            <h4>Popularité</h4>
            <p>La bibliothèque la plus utilisée au monde pour le frontend.</p>
          </div>
          <div className="info-card">
            <h4>Écosystème</h4>
            <p>Un ensemble immense d'outils et de bibliothèques tierces.</p>
          </div>
          <div className="info-card">
            <h4>Performance</h4>
            <p>Optimisée pour des mises à jour fluides et rapides.</p>
          </div>
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Objectif de l'exposé :</strong> Comprendre les fondamentaux de React, de l'installation 
          à la gestion de données complexes, pour être capable de créer une application web moderne.
        </p>
      </footer>
    </div>
  );
}

export default Module0_Intro;

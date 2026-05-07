import React from 'react';

function Module1_Intro() {
  return (
    <div className="module-content">
      <h2>Module 1 : Introduction à React</h2>
      
      <section className="demo-section">
        <h3>Qu'est-ce que React JS ?</h3>
        <p>
          React est une bibliothèque JavaScript open-source développée par <strong>Meta (Facebook)</strong>. 
          Elle est utilisée pour construire des interfaces utilisateur (UI) modernes et réactives.
        </p>
        
        <div className="info-grid">
          <div className="info-card">
            <h4>⚛️ Basé sur les Composants</h4>
            <p>L'interface est découpée en petits morceaux réutilisables et indépendants.</p>
          </div>
          <div className="info-card">
            <h4>🚀 DOM Virtuel</h4>
            <p>React optimise les mises à jour en ne rafraîchissant que ce qui a changé.</p>
          </div>
          <div className="info-card">
            <h4>📉 Flux de données</h4>
            <p>Le transfert de données est prévisible et se fait de haut en bas (Unidirectional).</p>
          </div>
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Philosophie :</strong> "Learn Once, Write Anywhere". React permet de créer non seulement 
          des sites web, mais aussi des applications mobiles (React Native).
        </p>
      </footer>
    </div>
  );
}

export default Module1_Intro;

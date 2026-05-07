import React from 'react';

function Module2_Env() {
  return (
    <div className="module-content">
      <h2>Module 2 : Préparation de l'environnement</h2>
      
      <section className="demo-section">
        <h3>Les prérequis techniques</h3>
        <p>Avant de coder, il faut installer les outils nécessaires sur votre machine.</p>
        
        <ul className="setup-list">
          <li>
            <strong>1. Node.js & NPM :</strong> L'environnement d'exécution JavaScript et le gestionnaire de paquets.
          </li>
          <li>
            <strong>2. Editeur de code :</strong> VS Code est le standard recommandé.
          </li>
          <li>
            <strong>3. Vite.js :</strong> L'outil moderne pour créer et lancer des projets React rapidement.
          </li>
        </ul>

        <div className="code-block-display">
          <h4>Commande de création :</h4>
          <code>npm create vite@latest mon-projet -- --template react</code>
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Vite vs CRA :</strong> Vite est beaucoup plus rapide que "Create React App" car il utilise 
          le chargement natif des modules ES du navigateur pendant le développement.
        </p>
      </footer>
    </div>
  );
}

export default Module2_Env;

import React, { useState } from 'react';

// ── Démo 1 : Gestion d'un événement onClick ──────────────────────────────────
function Demo() {
  const handleClick = (event) => {
    console.log('Cliqué :', event.target);
    alert('Bouton cliqué !');
  };
  return <button onClick={handleClick}>Clique-moi</button>;
}

// ── Démo 2 : Formulaire contrôlé (Controlled Component) ─────────────────────
function App() {
  const [prenom, setPrenom] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Votre prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />

      <h2>Bonjour {prenom}</h2>
    </div>
  );
}

// ── Composant principal du Module 6 ──────────────────────────────────────────
function Module6_Events() {
  return (
    <div className="module-content">
      <h2>Module 6 : Événements et Formulaires</h2>

      {/* Section 1 : onClick */}
      <section className="demo-section">
        <h3>1. Gestion d'un événement (<code>onClick</code>)</h3>
        <div className="code-snippet">
          <pre>{`function Demo() {
  const handleClick = (event) => {
    console.log('Cliqué :', event.target);
    alert('Bouton cliqué !');
  };
  return <button onClick={handleClick}>Clique-moi</button>;
}`}</pre>
        </div>
        <div className="example-box">
          <Demo />
        </div>
      </section>

      <hr />

      {/* Section 2 : Formulaire contrôlé */}
      <section className="demo-section">
        <h3>2. Composant contrôlé (<code>onChange</code>)</h3>
        <div className="code-snippet">
          <pre>{`function App() {
  const [prenom, setPrenom] = useState("");
  return (
    <div>
      <input
        type="text"
        placeholder="Votre prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />
      <h2>Bonjour {prenom}</h2>
    </div>
  );
}`}</pre>
        </div>
        <div className="example-box">
          <App />
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Concept clé :</strong> Dans un composant contrôlé, l'input est lié à l'état
          via <code>value</code> et <code>onChange</code>. React devient la « source de vérité »
          des données du formulaire.
        </p>
      </footer>
    </div>
  );
}

export default Module6_Events;

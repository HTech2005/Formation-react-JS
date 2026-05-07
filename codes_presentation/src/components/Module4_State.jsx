import React, { useState } from 'react';

// Sous-composant pour illustrer les PROPS
function Welcome(props) {
  return (
    <div className="props-demo">
      <h3>Bonjour, {props.name} !</h3>
      <p>Ceci est un composant qui reçoit des données via les <strong>Props</strong>.</p>
    </div>
  );
}

// Composant principal du Module 4
function Module4_State() {
  // Déclaration de l'état "count" avec le Hook useState
  const [count, setCount] = useState(0);

  return (
    <div className="module-content">
      <h2>Module 4 : Props et State</h2>
      
      <section className="demo-section">
        <Welcome name="Harold" />
      </section>

      <hr />

      <section className="demo-section">
        <h3>Le State (État interne)</h3>
        <p>Compteur actuel : <strong>{count}</strong></p>
        
        <div className="button-group">
          <button onClick={() => setCount(count - 1)}>Diminuer (-)</button>
          <button onClick={() => setCount(0)}>Réinitialiser</button>
          <button onClick={() => setCount(count + 1)}>Incrémenter (+)</button>
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Concept :</strong> Les <em>Props</em> sont passées par le parent (lecture seule), 
          tandis que le <em>State</em> est géré localement par le composant (modifiable).
        </p>
      </footer>
    </div>
  );
}

export default Module4_State;

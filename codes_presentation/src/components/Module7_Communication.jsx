import React, { useState } from 'react';

// ── Composant principal du Module 7 ──────────────────────────────────────────
function Module7_Communication() {
  return (
    <div className="module-content">
      <h2>Module 7 : Communication entre Composants</h2>

      {/* Section 1 : Props (Parent → Enfant) */}
      <section className="demo-section">
        <h3>1. Props — Parent vers Enfant</h3>
        <div className="code-snippet">
          <pre>{`function Enfant(props) {
  return <h2>Bonjour {props.nom}</h2>;
}
function App() {
  return <Enfant nom="Harold" />;
}
export default App;`}</pre>
        </div>
        <div className="example-box">
          <EnfantNom nom="Harold" />
        </div>
      </section>

      <hr />

      {/* Section 2 : Callback (Enfant → Parent) */}
      <section className="demo-section">
        <h3>2. Callback — Enfant vers Parent</h3>
        <div className="code-snippet">
          <pre>{`function Enfant({ envoyerMessage }) {
  return (
    <button onClick={() => envoyerMessage("Salut Papa")}>
      Envoyer
    </button>
  );
}
function App() {
  function recevoirMessage(message) {
    alert(message);
  }
  return (
    <Enfant envoyerMessage={recevoirMessage} />
  );
}
export default App;`}</pre>
        </div>
        <div className="example-box">
          <AppCallback />
        </div>
      </section>

      <hr />

      {/* Section 3 : Lifting State Up */}
      <section className="demo-section">
        <h3>3. Remontée d'état (<em>Lifting State Up</em>)</h3>
        <div className="code-snippet">
          <pre>{`function App() {
  const [temperature, setTemperature] = useState(20);
  return (
    <div>
      <Celsius valeur={temperature} onChange={setTemperature} />
      <Fahrenheit valeur={(temperature * 9/5) + 32} />
    </div>
  );
}`}</pre>
        </div>
        <div className="example-box">
          <AppTemperature />
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Règle :</strong> Les données descendent via les <em>props</em>, les
          événements remontent via les <em>callbacks</em>. Quand deux composants partagent
          un état, on le « remonte » dans leur ancêtre commun.
        </p>
      </footer>
    </div>
  );
}

// ── Sous-composants utilisés dans les démos ───────────────────────────────────

function EnfantNom(props) {
  return <h2 style={{ margin: 0 }}>Bonjour {props.nom}</h2>;
}

function EnfantCallback({ envoyerMessage }) {
  return (
    <button className="action-btn" onClick={() => envoyerMessage("Salut Papa")}>
      Envoyer
    </button>
  );
}

function AppCallback() {
  function recevoirMessage(message) {
    alert(message);
  }
  return <EnfantCallback envoyerMessage={recevoirMessage} />;
}

function Celsius({ valeur, onChange }) {
  return (
    <div style={{ marginBottom: '0.75rem' }}>
      <label>Celsius : </label>
      <input
        type="number"
        value={valeur}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '80px', marginLeft: '0.5rem' }}
      />
    </div>
  );
}

function Fahrenheit({ valeur }) {
  return (
    <p>
      Fahrenheit : <strong>{valeur.toFixed(1)} °F</strong>
    </p>
  );
}

function AppTemperature() {
  const [temperature, setTemperature] = useState(20);
  return (
    <div>
      <Celsius valeur={temperature} onChange={setTemperature} />
      <Fahrenheit valeur={(temperature * 9) / 5 + 32} />
    </div>
  );
}

export default Module7_Communication;

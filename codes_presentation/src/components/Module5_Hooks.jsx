import React, { useState, useEffect } from 'react';

// ─── Démo 1 : useState ────────────────────────────────────────────────────────
function CompteurDemo() {
  const [nombre, setNombre] = useState(0);

  return (
    <div className="example-box">
      <p>Valeur actuelle : <strong style={{ fontSize: '1.4rem' }}>{nombre}</strong></p>
      <div className="button-group">
        <button onClick={() => setNombre(nombre - 1)}>− Décrémenter</button>
        <button onClick={() => setNombre(0)}>Réinitialiser</button>
        <button onClick={() => setNombre(nombre + 1)}>+ Incrémenter</button>
      </div>
    </div>
  );
}

// ─── Démo 2 : useEffect ───────────────────────────────────────────────────────
function TitrePageDemo() {
  const [compteur, setCompteur] = useState(0);

  // Se déclenche à chaque fois que `compteur` change
  useEffect(() => {
    document.title = `Compteur : ${compteur}`;
  }, [compteur]);

  return (
    <div className="example-box">
      <p>
        Cliquez sur le bouton et observez l'<strong>onglet du navigateur</strong> changer :
      </p>
      <p>Compteur : <strong style={{ fontSize: '1.4rem' }}>{compteur}</strong></p>
      <button className="action-btn" onClick={() => setCompteur(compteur + 1)}>
        Cliquer (+1)
      </button>
    </div>
  );
}

// ─── Démo 3 : useEffect avec nettoyage ────────────────────────────────────────
function MinuterieDemo() {
  const [secondes, setSecondes] = useState(0);
  const [actif, setActif] = useState(false);

  useEffect(() => {
    if (!actif) return; // on ne lance pas si inactif

    const intervalle = setInterval(() => {
      setSecondes((s) => s + 1);
    }, 1000);

    // Fonction de nettoyage : supprime le timer quand le composant se démonte
    // ou quand `actif` passe à false
    return () => clearInterval(intervalle);
  }, [actif]);

  return (
    <div className="example-box">
      <p>Minuterie : <strong style={{ fontSize: '1.4rem' }}>{secondes}s</strong></p>
      <div className="button-group">
        <button className="action-btn" onClick={() => setActif(!actif)}>
          {actif ? '⏸ Pause' : '▶ Démarrer'}
        </button>
        <button onClick={() => { setActif(false); setSecondes(0); }}>
          ↺ Réinitialiser
        </button>
      </div>
      <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.7 }}>
        Le <code>clearInterval</code> est appelé automatiquement grâce à la fonction de nettoyage.
      </p>
    </div>
  );
}

// ─── Composant principal ──────────────────────────────────────────────────────
function Module5_Hooks() {
  return (
    <div className="module-content">
      <h2>Module 5 : Les Hooks React</h2>

      {/* ── Section 1 : Qu'est-ce qu'un Hook ? ── */}
      <section className="demo-section">
        <h3>Qu'est-ce qu'un Hook ?</h3>
        <p>
          Les <strong>Hooks</strong> sont des fonctions spéciales de React qui permettent
          d'utiliser l'état et d'autres fonctionnalités dans les <em>composants fonctionnels</em>.
        </p>
        <ul className="setup-list">
          <li>Ils commencent toujours par le préfixe <code>use</code>.</li>
          <li>Ils ne peuvent pas être appelés à l'intérieur de conditions ou de boucles.</li>
          <li>Ils doivent être au <strong>niveau supérieur</strong> du composant.</li>
        </ul>
      </section>

      <hr />

      {/* ── Section 2 : useState ── */}
      <section className="demo-section">
        <h3>1. <code>useState</code> — Gérer un état local</h3>
        <p>
          <code>useState(valeurInitiale)</code> retourne un tableau avec la valeur actuelle
          et une fonction pour la mettre à jour.
        </p>
        <div className="code-snippet">
          <pre>{`const [nombre, setNombre] = useState(0);`}</pre>
        </div>
        <CompteurDemo />
      </section>

      <hr />

      {/* ── Section 3 : useEffect simple ── */}
      <section className="demo-section">
        <h3>2. <code>useEffect</code> — Effets de bord</h3>
        <p>
          <code>useEffect(callback, [dépendances])</code> exécute du code <em>après</em> le
          rendu. Le tableau de dépendances contrôle quand il se déclenche.
        </p>
        <div className="code-snippet">
          <pre>{`useEffect(() => {
  document.title = \`Compteur : \${compteur}\`;
}, [compteur]); // se déclenche quand "compteur" change`}</pre>
        </div>
        <TitrePageDemo />
      </section>

      <hr />

      {/* ── Section 4 : useEffect avec nettoyage ── */}
      <section className="demo-section">
        <h3>3. Nettoyage (<em>cleanup</em>) dans <code>useEffect</code></h3>
        <p>
          On peut retourner une <strong>fonction de nettoyage</strong> pour libérer les
          ressources (timers, abonnements, listeners…) quand le composant est démonté.
        </p>
        <div className="code-snippet">
          <pre>{`useEffect(() => {
  const id = setInterval(() => { ... }, 1000);
  return () => clearInterval(id); // ← nettoyage
}, [actif]);`}</pre>
        </div>
        <MinuterieDemo />
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Règle d'or :</strong> Un tableau de dépendances <code>[]</code> vide
          signifie que l'effet s'exécute <em>une seule fois</em> au montage. Sans tableau,
          il s'exécute à <em>chaque rendu</em>.
        </p>
      </footer>
    </div>
  );
}

export default Module5_Hooks;

import { useEffect, useState } from "react";

// ── Démo : Fetch API avec useEffect ──────────────────────────────────────────
function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h1>Liste des utilisateurs</h1>

      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

// ── Composant principal du Module 8 ──────────────────────────────────────────
function Module8_API() {
  return (
    <div className="module-content">
      <h2>Module 8 : Consommer une API</h2>

      <section className="demo-section">
        <h3>Récupération de données avec <code>fetch</code> + <code>useEffect</code></h3>
        <div className="code-snippet">
          <pre>{`import { useEffect, useState } from "react";

function App() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setUsers(data));

  }, []);

  return (
    <div>

      <h1>Liste des utilisateurs</h1>

      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}

    </div>
  );
}

export default App;`}</pre>
        </div>

        {/* Rendu en direct */}
        <div className="example-box">
          <App />
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Pattern :</strong> <code>useState([])</code> initialise la liste vide,
          <code>useEffect</code> avec <code>[]</code> déclenche le fetch <em>une seule fois</em>
          au montage, puis <code>setUsers(data)</code> provoque un re-rendu avec les données.
        </p>
      </footer>
    </div>
  );
}

export default Module8_API;

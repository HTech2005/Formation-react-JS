import React from 'react';

function Module10_Conclusion() {
  return (
    <div className="module-content">
      <h2>Conclusion & Bibliographie</h2>
      
      <section className="demo-section">
        <h3>En résumé</h3>
        <p>
          React a révolutionné la manière dont nous concevons les interfaces web. Sa courbe d'apprentissage, 
          bien que réelle au début avec JSX et les Hooks, offre une puissance et une flexibilité inégalées 
          pour les projets de toutes tailles.
        </p>
        
        <div className="example-box">
          <ul className="setup-list">
            <li><strong>Modulairé :</strong> Tout est composant.</li>
            <li><strong>Déclaratif :</strong> On décrit l'interface, React s'occupe du reste.</li>
            <li><strong>Performant :</strong> Grace au Virtual DOM.</li>
          </ul>
        </div>
      </section>

      <section className="demo-section">
        <h3>Sources & Ressources</h3>
        <ul className="data-list">
          <li className="list-item"><strong>Documentation officielle :</strong> react.dev</li>
          <li className="list-item"><strong>MDN Web Docs :</strong> Définitions JavaScript et Web API.</li>
          <li className="list-item"><strong>GitHub :</strong> Exemples de projets et bibliothèques d'UI.</li>
        </ul>
      </section>

      <footer className="pedagogic-note">
        <p>
          Merci pour votre attention ! Nous sommes prêts pour vos questions.
          <br />
          <em>— BATCHO Manoel & MIKPONHOUE Harold</em>
        </p>
      </footer>
    </div>
  );
}

export default Module10_Conclusion;

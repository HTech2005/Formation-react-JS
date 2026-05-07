import React from 'react';

function Module3_Basics() {
  const name = "Étudiant";
  
  return (
    <div className="module-content">
      <h2>Module 3 : Les bases (JSX & Composants)</h2>
      
      <section className="demo-section">
        <h3>1. Qu'est-ce que le JSX ?</h3>
        <p>
          JSX est une extension de syntaxe pour JavaScript qui ressemble à du HTML. 
          Il permet d'écrire la structure de l'interface directement dans le code JS.
        </p>
        
        <div className="example-box">
          <p>Exemple d'expression : <strong>2 + 2 = {2 + 2}</strong></p>
          <p>Utilisation d'une variable : <strong>Bonjour {name} !</strong></p>
        </div>
      </section>

      <hr />

      <section className="demo-section">
        <h3>2. Les Composants Fonctionnels</h3>
        <p>Un composant est une fonction JavaScript qui retourne du JSX.</p>
        
        <div className="nesting-demo">
          <SubComponent title="Composant imbriqué A" color="#818cf8" />
          <SubComponent title="Composant imbriqué B" color="#c084fc" />
        </div>
      </section>

      <footer className="pedagogic-note">
        <p>
          <strong>Règle d'or :</strong> Un composant doit toujours retourner un seul élément racine 
          (souvent une <code>div</code> ou un fragment <code>&lt;&gt;...&lt;/&gt;</code>).
        </p>
      </footer>
    </div>
  );
}

// Un petit sous-composant pour montrer l'imbrication
function SubComponent({ title, color }) {
  return (
    <div className="sub-comp" style={{ borderColor: color, color: color }}>
      {title}
    </div>
  );
}

export default Module3_Basics;

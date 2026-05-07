import React, { useState } from 'react';
import IntroGeneral from './components/Module0_Intro';
import Module1 from './components/Module1_Intro';
import Module2 from './components/Module2_Env';
import Module3 from './components/Module3_Basics';
import Module4 from './components/Module4_State';
import Module5 from './components/Module5_Hooks';
import Module6 from './components/Module6_Events';
import Module7 from './components/Module7_Communication';
import Module8 from './components/Module8_API';
import Module9 from './components/Module9_Routing';
import Conclusion from './components/Module10_Conclusion';
import './styles/index.css';

/**
 * APPLICATION DE PRÉSENTATION REACT JS
 * Organisée par modules (1 à 9) selon l'exposé.
 */
function App() {
  const [activeModule, setActiveModule] = useState(1);

  // Informations sur les modules pour le menu
  const modules = [
    { id: 0, title: "Introduction", desc: "Présentation générale" },
    { id: 1, title: "Module 1", desc: "Concepts de base" },
    { id: 2, title: "Module 2", desc: "Environnement" },
    { id: 3, title: "Module 3", desc: "JSX & Composants" },
    { id: 4, title: "Module 4", desc: "Props & State" },
    { id: 5, title: "Module 5", desc: "Hooks essentiels" },
    { id: 6, title: "Module 6", desc: "Événements & Forms" },
    { id: 7, title: "Module 7", desc: "Communication" },
    { id: 8, title: "Module 8", desc: "Appels API" },
    { id: 9, title: "Module 9", desc: "Navigation" },
    { id: 10, title: "Conclusion", desc: "Fin de l'exposé" },
  ];

  // Rendu dynamique du module sélectionné
  function renderActiveModule() {
    switch (activeModule) {
      case 0: return <IntroGeneral />;
      case 1: return <Module1 />;
      case 2: return <Module2 />;
      case 3: return <Module3 />;
      case 4: return <Module4 />;
      case 5: return <Module5 />;
      case 6: return <Module6 />;
      case 7: return <Module7 />;
      case 8: return <Module8 />;
      case 9: return <Module9 />;
      case 10: return <Conclusion />;
      default: return <IntroGeneral />;
    }
  }

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-content">
          <h1>React JS </h1>
          <p className="subtitle">Initiation au développement d'interfaces modernes</p>
        </div>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <nav className="module-menu">
            {modules.map((mod) => (
              <button 
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`menu-item ${activeModule === mod.id ? 'active' : ''}`}
              >
                <span className="mod-number">{mod.id === 0 || mod.id === 10 ? 'Partie' : 'Module'} {mod.id}</span>
                <span className="mod-name">{mod.title}</span>
                <span className="mod-desc">{mod.desc}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="module-viewer">
          <div className="glass-card fade-in">
            {renderActiveModule()}
          </div>
        </main>
      </div>

      <footer className="app-footer">
        <p>Exposé réalisé par BATCHO Manoel & MIKPONHOUE Harold | Année 2025 – 2026</p>
      </footer>
    </div>
  );
}

export default App;

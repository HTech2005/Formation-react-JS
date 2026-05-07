import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Wind, CloudFog, SunDim } from 'lucide-react';
import { fetchRealWeather } from '../weatherService';

function Details() {
  const { cityName } = useParams(); // Récupération du paramètre URL (Mod 9)
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    async function loadData() {
      const result = await fetchRealWeather(cityName);
      setData(result);
    }
    loadData();
  }, [cityName]);

  if (!data) return <div className="loader">Chargement...</div>;

  return (
    <div className="details-page fade-in">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Retour
      </button>

      <div className="glass-card">
        <h2 style={{ marginBottom: '1.5rem' }}>Détails pour {data.name}</h2>
        
        <div className="details-grid">
          <div className="detail-item">
            <Wind size={24} color="#34d399" />
            <div className="detail-value">{data.wind} km/h</div>
            <div className="detail-label">Vitesse du vent</div>
          </div>
          <div className="detail-item">
            <SunDim size={24} color="#fbbf24" />
            <div className="detail-value">{data.temp + 2}°C</div>
            <div className="detail-label">Maxi prévu</div>
          </div>
          <div className="detail-item">
            <CloudFog size={24} color="#94a3b8" />
            <div className="detail-value">Faible</div>
            <div className="detail-label">Visibilité</div>
          </div>
          <div className="detail-item">
            <div className="detail-value">{new Date().toLocaleDateString()}</div>
            <div className="detail-label">Date</div>
          </div>
        </div>

        <div className="pedagogic-note" style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.05)', color: 'white' }}>
          <p>Cette page utilise <strong>useParams()</strong> pour savoir quelle ville afficher en fonction de l'URL.</p>
        </div>
      </div>
    </div>
  );
}

export default Details;

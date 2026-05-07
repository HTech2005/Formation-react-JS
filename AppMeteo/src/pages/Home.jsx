import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import { fetchRealWeather } from '../weatherService';

function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Chargement d'une ville par défaut au démarrage (Mod 5)
  useEffect(() => {
    handleSearch("Cotonou");
  }, []);

  async function handleSearch(city) {
    setLoading(true);
    try {
      const data = await fetchRealWeather(city); // Appel API réelle (Mod 8)
      setWeather(data);
    } catch (error) {
      alert("Ville non trouvée");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="home-page">
      <SearchBar onSearch={handleSearch} />
      
      {loading ? (
        <div className="loader">⏳ Chargement...</div>
      ) : (
        weather && (
          <>
            <WeatherCard data={weather} />
            <button 
              className="back-btn" 
              style={{ marginTop: '2rem', width: '100%', justifyContent: 'center' }}
              onClick={() => navigate(`/details/${weather.name}`)}
            >
              Voir les détails complets (Routing Mod 9)
            </button>
          </>
        )
      )}
    </div>
  );
}

export default Home;

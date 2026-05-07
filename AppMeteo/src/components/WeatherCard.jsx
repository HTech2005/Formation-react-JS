import React from 'react';
import { Sun, Cloud, CloudRain, Wind, Thermometer, Droplets } from 'lucide-react';

function WeatherCard({ data }) {
  // Mapping des icônes
  const IconComponent = () => {
    switch(data.icon) {
      case 'Sun': return <Sun size={80} color="#facc15" />;
      case 'CloudRain': return <CloudRain size={80} color="#94a3b8" />;
      case 'Wind': return <Wind size={80} color="#cbd5e1" />;
      default: return <Cloud size={80} color="#cbd5e1" />;
    }
  };

  return (
    <div className="weather-display fade-in">
      <div className="weather-main">
        <IconComponent />
        <h2 className="city-name">{data.name}</h2>
        <div className="temp-big">
          {data.temp}
          <span className="temp-unit">°C</span>
        </div>
        <p className="weather-desc">{data.desc}</p>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <Thermometer size={20} color="#f87171" />
          <div className="detail-value">{data.feelsLike}°C</div>
          <div className="detail-label">Ressenti</div>
        </div>
        <div className="detail-item">
          <Droplets size={20} color="#60a5fa" />
          <div className="detail-value">{data.humidity}%</div>
          <div className="detail-label">Humidité</div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;

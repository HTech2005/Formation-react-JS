/**
 * SERVICE MÉTÉO RÉEL (Open-Meteo)
 * Gratuit, sans clé API nécessaire.
 */

// 1. Convertit un nom de ville en coordonnées (Geocoding)
async function getCoords(city) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`);
  const data = await response.json();
  if (!data.results || data.results.length === 0) throw new Error("Ville non trouvée");
  return data.results[0];
}

// 2. Récupère la météo réelle via les coordonnées
export async function fetchRealWeather(city) {
  try {
    const coords = await getCoords(city);
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current_weather=true&hourly=relative_humidity_2m,apparent_temperature`);
    const data = await response.json();

    const current = data.current_weather;
    
    // On adapte le format pour notre application
    return {
      name: coords.name,
      country: coords.country,
      temp: Math.round(current.temperature),
      desc: getWeatherDesc(current.weathercode),
      humidity: data.hourly.relative_humidity_2m[0],
      wind: Math.round(current.windspeed),
      feelsLike: Math.round(data.hourly.apparent_temperature[0]),
      icon: getWeatherIcon(current.weathercode)
    };
  } catch (error) {
    console.error("Erreur API:", error);
    throw error;
  }
}

// Helper pour traduire les codes météo WMO en texte
function getWeatherDesc(code) {
  const codes = {
    0: "Ciel dégagé",
    1: "Principalement dégagé", 2: "Partiellement nuageux", 3: "Couvert",
    45: "Brouillard", 48: "Givre",
    51: "Bruine légère", 61: "Pluie légère", 63: "Pluie modérée",
    71: "Neige légère", 80: "Averses de pluie",
    95: "Orage"
  };
  return codes[code] || "Conditions variables";
}

// Helper pour choisir l'icône Lucide
function getWeatherIcon(code) {
  if (code === 0) return "Sun";
  if (code <= 3) return "Cloud";
  if (code >= 51 && code <= 67) return "CloudRain";
  if (code >= 80) return "CloudRain";
  return "Cloud";
}

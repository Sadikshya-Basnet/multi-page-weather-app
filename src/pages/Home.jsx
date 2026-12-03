
import { useState, useEffect } from "react";
import useWeather from "../hooks/useWeather";

const cities = [
  "Kathmandu",
  "London",
  "New York",
  "Tokyo",
  "Sydney",
  "Paris",
];

function Home() {
  const [city, setCity] = useState(() => {
  return localStorage.getItem("selectedCity") || "Kathmandu";
  });

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("temperatureUnit") || "C";
  });

  const { weather, loading, error } = useWeather(city);

  useEffect(() => {
    localStorage.setItem("temperatureUnit", unit);
  }, [unit]);

  useEffect(() => {
  localStorage.setItem("selectedCity", city);
  }, [city]);

  const temperature =
    weather && unit === "F"
      ? (weather.temperature * 9) / 5 + 32
      : weather?.temperature;

  return (
    <div className="weather-container">
      <h1>Weather Dashboard</h1>
      <p>Check the current weather around the world.</p>

      <div className="weather-controls">
        <label htmlFor="city">Select a city:</label>
        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          {cities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button onClick={() => setUnit(unit === "C" ? "F" : "C")}>
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {loading && <p>Loading weather data...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && !error && (
        <div className="weather-card">
          <h2>
            {weather.city}, {weather.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
          />

          <h2>{Math.round(temperature)}°{unit}</h2>

          <h3>{weather.condition}</h3>
          <p>{weather.description}</p>

          <div className="weather-details">
            <p>Humidity: {weather.humidity}%</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;

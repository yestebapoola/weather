import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [air, setAir] = useState(null);

  const apiKey = 'c3de1708576a4c5ea6e683a899ca843c';

  const getWeather = async () => {
    if (!city) {
      alert('Enter city name');
      return;
    }

    try {
      // 🌦 Weather API
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        alert('City not found');
        return;
      }

      setWeather(data);

      // 🌬 Air Quality API
      const airRes = await fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${data.coord.lat}&lon=${data.coord.lon}&appid=${apiKey}`
      );
      const airData = await airRes.json();
      setAir(airData.list[0]);

    } catch (error) {
      alert('Something went wrong');
    }
  };

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {weather && (
        <div className="card">
          <h2>{weather.name}</h2>
          <p className="date">{new Date().toDateString()}</p>

          <p>🌡 <b>Temperature:</b> {weather.main.temp} °C</p>
          <p>☁ <b>Condition:</b> {weather.weather[0].description}</p>
          <p>💧 <b>Humidity:</b> {weather.main.humidity}%</p>
          <p>🌬 <b>Wind:</b> {weather.wind.speed} m/s</p>
          <p>🌧 <b>Precipitation:</b> {weather.rain ? weather.rain['1h'] + ' mm' : 'No rain'}</p>

          {air && (
            <p className={`aqi aqi-${air.main.aqi}`}>
              😷 <b>Air Quality Index:</b> {air.main.aqi}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;

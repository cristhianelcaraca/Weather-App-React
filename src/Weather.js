import React, { useState, useEffect } from "react";
import axios from "axios";
import WeatherIcon from "./WeatherIcon";

export default function Weather(props) {
  const [weather, setWeather] = useState(null);

  function showWeather(response) {
    setWeather(response.data);
  }

  useEffect(() => {
    let apiKey = "fad20348e4cdad62eo6a43actbfe6170";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${props.city}&key=${apiKey}`;

    axios.get(apiUrl).then(showWeather);
  }, [props.city]);

  if (!weather) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <div className="weather-info">
        <ul>
          <li>Temperature: {Math.round(weather.temperature.current)}°C</li>
          <li>
            Description:{" "}
            {weather.condition.description.charAt(0).toUpperCase() +
              weather.condition.description.slice(1)}
          </li>
          <li>Humidity: {weather.temperature.humidity}%</li>
          <li>Wind: {Math.round(weather.wind.speed)} km/h</li>
          <WeatherIcon code={weather.condition.icon} />
        </ul>
      </div>
      <small>
        <a href="https://github.com/cristhianc/weather-app" target="_blank" rel="noopener noreferrer">
          Open-source code
        </a>
        by
        <a href="https://www.linkedin.com/in/cris-cara%C3%A7a-b975163a8/" target="_blank" rel="noopener noreferrer">Cristhiane Caraça
        </a>
      </small>
    </>
  );
}

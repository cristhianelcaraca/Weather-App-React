import { useState } from "react";
import "./App.css";
import Search from "./Search";
import Weather from "./Weather";

export default function App() {
  const [city, setCity] = useState("");

  return (
    <div className="App">
      <h1>Weather App</h1>

      <Search onSearch={setCity} />

      {city && <Weather city={city} />}

      <small className="footer">
        <a
          href="https://github.com/cristhianelcaraca/Weather-App-React"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open-source code
        </a>{" "}
        by{" "}
        <a
          href="https://www.linkedin.com/in/cris-cara%C3%A7a-b975163a8/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cristhiane Caraça
        </a>
      </small>
    </div>
  );
}

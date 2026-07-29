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
    </div>
  );
}

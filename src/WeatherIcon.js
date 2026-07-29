import React from "react";
import {
  WiDaySunny,
  WiNightClear,
  WiDayCloudy,
  WiNightAltCloudy,
  WiCloudy,
  WiRain,
  WiShowers,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

export default function WeatherIcon({ code }) {
  const size = 64;
  const color = "goldenrod";

  switch (code) {
    case "clear-sky-day":
      return <WiDaySunny size={size} color={color} />;

    case "clear-sky-night":
      return <WiNightClear size={size} color={color} />;

    case "few-clouds-day":
      return <WiDayCloudy size={size} color={color} />;

    case "few-clouds-night":
      return <WiNightAltCloudy size={size} color={color} />;

    case "scattered-clouds-day":
    case "scattered-clouds-night":
    case "broken-clouds-day":
    case "broken-clouds-night":
    case "overcast-clouds":
      return <WiCloudy size={size} color={color} />;

    case "rain":
      return <WiRain size={size} color={color} />;

    case "shower-rain":
      return <WiShowers size={size} color={color} />;

    case "thunderstorm":
      return <WiThunderstorm size={size} color={color} />;

    case "snow":
      return <WiSnow size={size} color={color} />;

    case "mist":
      return <WiFog size={size} color={color} />;

    default:
      return <WiCloudy size={size} color={color} />;
  }
}

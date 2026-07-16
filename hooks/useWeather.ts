"use client";

import { useEffect, useState } from "react";

export function useWeather() {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-16.4497&longitude=-39.0647&current=temperature_2m,weather_code,wind_speed_10m"
    )
      .then((r) => r.json())
      .then(setWeather);
  }, []);

  return weather;
}
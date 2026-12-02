
import { useState, useEffect } from "react";
import { fetchWeather } from "../services/weatherService";

function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function getWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchWeather(city);

        if (!ignore) {
          setWeather(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    getWeather();

    return () => {
      ignore = true;
    };
  }, [city]);

  return { weather, loading, error };
}

export default useWeather;

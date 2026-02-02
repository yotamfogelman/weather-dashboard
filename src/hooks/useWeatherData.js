import { useState, useEffect } from 'react';
import { fetchWeatherData } from '../services/weatherApi.js';
import {
  getWeatherCache,
  saveWeatherCache,
  getStaleCache
} from '../services/storageService.js';

/**
 * Custom hook for fetching and caching weather data
 * @returns {Object} { weatherData, isLoading, error }
 */
export function useWeatherData() {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadWeatherData() {
      try {
        // Check cache first
        const cachedData = getWeatherCache();

        if (cachedData) {
          // Use cached data
          if (isMounted) {
            setWeatherData(cachedData);
            setIsLoading(false);
            setError(null);
          }
          return;
        }

        // No valid cache, fetch from API
        setIsLoading(true);
        const data = await fetchWeatherData();

        if (isMounted) {
          setWeatherData(data);
          setIsLoading(false);
          setError(null);

          // Save to cache
          saveWeatherCache(data);
        }
      } catch (err) {
        console.error('Error fetching weather data:', err);

        if (isMounted) {
          // Try to use stale cache as fallback
          const staleData = getStaleCache();

          if (staleData) {
            setWeatherData(staleData);
            setError('Showing cached data. Unable to refresh: ' + err.message);
          } else {
            setError(err.message);
          }

          setIsLoading(false);
        }
      }
    }

    loadWeatherData();

    // Cleanup function
    return () => {
      isMounted = false;
    };
  }, []);

  return { weatherData, isLoading, error };
}

import {
  API_KEY,
  ENDPOINTS,
  SINGAPORE_LAT,
  SINGAPORE_LON,
  UNITS,
  REQUEST_TIMEOUT
} from '../constants/config.js';

/**
 * Fetch with error handling and timeout
 */
async function fetchWithErrorHandling(url, retries = 3) {
  let lastError;

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid API key. Please check your .env file and ensure VITE_OPENWEATHER_API_KEY is set correctly.');
        }
        if (response.status === 429) {
          throw new Error('Rate limit exceeded. Please try again later.');
        }
        if (response.status === 404) {
          throw new Error('Weather data not found for this location.');
        }
        throw new Error(`API error: ${response.status} - ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;

      // Don't retry on certain errors
      if (error.message.includes('Invalid API key') ||
          error.message.includes('Rate limit') ||
          error.message.includes('not found')) {
        throw error;
      }

      // Handle timeout
      if (error.name === 'AbortError') {
        lastError = new Error('Request timeout. Please check your connection.');
      }

      // Handle network errors
      if (error.message.includes('fetch')) {
        lastError = new Error('Network error. Please check your connection.');
      }

      // If this isn't the last attempt, wait before retrying
      if (attempt < retries - 1) {
        const delay = Math.pow(2, attempt) * 1000; // Exponential backoff: 1s, 2s, 4s
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}

/**
 * Fetch current weather for Singapore
 */
export async function fetchCurrentWeather() {
  const url = `${ENDPOINTS.CURRENT_WEATHER}?lat=${SINGAPORE_LAT}&lon=${SINGAPORE_LON}&units=${UNITS}&appid=${API_KEY}`;

  const data = await fetchWithErrorHandling(url);

  return {
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    location: data.name,
    timestamp: data.dt,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed
  };
}

/**
 * Fetch 5-day forecast and transform to 3-day daily forecast
 */
export async function fetchForecast() {
  const url = `${ENDPOINTS.FORECAST}?lat=${SINGAPORE_LAT}&lon=${SINGAPORE_LON}&units=${UNITS}&appid=${API_KEY}`;

  const data = await fetchWithErrorHandling(url);

  // Group forecast data by date
  const dailyData = {};

  data.list.forEach(item => {
    const date = new Date(item.dt * 1000).toLocaleDateString('en-CA'); // YYYY-MM-DD format

    if (!dailyData[date]) {
      dailyData[date] = {
        date,
        temps: [],
        descriptions: [],
        icons: []
      };
    }

    dailyData[date].temps.push(item.main.temp);
    dailyData[date].descriptions.push(item.weather[0].description);
    dailyData[date].icons.push(item.weather[0].icon);
  });

  // Convert to array and get next 3 days (skip today)
  const dates = Object.keys(dailyData).sort();
  const today = new Date().toLocaleDateString('en-CA');
  const futureDates = dates.filter(date => date > today).slice(0, 3);

  return futureDates.map(date => {
    const dayData = dailyData[date];
    const temps = dayData.temps;
    const tempMax = Math.round(Math.max(...temps));
    const tempMin = Math.round(Math.min(...temps));

    // Use the most common description and icon (midday data preferred)
    const middleIndex = Math.floor(dayData.descriptions.length / 2);

    return {
      date,
      tempMax,
      tempMin,
      description: dayData.descriptions[middleIndex],
      icon: dayData.icons[middleIndex]
    };
  });
}

/**
 * Fetch all weather data (current + forecast)
 */
export async function fetchWeatherData() {
  try {
    // Check if API key is configured
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      throw new Error('API key not configured. Please set VITE_OPENWEATHER_API_KEY in your .env file.');
    }

    const [current, forecast] = await Promise.all([
      fetchCurrentWeather(),
      fetchForecast()
    ]);

    return {
      current,
      forecast
    };
  } catch (error) {
    // Rethrow with context
    throw new Error(error.message || 'Failed to fetch weather data');
  }
}

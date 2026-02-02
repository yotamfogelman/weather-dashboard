// API Configuration
export const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
export const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Singapore coordinates
export const SINGAPORE_LAT = 1.29;
export const SINGAPORE_LON = 103.85;

// Cache duration in milliseconds (10 minutes)
export const CACHE_DURATION = 10 * 60 * 1000;

// Cache key for localStorage
export const CACHE_KEY = 'weather_singapore';

// API endpoints
export const ENDPOINTS = {
  CURRENT_WEATHER: `${API_BASE_URL}/weather`,
  FORECAST: `${API_BASE_URL}/forecast`
};

// Temperature units
export const UNITS = 'metric'; // metric = Celsius, imperial = Fahrenheit

// API request timeout (10 seconds)
export const REQUEST_TIMEOUT = 10000;

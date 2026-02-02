import { CACHE_KEY, CACHE_DURATION } from '../constants/config.js';

/**
 * Save weather data to localStorage with timestamp
 */
export function saveWeatherCache(data) {
  try {
    // Check if localStorage is available
    if (typeof localStorage === 'undefined') {
      console.warn('localStorage not available');
      return;
    }

    const cacheEntry = {
      data,
      timestamp: Date.now(),
      location: 'Singapore'
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheEntry));
  } catch (error) {
    // Handle QuotaExceededError or other storage errors
    console.error('Failed to save to localStorage:', error);
    // App continues to work without caching
  }
}

/**
 * Get weather data from localStorage if not expired
 */
export function getWeatherCache() {
  try {
    // Check if localStorage is available
    if (typeof localStorage === 'undefined') {
      return null;
    }

    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) {
      return null;
    }

    const cacheEntry = JSON.parse(cached);
    const age = Date.now() - cacheEntry.timestamp;
    const isExpired = age > CACHE_DURATION;

    if (isExpired) {
      // Clear expired cache
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return cacheEntry.data;
  } catch (error) {
    console.error('Failed to read from localStorage:', error);
    return null;
  }
}

/**
 * Get stale cache data (even if expired) as fallback
 */
export function getStaleCache() {
  try {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) {
      return null;
    }

    const cacheEntry = JSON.parse(cached);
    return cacheEntry.data;
  } catch (error) {
    console.error('Failed to read stale cache:', error);
    return null;
  }
}

/**
 * Clear weather cache
 */
export function clearWeatherCache() {
  try {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.removeItem(CACHE_KEY);
  } catch (error) {
    console.error('Failed to clear cache:', error);
  }
}

/**
 * Get cache age in minutes
 */
export function getCacheAge() {
  try {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) {
      return null;
    }

    const cacheEntry = JSON.parse(cached);
    const ageMs = Date.now() - cacheEntry.timestamp;
    return Math.floor(ageMs / (1000 * 60)); // Convert to minutes
  } catch (error) {
    return null;
  }
}

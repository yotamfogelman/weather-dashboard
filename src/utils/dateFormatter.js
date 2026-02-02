/**
 * Format a date string (YYYY-MM-DD) to a readable format
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Formatted date (e.g., "Mon, Feb 3")
 */
export function formatForecastDate(dateString) {
  const date = new Date(dateString + 'T00:00:00'); // Add time to avoid timezone issues

  const options = {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  };

  return date.toLocaleDateString('en-US', options);
}

/**
 * Format Unix timestamp to readable date and time
 * @param {number} timestamp - Unix timestamp in seconds
 * @returns {string} Formatted date and time
 */
export function formatTimestamp(timestamp) {
  const date = new Date(timestamp * 1000);

  const options = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };

  return date.toLocaleDateString('en-US', options);
}

/**
 * Get day name from date string
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Day name (e.g., "Monday")
 */
export function getDayName(dateString) {
  const date = new Date(dateString + 'T00:00:00');

  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

/**
 * Check if a date is today
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {boolean} True if date is today
 */
export function isToday(dateString) {
  const today = new Date().toLocaleDateString('en-CA');
  return dateString === today;
}

/**
 * Check if a date is tomorrow
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {boolean} True if date is tomorrow
 */
export function isTomorrow(dateString) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowString = tomorrow.toLocaleDateString('en-CA');
  return dateString === tomorrowString;
}

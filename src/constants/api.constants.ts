/**
 * API configuration constants
 */
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3001',
  ENDPOINTS: {
    TASKS: '/tasks',
  },
  TIMEOUT: 10000,
} as const;

/**
 * Debounce delays in milliseconds
 */
export const DEBOUNCE_DELAYS = {
  SEARCH: 300,
  INPUT: 500,
} as const;

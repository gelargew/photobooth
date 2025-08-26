/**
 * Application Configuration Constants
 * Centralized location for all API keys, URLs, and other configuration values
 */

// API Configuration
export const API_CONFIG = {
  // Base URL for the API
  // BASE_URL: 'https://photobooth-be-five.vercel.app',
  BASE_URL: 'http://localhost:3000',

  // API Endpoints
  get ENDPOINTS() {
    return {
      PHOTO_CREATE: `${this.BASE_URL}/api/photo`,
      PHOTO_DRAFT_CREATE: `${this.BASE_URL}/api/photo-draft`,
      PHOTO_DRAFT_GET: `${this.BASE_URL}/api/photo-draft`
    };
  },

  // Authentication
  API_KEY: 'ozPBrcATKdSh7CD3O2xtUYZ6HE8Wnmqi'
} as const;

// Application Settings
export const APP_CONFIG = {
  // Countdown timer duration in seconds
  COUNTDOWN_DURATION: 10,

  // Photo capture countdown in seconds
  CAPTURE_COUNTDOWN: 3,

  // Photo capture settings
  PHOTO_QUALITY: 0.8,
  PHOTO_FORMAT: 'image/jpeg'
} as const;

// UI Constants
export const UI_CONFIG = {
  // Animation durations in milliseconds
  FADE_DURATION: 300,
  SLIDE_DURATION: 500,

  // Breakpoints for responsive design
  BREAKPOINTS: {
    MOBILE: '768px',
    TABLET: '1024px',
    DESKTOP: '1200px'
  }
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  CAMERA_ACCESS_DENIED: 'Camera access was denied. Please allow camera permissions and try again.',
  PHOTO_UPLOAD_FAILED: 'Failed to upload photo. Please try again.',
  NETWORK_ERROR: 'Network error occurred. Please check your connection.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.'
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  PHOTO_UPLOADED: 'Photo uploaded successfully!',
  PHOTO_CAPTURED: 'Photo captured successfully!'
} as const;
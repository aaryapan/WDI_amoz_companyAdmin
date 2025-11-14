/**
 * Application constants
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const AUTH_TOKEN_KEY = 'amoz_admin_token';
export const REFRESH_TOKEN_KEY = 'amoz_admin_refresh_token';
export const USER_KEY = 'amoz_admin_user';

export const THEME_KEY = 'amoz_admin_theme';

export const OTP_LENGTH = 4;

export const PASSWORD_MIN_LENGTH = 8;

export const ROUTES = {
  LOGIN: '/login',
  VERIFY_OTP: '/verify-otp',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  HOME: '/',
} as const;


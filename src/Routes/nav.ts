/**
 * Navigation metadata for routing
 * Used by navigation components (Sidebar, Header, etc.)
 */

export interface NavItem {
  label: string;
  path: string;
  icon?: string;
  requiresAuth?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    requiresAuth: true,
  },
  {
    label: 'Login',
    path: '/login',
    requiresAuth: false,
  },
];

export const AUTH_NAV_ITEMS: NavItem[] = [
  {
    label: 'Login',
    path: '/login',
  },
  {
    label: 'Forgot Password',
    path: '/forgot-password',
  },
];


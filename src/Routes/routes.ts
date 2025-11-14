/**
 * Route definitions and configuration
 */

export interface RouteConfig {
  path: string;
  requiresAuth: boolean;
  title?: string;
}

export const ROUTE_CONFIG: Record<string, RouteConfig> = {
  LOGIN: {
    path: '/login',
    requiresAuth: false,
    title: 'Login',
  },
  VERIFY_OTP: {
    path: '/verify-otp',
    requiresAuth: false,
    title: 'Verify OTP',
  },
  FORGOT_PASSWORD: {
    path: '/forgot-password',
    requiresAuth: false,
    title: 'Forgot Password',
  },
  RESET_PASSWORD: {
    path: '/reset-password',
    requiresAuth: false,
    title: 'Reset Password',
  },
  DASHBOARD: {
    path: '/dashboard',
    requiresAuth: true,
    title: 'Dashboard',
  },
  CUSTOMERS: {
    path: '/customers',
    requiresAuth: true,
    title: 'Manage Customers',
  },
  SERVICES: {
    path: '/services',
    requiresAuth: true,
    title: 'Manage Service',
  },
  PRODUCTS: {
    path: '/products',
    requiresAuth: true,
    title: 'Product & Discount',
  },
  BOOKINGS: {
    path: '/bookings',
    requiresAuth: true,
    title: 'Manage Booking',
  },
  SUBADMIN: {
    path: '/subadmin',
    requiresAuth: true,
    title: 'Manage Subadmin',
  },
  FEEDBACK: {
    path: '/feedback',
    requiresAuth: true,
    title: 'Manage Feedback',
  },
  CONTACT: {
    path: '/contact',
    requiresAuth: true,
    title: 'Manage Contact Us',
  },
  COMPLAINTS: {
    path: '/complaints',
    requiresAuth: true,
    title: 'Manage Complaints',
  },
  CMS: {
    path: '/cms',
    requiresAuth: true,
    title: 'CMS',
  },
  PAYMENTS: {
    path: '/payments',
    requiresAuth: true,
    title: 'Manage Payments',
  },
  MASTER: {
    path: '/master',
    requiresAuth: true,
    title: 'Master Module',
  },
  HOME: {
    path: '/',
    requiresAuth: true,
    title: 'Home',
  },
};

// Export simplified routes object for easier usage
export const ROUTES = {
  HOME: ROUTE_CONFIG.HOME.path,
  LOGIN: ROUTE_CONFIG.LOGIN.path,
  VERIFY_OTP: ROUTE_CONFIG.VERIFY_OTP.path,
  FORGOT_PASSWORD: ROUTE_CONFIG.FORGOT_PASSWORD.path,
  RESET_PASSWORD: ROUTE_CONFIG.RESET_PASSWORD.path,
  DASHBOARD: ROUTE_CONFIG.DASHBOARD.path,
  CUSTOMERS: ROUTE_CONFIG.CUSTOMERS.path,
  SERVICES: ROUTE_CONFIG.SERVICES.path,
  PRODUCTS: ROUTE_CONFIG.PRODUCTS.path,
  BOOKINGS: ROUTE_CONFIG.BOOKINGS.path,
  SUBADMIN: ROUTE_CONFIG.SUBADMIN.path,
  FEEDBACK: ROUTE_CONFIG.FEEDBACK.path,
  CONTACT: ROUTE_CONFIG.CONTACT.path,
  COMPLAINTS: ROUTE_CONFIG.COMPLAINTS.path,
  CMS: ROUTE_CONFIG.CMS.path,
  PAYMENTS: ROUTE_CONFIG.PAYMENTS.path,
  MASTER: ROUTE_CONFIG.MASTER.path,
};


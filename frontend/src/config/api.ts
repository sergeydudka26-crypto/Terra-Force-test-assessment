export const API_CONFIG = {
  CARS: '/cars',
  DEALERS: '/dealers',
  MANUFACTURERS: '/manufacturers',
  EMPLOYEES: '/employees',
  USERS: '/users',
  SALES: '/sales',
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  STATS: {
    SALES_BY_DEALER: '/stats/sales-by-dealer',
    SALES_BY_MANUFACTURER: '/stats/sales-by-manufacturer',
    BEST_EMPLOYEE: '/stats/best-employee',
    BEST_DEALER: '/stats/best-dealer',
  },
} as const;

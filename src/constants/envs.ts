export const ENV = {
  apiUrl: import.meta.env.VITE_API_URL,
  p2pApiUrl: import.meta.env.VITE_P2P_API_URL,
  cookieSecure: import.meta.env.VITE_COOKIE_SECURE === 'true',
  origin: import.meta.env.VITE_ORIGIN_URL,
  mobileCode: import.meta.env.VITE_MOBILE_CODE,
} as const

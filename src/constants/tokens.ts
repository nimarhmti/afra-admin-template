export const COOKIE_KEYS = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
  onboarding_completed_key: 'onboarding_completed',
  locale: 'locale',
  theme: 'theme',
  role: 'role',
  date_local: 'dateLocal',
} as const

export type CookieKeyType = keyof typeof COOKIE_KEYS

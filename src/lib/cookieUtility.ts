import type { CookieKeyType } from '@/constants'
import Cookies from 'js-cookie'

export function setCookie<T = string>(
  key: CookieKeyType,
  value: T,
  options?: Cookies.CookieAttributes
) {
  Cookies.set(key, typeof value === 'string' ? value : JSON.stringify(value), {
    expires: 7, // default 7 days
    secure: true,
    sameSite: 'strict',
    ...options,
  })
}

export function getCookie<T = string>(key: CookieKeyType): T | null {
  const value = Cookies.get(key)

  if (!value) return null

  try {
    return JSON.parse(value) as T
  } catch {
    return value as T
  }
}

export function removeCookie(key: string) {
  Cookies.remove(key)
}

export function clearAllCookies() {
  const allCookies = Cookies.get()

  Object.keys(allCookies).forEach((key) => {
    Cookies.remove(key)
  })
}

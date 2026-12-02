// import { COOKIE_KEYS } from '@/shared/constants'
// import { ApiException, type ApiError } from '@/shared/types'
// import { clearAllCookies, getCookie, setCookie } from '@/shared/utils'
// import { refreshToken } from '../api/refreshToken/refreshToken.client.api'
import { redirect } from '@tanstack/react-router'
import { COOKIE_KEYS } from '@/constants'
import { ApiError, ApiException } from '@/types'
import { clearAllCookies, getCookie, setCookie } from '@/lib/cookieUtility'
import { refreshTokenAPi } from '../api/refresh-token'

let refreshPromise: Promise<string> | null = null

export const refreshAccessToken = async (
  failedAccessToken?: string
): Promise<string> => {
  // Another request is already refreshing.
  if (refreshPromise) return refreshPromise

  const currentToken = getCookie(COOKIE_KEYS.accessToken)

  // Another request already refreshed this older token.
  if (failedAccessToken && currentToken && currentToken !== failedAccessToken) {
    return currentToken
  }

  refreshPromise = (async () => {
    try {
      const refreshTokenFromCookie = getCookie(COOKIE_KEYS.refreshToken)
      const response = await refreshTokenAPi(refreshTokenFromCookie ?? '')

      if (!response.Success) {
        throw new ApiException(response.Items as unknown as ApiError)
      }

      const tokens = response.Items

      if (
        typeof tokens?.accessToken !== 'string' ||
        !tokens.accessToken ||
        typeof tokens?.refreshToken !== 'string' ||
        !tokens.refreshToken
      ) {
        throw new Error('Invalid refresh response')
      }

      setCookie(COOKIE_KEYS.accessToken, tokens.accessToken)
      setCookie(COOKIE_KEYS.refreshToken, tokens.refreshToken)

      return tokens.accessToken
    } catch (cause) {
      clearAllCookies()

      throw redirect({
        to: '/sign-in',
        search: {
          redirect: window.location.pathname + window.location.search,
        },
      })
    }
  })()

  try {
    return await refreshPromise
  } finally {
    refreshPromise = null
  }
}

import { COOKIE_KEYS } from '@/constants'
import { getCookie } from '@/lib/cookieUtility'
import { refreshAccessToken } from './refreshTokenManager'
import { getTokenExpiration } from './tokenDecoder'

const REFRESH_THRESHOLD = 60

export const getValidAccessToken = async (): Promise<string | null> => {
  const accessToken = getCookie(COOKIE_KEYS.accessToken)

  if (!accessToken) {
    return null
  }

  const expiration = getTokenExpiration(accessToken)

  // If we cannot read exp, keep the existing token.
  if (!expiration) {
    return accessToken
  }

  const now = Math.floor(Date.now() / 1000)

  const remainingTime = expiration - now

  if (remainingTime > REFRESH_THRESHOLD) {
    return accessToken
  }

  return refreshAccessToken()
}

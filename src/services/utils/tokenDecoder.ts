import { decodeJwt } from 'jose'

export const getTokenExpiration = (token: string): number | null => {
  try {
    const payload = decodeJwt(token)

    return typeof payload.exp === 'number' ? payload.exp : null
  } catch {
    return null
  }
}

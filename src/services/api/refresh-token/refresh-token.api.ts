import axios from 'axios'
import { ENV } from '@/constants'
import { ApiResponse } from '@/types'
import { AuthTokens } from './refresh-token.types'

export const refreshTokenAPi = async (
  token: string
): Promise<ApiResponse<AuthTokens>> => {
  const refreshToken = token
  const response = await axios.get<ApiResponse<AuthTokens>>(
    `${ENV.apiUrl}/auth/refresh`,
    {
      headers: {
        Authorization: refreshToken,
        'Content-Type': 'application/json',
        // origin: ENV.origin,
      },
    }
  )
  return response.data
}

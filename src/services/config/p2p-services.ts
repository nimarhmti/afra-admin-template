import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios'
import { ENV, type Locale } from '@/constants'
import {
  type ErrorResponse,
  P2PApiException,
  type SuccessResponse,
} from '@/types'
import { getHttpErrorMessage } from '@/lib/errorGetter'
import { getMessageByCode } from '../api/message'
import { refreshAccessToken } from '../utils/refreshTokenManager'
import { getValidAccessToken } from '../utils/tokenValidation'

type RetryRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}
const p2pMessageCodes: Partial<Record<string, number>> = {}

const getClientLocale = (): Locale => 'fa'

const isP2PError = (value: unknown): value is ErrorResponse => {
  if (!value || typeof value !== 'object') return false

  const data = value as Partial<ErrorResponse>

  return (
    data.success === false &&
    typeof data.error?.code === 'string' &&
    typeof data.error?.message === 'string'
  )
}

const createP2PException = async (
  error: ErrorResponse['error']
): Promise<P2PApiException> => {
  const code =
    p2pMessageCodes[error.code] ??
    (/^-?\d+$/.test(error.code) ? Number(error.code) : NaN)

  let message = error.message

  if (Number.isSafeInteger(code)) {
    try {
      const data = await getMessageByCode(code)
      if (data) {
        message =
          data?.language?.[getClientLocale()] ?? data?.title ?? error.message
      }
    } catch {
      throw new Error('problem')
    }
  }

  return new P2PApiException({
    ...error,
    message,
  })
}

export const ClientApiP2PServices: AxiosInstance = axios.create({
  baseURL: ENV.p2pApiUrl,
  withCredentials: true,
})

// Request interceptor
ClientApiP2PServices.interceptors.request.use(
  async (config: RetryRequestConfig) => {
    // The response interceptor already attached the token for a retry.
    if (config._retry) return config

    const token = await getValidAccessToken()

    if (token) {
      config.headers.set('Authorization', 'Bearer ' + token)
    }

    return config
  }
)

// Response interceptors
ClientApiP2PServices.interceptors.response.use(
  async (response) => {
    if (response.status === 204) {
      response.data = undefined
      return response
    }

    const data = response.data as
      | SuccessResponse<unknown>
      | ErrorResponse
      | null

    if (isP2PError(data)) {
      throw await createP2PException(data.error)
    }

    if (!data || data.success !== true || !('result' in data)) {
      throw new P2PApiException({
        code: 'INVALID_RESPONSE',
        message: 'Invalid response from P2P API',
      })
    }

    response.data = data.result

    return response
  },

  async (error: unknown) => {
    if (!axios.isAxiosError(error)) throw error

    const originalRequest = error.config as RetryRequestConfig | undefined

    const status = error.response?.status

    // Refresh and retry this request at most once.
    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true

      const authorization = originalRequest.headers.get('Authorization')

      const failedToken =
        typeof authorization === 'string'
          ? authorization.replace(/^Bearer\s+/i, '')
          : undefined

      const token = await refreshAccessToken(failedToken)

      originalRequest.headers.set('Authorization', 'Bearer ' + token)

      return ClientApiP2PServices(originalRequest)
    }

    // P2P may return its error envelope with a non-2xx status.
    if (isP2PError(error.response?.data)) {
      throw await createP2PException(error.response.data.error)
    }

    if (status) {
      throw new P2PApiException({
        code: String(status),
        message: getHttpErrorMessage(status, getClientLocale()),
      })
    }

    // Preserve network errors, cancellations, etc.
    throw error
  }
)

import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { COOKIE_KEYS, ENV, type Locale } from '@/constants';
import { ApiException, type ApiError, type ApiResponse } from '@/types';
import { getCookie } from '@/lib/cookieUtility';
import { getHttpErrorMessage } from '@/lib/errorGetter';
import { getMessageByCode } from '../api/message';
import { refreshAccessToken } from '../utils/refreshTokenManager';
import { getValidAccessToken } from '../utils/tokenValidation';











type RetryRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}
export const ClientApiEXchangeServices: AxiosInstance = axios.create({
  baseURL: ENV.apiUrl,
  withCredentials: true,
})

ClientApiEXchangeServices.interceptors.request.use(
  async (config: RetryRequestConfig) => {
    if (config.skipAuth || config._retry) {
      return config
    }

    const token = await getValidAccessToken()

    if (token) {
      config.headers.set('Authorization', token)
    }

    return config
  }
)
ClientApiEXchangeServices.interceptors.response.use(
  async (response) => {
    const data = response.data as ApiResponse<unknown>

    if (!data.Success) {
      const error = data.Items as ApiError

      const locale = getCookie(COOKIE_KEYS.locale)! as Locale

      const message = await getMessageByCode(error.code)

      const localizedMessage = message?.language[locale] ?? error.msg

      return Promise.reject(
        new ApiException({
          code: error.code,
          msg: localizedMessage,
        })
      )
    }

    response.data = data.Items

    return response
  },

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryRequestConfig | undefined
    const status = error.response?.status

    // ----------------------------------------
    // 401 — refresh token fallback
    // ----------------------------------------

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.skipAuth
    ) {
      originalRequest._retry = true

      const authorization = originalRequest.headers.get('Authorization')

      const failedToken =
        typeof authorization === 'string' ? authorization : undefined

      const token = await refreshAccessToken(failedToken)

      originalRequest.headers.set('Authorization', token)

      return ClientApiEXchangeServices(originalRequest)
    }
    // ----------------------------------------
    // HTTP level errors
    // ----------------------------------------

    const locale = getCookie(COOKIE_KEYS.locale) as Locale

    if (status) {
      const message = getHttpErrorMessage(status, locale)

      return Promise.reject(
        new ApiException({
          code: status,
          msg: message,
        })
      )
    }

    return Promise.reject(error)
  }
)

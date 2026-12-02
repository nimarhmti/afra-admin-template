import type { Locale } from '@/constants'
import { HTTP_ERROR_MESSAGES } from '../constants/errorMessages'
import { ApiException, type ApiError } from '../types'

// in your shared/utils or shared/helpers
export const getApiError = (error: unknown): ApiError | null => {
  if (error instanceof ApiException) {
    return {
      code: error.code,
      msg: error.msg,
    }
  }
  return null
}

export const getHttpErrorMessage = (status: number, locale: Locale): string => {
  return (
    HTTP_ERROR_MESSAGES[status]?.[locale] ??
    (locale === 'fa'
      ? 'خطایی رخ داده است. لطفاً دوباره تلاش کنید.'
      : 'Something went wrong. Please try again.')
  )
}

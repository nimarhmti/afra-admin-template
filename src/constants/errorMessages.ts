import type { Locale } from './locals'

type LocalizedMessage = Record<Locale, string>
export const HTTP_ERROR_MESSAGES: Record<number, LocalizedMessage> = {
  400: {
    en: 'Bad request.',
    fa: 'درخواست نامعتبر است.',
  },
  401: {
    en: 'Your session has expired. Please log in again.',
    fa: 'نشست شما منقضی شده است. لطفاً دوباره وارد شوید.',
  },
  403: {
    en: 'You do not have permission to perform this action.',
    fa: 'شما اجازه انجام این عملیات را ندارید.',
  },
  404: {
    en: 'The requested resource was not found.',
    fa: 'منبع موردنظر پیدا نشد.',
  },
  408: {
    en: 'The request timed out. Please try again.',
    fa: 'زمان درخواست به پایان رسید. لطفاً دوباره تلاش کنید.',
  },
  409: {
    en: 'The request could not be completed because of a conflict.',
    fa: 'درخواست به دلیل وجود یک تداخل قابل انجام نیست.',
  },
  422: {
    en: 'The provided data is invalid.',
    fa: 'اطلاعات واردشده نامعتبر است.',
  },
  429: {
    en: 'Too many requests. Please try again later.',
    fa: 'تعداد درخواست‌ها بیش از حد مجاز است. لطفاً بعداً دوباره تلاش کنید.',
  },
  500: {
    en: 'Something went wrong on the server.',
    fa: 'خطایی در سرور رخ داده است.',
  },
  502: {
    en: 'The server received an invalid response. Please try again later.',
    fa: 'سرور پاسخ نامعتبری دریافت کرده است. لطفاً بعداً دوباره تلاش کنید.',
  },
  503: {
    en: 'The service is temporarily unavailable. Please try again later.',
    fa: 'سرویس موقتاً در دسترس نیست. لطفاً بعداً دوباره تلاش کنید.',
  },
  504: {
    en: 'The server took too long to respond. Please try again later.',
    fa: 'پاسخ سرور بیش از حد طول کشید. لطفاً بعداً دوباره تلاش کنید.',
  },
} as const

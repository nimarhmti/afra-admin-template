import z from 'zod'
import { phoneRegex } from '@/regex'

export const identifier = z
  .string()
  .trim()
  .min(1, 'شماره موبایل یا ایمیل را وارد کنید')
  .refine(
    (value) => z.email().safeParse(value).success || phoneRegex.test(value),
    {
      message: 'شماره موبایل یا ایمیل معتبر نیست',
    }
  )

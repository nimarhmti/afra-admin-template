import z from 'zod'
import { phoneRegex } from '@/regex'
import { passwordSchema } from '@/schemas'
import type { ApiResponse } from '@/types'

export const signinBodySchema = z.union([
  z.strictObject({
    Mobile: z
      .string()
      .trim()
      .regex(phoneRegex, 'شماره موبایل معتبر نیست')
      .transform((value) => value.slice(-10)),
    MobileCode: z.literal('0098').default('0098'),
    Password: passwordSchema,
  }),
  z.strictObject({
    Email: z.string().trim().pipe(z.email('ایمیل معتبر نیست')),
    Password: passwordSchema,
  }),
])

export const signInResultSchema = z.union([
  z.literal('twoStep'),
  z.object({
    accessToken: z.string().min(1),
    refreshToken: z.string().min(1),
  }),
])

export type LoginInput = z.input<typeof signinBodySchema>
export type LoginBody = z.output<typeof signinBodySchema>
export type signInResults = z.infer<typeof signInResultSchema>
export type signInResponseType = ApiResponse<signInResults>

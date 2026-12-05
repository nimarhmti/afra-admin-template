import z from 'zod'
import { phoneRegex } from '@/regex'
import { passwordSchema } from '@/schemas'

// ========================================
// Shared Schemas
// ========================================

const mobileSchema = z.object({
  Mobile: z
    .string()
    .trim()
    .regex(phoneRegex, 'شماره موبایل معتبر نیست')
    .transform((value) => value.slice(-10)),
  MobileCode: z.literal('0098').default('0098'),
})

const emailSchema = z.object({
  Email: z.string().trim().pipe(z.email('ایمیل معتبر نیست')),
})

export const authTokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
})

export type AuthTokens = z.infer<typeof authTokensSchema>

// ========================================
// Sign In
// ========================================

export const signinBodySchema = z.union([
  z.strictObject({
    ...mobileSchema.shape,
    Password: passwordSchema,
  }),
  z.strictObject({
    ...emailSchema.shape,
    Password: passwordSchema,
  }),
])

export const signInResultSchema = z.union([
  z.literal('twoStep'),
  authTokensSchema,
])

export type LoginInput = z.input<typeof signinBodySchema>
export type LoginBody = z.output<typeof signinBodySchema>
export type signInResults = z.infer<typeof signInResultSchema>
export type signInResponseType = signInResults

// ========================================
// OTP Verification
// ========================================

const verificationTypeSchema = z.enum(['register', 'login'])

const otpCodeSchema = z.object({
  Code: z.string().regex(/^\d{5}$/, 'کد تأیید باید ۵ رقم باشد'),
})

const googleAuthenticatorSchema = z.object({
  googleAthenticator: z.string().regex(/^\d{6}$/, 'کد تأیید باید ۶ رقم باشد'),
})

export const verifyBodySchema = z.union([
  // Mobile + OTP
  z.strictObject({
    ...mobileSchema.shape,
    ...otpCodeSchema.shape,
    Type: verificationTypeSchema,
  }),

  // Email + OTP
  z.strictObject({
    ...emailSchema.shape,
    ...otpCodeSchema.shape,
    Type: verificationTypeSchema,
  }),

  // Mobile + Google Authenticator
  z.strictObject({
    ...mobileSchema.shape,
    ...googleAuthenticatorSchema.shape,
    Type: verificationTypeSchema,
  }),

  // Email + Google Authenticator
  z.strictObject({
    ...emailSchema.shape,
    ...googleAuthenticatorSchema.shape,
    Type: verificationTypeSchema,
  }),
])

export const verifyResultSchema = authTokensSchema

export type VerifyInput = z.input<typeof verifyBodySchema>
export type VerifyBody = z.output<typeof verifyBodySchema>
export type VerifyResult = AuthTokens
export type VerifyResponseType = VerifyResult

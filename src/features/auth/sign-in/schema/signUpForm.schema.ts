import z from 'zod'
import { passwordSchema } from '@/schemas'
import { identifier } from '../../schemas/identifier.schema'

export const signUpFormSchema = z.object({
  identifier: identifier,
  password: passwordSchema,
})

export type signUpFormValues = z.infer<typeof signUpFormSchema>

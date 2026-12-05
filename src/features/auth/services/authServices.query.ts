import { useMutation } from '@tanstack/react-query'
import type { MutationOptions } from '@/types/tanstack-query.types'
import { signInApi } from './authServices.api'
import type { LoginBody, signInResponseType } from './authServices.types'

export const useSignIn = (
  option?: MutationOptions<signInResponseType, LoginBody>
) => {
  return useMutation({
    mutationKey: ['auth', 'sign-in'],
    mutationFn: signInApi,
    retry: false,
    ...option,
  })
}

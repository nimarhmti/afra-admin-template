import { useMutation } from '@tanstack/react-query'
import { ClientApiEXchangeServices } from '@/services/config/exchange-services'
import type { MutationOptions } from '@/types/tanstack-query.types'
import type { LoginBody, signInResponseType } from './authServices.types'

const serviceName = 'user'

export const signInApi = async (
  body: LoginBody
): Promise<signInResponseType> => {
  const { data } = await ClientApiEXchangeServices.post<signInResponseType>(
    `${serviceName}/login`,
    body,
    {
      skipAuth: true,
    }
  )
  return data
}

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

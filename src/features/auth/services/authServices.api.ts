import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { ClientApiEXchangeServices } from '@/services/config/exchange-services'
import type { LoginBody, signInResponseType } from './authServices.types'

type UseSignInOptions = Omit<
  UseMutationOptions<signInResponseType, Error, LoginBody>,
  'mutationFn' | 'mutationKey'
>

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

export const useSignIn = (option?: UseSignInOptions) => {
  return useMutation({
    mutationKey: ['auth', 'sign-in'],
    mutationFn: signInApi,
    retry: false,
    ...option,
  })
}

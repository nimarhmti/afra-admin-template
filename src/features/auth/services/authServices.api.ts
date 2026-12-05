import { ClientApiEXchangeServices } from '@/services/config/exchange-services'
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

import { ClientApiEXchangeServices } from '@/services/config/exchange-services'
import { ApiResponse } from '@/types'
import { MessageItem } from './message.types'

export const getMessageByCode = async (
  code: number
): Promise<MessageItem | null> => {
  try {
    const response = await ClientApiEXchangeServices.get<
      ApiResponse<MessageItem[]>
    >('/message', {
      params: { code },
    })
    return response.data.Items?.[0] ?? null
  } catch {
    return null
  }
}

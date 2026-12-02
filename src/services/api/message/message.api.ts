import { ClientApiEXchangeServices } from '@/services/config/exchange-services'
import type { ApiResponse } from '@/types'
import type { MessageItem } from './message.types'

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

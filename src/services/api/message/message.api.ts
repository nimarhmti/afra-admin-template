import axios from 'axios'
import { ENV } from '@/constants'
import type { ApiResponse } from '@/types'
import type { MessageItem } from './message.types'

export const getMessageByCode = async (
  code: number
): Promise<MessageItem | null> => {
  try {
    const response = await axios.get<ApiResponse<MessageItem[]>>(
      `${ENV.apiUrl}message`,
      {
        params: { code },
      }
    )
    return response.data.Items?.[0] ?? null
  } catch {
    return null
  }
}

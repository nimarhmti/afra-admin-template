import type { Locale } from '@/constants'

export type MessageItem = {
  code: number
  title: string
  language: Record<Locale, string>
}

export const ROLES = {
  ADMIN: 'admin',
  COUNTER: 'counter',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

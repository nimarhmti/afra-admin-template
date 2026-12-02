import { ENV } from './envs'

export const cookieOptions = {
  path: '/',
  sameSite: 'lax',
  secure: ENV.cookieSecure,
  httpOnly: false, // Your browser API clients read these tokens.
} as const

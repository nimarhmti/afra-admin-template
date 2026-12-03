import { createFileRoute, redirect } from '@tanstack/react-router'
import { COOKIE_KEYS } from '@/constants'
import { getCookie } from '@/lib/cookieUtility'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ location }) => {
    const accessToken = getCookie(COOKIE_KEYS.accessToken)
    const refreshToken = getCookie(COOKIE_KEYS.refreshToken)
    if (!accessToken && !refreshToken) {
      throw redirect({
        to: '/sign-in',
        replace: true,
        search: {
          redirect: location.href,
        },
      })
    }
  },
  component: AuthenticatedLayout,
})

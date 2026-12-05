import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from '@tanstack/react-router'
import { COOKIE_KEYS, ENV } from '@/constants'
import { phoneRegex } from '@/regex'
import { Loader2, LogIn } from 'lucide-react'
import { toast } from 'sonner'
import { setCookie } from '@/lib/cookieUtility'
import { getApiError } from '@/lib/errorGetter'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/password-input'
import { useSignIn } from '../../services/authServices.query'
import type { LoginBody } from '../../services/authServices.types'
import {
  signUpFormSchema,
  type signUpFormValues,
} from '../schema/signUpForm.schema'

interface UserAuthFormProps extends React.HTMLAttributes<HTMLFormElement> {
  redirectTo?: string
}

export function UserAuthForm({
  className,
  redirectTo,
  ...props
}: UserAuthFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { mutateAsync } = useSignIn()
  const navigate = useNavigate()
  const form = useForm<signUpFormValues>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  })

  const onSubmit = (data: signUpFormValues) => {
    const identifier = data.identifier.trim()
    const isPhoneNumber = phoneRegex.test(identifier)
    const payLoad: LoginBody = isPhoneNumber
      ? {
          Mobile: identifier.replace(/^0/, ''),
          MobileCode: ENV.mobileCode,
          Password: data.password,
        }
      : {
          Email: identifier,
          Password: data.password,
        }

    toast.promise(mutateAsync(payLoad), {
      loading: 'در حال ورود به حساب کاربری...',
      success: (data) => {
        if (data === 'twoStep') {
          void navigate({
            to: '/otp',
            search: {
              redirectTo,
            },
            replace: true,
          })
          return 'کد تأیید برای شما ارسال شد.'
        }

        const { accessToken, refreshToken } = data
        setCookie(COOKIE_KEYS.accessToken, accessToken)
        setCookie(COOKIE_KEYS.refreshToken, refreshToken)
        setIsLoading(false)
        const targetPath = redirectTo || '/'
        void navigate({
          to: targetPath,
          replace: true,
        })
        return 'با موفقیت وارد حساب کاربری شدید.'
      },

      error: (error) => {
        setIsLoading(false)
        const ErrResults = getApiError(error)
        if (ErrResults) {
          return error.message
        }
        return 'خطایی هنگام ورود رخ داد. لطفاً دوباره تلاش کنید.'
      },
    })
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn('grid gap-3', className)}
        dir='rtl'
        {...props}
      >
        <FormField
          control={form.control}
          name='identifier'
          render={({ field }) => (
            <FormItem>
              <FormLabel>ایمیل یا شماره موبایل</FormLabel>
              <FormControl>
                <Input
                  type='text'
                  placeholder='name@example.com'
                  dir='ltr'
                  className='text-left'
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem className='relative'>
              <FormLabel>رمز عبور</FormLabel>
              <FormControl>
                <PasswordInput
                  placeholder='رمز عبور خود را وارد کنید'
                  {...field}
                />
              </FormControl>
              <FormMessage />

              <Link
                to='/forgot-password'
                className='absolute inset-e-0 -top-0.5 text-sm font-medium text-muted-foreground hover:opacity-75'
              >
                رمز عبور خود را فراموش کرده‌اید؟
              </Link>
            </FormItem>
          )}
        />

        <Button type='submit' className='mt-2' disabled={isLoading}>
          {isLoading ? <Loader2 className='animate-spin' /> : <LogIn />}
          {isLoading ? 'در حال ورود...' : 'ورود به حساب کاربری'}
        </Button>
      </form>
    </Form>
  )
}

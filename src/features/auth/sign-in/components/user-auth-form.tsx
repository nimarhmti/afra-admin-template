import { useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from '@tanstack/react-router'
import { Loader2, LogIn } from 'lucide-react'
import { toast } from 'sonner'
import { useAuthStore } from '@/stores/auth-store'
import { sleep, cn } from '@/lib/utils'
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

const formSchema = z.object({
  email: z.email({
    error: (iss) =>
      iss.input === ''
        ? 'لطفاً ایمیل خود را وارد کنید.'
        : 'لطفاً یک ایمیل معتبر وارد کنید.',
  }),
  password: z
    .string()
    .min(1, 'لطفاً رمز عبور خود را وارد کنید.')
    .min(7, 'رمز عبور باید حداقل ۷ کاراکتر باشد.'),
})

interface UserAuthFormProps extends React.HTMLAttributes<HTMLFormElement> {
  redirectTo?: string
}

export function UserAuthForm({
  className,
  redirectTo,
  ...props
}: UserAuthFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { auth } = useAuthStore()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  function onSubmit(data: z.infer<typeof formSchema>) {
    setIsLoading(true)

    toast.promise(sleep(2000), {
      loading: 'در حال ورود به حساب کاربری...',
      success: () => {
        setIsLoading(false)

        // احراز هویت آزمایشی
        const mockUser = {
          accountNo: 'ACC001',
          email: data.email,
          role: ['user'],
          exp: Date.now() + 24 * 60 * 60 * 1000,
        }

        // ذخیره اطلاعات کاربر و توکن
        auth.setUser(mockUser)
        auth.setAccessToken('mock-access-token')

        // انتقال به مسیر قبلی یا داشبورد
        const targetPath = redirectTo || '/'

        void navigate({
          to: targetPath,
          replace: true,
        })

        return 'با موفقیت وارد حساب کاربری شدید.'
      },
      error: 'خطایی هنگام ورود رخ داد. لطفاً دوباره تلاش کنید.',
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
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>ایمیل</FormLabel>
              <FormControl>
                <Input
                  type='email'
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

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/contexts/AuthContext'
import { loginErrorMessage } from '@/lib/authErrors'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import { type LoginFormValues, loginSchema } from '@/lib/schemas/auth'

export function LoginForm() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [resetSent, setResetSent] = useState(false)

  const from =
    (location.state as { from?: string } | null)?.from ?? '/dashboard'

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await signIn(values.email, values.password)
      toast.success('Signed in')
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(loginErrorMessage(err))
    }
  })

  async function onForgotPassword() {
    if (!supabase || !isSupabaseConfigured) return
    const email = form.getValues('email').trim()
    if (!email) {
      toast.error('Enter your email above first, then try reset.')
      return
    }
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      })
      if (error) throw error
      setResetSent(true)
      toast.success('Password reset email sent (check inbox).')
    } catch (err) {
      toast.error(loginErrorMessage(err))
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <FieldGroup>
        <Field data-invalid={!!form.formState.errors.email}>
          <FieldLabel htmlFor="login-email">Email</FieldLabel>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            {...form.register('email')}
          />
          <FieldError errors={[form.formState.errors.email]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.password}>
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            {...form.register('password')}
          />
          <FieldError errors={[form.formState.errors.password]} />
        </Field>
      </FieldGroup>

      <Button type="submit" disabled={form.formState.isSubmitting} className="w-full">
        {form.formState.isSubmitting ? 'Please wait…' : 'Sign in'}
      </Button>

      <button
        type="button"
        className="w-full text-center text-xs text-neutral-500 underline-offset-2 hover:text-neutral-800 hover:underline"
        onClick={() => void onForgotPassword()}
      >
        {resetSent ? 'Reset email sent' : 'Forgot password? Send reset email'}
      </button>
    </form>
  )
}
import type { AuthError } from '@supabase/supabase-js'

export function loginErrorMessage(err: unknown): string {
  const auth = err as AuthError
  const code = auth.code ?? ''
  const msg = auth.message ?? (err as Error).message ?? 'Authentication failed'

  if (code === 'email_not_confirmed' || /not confirmed/i.test(msg)) {
    return 'This email is not confirmed yet. In Supabase → Authentication → Users, open the user and confirm them (or disable “Confirm email” under Email provider).'
  }

  if (
    code === 'invalid_credentials' ||
    /invalid login credentials/i.test(msg)
  ) {
    return 'Email or password did not match. Use the exact email from Supabase, a password of at least 6 characters, and make sure the user was created with “Create new user” (not invite-only) and is confirmed.'
  }

  return msg
}
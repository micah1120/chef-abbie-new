import { Link } from 'react-router-dom'

import { LoginForm } from '@/components/forms/LoginForm'
import { isSupabaseConfigured } from '@/lib/supabase'

export function LoginPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-neutral-100 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg shadow-neutral-900/10 sm:p-10">
        <h1 className="font-serif text-2xl font-medium text-neutral-900">
          Admin sign in
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          View bookings, contact messages, and newsletter signups.{' '}
          <Link
            to="/"
            className="text-neutral-800 underline-offset-4 hover:underline"
          >
            Back to site
          </Link>
        </p>

        {!isSupabaseConfigured ? (
          <p className="mt-6 rounded-xl border border-dashed border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-500">
            Add <code className="text-neutral-800">VITE_SUPABASE_URL</code> and{' '}
            <code className="text-neutral-800">VITE_SUPABASE_ANON_KEY</code> to{' '}
            <code className="text-neutral-800">.env.local</code> to enable login.
          </p>
        ) : (
          <>
            <div className="mt-8">
              <LoginForm />
            </div>
            <details className="mt-6 text-sm text-neutral-500">
              <summary className="cursor-pointer text-neutral-600 hover:text-neutral-900">
                “Invalid login credentials” in Supabase?
              </summary>
              <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
                <li>
                  In <strong>Authentication → Users</strong>, use{' '}
                  <strong>Add user → Create new user</strong> and set a
                  password (invite-only users cannot sign in with password until
                  they finish the invite).
                </li>
                <li>
                  Open the user and ensure they are <strong>confirmed</strong>,
                  or under <strong>Email</strong> provider turn off{' '}
                  <strong>Confirm email</strong> for local dev.
                </li>
                <li>
                  Sign in at{' '}
                  <code className="text-neutral-700">http://localhost:3000/login</code>{' '}
                  when using <code className="text-neutral-700">npm run dev:api</code>{' '}
                  (same port as the API).
                </li>
              </ul>
            </details>
          </>
        )}
      </div>
    </div>
  )
}
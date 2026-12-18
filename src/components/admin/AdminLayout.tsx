import type { LucideIcon } from 'lucide-react'
import {
  CalendarDaysIcon,
  Loader2Icon,
  LogOutIcon,
  MailIcon,
  RefreshCwIcon,
  UserRoundIcon,
} from 'lucide-react'
import { useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { useAdminForms } from '@/hooks/useAdminForms'
import { cn } from '@/lib/utils'

type NavItem = {
  to: string
  label: string
  Icon: LucideIcon
  count?: number
}

const tabTitles: Record<string, string> = {
  '/dashboard/bookings': 'Bookings',
  '/dashboard/contacts': 'Contact',
  '/dashboard/signups': 'Sign ups',
}

export function AdminLayout() {
  const { signOut, user } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const documentTitle = tabTitles[pathname] ?? 'Dashboard'
  const { data, isLoading, isError, error, refetch, isFetching } =
    useAdminForms()

  useEffect(() => {
    document.title = `${documentTitle} · Dashboard · Chef Abbie`
  }, [documentTitle])

  const navItems: NavItem[] = [
    {
      to: '/dashboard/bookings',
      label: 'Bookings',
      Icon: CalendarDaysIcon,
      count: data?.bookings.length,
    },
    {
      to: '/dashboard/contacts',
      label: 'Contact',
      Icon: MailIcon,
      count: data?.contacts.length,
    },
    {
      to: '/dashboard/signups',
      label: 'Sign ups',
      Icon: UserRoundIcon,
      count: data?.signups.length,
    },
  ]

  return (
    <div className="flex min-h-svh bg-neutral-100 text-neutral-900">
      <aside className="flex w-[4.5rem] shrink-0 flex-col items-center border-r border-neutral-200/80 bg-white py-5 sm:w-20">
        <div
          className="mb-6 flex size-10 items-center justify-center rounded-full bg-neutral-900 font-serif text-sm font-medium text-white"
          title="Chef Abbie"
        >
          A
        </div>

        <nav className="flex flex-1 flex-col gap-2" aria-label="Dashboard">
          {navItems.map(({ to, label, Icon, count }) => (
            <NavLink
              key={to}
              to={to}
              title={label}
              className={({ isActive }) =>
                cn(
                  'relative flex size-11 items-center justify-center rounded-xl text-neutral-500 transition-colors',
                  isActive
                    ? 'bg-neutral-900 text-white shadow-md shadow-neutral-900/20'
                    : 'hover:bg-neutral-100 hover:text-neutral-800',
                )
              }
            >
              <Icon className="size-5" strokeWidth={1.5} aria-hidden />
              {typeof count === 'number' ? (
                <span className="sr-only">
                  {label}, {count} entries
                </span>
              ) : (
                <span className="sr-only">{label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="mt-4 size-11 rounded-xl text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          title="Sign out"
          onClick={async () => {
            await signOut()
            toast.success('Signed out')
            navigate('/login', { replace: true })
          }}
        >
          <LogOutIcon className="size-5" strokeWidth={1.5} />
          <span className="sr-only">Sign out</span>
        </Button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200/80 bg-white/80 px-5 py-4 backdrop-blur-sm sm:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-400">
              Inbox
            </p>
            <h1 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
              {documentTitle}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            {user?.email ? (
              <span className="hidden max-w-[12rem] truncate sm:inline">
                {user.email}
              </span>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-2 rounded-full"
              disabled={isFetching}
              onClick={() => {
                void refetch()
              }}
            >
              {isFetching ? (
                <Loader2Icon className="size-4 animate-spin" />
              ) : (
                <RefreshCwIcon className="size-4" />
              )}
              Refresh
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-5 py-6 sm:px-8 sm:py-8">
          {isLoading ? (
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <Loader2Icon className="size-4 animate-spin" />
              Loading submissions…
            </div>
          ) : isError ? (
            <div className="rounded-2xl bg-white p-6 shadow-lg shadow-neutral-900/10">
              <p className="text-sm text-red-600">
                {(error as Error).message || 'Could not load data.'}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => void refetch()}
              >
                Try again
              </Button>
            </div>
          ) : data ? (
            <Outlet context={data} />
          ) : null}
        </main>
      </div>
    </div>
  )
}
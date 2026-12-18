import { Link, Outlet } from 'react-router-dom'

import { siteConfig } from '@/config/site'

export function PrivateAgreementLayout() {
  return (
    <div className="min-h-svh bg-neutral-100 text-neutral-900">
      <header className="border-b border-neutral-200/80 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            to="/"
            className="font-serif text-lg font-medium text-neutral-900 hover:opacity-80"
          >
            Chef {siteConfig.name}
          </Link>
          <span className="rounded-full bg-neutral-900 px-3 py-1 text-[0.65rem] font-medium tracking-[0.14em] text-white uppercase">
            Client agreement
          </span>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
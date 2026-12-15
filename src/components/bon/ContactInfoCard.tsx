import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type ContactInfoRowProps = {
  icon: LucideIcon
  label: string
  children: ReactNode
}

export function ContactInfoRow({ icon: Icon, label, children }: ContactInfoRowProps) {
  return (
    <li className="flex items-start gap-4 px-5 py-4 sm:items-center sm:px-6 sm:py-5">
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-sky-muted/80 text-neutral-700"
        aria-hidden
      >
        <Icon className="size-4" strokeWidth={1.5} />
      </span>
      <div className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[6.5rem_1fr] sm:items-center sm:gap-6">
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-neutral-400">
          {label}
        </span>
        <div className="min-w-0 text-base font-medium leading-snug text-neutral-900">
          {children}
        </div>
      </div>
    </li>
  )
}

type ContactInfoPanelProps = {
  className?: string
  children: ReactNode
}

export function ContactInfoPanel({ className, children }: ContactInfoPanelProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-sm ring-1 ring-neutral-900/[0.04]',
        className,
      )}
    >
      <ul className="divide-y divide-neutral-200/80">{children}</ul>
    </div>
  )
}
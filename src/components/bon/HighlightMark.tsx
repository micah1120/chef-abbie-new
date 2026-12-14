import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type HighlightMarkProps = {
  children: ReactNode
  className?: string
  markClassName?: string
  variant?: 0 | 1 | 2
}

const skewByVariant = ['-skew-x-3', '-skew-x-2', '-skew-x-[4deg]'] as const

export function HighlightMark({
  children,
  className,
  markClassName,
  variant = 0,
}: HighlightMarkProps) {
  const bg = variant === 1 ? 'bg-accent-sky-soft' : 'bg-accent-sky'

  return (
    <span className={cn('relative inline-block px-0.5 py-px sm:px-1', className)}>
      <span
        className={cn(
          'pointer-events-none absolute -inset-x-1 inset-y-[0.15em] -z-10 opacity-90',
          skewByVariant[variant],
          bg,
          markClassName,
        )}
        aria-hidden
      />
      <span className="relative">{children}</span>
    </span>
  )
}
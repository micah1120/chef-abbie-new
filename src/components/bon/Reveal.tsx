import { useEffect, useRef, useState, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Explicit delay in ms (overrides stagger) */
  delayMs?: number
  /** Index for automatic stagger when scrolling lists/grids */
  staggerIndex?: number
  staggerStepMs?: number
}

export function Reveal({
  children,
  className,
  delayMs,
  staggerIndex,
  staggerStepMs = 80,
}: RevealProps) {
  const resolvedDelay =
    delayMs ??
    (staggerIndex !== undefined ? staggerIndex * staggerStepMs : 0)
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', visible && 'reveal-visible', className)}
      style={
        resolvedDelay > 0
          ? ({ '--reveal-delay': `${resolvedDelay}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  )
}
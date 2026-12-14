import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type BonButtonProps = {
  children: React.ReactNode
  to?: string
  type?: 'button' | 'submit'
  variant?: 'outline' | 'solid'
  className?: string
  onClick?: () => void
  disabled?: boolean
  form?: string
  icon?: LucideIcon
  iconPosition?: 'start' | 'end'
}

export function BonButton({
  children,
  to,
  type = 'button',
  variant = 'outline',
  className,
  onClick,
  disabled,
  form,
  icon: Icon,
  iconPosition = 'start',
}: BonButtonProps) {
  const styles = cn(
    'group/bon inline-flex items-center justify-center gap-2 rounded-full border px-8 py-2.5 text-sm font-medium tracking-wide transition-colors',
    variant === 'outline' &&
      'border-neutral-800 bg-transparent text-neutral-900 hover:bg-neutral-900 hover:text-white',
    variant === 'solid' &&
      'border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800',
    variant === 'outline' &&
      Icon &&
      'hover:[&_svg]:text-white',
    className,
    disabled && 'pointer-events-none opacity-45',
  )

  const content = (
    <>
      {Icon && iconPosition === 'start' ? (
        <Icon
          className="size-4 shrink-0 transition-transform duration-300 group-hover/bon:-translate-y-px"
          aria-hidden
        />
      ) : null}
      {children}
      {Icon && iconPosition === 'end' ? (
        <Icon
          className="size-4 shrink-0 transition-transform duration-300 group-hover/bon:translate-x-0.5"
          aria-hidden
        />
      ) : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={styles} onClick={onClick}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={styles}
      onClick={onClick}
      disabled={disabled}
      form={form}
    >
      {content}
    </button>
  )
}
import { cn } from '@/lib/utils'

/** @deprecated Variants replaced by official logo artwork; kept for logo study page labels */
export type WordmarkVariant = 'lean' | 'across' | 'stack'

type WordmarkProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: WordmarkVariant
}

const sizeClasses: Record<NonNullable<WordmarkProps['size']>, string> = {
  sm: 'h-9',
  md: 'h-10 sm:h-11',
  lg: 'h-14 sm:h-16',
}

export function Wordmark({ className, size = 'md' }: WordmarkProps) {
  return (
    <img
      src="/chef-abbie-logo.png"
      alt="Chef Abbie"
      width={617}
      height={259}
      className={cn('w-auto object-contain object-left', sizeClasses[size], className)}
    />
  )
}
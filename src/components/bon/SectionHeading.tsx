import type { LucideIcon } from 'lucide-react'

import { highlightTitleWords } from '@/lib/highlightTitle'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  title: string
  icon?: LucideIcon
  align?: 'center' | 'left'
  as?: 'h1' | 'h2' | 'h3'
  size?: 'sm' | 'md'
  className?: string
  titleClassName?: string
  /** Mark the last word(s) with the sky highlighter */
  highlight?: boolean
}

export function SectionHeading({
  title,
  icon: Icon,
  align = 'center',
  as: Tag = 'h2',
  className,
  titleClassName,
  size = 'md',
  highlight = true,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const compact = size === 'sm'

  return (
    <div className={cn(centered && 'text-center', className)}>
      {Icon ? (
        <Icon
          className={cn(
            'mb-1 text-neutral-600',
            compact ? 'size-8' : 'size-10 sm:size-11',
            centered ? 'mx-auto block' : 'block',
          )}
          strokeWidth={1.5}
          aria-hidden
        />
      ) : null}
      <Tag
        className={cn(
          'font-serif font-medium text-neutral-900',
          compact ? 'text-2xl' : 'text-3xl sm:text-4xl',
          titleClassName,
        )}
      >
        {highlight
          ? highlightTitleWords(title, title.trim().split(/\s+/).length > 3 ? 2 : 1)
          : title}
      </Tag>
    </div>
  )
}
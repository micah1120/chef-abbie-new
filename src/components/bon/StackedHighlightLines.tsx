import { HighlightMark } from '@/components/bon/HighlightMark'
import { cn } from '@/lib/utils'

type StackedHighlightLinesProps = {
  lines: readonly string[]
  className?: string
  lineClassName?: string
  stagger?: boolean
}

export function StackedHighlightLines({
  lines,
  className,
  lineClassName,
  stagger = true,
}: StackedHighlightLinesProps) {
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span
          key={line}
          className={cn(
            'block',
            stagger && index === 1 && 'pl-3.5 sm:pl-4',
            stagger && index === 2 && 'pl-7 sm:pl-9',
            lineClassName,
          )}
        >
          <HighlightMark variant={(index % 3) as 0 | 1 | 2}>{line}</HighlightMark>
        </span>
      ))}
    </span>
  )
}

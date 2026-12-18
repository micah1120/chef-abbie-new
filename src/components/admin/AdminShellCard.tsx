import { cn } from '@/lib/utils'

type AdminShellCardProps = {
  children: React.ReactNode
  className?: string
}

export function AdminShellCard({ children, className }: AdminShellCardProps) {
  return (
    <article
      className={cn(
        'rounded-2xl bg-white p-5 shadow-lg shadow-neutral-900/10 sm:p-6',
        className,
      )}
    >
      {children}
    </article>
  )
}
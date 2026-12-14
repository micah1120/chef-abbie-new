import type { LucideIcon } from 'lucide-react'

type ContactInfoLabelProps = {
  icon: LucideIcon
  children: React.ReactNode
}

export function ContactInfoLabel({ icon: Icon, children }: ContactInfoLabelProps) {
  return (
    <p className="flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-neutral-400">
      <Icon className="size-3.5 shrink-0 text-neutral-500" strokeWidth={1.5} aria-hidden />
      {children}
    </p>
  )
}
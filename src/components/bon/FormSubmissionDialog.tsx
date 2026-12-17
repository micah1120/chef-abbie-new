import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { AlertCircleIcon, CheckCircle2Icon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export type FormSubmissionVariant = 'success' | 'error'

const variantMeta: Record<
  FormSubmissionVariant,
  { icon: LucideIcon; iconWrap: string; iconColor: string }
> = {
  success: {
    icon: CheckCircle2Icon,
    iconWrap: 'bg-accent-sky-muted ring-accent-sky/45',
    iconColor: 'text-neutral-900',
  },
  error: {
    icon: AlertCircleIcon,
    iconWrap: 'bg-red-50 ring-red-200/80',
    iconColor: 'text-red-700',
  },
}

export type FormSubmissionDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  variant: FormSubmissionVariant
  title: string
  description: ReactNode
  actionLabel?: string
}

/** Centered confirmation / error modal for contact, newsletter, and booking flows. */
export function FormSubmissionDialog({
  open,
  onOpenChange,
  variant,
  title,
  description,
  actionLabel = 'Got it',
}: FormSubmissionDialogProps) {
  const meta = variantMeta[variant]
  const Icon = meta.icon

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-[min(100%,26rem)] rounded-2xl border-neutral-200/90 p-0 text-center shadow-xl shadow-neutral-900/15 ring-1 ring-neutral-900/5"
      >
        <div className="px-8 pb-9 pt-10">
          <span
            className={cn(
              'mx-auto flex size-16 items-center justify-center rounded-full ring-2 ring-inset',
              meta.iconWrap,
            )}
          >
            <Icon
              className={cn('size-8', meta.iconColor)}
              strokeWidth={1.35}
              aria-hidden
            />
          </span>
          <DialogTitle className="mt-7 text-center font-serif text-2xl tracking-tight">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-3 text-center text-base font-light leading-relaxed text-neutral-600">
            {description}
          </DialogDescription>
          <BonButton
            type="button"
            variant="solid"
            className="mt-8 w-full px-6 sm:w-auto"
            onClick={() => onOpenChange(false)}
          >
            {actionLabel}
          </BonButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export type FormSubmissionMessageProps = {
  variant: FormSubmissionVariant
  title: string
  description: ReactNode
  className?: string
}

/** Inline body for Book Chef step “Done” — matches the dialog styling. */
export function FormSubmissionMessage({
  variant,
  title,
  description,
  className,
}: FormSubmissionMessageProps) {
  const meta = variantMeta[variant]
  const Icon = meta.icon

  return (
    <div className={cn('space-y-4 px-2 py-2 text-center', className)}>
      <span
        className={cn(
          'mx-auto flex size-14 items-center justify-center rounded-full ring-2 ring-inset',
          meta.iconWrap,
        )}
      >
        <Icon
          className={cn('size-7', meta.iconColor)}
          strokeWidth={1.35}
          aria-hidden
        />
      </span>
      <p className="font-serif text-2xl text-neutral-900">{title}</p>
      <p className="text-base font-light leading-relaxed text-neutral-600">
        {description}
      </p>
    </div>
  )
}
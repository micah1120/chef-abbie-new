import { MailOpenIcon, SendIcon } from 'lucide-react'
import { useEffect } from 'react'

import { BonButton } from '@/components/bon/BonButton'
import { FormSubmissionDialog } from '@/components/bon/FormSubmissionDialog'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useNewsletterSignup } from '@/hooks/useNewsletterSignup'
import { newsletterBlurb } from '@/data/content'

const inputClassName =
  'w-full rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-800 focus:ring-2 focus:ring-accent-sky/55'

type NewsletterSignupModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NewsletterSignupModal({
  open,
  onOpenChange,
}: NewsletterSignupModalProps) {
  const signup = useNewsletterSignup(() => {
    /* keep modal open until user dismisses success dialog */
  })

  useEffect(() => {
    if (!open) signup.reset()
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps -- reset when closed

  return (
    <>
      <FormSubmissionDialog
        open={signup.feedback !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            const wasSuccess = signup.feedback?.variant === 'success'
            signup.setFeedback(null)
            if (wasSuccess) onOpenChange(false)
          }
        }}
        variant={signup.feedback?.variant ?? 'success'}
        title={signup.feedback?.title ?? ''}
        description={signup.feedback?.description ?? ''}
      />
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md rounded-2xl p-0">
          <DialogHeader className="border-b border-neutral-200/80 px-6 py-5 text-left">
            <DialogTitle className="flex items-center gap-2.5">
              <MailOpenIcon
                className="size-5 text-neutral-600"
                strokeWidth={1.5}
                aria-hidden
              />
              Join Chef&apos;s Newsletter
            </DialogTitle>
            <DialogDescription className="text-left">
              {newsletterBlurb}
            </DialogDescription>
          </DialogHeader>
          <form className="px-6 pb-8 pt-6" onSubmit={signup.handleSubmit} noValidate>
            <label className="block" htmlFor="newsletter-modal-email">
              <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                Email
              </span>
              <input
                id="newsletter-modal-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={signup.email}
                onChange={(e) => signup.setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`${inputClassName} mt-2.5`}
              />
            </label>
            <BonButton
              type="submit"
              variant="solid"
              icon={SendIcon}
              iconPosition="end"
              className="mt-6 w-full"
              disabled={signup.submitting}
            >
              {signup.submitting ? 'Joining…' : 'Subscribe'}
            </BonButton>
            <p className="mt-4 text-center text-xs font-light text-neutral-400">
              Unsubscribe anytime. We never share your email.
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
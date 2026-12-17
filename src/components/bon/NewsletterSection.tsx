import { MailOpenIcon, SendIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { FormSubmissionDialog } from '@/components/bon/FormSubmissionDialog'
import { Reveal } from '@/components/bon/Reveal'
import { SectionHeading } from '@/components/bon/SectionHeading'
import { newsletterBlurb } from '@/data/content'
import { useNewsletterSignup } from '@/hooks/useNewsletterSignup'

const inputClassName =
  'w-full rounded-full border border-neutral-200 bg-white/80 px-5 py-3 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow,background-color] placeholder:text-neutral-400 focus:border-neutral-800 focus:bg-white focus:ring-2 focus:ring-accent-sky/55'

export function NewsletterSection() {
  const { email, setEmail, submitting, feedback, setFeedback, handleSubmit } =
    useNewsletterSignup()

  return (
    <>
      <FormSubmissionDialog
        open={feedback !== null}
        onOpenChange={(open) => {
          if (!open) setFeedback(null)
        }}
        variant={feedback?.variant ?? 'success'}
        title={feedback?.title ?? ''}
        description={feedback?.description ?? ''}
      />
      <section className="border-t border-neutral-200/80 bg-accent-sky-muted/25 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-xl">
          <Reveal>
            <div className="rounded-2xl border border-neutral-200/90 bg-white p-8 shadow-sm shadow-neutral-900/5 ring-1 ring-neutral-900/5 sm:p-10">
              <SectionHeading title="Join Chefs Newsletter" icon={MailOpenIcon} />
              <p className="mx-auto mt-4 max-w-md text-center text-base font-light leading-relaxed text-neutral-500">
                {newsletterBlurb}
              </p>
              <form className="mt-8" onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label
                    className="min-w-0 flex-1 text-left"
                    htmlFor="newsletter-email"
                  >
                    <span className="sr-only">Email address</span>
                    <input
                      id="newsletter-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClassName}
                    />
                  </label>
                  <BonButton
                    type="submit"
                    variant="solid"
                    icon={SendIcon}
                    iconPosition="end"
                    className="w-full shrink-0 sm:w-auto sm:px-10"
                    disabled={submitting}
                  >
                    {submitting ? 'Joining…' : 'Subscribe'}
                  </BonButton>
                </div>
                <p className="mt-4 text-center text-xs font-light text-neutral-400">
                  Unsubscribe anytime. We never share your email.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
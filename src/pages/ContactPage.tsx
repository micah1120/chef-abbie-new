import { zodResolver } from '@hookform/resolvers/zod'
import {
  CalendarDaysIcon,
  MailIcon,
  MapPinIcon,
  MessageSquareTextIcon,
  PhoneIcon,
  SendIcon,
} from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { BonButton } from '@/components/bon/BonButton'
import {
  FormSubmissionDialog,
  type FormSubmissionVariant,
} from '@/components/bon/FormSubmissionDialog'
import { ContactInfoPanel, ContactInfoRow } from '@/components/bon/ContactInfoCard'
import { PageIntro } from '@/components/bon/PageIntro'
import { SectionHeading } from '@/components/bon/SectionHeading'
import { Reveal } from '@/components/bon/Reveal'
import { siteConfig } from '@/config/site'
import { useBookChef } from '@/contexts/BookChefContext'
import {
  contactPageSchema,
  type ContactPageValues,
} from '@/lib/schemas/contactPage'
import { ApiSubmitError, deliverContactPage } from '@/lib/submitContact'

const contactIntro =
  'Share a few details about your table — date night, small celebration, or a night off from cooking. Chef Abbie will follow up within one business day.'

const fieldClassName =
  'mt-2 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-800 focus:ring-2 focus:ring-neutral-900/10'

type FeedbackState = {
  variant: FormSubmissionVariant
  title: string
  description: string
}

export function ContactPage() {
  const { openBooking } = useBookChef()
  const phoneHref = `tel:${siteConfig.phone.replace(/\D/g, '')}`
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const form = useForm<ContactPageValues>({
    resolver: zodResolver(contactPageSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const result = await deliverContactPage(values)
      if (result.demo) {
        setFeedback({
          variant: 'success',
          title: 'Message saved (demo)',
          description:
            'Add Supabase keys and run npm run dev:api to persist submissions.',
        })
      } else {
        setFeedback({
          variant: 'success',
          title: 'Message sent',
          description: `Thanks, ${values.firstName}. Chef Abbie will follow up within one business day.`,
        })
      }
      form.reset()
    } catch (error) {
      const message =
        error instanceof ApiSubmitError
          ? error.message
          : 'Could not send message.'
      setFeedback({
        variant: 'error',
        title: 'Something went wrong',
        description: message,
      })
    }
  })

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
      <PageIntro title="Contact" description={contactIntro} />

      <section className="bg-white px-4 pb-20 pt-4 sm:px-6 sm:pb-28 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:items-start">
            <Reveal>
              <div className="lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-2xl shadow-lg shadow-neutral-900/10 ring-1 ring-neutral-900/5">
                  <img
                    src="/contact-chef-abbie.jpg"
                    alt="Chef Abbie at a private catering event in the Bay Area"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <p className="mt-5 text-center text-sm font-light text-neutral-500 lg:text-left">
                  Private chef service across the San Francisco Bay Area
                </p>
              </div>
            </Reveal>

            <div className="space-y-8">
              <Reveal delayMs={80}>
                <ContactInfoPanel>
                  <ContactInfoRow icon={PhoneIcon} label="Phone">
                    <a
                      href={phoneHref}
                      className="underline-offset-4 transition-colors hover:text-neutral-600 hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </ContactInfoRow>
                  <ContactInfoRow icon={MailIcon} label="Email">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:text-neutral-600 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </ContactInfoRow>
                  <ContactInfoRow icon={MapPinIcon} label="Service area">
                    <span className="font-normal text-neutral-800">
                      Bay Area &amp; surrounding communities
                    </span>
                  </ContactInfoRow>
                </ContactInfoPanel>
              </Reveal>

              <Reveal delayMs={140}>
                <div className="rounded-2xl bg-white p-6 shadow-lg shadow-neutral-900/10 ring-1 ring-neutral-900/5 sm:p-8">
                  <SectionHeading
                    title="Send a message"
                    icon={MessageSquareTextIcon}
                    align="left"
                    size="sm"
                    className="text-left"
                  />
                  <p className="mt-2 text-sm font-light text-neutral-500">
                    Prefer to book a date right away?{' '}
                    <button
                      type="button"
                      onClick={openBooking}
                      className="font-medium text-neutral-900 underline-offset-2 hover:underline"
                    >
                      Open the booking flow
                    </button>
                    .
                  </p>

                  <form className="mt-8 space-y-6" onSubmit={onSubmit} noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block" htmlFor="contact-first">
                        <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                          First name
                        </span>
                        <input
                          id="contact-first"
                          autoComplete="given-name"
                          className={fieldClassName}
                          {...form.register('firstName')}
                        />
                        {form.formState.errors.firstName ? (
                          <p className="mt-1 text-xs text-red-600">
                            {form.formState.errors.firstName.message}
                          </p>
                        ) : null}
                      </label>
                      <label className="block" htmlFor="contact-last">
                        <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                          Last name
                        </span>
                        <input
                          id="contact-last"
                          autoComplete="family-name"
                          className={fieldClassName}
                          {...form.register('lastName')}
                        />
                        {form.formState.errors.lastName ? (
                          <p className="mt-1 text-xs text-red-600">
                            {form.formState.errors.lastName.message}
                          </p>
                        ) : null}
                      </label>
                      <label className="block" htmlFor="contact-email">
                        <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                          Email
                        </span>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          className={fieldClassName}
                          {...form.register('email')}
                        />
                        {form.formState.errors.email ? (
                          <p className="mt-1 text-xs text-red-600">
                            {form.formState.errors.email.message}
                          </p>
                        ) : null}
                      </label>
                      <label className="block" htmlFor="contact-phone">
                        <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                          Phone
                        </span>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          className={fieldClassName}
                          {...form.register('phone')}
                        />
                      </label>
                    </div>
                    <label className="block" htmlFor="contact-message">
                      <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                        Message
                      </span>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Guest count, date, dietary notes…"
                        className={`${fieldClassName} resize-y`}
                        {...form.register('message')}
                      />
                      {form.formState.errors.message ? (
                        <p className="mt-1 text-xs text-red-600">
                          {form.formState.errors.message.message}
                        </p>
                      ) : null}
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <BonButton
                        type="submit"
                        variant="solid"
                        icon={SendIcon}
                        disabled={form.formState.isSubmitting}
                      >
                        {form.formState.isSubmitting ? 'Sending…' : 'Send message'}
                      </BonButton>
                      <BonButton
                        type="button"
                        icon={CalendarDaysIcon}
                        onClick={openBooking}
                      >
                        Book Chef
                      </BonButton>
                    </div>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
import {
  CalendarDaysIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  MessageSquareTextIcon,
  SendIcon,
} from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { ContactInfoLabel } from '@/components/bon/ContactInfoLabel'
import { PageIntro } from '@/components/bon/PageIntro'
import { SectionHeading } from '@/components/bon/SectionHeading'
import { Reveal } from '@/components/bon/Reveal'
import { siteConfig } from '@/config/site'
import { useBookChef } from '@/contexts/BookChefContext'

const contactIntro =
  'Share a few details about your table — date night, small celebration, or a night off from cooking. Chef Abbie will follow up within one business day.'

function FormField({
  label,
  id,
  className,
  type = 'text',
}: {
  label: string
  id: string
  className?: string
  type?: string
}) {
  return (
    <label className={className} htmlFor={id}>
      <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
        {label}
      </span>
      <input
        id={id}
        type={type}
        className="mt-2 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-800 focus:ring-2 focus:ring-neutral-900/10"
      />
    </label>
  )
}

export function ContactPage() {
  const { openBooking } = useBookChef()
  const phoneHref = `tel:${siteConfig.phone.replace(/\D/g, '')}`

  return (
    <>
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
                <ul className="grid gap-4 sm:grid-cols-3 sm:items-stretch">
                  <li className="flex flex-col gap-4 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm ring-1 ring-neutral-900/[0.03] sm:p-6">
                    <ContactInfoLabel icon={PhoneIcon}>Phone</ContactInfoLabel>
                    <a
                      href={phoneHref}
                      className="text-base font-medium tracking-wide text-neutral-900 underline-offset-4 transition-colors hover:text-neutral-600 hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li className="flex flex-col gap-4 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm ring-1 ring-neutral-900/[0.03] sm:p-6">
                    <ContactInfoLabel icon={MailIcon}>Email</ContactInfoLabel>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-base font-medium leading-snug text-neutral-900 underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:text-neutral-600 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="flex flex-col gap-4 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm ring-1 ring-neutral-900/[0.03] sm:col-span-3 sm:p-6 lg:col-span-1">
                    <ContactInfoLabel icon={MapPinIcon}>Service area</ContactInfoLabel>
                    <p className="text-base font-medium leading-relaxed text-balance text-neutral-900">
                      Bay Area &amp; surrounding communities
                    </p>
                  </li>
                </ul>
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

                  <form
                    className="mt-8 space-y-6"
                    onSubmit={(e) => {
                      e.preventDefault()
                    }}
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField id="contact-first" label="First name" />
                      <FormField id="contact-last" label="Last name" />
                      <FormField
                        id="contact-email"
                        label="Email"
                        type="email"
                      />
                      <FormField
                        id="contact-phone"
                        label="Phone"
                        type="tel"
                      />
                    </div>
                    <label className="block" htmlFor="contact-message">
                      <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                        Message
                      </span>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Guest count, date, dietary notes…"
                        className="mt-2 w-full resize-y rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-[border-color,box-shadow] placeholder:text-neutral-400 focus:border-neutral-800 focus:ring-2 focus:ring-neutral-900/10"
                      />
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <BonButton type="submit" variant="solid" icon={SendIcon}>
                        Send message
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
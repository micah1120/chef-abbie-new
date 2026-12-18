import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircleIcon,
  CreditCardIcon,
  DownloadIcon,
  LockIcon,
  PenLineIcon,
  PrinterIcon,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'

import { SignaturePad } from '@/components/agreement/SignaturePad'
import { BonButton } from '@/components/bon/BonButton'
import { Input } from '@/components/ui/input'
import {
  agreementPartyTiers,
  agreementTerms,
  cancellationTiers,
  formatUsd,
  quoteForParty,
  type AgreementPartyTier,
} from '@/data/serviceAgreement'
import { formatAdminDate } from '@/lib/adminFormat'
import { downloadPdfBase64, printPdfBase64 } from '@/lib/pdfDownload'
import { submitSignedAgreement } from '@/lib/submitSignedAgreement'
import {
  loadAgreementSignature,
  saveAgreementSignature,
} from '@/lib/agreementSignatureStorage'
import {
  buildAgreementPath,
  parseAgreementSearchParams,
} from '@/lib/serviceAgreementParams'
import { cn } from '@/lib/utils'

function signatureSchemaForTier(tier: AgreementPartyTier) {
  const { guestMin, guestMax } = agreementPartyTiers[tier]
  return z.object({
    signerName: z.string().trim().min(2, 'Enter your full legal name'),
    signerEmail: z.string().trim().email('Enter a valid email'),
    guestCount: z
      .number()
      .int()
      .min(guestMin, `Minimum ${guestMin} guests`)
      .max(guestMax, `Maximum ${guestMax} guests for this tier`),
    eventDate: z.string().optional(),
    agreeTerms: z.boolean().refine((v) => v === true, {
      message: 'You must agree to the terms to continue',
    }),
    discloseAllergies: z.boolean().refine((v) => v === true, {
      message: 'Please confirm allergy disclosure',
    }),
  })
}

type SignatureFormValues = z.infer<ReturnType<typeof signatureSchemaForTier>>

function AgreementSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-lg font-medium text-neutral-900">{title}</h2>
      <div className="space-y-3 text-sm font-light leading-relaxed text-neutral-600">
        {children}
      </div>
    </section>
  )
}

function TierPicker() {
  const tiers = Object.values(agreementPartyTiers)
  return (
    <main className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <div className="rounded-2xl bg-white p-8 shadow-lg shadow-neutral-900/10">
        <div className="flex items-center gap-2 text-neutral-500">
          <LockIcon className="size-4" aria-hidden />
          <p className="text-xs tracking-[0.12em] uppercase">Private link</p>
        </div>
        <h1 className="mt-3 font-serif text-2xl font-medium text-neutral-900">
          Service agreement
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          This page is not listed on the public site. Open the link Chef Abbie
          sent you, or choose a party size below for preview.
        </p>
        <ul className="mt-8 space-y-3">
          {tiers.map((tier) => (
            <li key={tier.id}>
              <a
                href={buildAgreementPath({
                  tier: tier.id,
                  guests: tier.defaultGuests,
                })}
                className="block rounded-xl bg-white px-4 py-3 shadow-md shadow-neutral-900/5 transition-shadow hover:shadow-lg hover:shadow-neutral-900/10"
              >
                <span className="font-medium text-neutral-900">{tier.label}</span>
                <span className="mt-0.5 block text-sm text-neutral-500">
                  {tier.guestRangeLabel} · from{' '}
                  {formatUsd(tier.perGuestServiceUsd)} / guest service
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

function ServiceAgreementContent({
  tier,
  initialGuests,
  initialName,
  initialEmail,
  initialEventDate,
}: {
  tier: AgreementPartyTier
  initialGuests: number
  initialName: string
  initialEmail: string
  initialEventDate: string
}) {
  const config = agreementPartyTiers[tier]
  const schema = useMemo(() => signatureSchemaForTier(tier), [tier])
  const [storedSignature, setStoredSignature] = useState(() =>
    loadAgreementSignature(tier),
  )
  const signed = Boolean(storedSignature)
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null)
  const [signatureError, setSignatureError] = useState<string | null>(null)
  const [isSubmittingSign, setIsSubmittingSign] = useState(false)

  const form = useForm<SignatureFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      signerName: initialName,
      signerEmail: initialEmail,
      guestCount: initialGuests,
      eventDate: initialEventDate,
      agreeTerms: false,
      discloseAllergies: false,
    },
  })

  const guestCount = form.watch('guestCount')
  const quote = useMemo(
    () => quoteForParty(tier, guestCount || initialGuests),
    [tier, guestCount, initialGuests],
  )

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => {
      document.head.removeChild(meta)
    }
  }, [])

  const onSign = form.handleSubmit(async (values) => {
    if (!signatureDataUrl) {
      setSignatureError('Draw your signature in the box above.')
      toast.error('Please add your signature scribble.')
      return
    }
    setSignatureError(null)
    const guests = quote.guests
    const signedAt = new Date().toISOString()

    setIsSubmittingSign(true)
    try {
      const result = await submitSignedAgreement({
        tier,
        guest_count: guests,
        signer_name: values.signerName,
        signer_email: values.signerEmail,
        event_date: values.eventDate || undefined,
        service_subtotal_usd: quote.serviceSubtotal,
        deposit_usd: quote.depositUsd,
        signature_data_url: signatureDataUrl,
        signed_at: signedAt,
      })

      const record = {
        signedAt,
        signerName: values.signerName,
        signerEmail: values.signerEmail,
        tier,
        guestCount: guests,
        eventDate: values.eventDate ?? '',
        depositUsd: quote.depositUsd,
        signatureDataUrl,
        agreementId: result.id,
        pdfBase64: result.pdfBase64,
      }
      saveAgreementSignature(record)
      setStoredSignature(record)
      downloadPdfBase64(
        result.pdfBase64,
        `chef-abbie-service-agreement-${values.signerName.replace(/\s+/g, '-').toLowerCase()}.pdf`,
      )

      if (result.email.staged) {
        toast.success('Agreement saved — PDF downloaded', {
          description:
            result.email.message ||
            'Email copies will send automatically once Resend is connected.',
        })
      } else if (result.email.clientSent && result.email.chefSent) {
        toast.success('Signed — PDF downloaded and emailed to you and Chef Abbie')
      } else {
        toast.success('Agreement signed — PDF downloaded')
      }
    } catch (err) {
      toast.error((err as Error).message || 'Could not finalize agreement')
    } finally {
      setIsSubmittingSign(false)
    }
  })

  const paymentQuote = storedSignature
    ? quoteForParty(tier, storedSignature.guestCount)
    : null
  const depositDue = paymentQuote?.depositUsd ?? quote.depositUsd

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 pb-20 sm:px-6 sm:py-12">
      <div className="rounded-2xl bg-white p-6 shadow-lg shadow-neutral-900/10 sm:p-10">
        <p className="text-xs font-medium tracking-[0.14em] text-neutral-400 uppercase">
          Private chef service agreement
        </p>
        <h1 className="mt-2 font-serif text-2xl font-medium text-neutral-900 sm:text-3xl">
          {config.label} · {quote.guests} guests
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Prepared for{' '}
          {initialName ? (
            <strong className="font-medium text-neutral-800">
              {initialName}
            </strong>
          ) : (
            'the client named below'
          )}
          {initialEventDate ? (
            <>
              {' '}
              · event date <strong>{initialEventDate}</strong>
            </>
          ) : null}
        </p>

        <dl className="mt-8 grid gap-4 rounded-xl bg-neutral-50 p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-neutral-400">Chef service (per guest)</dt>
            <dd className="font-medium text-neutral-900">
              {formatUsd(config.perGuestServiceUsd)} × {quote.guests} ={' '}
              {formatUsd(quote.serviceSubtotal)}
            </dd>
          </div>
          <div>
            <dt className="text-neutral-400">Grocery estimate (at cost)</dt>
            <dd className="text-neutral-800">
              ~{formatUsd(quote.groceriesEstimate)} — actual receipts; premium
              items quoted before purchase.
            </dd>
          </div>
          <div>
            <dt className="text-neutral-400">
              Deposit ({agreementTerms.depositPercent}% of service fee)
            </dt>
            <dd className="font-medium text-neutral-900">
              {formatUsd(quote.depositUsd)} due to secure your date
            </dd>
          </div>
          <div>
            <dt className="text-neutral-400">Balance</dt>
            <dd className="text-neutral-800">
              {formatUsd(quote.balanceUsd)} — {agreementTerms.balanceDueNote}
            </dd>
          </div>
        </dl>

        <div className="mt-10 space-y-8 border-t border-neutral-100 pt-8">
          <AgreementSection title="1. Parties & service">
            <p>
              This agreement is between <strong>{agreementTerms.chefBusinessName}</strong>{' '}
              (“Chef”) and the signing client (“Client”) for private chef services
              in the <strong>{agreementTerms.serviceArea}</strong>.
            </p>
            <p>{config.serviceSummary}</p>
            <p className="text-neutral-500">{config.menuNote}</p>
          </AgreementSection>

          <AgreementSection title="2. Guest count & menu">
            <p>
              The booking tier is <strong>{config.label}</strong> (
              {config.guestRangeLabel}). Final seated guest count must be
              confirmed at least {agreementTerms.finalGuestCountDays} days before
              the event. Additional guests beyond the confirmed count are billed
              at the same per-guest service rate if Chef can accommodate them;
              reductions after the market shop may not reduce grocery charges.
            </p>
            <p>
              Menus are customized after deposit. Written menu approval is
              required before specialty sourcing. Quotes are valid for{' '}
              {agreementTerms.quoteValidityDays} days from this agreement date.
            </p>
          </AgreementSection>

          <AgreementSection title="3. Fees, groceries & payment">
            <p>
              <strong>Service fee</strong> is calculated per seated guest as shown
              above. <strong>Groceries</strong> are billed at cost with receipts;
              the estimate helps planning and is not a cap unless stated in
              writing.
            </p>
            <p>
              A <strong>{agreementTerms.depositPercent}% deposit</strong> on the
              service fee confirms the date and triggers menu development and
              scheduling. {agreementTerms.balanceDueNote} Gratuities are
              appreciated but never required.
            </p>
          </AgreementSection>

          <AgreementSection title="4. Client responsibilities">
            <ul className="list-inside list-disc space-y-2">
              <li>
                Working kitchen: clean surfaces, running water, heat, refrigeration,
                and basic cookware; disclose limitations before the event.
              </li>
              <li>
                Safe access at the agreed arrival time, including parking and entry
                instructions.
              </li>
              <li>
                Permission from the property owner or venue if required.
              </li>
              <li>
                A reachable contact on the day of service.
              </li>
            </ul>
          </AgreementSection>

          <AgreementSection title="5. Dietary needs & allergies">
            <p>
              Client will disclose all allergies, intolerances, and dietary
              requirements for every guest in writing before the menu is locked.
              Chef exercises reasonable care but cannot guarantee an allergen-free
              environment in residential kitchens. Undisclosed conditions are the
              Client&apos;s responsibility.
            </p>
          </AgreementSection>

          <AgreementSection title="6. Cancellation & rescheduling">
            <ul className="space-y-3">
              {cancellationTiers.map((row) => (
                <li key={row.window} className="rounded-lg bg-neutral-50 px-3 py-2 shadow-sm shadow-neutral-900/5">
                  <p className="font-medium text-neutral-800">{row.window}</p>
                  <p className="mt-1 text-neutral-600">{row.client}</p>
                </li>
              ))}
            </ul>
            <p>
              One date change is allowed with at least 14 days&apos; written notice,
              subject to availability. If Chef must cancel due to illness or
              emergency, Client receives a full refund of amounts paid or, with
              Client consent, a qualified substitute chef.
            </p>
          </AgreementSection>

          <AgreementSection title="7. Liability & force majeure">
            <p>
              Chef carries appropriate liability insurance and safe food-handling
              training. Chef&apos;s total liability for any event is limited to
              service fees paid for that event, except where law does not permit
              limitation. Neither party is liable for delay caused by events
              beyond reasonable control (severe weather, utility failure, etc.);
              Chef will work in good faith to reschedule.
            </p>
            <p>
              This agreement is governed by the laws of the{' '}
              {agreementTerms.governingLaw}. Questions:{' '}
              <a
                href={`mailto:${agreementTerms.chefEmail}`}
                className="text-neutral-800 underline-offset-2 hover:underline"
              >
                {agreementTerms.chefEmail}
              </a>
              .
            </p>
          </AgreementSection>
        </div>
      </div>

      {!signed ? (
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg shadow-neutral-900/10 sm:p-8">
          <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-neutral-900">
            <PenLineIcon className="size-5" aria-hidden />
            Sign to accept
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Electronic signature below constitutes acceptance of this agreement.
          </p>

          <form onSubmit={onSign} className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-neutral-500">Full legal name</span>
                <Input className="mt-1.5" {...form.register('signerName')} />
                {form.formState.errors.signerName ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {form.formState.errors.signerName.message}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm">
                <span className="text-neutral-500">Email</span>
                <Input
                  type="email"
                  className="mt-1.5"
                  {...form.register('signerEmail')}
                />
                {form.formState.errors.signerEmail ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {form.formState.errors.signerEmail.message}
                  </span>
                ) : null}
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-neutral-500">Confirmed guest count</span>
                <Input
                  type="number"
                  min={config.guestMin}
                  max={config.guestMax}
                  className="mt-1.5"
                  {...form.register('guestCount', { valueAsNumber: true })}
                />
                <span className="mt-1 block text-xs text-neutral-400">
                  {config.guestRangeLabel}
                </span>
              </label>
              <label className="block text-sm">
                <span className="text-neutral-500">Event date (optional)</span>
                <Input type="date" className="mt-1.5" {...form.register('eventDate')} />
              </label>
            </div>

            <label className="flex cursor-pointer gap-3 text-sm text-neutral-600">
              <input
                type="checkbox"
                className="mt-1 size-4 rounded border-neutral-300"
                {...form.register('discloseAllergies')}
              />
              <span>
                I will provide all guest allergies and dietary restrictions in
                writing before the menu is finalized.
              </span>
            </label>
            {form.formState.errors.discloseAllergies ? (
              <p className="text-xs text-red-600">
                {form.formState.errors.discloseAllergies.message}
              </p>
            ) : null}

            <label className="flex cursor-pointer gap-3 text-sm text-neutral-600">
              <input
                type="checkbox"
                className="mt-1 size-4 rounded border-neutral-300"
                {...form.register('agreeTerms')}
              />
              <span>
                I have read this agreement and agree to the service fee, deposit,
                cancellation terms, and client responsibilities above.
              </span>
            </label>
            {form.formState.errors.agreeTerms ? (
              <p className="text-xs text-red-600">
                {form.formState.errors.agreeTerms.message}
              </p>
            ) : null}

            <SignaturePad
              onChange={(dataUrl) => {
                setSignatureDataUrl(dataUrl)
                if (dataUrl) setSignatureError(null)
              }}
            />
            {signatureError ? (
              <p className="text-xs text-red-600">{signatureError}</p>
            ) : null}

            <BonButton
              type="submit"
              variant="solid"
              disabled={form.formState.isSubmitting || isSubmittingSign}
              className="w-full sm:w-auto"
            >
              {isSubmittingSign ? 'Saving…' : 'Sign agreement'}
            </BonButton>
          </form>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg shadow-neutral-900/10 sm:p-8">
          <p className="text-sm font-medium text-emerald-700">
            Agreement signed — thank you.
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            Deposit due: {formatUsd(depositDue)} ({paymentQuote?.guests ?? quote.guests}{' '}
            guests)
          </p>

          {storedSignature?.pdfBase64 ? (
            <p className="mt-4 flex flex-wrap gap-2">
              <BonButton
                type="button"
                variant="outline"
                icon={DownloadIcon}
                className="text-sm"
                onClick={() =>
                  downloadPdfBase64(
                    storedSignature.pdfBase64!,
                    `chef-abbie-service-agreement.pdf`,
                  )
                }
              >
                Download PDF
              </BonButton>
              <BonButton
                type="button"
                variant="outline"
                icon={PrinterIcon}
                className="text-sm"
                onClick={() => printPdfBase64(storedSignature.pdfBase64!)}
              >
                Print
              </BonButton>
            </p>
          ) : null}

          {storedSignature ? (
            <div className="mt-6 rounded-xl bg-neutral-50 p-4 shadow-inner">
              <p className="text-[0.65rem] font-medium tracking-[0.14em] text-neutral-400 uppercase">
                Signed by {storedSignature.signerName}
              </p>
              {storedSignature.signatureDataUrl ? (
                <img
                  src={storedSignature.signatureDataUrl}
                  alt={`Signature of ${storedSignature.signerName}`}
                  className="mt-2 max-h-28 w-full max-w-md object-contain object-left"
                />
              ) : null}
              <p className="mt-2 text-xs text-neutral-400">
                {formatAdminDate(storedSignature.signedAt)}
              </p>
            </div>
          ) : null}

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <BonButton
              type="button"
              variant="solid"
              icon={CreditCardIcon}
              className={cn('opacity-90')}
              onClick={() => {
                toast.message('Payments coming soon', {
                  description:
                    'Chef Abbie will connect a secure card or bank link here. Your date is held once deposit is received.',
                })
              }}
            >
              Pay deposit — {formatUsd(depositDue)}
            </BonButton>
            <p className="flex items-start gap-2 text-xs text-neutral-500">
              <AlertCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
              Online payment will be wired up next (Stripe, Square, or bank
              transfer). Until then, Chef will send a manual payment link.
            </p>
          </div>
        </div>
      )}

      <p className="mt-8 text-center text-xs text-neutral-400">
        Not legal advice · template for Chef Abbie client bookings · keep this
        URL private
      </p>
    </main>
  )
}

export function ServiceAgreementPage() {
  const [searchParams] = useSearchParams()
  const parsed = parseAgreementSearchParams(searchParams.toString())

  if (!parsed) {
    return <TierPicker />
  }

  return (
    <ServiceAgreementContent
      tier={parsed.tier}
      initialGuests={parsed.guests}
      initialName={parsed.clientName}
      initialEmail={parsed.email}
      initialEventDate={parsed.eventDate}
    />
  )
}
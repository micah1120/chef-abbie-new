import type { LucideIcon } from 'lucide-react'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircle2Icon,
  ClockIcon,
  HeartIcon,
  MailIcon,
  NotebookPenIcon,
  PhoneIcon,
  SendIcon,
  UserIcon,
  UsersIcon,
  UtensilsCrossedIcon,
} from 'lucide-react'
import { useEffect, useState } from 'react'

import { BonButton } from '@/components/bon/BonButton'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

const partyOptions = [
  {
    id: 'couple',
    label: 'Couple',
    detail: '2 guests',
    icon: HeartIcon,
  },
  {
    id: 'intimate',
    label: 'Intimate dinner',
    detail: '3–4 guests',
    icon: UtensilsCrossedIcon,
  },
  {
    id: 'small',
    label: 'Small gathering',
    detail: '5–8 guests',
    icon: UsersIcon,
  },
] as const

type PartyId = (typeof partyOptions)[number]['id']

type FormState = {
  partySize: PartyId | ''
  date: string
  time: string
  firstName: string
  lastName: string
  email: string
  phone: string
  notes: string
}

const initialForm: FormState = {
  partySize: '',
  date: '',
  time: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: '',
}

const steps = ['Party', 'When', 'Details', 'Done'] as const

type BookChefModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const bookingInputClassName =
  'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-sm text-neutral-900 shadow-sm shadow-neutral-900/[0.03] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-neutral-400 focus:border-neutral-800 focus:ring-2 focus:ring-neutral-900/10'

function Field({
  label,
  icon: Icon,
  className,
  type = 'text',
  value,
  onChange,
  required,
}: {
  label: string
  icon?: LucideIcon
  className?: string
  type?: string
  value: string
  onChange: (v: string) => void
  required?: boolean
}) {
  const isPicker = type === 'date' || type === 'time'

  return (
    <label className={cn('block', className)}>
      <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
        {label}
      </span>
      {Icon ? (
        <div className="relative mt-2.5">
          <Icon
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-400"
            strokeWidth={1.5}
            aria-hidden
          />
          <input
            type={type}
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={cn(
              bookingInputClassName,
              'pl-11',
              isPicker && 'booking-datetime-input cursor-pointer py-3.5',
            )}
          />
        </div>
      ) : (
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(bookingInputClassName, 'mt-2.5')}
        />
      )}
    </label>
  )
}

export function BookChefModal({ open, onOpenChange }: BookChefModalProps) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(initialForm)

  useEffect(() => {
    if (!open) {
      const t = window.setTimeout(() => {
        setStep(0)
        setForm(initialForm)
      }, 200)
      return () => window.clearTimeout(t)
    }
    return undefined
  }, [open])

  const partyLabel =
    partyOptions.find((p) => p.id === form.partySize)?.label ?? ''

  function patch<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function nextStep() {
    setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 0))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    nextStep()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(92vh,680px)]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2.5">
            <UtensilsCrossedIcon
              className="size-5 shrink-0 text-neutral-600"
              strokeWidth={1.5}
              aria-hidden
            />
            Book Chef Abbie
          </DialogTitle>
          <DialogDescription>
            Private in-home dining for two or a small group.
          </DialogDescription>
          <ol className="mt-5 flex gap-2" aria-label="Booking progress">
            {steps.map((name, i) => (
              <li
                key={name}
                className={cn(
                  'h-1 flex-1 rounded-full bg-neutral-200 transition-colors',
                  i <= step && 'bg-neutral-800',
                )}
                aria-hidden
              />
            ))}
          </ol>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-neutral-400">
            Step {Math.min(step + 1, steps.length)} of {steps.length}
          </p>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 0 ? (
            <div className="space-y-4">
              <p className="text-base font-light text-neutral-600">
                Who is this experience for?
              </p>
              <div className="grid gap-3">
                {partyOptions.map((option) => {
                  const OptionIcon = option.icon
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => patch('partySize', option.id)}
                      className={cn(
                        'flex gap-4 border px-4 py-4 text-left transition-colors',
                        form.partySize === option.id
                          ? 'border-neutral-900 bg-white'
                          : 'border-neutral-200 bg-white/60 hover:border-neutral-400',
                      )}
                    >
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors',
                          form.partySize === option.id
                            ? 'border-neutral-900 bg-neutral-900 text-white'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-600',
                        )}
                      >
                        <OptionIcon className="size-4" strokeWidth={1.5} aria-hidden />
                      </span>
                      <span>
                        <p className="font-serif text-lg text-neutral-900">
                          {option.label}
                        </p>
                        <p className="mt-1 text-xs text-neutral-500">
                          {option.detail}
                        </p>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <form
              id="book-chef-when"
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault()
                nextStep()
              }}
            >
              <p className="text-base font-light text-neutral-600">
                Preferred date and start time.
              </p>
              <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/60 p-5 shadow-sm shadow-neutral-900/[0.04] sm:p-6">
                <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <Field
                  label="Date"
                  icon={CalendarIcon}
                  type="date"
                  required
                  value={form.date}
                  onChange={(v) => patch('date', v)}
                />
                <Field
                  label="Time"
                  icon={ClockIcon}
                  type="time"
                  required
                  value={form.time}
                  onChange={(v) => patch('time', v)}
                />
                </div>
              </div>
            </form>
          ) : null}

          {step === 2 ? (
            <form
              id="book-chef-details"
              className="space-y-8"
              onSubmit={handleSubmit}
            >
              <p className="text-base font-light text-neutral-600">
                How can we reach you?
              </p>
              <div className="grid gap-8 sm:grid-cols-2">
                <Field
                  label="First name"
                  icon={UserIcon}
                  required
                  value={form.firstName}
                  onChange={(v) => patch('firstName', v)}
                />
                <Field
                  label="Last name"
                  icon={UserIcon}
                  required
                  value={form.lastName}
                  onChange={(v) => patch('lastName', v)}
                />
                <Field
                  label="Email"
                  icon={MailIcon}
                  type="email"
                  required
                  value={form.email}
                  onChange={(v) => patch('email', v)}
                />
                <Field
                  label="Phone"
                  icon={PhoneIcon}
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(v) => patch('phone', v)}
                />
              </div>
              <label className="block">
                <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
                  Notes (allergies, occasion, etc.)
                </span>
                <div className="relative mt-2.5">
                  <NotebookPenIcon
                    className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-neutral-400"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => patch('notes', e.target.value)}
                    placeholder="Tell us about the occasion, allergies, or favorites…"
                    className={cn(
                      bookingInputClassName,
                      'resize-none py-3 pl-11',
                    )}
                  />
                </div>
              </label>
            </form>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4 text-center">
              <CheckCircle2Icon
                className="mx-auto size-12 text-neutral-800"
                strokeWidth={1.25}
                aria-hidden
              />
              <p className="font-serif text-2xl text-neutral-900">Thank you</p>
              <p className="text-base font-light leading-relaxed text-neutral-600">
                Your request for {partyLabel.toLowerCase()} on{' '}
                {form.date || 'your chosen date'} at {form.time || 'your time'}{' '}
                is saved locally for now. We will connect this to booking soon.
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-neutral-200/80 px-6 py-4">
          {step > 0 && step < 3 ? (
            <BonButton
              type="button"
              icon={ArrowLeftIcon}
              onClick={prevStep}
              className="px-5 py-2"
            >
              Back
            </BonButton>
          ) : (
            <span />
          )}

          {step === 0 ? (
            <BonButton
              type="button"
              variant="solid"
              icon={ArrowRightIcon}
              iconPosition="end"
              className="ml-auto px-6 py-2"
              onClick={nextStep}
              disabled={!form.partySize}
            >
              Continue
            </BonButton>
          ) : null}

          {step === 1 ? (
            <BonButton
              type="submit"
              form="book-chef-when"
              variant="solid"
              icon={ArrowRightIcon}
              iconPosition="end"
              className="ml-auto px-6 py-2"
              disabled={!form.date || !form.time}
            >
              Continue
            </BonButton>
          ) : null}

          {step === 2 ? (
            <BonButton
              type="submit"
              form="book-chef-details"
              variant="solid"
              icon={SendIcon}
              iconPosition="end"
              className="ml-auto px-6 py-2"
            >
              Submit request
            </BonButton>
          ) : null}

          {step === 3 ? (
            <BonButton
              type="button"
              variant="solid"
              icon={CheckCircle2Icon}
              className="ml-auto px-6 py-2"
              onClick={() => onOpenChange(false)}
            >
              Close
            </BonButton>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  )
}
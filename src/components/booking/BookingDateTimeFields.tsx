import { CalendarIcon, ClockIcon } from 'lucide-react'
import { useId, useRef } from 'react'

import { cn } from '@/lib/utils'

const dinnerTimes = [
  { value: '17:00', label: '5:00 PM' },
  { value: '17:30', label: '5:30 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '18:30', label: '6:30 PM' },
  { value: '19:00', label: '7:00 PM' },
  { value: '19:30', label: '7:30 PM' },
  { value: '20:00', label: '8:00 PM' },
] as const

function minBookableDate(): string {
  const d = new Date()
  return d.toISOString().slice(0, 10)
}

function formatDisplayDate(iso: string): string | null {
  if (!iso) return null
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${iso}T12:00:00`))
}

function formatDisplayTime(hhmm: string): string | null {
  if (!hhmm) return null
  const [h, m] = hhmm.split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return null
  const d = new Date()
  d.setHours(h, m, 0, 0)
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(d)
}

type BookingDateTimeFieldsProps = {
  date: string
  time: string
  onDateChange: (value: string) => void
  onTimeChange: (value: string) => void
}

export function BookingDateTimeFields({
  date,
  time,
  onDateChange,
  onTimeChange,
}: BookingDateTimeFieldsProps) {
  const dateId = useId()
  const timeId = useId()
  const dateRef = useRef<HTMLInputElement>(null)
  const timeRef = useRef<HTMLInputElement>(null)

  const dateLabel = formatDisplayDate(date)
  const timeLabel = formatDisplayTime(time)
  const hasSelection = Boolean(dateLabel && timeLabel)

  function openPicker(ref: React.RefObject<HTMLInputElement | null>) {
    const el = ref.current
    if (!el) return
    el.focus()
    if (typeof el.showPicker === 'function') {
      try {
        el.showPicker()
      } catch {
        el.click()
      }
    } else {
      el.click()
    }
  }

  return (
    <div className="space-y-6">
      <div
        className={cn(
          'rounded-2xl border px-5 py-5 text-center transition-colors sm:px-6',
          hasSelection
            ? 'border-accent-sky/50 bg-accent-sky-muted/40'
            : 'border-neutral-200/90 bg-neutral-50/70',
        )}
      >
        <p className="text-xs font-medium tracking-[0.14em] text-neutral-500 uppercase">
          Your reservation
        </p>
        {hasSelection ? (
          <p className="mt-3 font-serif text-xl leading-snug text-neutral-900 sm:text-2xl">
            {dateLabel}
            <span className="mt-2 block text-lg font-sans font-light text-neutral-600">
              Starting at {timeLabel}
            </span>
          </p>
        ) : (
          <p className="mt-3 text-sm font-light text-neutral-500">
            Choose a date and start time below.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => openPicker(dateRef)}
        className="group w-full rounded-2xl border border-neutral-200 bg-white p-5 text-left shadow-sm shadow-neutral-900/[0.03] transition-[border-color,box-shadow] hover:border-neutral-400 focus-visible:border-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/10"
      >
        <span className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 transition-colors group-hover:border-neutral-300">
            <CalendarIcon className="size-5" strokeWidth={1.5} aria-hidden />
          </span>
          <span className="min-w-0 flex-1 pt-0.5">
            <span className="text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
              Date
            </span>
            <span
              className={cn(
                'mt-1 block text-base',
                dateLabel
                  ? 'font-medium text-neutral-900'
                  : 'font-light text-neutral-400',
              )}
            >
              {dateLabel ?? 'Tap to open calendar'}
            </span>
          </span>
        </span>
        <input
          ref={dateRef}
          id={dateId}
          type="date"
          required
          min={minBookableDate()}
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="sr-only"
          tabIndex={-1}
          aria-label="Preferred date"
        />
      </button>

      <fieldset className="space-y-4">
        <legend className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-neutral-500 uppercase">
          <ClockIcon className="size-3.5" strokeWidth={1.5} aria-hidden />
          Start time
        </legend>
        <div className="flex flex-wrap gap-2">
          {dinnerTimes.map((slot) => {
            const selected = time === slot.value
            return (
              <button
                key={slot.value}
                type="button"
                onClick={() => onTimeChange(slot.value)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  selected
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400',
                )}
              >
                {slot.label}
              </button>
            )
          })}
        </div>
        <label
          htmlFor={timeId}
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-neutral-200 bg-white/80 px-4 py-3 transition-colors hover:border-neutral-400"
        >
          <span className="text-sm font-light text-neutral-500">Other time</span>
          <input
            ref={timeRef}
            id={timeId}
            type="time"
            required
            value={time}
            onChange={(e) => onTimeChange(e.target.value)}
            className={cn(
              'booking-datetime-input ml-auto min-w-0 flex-1 cursor-pointer border-0 bg-transparent p-0 text-right text-sm font-medium text-neutral-900 outline-none',
            )}
          />
        </label>
      </fieldset>
    </div>
  )
}
import { CalendarDaysIcon, Clock3Icon } from 'lucide-react'

export type UpcomingEvent = {
  title: string
  description: string
  image: string
  day: string
  month: string
  dateLabel: string
  time: string
}

export function UpcomingEventCard({ event }: { event: UpcomingEvent }) {
  return (
    <article className="mx-auto flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-neutral-900/10 ring-1 ring-neutral-900/5 sm:flex-row sm:items-stretch">
      <div className="flex shrink-0 flex-row items-baseline justify-center gap-2 border-b border-neutral-100 px-6 py-5 sm:flex-col sm:items-center sm:justify-center sm:border-b-0 sm:border-r sm:px-8 sm:py-10">
        <span className="font-serif text-5xl leading-none text-neutral-900 sm:text-6xl">
          {event.day}
        </span>
        <span className="text-xs font-medium tracking-[0.25em] text-neutral-400">
          {event.month}
        </span>
      </div>

      <img
        src={event.image}
        alt=""
        className="aspect-[16/10] w-full object-cover sm:aspect-auto sm:w-52 md:w-64 lg:w-72"
      />

      <div className="flex flex-1 flex-col justify-center px-6 py-8 text-left sm:px-8">
        <h3 className="font-serif text-2xl font-medium leading-snug text-neutral-900">
          {event.title}
        </h3>
        <p className="mt-3 text-base font-light leading-relaxed text-neutral-500">
          {event.description}
        </p>
        <p className="mt-6 text-[0.65rem] font-medium tracking-[0.22em] text-neutral-400">
          Event details
        </p>
        <ul className="mt-3 space-y-2 text-sm font-medium text-neutral-800">
          <li className="flex items-center gap-2.5">
            <CalendarDaysIcon
              className="size-4 shrink-0 text-neutral-400"
              aria-hidden
            />
            {event.dateLabel}
          </li>
          <li className="flex items-center gap-2.5">
            <Clock3Icon
              className="size-4 shrink-0 text-neutral-400"
              aria-hidden
            />
            {event.time}
          </li>
        </ul>
      </div>
    </article>
  )
}
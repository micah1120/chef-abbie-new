import { loremShort } from '@/data/content'

type EventCardProps = {
  title: string
  image: string
  date: string
  time: string
}

export function EventCard({ title, image, date, time }: EventCardProps) {
  return (
    <article className="text-center">
      <img
        src={image}
        alt=""
        className="mx-auto aspect-[4/5] w-full max-w-sm object-cover"
        loading="lazy"
      />
      <h3 className="mt-6 font-serif text-xl font-medium text-neutral-900">
        {title}
      </h3>
      <p className="mx-auto mt-3 max-w-xs text-base font-light leading-relaxed text-neutral-500">
        {loremShort}
      </p>
      <div className="mx-auto mt-6 max-w-xs border-t border-neutral-200 pt-4">
        <dl className="grid grid-cols-2 gap-4 text-xs text-neutral-500">
          <div>
            <dt className="text-neutral-400">Date</dt>
            <dd className="mt-1 font-medium text-neutral-800">{date}</dd>
          </div>
          <div>
            <dt className="text-neutral-400">Time</dt>
            <dd className="mt-1 font-medium text-neutral-800">{time}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
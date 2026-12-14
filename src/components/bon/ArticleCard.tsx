import { ArrowRightIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { loremShort } from '@/data/content'

type ArticleCardProps = {
  title: string
  date: string
  category: string
  image: string
}

export function ArticleCard({ title, date, category, image }: ArticleCardProps) {
  return (
    <article>
      <img
        src={image}
        alt=""
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
      />
      <p className="mt-5 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
        <span className="inline-flex items-center gap-1.5">
          <CalendarIcon />
          {date}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FolderIcon />
          {category}
        </span>
      </p>
      <h2 className="mt-3 font-serif text-xl font-medium leading-snug text-neutral-900">
        {title}
      </h2>
      <p className="mt-3 text-base font-light leading-relaxed text-neutral-500 line-clamp-3">
        {loremShort}
      </p>
      <div className="mt-6">
        <BonButton
          className="px-6 py-2 text-xs"
          icon={ArrowRightIcon}
          iconPosition="end"
        >
          Read More
        </BonButton>
      </div>
    </article>
  )
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 3v2M17 3v2M4 9h16M6 5h12a2 2 0 012 2v13a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FolderIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V7z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}
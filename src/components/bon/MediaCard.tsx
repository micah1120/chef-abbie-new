import {
  ArrowUpRightIcon,
  ClapperboardIcon,
  ImagesIcon,
  MicIcon,
  NewspaperIcon,
  TrophyIcon,
} from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type MediaKind = 'video' | 'article' | 'interview' | 'gallery' | 'award'

export type MediaItem = {
  title: string
  description: string
  image: string
  href?: string
  kind: MediaKind
  /** Badge from source site, e.g. Multi-winner, Feature */
  tag?: string
  outlet?: string
}

const kindMeta: Record<
  MediaKind,
  { label: string; Icon: typeof ClapperboardIcon }
> = {
  video: { label: 'Video', Icon: ClapperboardIcon },
  article: { label: 'Article', Icon: NewspaperIcon },
  interview: { label: 'Interview', Icon: MicIcon },
  gallery: { label: 'Gallery', Icon: ImagesIcon },
  award: { label: 'Award', Icon: TrophyIcon },
}

export function MediaCard({ item }: { item: MediaItem }) {
  const { label, Icon } = kindMeta[item.kind]
  const badge = item.tag ?? label

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-neutral-900/10 ring-1 ring-neutral-900/5">
      <img
        src={item.image}
        alt=""
        className="aspect-[16/10] w-full object-cover"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col px-6 py-6 text-left sm:px-7 sm:py-7">
        <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
          <Icon className="size-4 shrink-0" aria-hidden />
          {badge}
        </p>
        {item.outlet ? (
          <p className="mt-1.5 text-sm font-medium text-neutral-600">
            {item.outlet}
          </p>
        ) : null}
        <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-neutral-900 sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-3 flex-1 text-base font-light leading-relaxed text-neutral-500">
          {item.description}
        </p>
        {item.href ? (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'default' }),
              'mt-6 w-fit gap-2 rounded-full border-neutral-300 px-5',
            )}
          >
            View
            <ArrowUpRightIcon className="size-4" aria-hidden />
          </a>
        ) : null}
      </div>
    </article>
  )
}
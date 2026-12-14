import type { LucideIcon } from 'lucide-react'
import { SparklesIcon } from 'lucide-react'

import { iconForPageTitle } from '@/components/bon/pageIcons'
import { Reveal } from '@/components/bon/Reveal'
import { loremMedium } from '@/data/content'
import { highlightTitleWords } from '@/lib/highlightTitle'
import { cn } from '@/lib/utils'

type PageIntroProps = {
  title: string
  description?: string
  className?: string
  icon?: LucideIcon
  iconClassName?: string
  iconStrokeWidth?: number
}

export function PageIntro({
  title,
  description = loremMedium,
  className,
  icon,
  iconClassName,
  iconStrokeWidth,
}: PageIntroProps) {
  const Icon = icon ?? iconForPageTitle(title) ?? SparklesIcon

  return (
    <section
      className={cn(
        'bg-white px-4 pb-14 pt-16 text-center sm:px-6 sm:pb-16 sm:pt-20',
        className,
      )}
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Icon
            className={cn(
              'mx-auto mb-4 block size-11 text-neutral-600 sm:size-12',
              iconClassName,
            )}
            strokeWidth={iconStrokeWidth ?? (iconClassName ? 1.1 : 1.5)}
            aria-hidden
          />
          <h1 className="font-serif text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl md:text-[3.25rem]">
            {highlightTitleWords(title, title.trim().split(/\s+/).length > 2 ? 2 : 1)}
          </h1>
        </Reveal>
        <Reveal delayMs={120}>
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-neutral-500 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
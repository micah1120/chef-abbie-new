import { CookingPotIcon, MailOpenIcon, UtensilsCrossedIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { Reveal } from '@/components/bon/Reveal'
import { useNewsletterModal } from '@/contexts/NewsletterModalContext'
import { recipesComingSoonCopy } from '@/data/content'
import { cn } from '@/lib/utils'

type RecipesComingSoonProps = {
  body?: string
  className?: string
  showCta?: boolean
}

export function RecipesComingSoon({
  body = recipesComingSoonCopy.body,
  className,
  showCta = true,
}: RecipesComingSoonProps) {
  const { openNewsletter } = useNewsletterModal()

  return (
    <div className={cn('mx-auto max-w-lg', className)}>
      <Reveal>
        <div className="overflow-hidden rounded-2xl bg-neutral-100 px-8 py-12 text-center shadow-lg shadow-neutral-900/10 sm:px-10 sm:py-14">
          <div className="events-soon-icons mx-auto flex items-center justify-center gap-4 sm:gap-5">
            <span className="events-soon-icon events-soon-icon-a flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm sm:size-14">
              <UtensilsCrossedIcon className="size-6 sm:size-7" strokeWidth={1.35} aria-hidden />
            </span>
            <span className="events-soon-icon events-soon-icon-b flex size-14 items-center justify-center rounded-full border border-neutral-900 bg-neutral-900 text-white shadow-md sm:size-16">
              <CookingPotIcon className="size-7 sm:size-8" strokeWidth={1.25} aria-hidden />
            </span>
            <span className="events-soon-icon events-soon-icon-c flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm sm:size-14">
              <UtensilsCrossedIcon className="size-6 sm:size-7" strokeWidth={1.35} aria-hidden />
            </span>
          </div>

          <h2 className="mt-8 font-serif text-2xl font-medium text-neutral-900 sm:text-3xl">
            {recipesComingSoonCopy.title}
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-base font-light leading-relaxed text-neutral-500">
            {body}
          </p>

          {showCta ? (
            <div className="mt-8">
              <BonButton
                type="button"
                variant="solid"
                icon={MailOpenIcon}
                onClick={openNewsletter}
              >
                {recipesComingSoonCopy.cta}
              </BonButton>
            </div>
          ) : null}
        </div>
      </Reveal>
    </div>
  )
}
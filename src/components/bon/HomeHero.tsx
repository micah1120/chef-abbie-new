import {
  CalendarDaysIcon,
  ClapperboardIcon,
  UtensilsCrossedIcon,
} from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { homeHeroCopy } from '@/data/content'
import { HighlightMark } from '@/components/bon/HighlightMark'
import { highlightTitleWords } from '@/lib/highlightTitle'
import { images } from '@/data/images'

type HomeHeroProps = {
  onBookChef: () => void
}

export function HomeHero({ onBookChef }: HomeHeroProps) {
  return (
    <section className="relative min-h-[min(44vh,400px)] overflow-hidden bg-neutral-100 lg:min-h-[630px] xl:min-h-[670px]">
      <div className="absolute inset-0" aria-hidden>
        <img
          src={images.heroFarmKitchen}
          alt=""
          className="size-full scale-105 object-cover object-top opacity-75"
        />
        <div className="absolute inset-0 bg-white/40 lg:bg-white/45" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-white/65 via-white/30 to-white/45 lg:bg-gradient-to-r lg:from-white/88 lg:via-white/50 lg:to-white/20"
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/80 to-transparent lg:h-20" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/70 to-transparent" />
      </div>

      <h1 className="sr-only lg:hidden">{homeHeroCopy.title}</h1>

      <div className="relative mx-auto flex min-h-[min(44vh,400px)] max-w-7xl flex-col px-4 pb-0 pt-2 sm:px-6 lg:min-h-[630px] lg:flex-row lg:items-stretch lg:gap-8 lg:pt-8 xl:min-h-[670px]">
        <div className="z-10 hidden max-w-xl flex-1 flex-col justify-start self-start text-left lg:flex lg:pb-6 lg:pt-32 xl:pt-40">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-neutral-500 sm:text-xs sm:tracking-[0.22em]">
            Multi-Award Winning{' '}
            <HighlightMark variant={1}>
              <span className="text-neutral-800">Bay Area</span>
            </HighlightMark>{' '}
            Chef
          </p>
          <UtensilsCrossedIcon
            className="mt-6 block size-11 text-neutral-600"
            strokeWidth={1.5}
            aria-hidden
          />
          <h1 className="mt-5 font-serif text-4xl font-medium text-neutral-900 sm:text-5xl md:text-[3.25rem] md:leading-tight">
            {highlightTitleWords(homeHeroCopy.title, 1)}
          </h1>
          <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-neutral-600">
            {homeHeroCopy.description}
          </p>
          <div className="mt-10 flex flex-wrap justify-start gap-4">
            <BonButton
              type="button"
              variant="solid"
              icon={CalendarDaysIcon}
              onClick={onBookChef}
            >
              Book Chef
            </BonButton>
            <BonButton to="/media" icon={ClapperboardIcon}>
              All Media
            </BonButton>
          </div>
        </div>

        <div className="relative flex min-h-full w-full flex-1 items-end justify-center self-stretch lg:min-h-0 lg:justify-end">
          <img
            src="/chef-hero-cutout.png"
            alt="Chef Abbie in a denim apron, holding a chef's knife"
            className="block h-[min(60vh,400px)] w-auto max-w-[min(100%,23rem)] translate-y-3 object-contain object-bottom sm:max-w-md sm:translate-y-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[540px] lg:max-w-none lg:translate-x-4 lg:translate-y-8 xl:h-[590px] xl:translate-x-8 xl:translate-y-10"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}
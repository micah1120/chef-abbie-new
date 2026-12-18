import { CalendarDaysIcon, UtensilsCrossedIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { Reveal } from '@/components/bon/Reveal'
import { reserveExperienceCopy } from '@/data/content'
import { useBookChef } from '@/contexts/BookChefContext'

type ReserveSectionProps = {
  variant?: 'menu' | 'gallery'
}

export function ReserveSection(_: ReserveSectionProps) {
  const { openBooking } = useBookChef()

  return (
    <section className="border-y border-neutral-200/90 bg-accent-sky-muted/35">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-4">
              <div
                className="inline-flex size-11 items-center justify-center rounded-2xl bg-neutral-900 text-white ring-4 ring-accent-sky/50"
                aria-hidden
              >
                <UtensilsCrossedIcon className="size-5" strokeWidth={1.5} />
              </div>
              <p className="mt-6 text-[0.65rem] font-medium tracking-[0.26em] text-neutral-400 uppercase">
                Private dining
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-snug text-neutral-900 sm:text-[2.15rem]">
                Plan a private chef experience
              </h2>
              <BonButton
                type="button"
                variant="solid"
                className="mt-8"
                icon={CalendarDaysIcon}
                onClick={openBooking}
              >
                Book Chef
              </BonButton>
            </div>

            <div className="rounded-3xl bg-white p-7 shadow-lg shadow-neutral-900/10 sm:p-9 lg:col-span-8 lg:col-start-5">
              <div className="grid gap-8 md:grid-cols-2 md:gap-10">
                <p className="text-base font-light leading-relaxed text-neutral-600">
                  {reserveExperienceCopy.lead}
                </p>
                <p className="text-base font-light leading-relaxed text-neutral-600">
                  {reserveExperienceCopy.detail}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
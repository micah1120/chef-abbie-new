import { UtensilsCrossedIcon } from 'lucide-react'

import { HomeHero } from '@/components/bon/HomeHero'
import { Reveal } from '@/components/bon/Reveal'
import { SectionHeading } from '@/components/bon/SectionHeading'
import { NewsletterSection } from '@/components/bon/NewsletterSection'
import { RecipesComingSoon } from '@/components/bon/RecipesComingSoon'
import { homeKitchenIntro, recipesComingSoonCopy } from '@/data/content'
import { useBookChef } from '@/contexts/BookChefContext'

export function HomePage() {
  const { openBooking } = useBookChef()

  return (
    <>
      <HomeHero onBookChef={openBooking} />

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <SectionHeading title="From the kitchen" icon={UtensilsCrossedIcon} />
            <p className="mx-auto mt-4 max-w-lg text-base font-light text-neutral-500">
              {homeKitchenIntro}
            </p>
          </Reveal>
          <div className="mt-10">
            <RecipesComingSoon
              body={recipesComingSoonCopy.homeBody}
              showCta={false}
            />
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  )
}
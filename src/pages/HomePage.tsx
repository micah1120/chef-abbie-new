import { UtensilsCrossedIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { HomeHero } from '@/components/bon/HomeHero'
import { Reveal } from '@/components/bon/Reveal'
import { SectionHeading } from '@/components/bon/SectionHeading'
import { NewsletterSection } from '@/components/bon/NewsletterSection'
import { ReserveSection } from '@/components/bon/ReserveSection'
import { homeKitchenIntro } from '@/data/content'
import { recipes } from '@/data/recipes'
import { useBookChef } from '@/contexts/BookChefContext'
import { useRecipeModal } from '@/contexts/RecipeModalContext'

export function HomePage() {
  const { openBooking } = useBookChef()
  const { openRecipe } = useRecipeModal()

  const highlights = recipes.slice(0, 3)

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
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((recipe, index) => (
              <Reveal key={recipe.slug} staggerIndex={index}>
              <article>
                <button
                  type="button"
                  onClick={() => openRecipe(recipe.slug)}
                  className="block w-full text-left"
                >
                  <img
                    src={recipe.image}
                    alt=""
                    className="aspect-[4/3] w-full rounded-2xl object-cover transition-opacity hover:opacity-90"
                    loading="lazy"
                  />
                </button>
                <h3 className="mt-5 font-serif text-lg font-medium text-neutral-900">
                  <button
                    type="button"
                    onClick={() => openRecipe(recipe.slug)}
                    className="text-left hover:text-neutral-600"
                  >
                    {recipe.title}
                  </button>
                </h3>
                <p className="mt-2 text-base font-light text-neutral-500 line-clamp-2">
                  {recipe.description}
                </p>
              </article>
              </Reveal>
            ))}
          </div>
          <Reveal delayMs={120} className="mt-12">
            <BonButton
              to="/recipes"
              icon={UtensilsCrossedIcon}
              iconPosition="end"
            >
              All recipes
            </BonButton>
          </Reveal>
        </div>
      </section>

      <NewsletterSection />
      <ReserveSection />
    </>
  )
}
import { ArrowRightIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { PageIntro } from '@/components/bon/PageIntro'
import { Reveal } from '@/components/bon/Reveal'
import { useRecipeModal } from '@/contexts/RecipeModalContext'
import { recipes } from '@/data/recipes'

export function RecipesPage() {
  const { openRecipe } = useRecipeModal()

  return (
    <>
      <PageIntro
        title="Recipes"
        description="Dishes from Chef Abbie’s private dining menus across the Bay Area — scaled for your kitchen and meant to be shared."
      />
      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          {recipes.map((recipe, index) => (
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
              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-neutral-400">
                {recipe.time} · Serves {recipe.serves}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-neutral-900">
                <button
                  type="button"
                  onClick={() => openRecipe(recipe.slug)}
                  className="text-left transition-colors hover:text-neutral-600"
                >
                  {recipe.title}
                </button>
              </h2>
              <p className="mt-3 text-base font-light leading-relaxed text-neutral-500 line-clamp-3">
                {recipe.description}
              </p>
              <div className="mt-6">
                <BonButton
                  type="button"
                  icon={ArrowRightIcon}
                  iconPosition="end"
                  className="px-6 py-2 text-xs"
                  onClick={() => openRecipe(recipe.slug)}
                >
                  View Recipe
                </BonButton>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
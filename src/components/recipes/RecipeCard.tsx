import type { Recipe } from '@/data/recipes'
import { cn } from '@/lib/utils'

type RecipeCardProps = {
  recipe: Recipe
  className?: string
  variant?: 'page' | 'modal'
}

export function RecipeCard({
  recipe,
  className,
  variant = 'page',
}: RecipeCardProps) {
  const inModal = variant === 'modal'

  return (
    <article
      className={cn(
        className,
        !inModal &&
          'overflow-hidden rounded-2xl bg-white shadow-lg shadow-neutral-900/10',
      )}
      id="recipe-print-area"
    >
      <img
        src={recipe.image}
        alt=""
        className={cn(
          'recipe-hero-image aspect-[16/10] w-full object-cover',
          inModal ? 'rounded-2xl' : 'rounded-none',
        )}
      />
      <div
        className={cn(
          'bg-white',
          inModal ? 'px-1 pt-6 sm:px-2' : 'p-6 sm:p-8',
        )}
      >
        {inModal ? null : (
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            {recipe.time} · Serves {recipe.serves}
          </p>
        )}
        <h1
          className={cn(
            'font-serif font-medium text-neutral-900',
            inModal
              ? 'sr-only'
              : 'mt-2 text-3xl sm:text-4xl',
          )}
        >
          {recipe.title}
        </h1>
        <p className={cn('text-base font-light leading-relaxed text-neutral-600', !inModal && 'mt-4')}>
          {recipe.description}
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-xl text-neutral-900">Ingredients</h2>
            <ul className="mt-4 space-y-2 text-base font-light text-neutral-600">
              {recipe.ingredients.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-neutral-300" aria-hidden>
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-xl text-neutral-900">Instructions</h2>
            <ol className="mt-4 space-y-4 text-base font-light text-neutral-600">
              {recipe.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="font-serif text-lg text-neutral-900">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.chefNote ? (
          <aside className="mt-10 border-l-2 border-neutral-900 bg-neutral-50 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.18em] text-neutral-400">
              Chef note
            </p>
            <p className="mt-2 text-base font-light leading-relaxed text-neutral-600">
              {recipe.chefNote}
            </p>
          </aside>
        ) : null}

        <p className="recipe-print-footer mt-10 hidden text-center text-xs uppercase tracking-[0.2em] text-neutral-400 print:block">
          Chef Abbie · Bay Area Private Chef
        </p>
      </div>
    </article>
  )
}
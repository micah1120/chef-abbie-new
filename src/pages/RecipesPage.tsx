import { PageIntro } from '@/components/bon/PageIntro'
import { RecipesComingSoon } from '@/components/bon/RecipesComingSoon'
import { recipesPageIntro } from '@/data/content'

export function RecipesPage() {
  return (
    <>
      <PageIntro title="Recipes" description={recipesPageIntro} />
      <section className="bg-white px-4 pb-16 pt-4 sm:px-6 sm:pb-20">
        <RecipesComingSoon />
      </section>
    </>
  )
}
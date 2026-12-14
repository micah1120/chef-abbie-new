import { ArticleCard } from '@/components/bon/ArticleCard'
import { Reveal } from '@/components/bon/Reveal'
import { NewsletterSection } from '@/components/bon/NewsletterSection'
import { PageIntro } from '@/components/bon/PageIntro'
import { articles } from '@/data/content'

export function BlogPage() {
  return (
    <>
      <PageIntro title="Abbie Article" />
      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          {articles.map((article, index) => (
            <Reveal key={article.title} staggerIndex={index}>
              <ArticleCard {...article} />
            </Reveal>
          ))}
        </div>
      </section>
      <NewsletterSection />
    </>
  )
}
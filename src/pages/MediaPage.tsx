import { MediaCard } from '@/components/bon/MediaCard'
import { PageIntro } from '@/components/bon/PageIntro'
import { Reveal } from '@/components/bon/Reveal'
import { mediaItems, mediaPageIntro } from '@/data/content'

export function MediaPage() {
  return (
    <>
      <PageIntro
        title="Media"
        description={mediaPageIntro}
        iconClassName="mb-5 size-[4.25rem] sm:size-20"
        iconStrokeWidth={1.05}
      />
      <section className="bg-white px-4 pb-20 pt-4 sm:px-6 sm:pb-28 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {mediaItems.map((item, index) => (
              <Reveal key={item.title} staggerIndex={index}>
                <MediaCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
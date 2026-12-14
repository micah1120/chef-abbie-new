import { PageIntro } from '@/components/bon/PageIntro'
import { Reveal } from '@/components/bon/Reveal'
import { ReserveSection } from '@/components/bon/ReserveSection'
import { galleryImages, loremShort } from '@/data/content'

export function GalleryPage() {
  return (
    <>
      <PageIntro title="Abbie Gallery" />
      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-3xl font-medium text-neutral-900">
              Some Happiness Picture
            </h2>
            <p className="max-w-md text-base font-light text-neutral-500 lg:text-right">
              {loremShort}
            </p>
          </div>
          </Reveal>
          <div className="mt-10 columns-1 gap-4 sm:columns-2">
            {galleryImages.map((img, i) => (
              <Reveal key={i} staggerIndex={i}>
                <img
                  src={img.src}
                  alt=""
                  className="mb-4 w-full break-inside-avoid object-cover"
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ReserveSection variant="gallery" />
    </>
  )
}
import { Reveal } from '@/components/bon/Reveal'

const photos = [
  {
    src: '/bio-hero-1.jpg',
    alt: 'Chef Abbie in a historic kitchen pantry',
  },
  {
    src: '/bio-hero-2.jpg',
    alt: 'Chef Abbie in a sunlit vintage kitchen',
  },
  {
    src: '/bio-hero-3.jpg',
    alt: 'Chef Abbie at the kitchen window',
  },
] as const

export function BioHeroGallery() {
  return (
    <section className="bg-white px-2 sm:px-3" aria-label="Chef Abbie gallery">
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2 sm:gap-3">
        {photos.map((photo, index) => (
          <Reveal key={photo.src} staggerIndex={index}>
          <div className="overflow-hidden bg-white">
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-[min(42vh,320px)] w-full object-cover object-center sm:h-[min(52vh,440px)] lg:h-[min(58vh,520px)]"
              loading="eager"
            />
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
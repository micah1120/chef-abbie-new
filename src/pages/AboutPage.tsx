import { PageIntro } from '@/components/bon/PageIntro'
import { aboutTimeline, loremMedium, loremShort } from '@/data/content'
import { images } from '@/data/images'

export function AboutPage() {
  return (
    <>
      <PageIntro title="About Abbie" />
      <img
        src={images.heroDining}
        alt=""
        className="h-[min(52vh,480px)] w-full object-cover"
      />

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-serif text-3xl font-medium leading-snug text-neutral-900 sm:text-4xl">
            We Have Almost 12 Years of Experience, So We Can Ensure that Our
            Cuisine is The Best
          </h2>
          <p className="text-base font-light leading-relaxed text-neutral-500">
            {loremMedium}
          </p>
        </div>
      </section>

      <section className="bg-[#f9f9f4] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl font-medium text-neutral-900">
            Vision &amp; Mission
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-base font-light leading-relaxed text-neutral-500">
                {loremMedium}
              </p>
              <img
                src={images.chefsKitchen}
                alt=""
                className="mt-8 aspect-[4/5] w-full max-w-md object-cover"
              />
            </div>
            <div>
              <p className="text-base font-light leading-relaxed text-neutral-500">
                {loremMedium}
              </p>
              <img
                src={images.staffBump}
                alt=""
                className="mt-8 aspect-[4/5] w-full max-w-md object-cover lg:ml-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <img src={images.wings} alt="" className="h-80 w-full object-cover md:h-auto md:min-h-[360px]" />
        <img src={images.curry} alt="" className="h-80 w-full object-cover md:h-auto md:min-h-[360px]" />
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
          <img
            src={images.chefsKitchen}
            alt=""
            className="aspect-[4/5] w-full object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl font-medium text-neutral-900">
              Abbie History
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-neutral-500">
              {loremShort}
            </p>
            <ul className="mt-10 space-y-8 border-l border-neutral-200 pl-6">
              {aboutTimeline.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[1.62rem] top-1 size-2 rounded-full bg-neutral-800" />
                  <p className="font-serif text-lg text-neutral-900">{item.year}</p>
                  <p className="mt-2 text-base font-light text-neutral-500">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#f9f9f4] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-medium leading-snug text-neutral-900">
              We Also Prioritize Service, So That Our Customers Are Satisfied
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-neutral-500">
              {loremMedium}
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4 text-center">
              <div>
                <dd className="font-serif text-2xl text-neutral-900">10+</dd>
                <dt className="mt-1 text-xs text-neutral-500">Professional Chef</dt>
              </div>
              <div>
                <dd className="font-serif text-2xl text-neutral-900">20+</dd>
                <dt className="mt-1 text-xs text-neutral-500">Delicious Menu</dt>
              </div>
              <div>
                <dd className="font-serif text-2xl text-neutral-900">12+</dd>
                <dt className="mt-1 text-xs text-neutral-500">Years Experience</dt>
              </div>
            </dl>
            <p className="mt-8 text-base text-neutral-600">
              500+ Customers{' '}
              <span className="text-amber-500" aria-label="5 stars">
                ★★★★★
              </span>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {['Award', 'Award', 'Award'].map((label, i) => (
                <div
                  key={i}
                  className="flex size-20 items-center justify-center rounded-full border border-dashed border-neutral-400 text-center text-[10px] uppercase tracking-wider text-neutral-500"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
          <img
            src={images.tacoPrep}
            alt=""
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>
    </>
  )
}
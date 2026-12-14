import { Wordmark } from '@/components/layout/Wordmark'

export function LogoPage() {
  return (
    <section className="bg-[#f7f6f2] px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-neutral-400">
          Brand
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-neutral-900">
          Logo reference
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base font-light leading-relaxed text-neutral-500">
          Official wordmark in use across the header, footer, and mobile menu.
          Background removed for use on cream and white surfaces.
        </p>
        <div className="mt-12 flex flex-col items-center gap-8">
          <div className="w-full border border-neutral-200 bg-white px-10 py-12">
            <Wordmark size="lg" className="mx-auto object-center" />
          </div>
          <div className="w-full border border-neutral-200 bg-[#fdfcf9] px-10 py-12">
            <Wordmark size="lg" className="mx-auto object-center" />
          </div>
        </div>
      </div>
    </section>
  )
}
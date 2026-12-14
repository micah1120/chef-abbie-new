import { SendIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { Reveal } from '@/components/bon/Reveal'
import { loremShort } from '@/data/content'
import { images } from '@/data/images'

function FormField({
  label,
  className,
  type = 'text',
}: {
  label: string
  className?: string
  type?: string
}) {
  return (
    <label className={className}>
      <span className="text-xs text-neutral-400">{label}</span>
      <input
        type={type}
        className="mt-2 w-full border-0 border-b border-neutral-300 bg-transparent pb-2 text-sm text-neutral-800 outline-none focus:border-neutral-800"
      />
    </label>
  )
}

export function BookTablePage() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <img
            src={images.reservation}
            alt=""
            className="aspect-[4/5] w-full object-cover lg:max-h-[640px]"
          />
        </Reveal>
        <Reveal delayMs={100}>
        <div>
          <h1 className="font-serif text-4xl font-medium text-neutral-900">
            Book a Table Now
          </h1>
          <p className="mt-4 text-base font-light leading-relaxed text-neutral-500">
            {loremShort}
          </p>
          <form
            className="mt-10 space-y-8"
            onSubmit={(e) => {
              e.preventDefault()
            }}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <FormField label="First Name" />
              <FormField label="Last Name" />
              <FormField label="Email" type="email" />
              <FormField label="Phone Number" type="tel" />
              <FormField label="Date" type="date" />
              <FormField label="Time" type="time" />
            </div>
            <label className="block">
              <span className="text-xs text-neutral-400">Number of Person</span>
              <select className="mt-2 w-full border-0 border-b border-neutral-300 bg-transparent pb-2 text-sm text-neutral-800 outline-none focus:border-neutral-800">
                {[2, 3, 4, 5, 6, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs text-neutral-400">Message</span>
              <textarea
                rows={3}
                className="mt-2 w-full resize-none border-0 border-b border-neutral-300 bg-transparent pb-2 text-sm text-neutral-800 outline-none focus:border-neutral-800"
              />
            </label>
            <BonButton type="submit" variant="solid" icon={SendIcon} iconPosition="end">
              Submit
            </BonButton>
          </form>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
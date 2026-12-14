import { ArrowRightIcon } from 'lucide-react'

import { BonButton } from '@/components/bon/BonButton'
import { Reveal } from '@/components/bon/Reveal'
import { MenuItemCard } from '@/components/bon/MenuItemCard'
import { PageIntro } from '@/components/bon/PageIntro'
import { ReserveSection } from '@/components/bon/ReserveSection'
import { loremShort, menuSections } from '@/data/content'

export function MenuPage() {
  return (
  <>
      <PageIntro title="Abbie Menu" />
      {menuSections.map((section, sectionIndex) => (
        <section
          key={section.id}
          className={
            section.id === 'discount' || section.id === 'appetizer'
              ? 'bg-[#f9f9f4] px-4 py-14 sm:px-6 sm:py-16'
              : 'bg-white px-4 py-14 sm:px-6 sm:py-16'
          }
        >
          <div className="mx-auto max-w-6xl text-center">
            <Reveal delayMs={sectionIndex * 70}>
              <h2 className="font-serif text-3xl font-medium text-neutral-900 sm:text-4xl">
                {section.title}
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base font-light text-neutral-500">
                {loremShort}
              </p>
            </Reveal>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item, index) => (
                <Reveal key={item.title} staggerIndex={index}>
                  <MenuItemCard {...item} />
                </Reveal>
              ))}
            </div>
            <Reveal delayMs={140} className="mt-12">
              <BonButton icon={ArrowRightIcon} iconPosition="end">
                View More
              </BonButton>
            </Reveal>
          </div>
        </section>
      ))}
      <ReserveSection />
    </>
  )
}
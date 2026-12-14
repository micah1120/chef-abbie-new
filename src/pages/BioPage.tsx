import { Reveal } from '@/components/bon/Reveal'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/bon/SectionHeading'
import { AwardIcon, MilestoneIcon } from 'lucide-react'
import {
  aboutTimeline,
  chefHighlights,
  meetChefBio,
  meetChefTaglineLines,
} from '@/data/content'

export function BioPage() {
  return (
    <>
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
            <img
              src="/bio-philosophy.jpg"
              alt="Chef Abbie dining out in the Bay Area"
              className="aspect-[4/5] w-full object-cover object-[center_35%]"
            />
            </Reveal>
            <Reveal delayMs={90}>
            <div className="relative pt-24 sm:pt-28">
              <p
                className="pointer-events-none absolute bottom-full left-0 translate-y-[38%] select-none"
                aria-label="Food is my language"
              >
                {meetChefTaglineLines.map((line, index) => (
                  <span
                    key={line}
                    className={cn(
                      'block text-[3.45rem] font-bold uppercase leading-[0.86] tracking-[-0.03em] text-neutral-900 sm:text-[3.6rem] lg:text-[4rem]',
                      index === 1 && 'pl-3.5 sm:pl-4',
                      index === 2 && 'pl-7 sm:pl-9',
                    )}
                  >
                    <span className="relative inline-block px-1 py-0.5 sm:px-1.5">
                      <span
                        className={cn(
                          'pointer-events-none absolute -inset-x-1 inset-y-[0.2em] -z-10 opacity-90',
                          index === 0 && '-skew-x-3 bg-[#ffc4e8]',
                          index === 1 && '-skew-x-2 bg-[#ffd6f0]',
                          index === 2 && '-skew-x-[4deg] bg-[#ffc4e8]',
                        )}
                        aria-hidden
                      />
                      <span className="relative">{line}</span>
                    </span>
                  </span>
                ))}
              </p>
              <SectionHeading
                title="Meet Chef"
                align="left"
                titleClassName="text-3xl sm:text-4xl"
              />
              {meetChefBio.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-4 text-base font-light leading-relaxed text-neutral-500"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
          <div className="max-w-3xl">
            <SectionHeading
              title={chefHighlights.title}
              icon={AwardIcon}
              align="left"
              titleClassName="leading-snug"
            />
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-neutral-500">
              {chefHighlights.description}
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-y border-neutral-200 py-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-neutral-200">
            {chefHighlights.stats.map((stat, index) => (
              <Reveal key={stat.label} staggerIndex={index}>
              <div className="sm:px-8 first:sm:pl-0 last:sm:pr-0">
                <p className="font-serif text-5xl font-medium tracking-tight text-neutral-900 sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-[0.7rem] font-medium tracking-[0.18em] text-neutral-400 uppercase">
                  {stat.label}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Milestones"
              icon={MilestoneIcon}
              align="left"
            />
          </Reveal>
          <ul className="mt-10 space-y-8 border-l border-neutral-200 pl-6">
            {aboutTimeline.map((item, index) => (
              <Reveal key={item.year} staggerIndex={index}>
                <li className="relative">
                  <span className="absolute -left-[1.62rem] top-1 size-2 rounded-full bg-neutral-800" />
                  <p className="font-serif text-lg text-neutral-900">{item.year}</p>
                  <p className="mt-2 text-base font-light text-neutral-500">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
import { EventsComingSoon } from '@/components/bon/EventsComingSoon'
import { PageIntro } from '@/components/bon/PageIntro'

const upcomingIntro =
  'Pop-up dinners, private workshops, and chef-led experiences across the Bay Area. New dates are on the way.'

export function EventsPage() {
  return (
    <>
      <PageIntro
        title="Events"
        description={upcomingIntro}
        className="pb-8 sm:pb-10"
      />
      <section className="bg-white px-4 pb-20 pt-0 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-6xl text-center">
          <EventsComingSoon />
        </div>
      </section>
    </>
  )
}
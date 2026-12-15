import { EventsComingSoon } from '@/components/bon/EventsComingSoon'
import { PageIntro } from '@/components/bon/PageIntro'
import { eventsPageIntro } from '@/data/content'

export function EventsPage() {
  return (
    <>
      <PageIntro
        title="Events"
        description={eventsPageIntro}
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
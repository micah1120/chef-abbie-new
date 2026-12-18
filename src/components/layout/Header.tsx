import { CalendarDaysIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

import { BonButton } from '@/components/bon/BonButton'
import {
  FacebookBrandIcon,
  InstagramBrandIcon,
} from '@/components/icons/SocialBrandIcons'
import { BonNav } from '@/components/layout/BonNav'
import { MobileNav, MobileNavTrigger } from '@/components/layout/MobileNav'
import { Wordmark } from '@/components/layout/Wordmark'
import { siteConfig } from '@/config/site'
import { useBookChef } from '@/contexts/BookChefContext'
import { cn } from '@/lib/utils'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { openBooking } = useBookChef()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 border-b transition-[background-color,box-shadow,border-color] duration-300',
        mobileOpen ? 'z-[60]' : 'z-40',
        scrolled
          ? 'border-neutral-200/90 bg-white/92 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md supports-[backdrop-filter]:bg-white/85'
          : 'border-border/60 bg-white',
        mobileOpen && 'border-transparent bg-white',
      )}
    >
      <div className="mx-auto grid h-[4.85rem] max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          to="/"
          className="justify-self-start py-1 transition-opacity hover:opacity-85"
          aria-label={`Chef ${siteConfig.name} home`}
        >
          <Wordmark />
        </Link>

        <div className="hidden justify-self-center lg:block">
          <BonNav />
        </div>

        <div className="hidden items-center justify-self-end gap-5 lg:flex">
          <nav className="flex items-center gap-3" aria-label="Social">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex size-9 items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-neutral-800"
              aria-label="Chef Abbie on Facebook"
            >
              <FacebookBrandIcon className="size-4 transition-transform group-hover:scale-105" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex size-9 items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-neutral-800"
              aria-label="Chef Abbie on Instagram"
            >
              <InstagramBrandIcon className="size-4 transition-transform group-hover:scale-105" />
            </a>
          </nav>
          <span className="h-5 w-px bg-neutral-200" aria-hidden />
          <BonButton
            type="button"
            icon={CalendarDaysIcon}
            onClick={openBooking}
            className="px-6 py-2 text-[0.7rem] tracking-[0.14em]"
          >
            Book Chef
          </BonButton>
        </div>

        <div className="justify-self-end lg:hidden">
          <MobileNavTrigger open={mobileOpen} onOpenChange={setMobileOpen} />
        </div>
      </div>

      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  )
}
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { LucideIcon } from 'lucide-react'
import {
  CalendarDaysIcon,
  ClapperboardIcon,
  HomeIcon,
  MailIcon,
  NewspaperIcon,
  UserRoundIcon,
  UtensilsCrossedIcon,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import { BonButton } from '@/components/bon/BonButton'
import { siteConfig } from '@/config/site'
import { useBookChef } from '@/contexts/BookChefContext'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const linkNotes: Record<string, string> = {
  '/': 'Welcome',
  '/bio': 'The chef',
  '/recipes': 'From the kitchen',
  '/media': 'On screen & in print',
  '/events': 'At the table',
  '/contact': 'Get in touch',
}

const linkIcons: Record<string, LucideIcon> = {
  '/': HomeIcon,
  '/bio': UserRoundIcon,
  '/recipes': UtensilsCrossedIcon,
  '/media': ClapperboardIcon,
  '/events': NewspaperIcon,
  '/contact': MailIcon,
}

type MobileNavProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

function AnimatedMenuIcon({ open }: { open: boolean }) {
  return (
    <span className={cn('menu-toggle', open && 'is-open')} aria-hidden>
      <span className="menu-toggle-box">
        <span className="menu-toggle-line menu-toggle-line-a" />
        <span className="menu-toggle-line menu-toggle-line-b" />
        <span className="menu-toggle-line menu-toggle-line-c" />
      </span>
    </span>
  )
}

export function MobileNavTrigger({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      onClick={() => onOpenChange(!open)}
      className={cn(
        'size-12 rounded-full text-neutral-800 hover:bg-neutral-100 lg:hidden',
        open && 'bg-neutral-100 text-neutral-900',
      )}
    >
      <AnimatedMenuIcon open={open} />
    </Button>
  )
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const { pathname } = useLocation()
  const { openBooking } = useBookChef()

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const links = siteConfig.nav.filter((item) => item.href)

  function close() {
    onOpenChange(false)
  }

  function handleBookChef() {
    close()
    openBooking()
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          className={cn(
            'fixed inset-0 z-50 bg-neutral-900/35 transition-opacity duration-300',
            'data-ending-style:opacity-0 data-starting-style:opacity-0',
            'supports-backdrop-filter:backdrop-blur-[2px]',
          )}
        />
        <DialogPrimitive.Popup
          className={cn(
            'mobile-nav-panel fixed inset-x-0 bottom-0 z-50 flex max-h-[min(88dvh,40rem)] flex-col rounded-t-[1.75rem] bg-white text-neutral-900 shadow-[0_-18px_50px_-20px_rgba(0,0,0,0.28)]',
            'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            'data-ending-style:translate-y-full data-starting-style:translate-y-full',
          )}
        >
          <DialogPrimitive.Title className="sr-only">
            Navigation
          </DialogPrimitive.Title>

          <div className="flex justify-center pt-3">
            <span className="h-1.5 w-12 rounded-full bg-neutral-300" aria-hidden />
          </div>

          <p className="mobile-nav-item px-6 pt-3 text-center text-[0.65rem] font-medium tracking-[0.28em] text-neutral-400 uppercase">
            The table
          </p>

          <nav
            className="mobile-nav-item mt-3 flex flex-1 flex-col gap-1.5 overflow-y-auto px-4 pb-2"
            aria-label="Mobile"
            style={{ animationDelay: '80ms' }}
          >
            {links.map((item, index) => {
              const href = item.href!
              const active = isActive(pathname, href)
              const note = linkNotes[href]
              const NavIcon = linkIcons[href]
              return (
                <Link
                  key={href}
                  to={href}
                  onClick={close}
                  className={cn(
                    'mobile-nav-item group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-200',
                    active
                      ? 'bg-accent-sky-muted text-neutral-900'
                      : 'text-neutral-900 hover:bg-neutral-900 hover:text-white',
                  )}
                  style={{ animationDelay: `${100 + index * 45}ms` }}
                >
                  {NavIcon ? (
                    <NavIcon
                      className={cn(
                        'size-5 shrink-0',
                        active ? 'text-neutral-400' : 'text-neutral-400 group-hover:text-white/85',
                      )}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    {note ? (
                      <span
                        className={cn(
                          'block text-[0.62rem] font-medium tracking-[0.2em] uppercase',
                          active ? 'text-neutral-400' : 'text-neutral-400',
                        )}
                      >
                        {note}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        'mt-0.5 block font-serif text-[1.45rem] leading-tight',
                        active
                          ? 'text-neutral-900'
                          : 'text-neutral-900 group-hover:text-white',
                      )}
                    >
                      {item.label}
                    </span>
                  </span>
                </Link>
              )
            })}
          </nav>

          <div
            className="mobile-nav-item mt-2 flex flex-col gap-3 border-t border-neutral-200/80 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4"
            style={{ animationDelay: `${90 + links.length * 50}ms` }}
          >
            <BonButton
              type="button"
              variant="solid"
              className="w-full"
              icon={CalendarDaysIcon}
              onClick={handleBookChef}
            >
              Book Chef
            </BonButton>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
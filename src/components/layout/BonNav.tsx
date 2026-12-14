import { ChevronDownIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { siteConfig, type NavItem } from '@/config/site'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

type BonNavProps = {
  orientation?: 'horizontal' | 'vertical'
  className?: string
  onNavigate?: () => void
}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

function navItemActive(pathname: string, item: NavItem) {
  if (item.href) return isActive(pathname, item.href)
  return item.children?.some((c) => isActive(pathname, c.href)) ?? false
}

const linkBase =
  'relative inline-block py-1 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-neutral-500 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-neutral-900 after:transition-[transform,background-color] after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:text-neutral-900 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky/40 focus-visible:ring-offset-2'

function linkClass(active: boolean, vertical: boolean) {
  return cn(
    linkBase,
    active &&
      '-translate-y-px text-neutral-900 after:scale-x-100 after:bg-accent-sky hover:after:bg-accent-sky',
    vertical && 'inline-block py-2.5 text-xs tracking-[0.16em] after:-bottom-0.5',
  )
}

export function BonNav({
  orientation = 'horizontal',
  className,
  onNavigate,
}: BonNavProps) {
  const { pathname } = useLocation()
  const vertical = orientation === 'vertical'

  return (
    <nav
      className={cn(
        vertical
          ? 'flex flex-col gap-2'
          : 'flex items-center gap-7 xl:gap-9',
        className,
      )}
      aria-label="Main"
    >
      {siteConfig.nav.map((item) => {
        if (item.href && !item.children) {
          const active = navItemActive(pathname, item)
          return (
            <Link
              key={item.label}
              to={item.href}
              onClick={onNavigate}
              className={linkClass(active, vertical)}
            >
              {item.label}
            </Link>
          )
        }

        const children = item.children ?? []
        if (vertical) {
          return (
            <div key={item.label} className="py-1">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-neutral-400">
                {item.label}
              </p>
              <div className="mt-2 flex flex-col gap-0.5 border-l border-neutral-200 pl-4">
                {children.map((child) => (
                  <Link
                    key={child.href}
                    to={child.href}
                    onClick={onNavigate}
                    className={cn(
                      'py-2 font-serif text-base normal-case tracking-normal text-neutral-600 transition-colors hover:text-neutral-900',
                      isActive(pathname, child.href) && 'text-neutral-900',
                    )}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          )
        }

        return (
          <DropdownMenu key={item.label}>
            <DropdownMenuTrigger
              className={cn(
                'inline-flex items-center gap-1 outline-none',
                linkClass(navItemActive(pathname, item), false),
                'data-popup-open:text-neutral-900 data-popup-open:after:scale-x-100',
              )}
            >
              {item.label}
              <ChevronDownIcon className="size-3 opacity-60" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="center"
              sideOffset={14}
              className="min-w-44 rounded-none border border-neutral-200 bg-white p-1.5 shadow-lg ring-0"
            >
              {children.map((child) => (
                <DropdownMenuItem
                  key={child.href}
                  className="rounded-sm font-serif text-[0.95rem] normal-case tracking-normal text-neutral-700 focus:bg-neutral-50"
                  render={
                    <Link
                      to={child.href}
                      onClick={onNavigate}
                      className="block w-full"
                    />
                  }
                  nativeButton={false}
                >
                  {child.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      })}
    </nav>
  )
}
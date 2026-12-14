import { env } from '@/env'

export type NavItem = {
  label: string
  href?: string
  children?: { label: string; href: string }[]
}

export const siteConfig = {
  name: env.appName,
  description:
    'Private chef experiences for couples and small groups — refined menus, intimate settings, and hospitality that feels personal.',
  phone: '+123-456-7890',
  phoneAlt: '+098-765-4321',
  email: 'reservation@abbie.com',
  emailAlt: 'book@abbie.com',
  address: 'Rainbow Street, 24/11 ST, Pluto, East Jupiter',
  addressAlt: 'Surabaya Street, 2405 ST, Pluto East, Jupiter',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Bio', href: '/bio' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'Media', href: '/media' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],
}
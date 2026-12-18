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
  phone: '(415) 810-1391',
  phoneAlt: '+14158101391',
  social: {
    facebook: 'https://www.facebook.com/abigail.greenberg.7',
    instagram: 'https://www.instagram.com/chefmarieabigail/',
  },
  /** Public contact + destination for form/booking/newsletter notifications */
  email: 'chef@chefabbie.com',
  formsInboxEmail: 'chef@chefabbie.com',
  emailAlt: 'chef@chefabbie.com',
  address: 'Rainbow Street, 24/11 ST, Pluto, East Jupiter',
  addressAlt: 'Surabaya Street, 2405 ST, Pluto East, Jupiter',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Chef', href: '/bio' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'Media', href: '/media' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],
}
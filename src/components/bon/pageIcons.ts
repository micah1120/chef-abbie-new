import type { LucideIcon } from 'lucide-react'
import {
  CalendarDaysIcon,
  ChefHatIcon,
  ClapperboardIcon,
  ImagesIcon,
  MailIcon,
  UserRoundIcon,
  UtensilsCrossedIcon,
} from 'lucide-react'

import { VintageFilmCameraIcon } from '@/components/icons/VintageFilmCameraIcon'

/** Icons for main page titles (PageIntro `title` string). */
export const pageTitleIcons: Record<string, LucideIcon> = {
  Bio: UserRoundIcon,
  Chef: UserRoundIcon,
  Contact: MailIcon,
  Events: CalendarDaysIcon,
  Media: VintageFilmCameraIcon as LucideIcon,
  Recipes: UtensilsCrossedIcon,
  'About Abbie': UserRoundIcon,
  'Abbie Gallery': ImagesIcon,
  'Abbie Menu': ChefHatIcon,
  'Abbie Article': ClapperboardIcon,
}

export function iconForPageTitle(title: string): LucideIcon | undefined {
  return pageTitleIcons[title]
}
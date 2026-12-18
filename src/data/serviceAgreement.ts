import { siteConfig } from '@/config/site'

/** Client-facing tiers — align with Book Chef modal party sizes. */
export type AgreementPartyTier = 'couple' | 'intimate' | 'small'

export type AgreementPartyConfig = {
  id: AgreementPartyTier
  label: string
  guestRangeLabel: string
  guestMin: number
  guestMax: number
  defaultGuests: number
  /** Chef service fee per seated guest (USD). Tune before sending links. */
  perGuestServiceUsd: number
  /** Estimated grocery allowance per guest (billed at cost; shown as planning estimate). */
  perGuestGroceriesEstimateUsd: number
  serviceSummary: string
  menuNote: string
}

export const agreementPartyTiers: Record<AgreementPartyTier, AgreementPartyConfig> =
  {
    couple: {
      id: 'couple',
      label: 'Couple',
      guestRangeLabel: '2 guests',
      guestMin: 2,
      guestMax: 2,
      defaultGuests: 2,
      perGuestServiceUsd: 195,
      perGuestGroceriesEstimateUsd: 45,
      serviceSummary:
        'Private in-home dinner for two: multi-course menu, cooking, table service, and standard kitchen reset after the meal.',
      menuNote:
        'Menu is finalized together after booking. Wine pairing and premium upgrades are quoted separately if requested.',
    },
    intimate: {
      id: 'intimate',
      label: 'Intimate dinner',
      guestRangeLabel: '3–4 guests',
      guestMin: 3,
      guestMax: 4,
      defaultGuests: 4,
      perGuestServiceUsd: 175,
      perGuestGroceriesEstimateUsd: 42,
      serviceSummary:
        'Chef-led dinner at your table for a small group: coursed menu, on-site cooking, service through dessert, and kitchen tidy-down.',
      menuNote:
        'Final guest count and allergies must be confirmed at least 7 days before the event for menu locking and market ordering.',
    },
    small: {
      id: 'small',
      label: 'Small gathering',
      guestRangeLabel: '5–8 guests',
      guestMin: 5,
      guestMax: 8,
      defaultGuests: 6,
      perGuestServiceUsd: 155,
      perGuestGroceriesEstimateUsd: 38,
      serviceSummary:
        'Family-style or coursed service for up to eight guests, with prep on site, staffing for the meal, and clean-down of work areas used.',
      menuNote:
        'Larger groups may use shared platters or staggered courses; equipment needs are confirmed during the kitchen walk-through.',
    },
  }

export const agreementTerms = {
  depositPercent: 40,
  balanceDueNote:
    'Remaining balance is due no later than 48 hours before the event unless otherwise written in your quote.',
  quoteValidityDays: 14,
  finalGuestCountDays: 7,
  chefBusinessName: `Chef ${siteConfig.name}`,
  chefEmail: siteConfig.email,
  serviceArea: 'San Francisco Bay Area (travel beyond core zones may incur a fee quoted in advance)',
  governingLaw: 'State of California',
} as const

export const cancellationTiers = [
  {
    window: 'More than 30 days before the event',
    client: 'Deposit refunded, less a $150 administrative fee and any non-recoverable specialty orders already placed.',
  },
  {
    window: '15–30 days before',
    client: 'Deposit is retained; any pre-ordered specialty ingredients are billed at cost.',
  },
  {
    window: '7–14 days before',
    client: '50% of the total contracted service fee is due; deposit is applied.',
  },
  {
    window: 'Fewer than 7 days before',
    client: 'Full contracted service fee is due; ingredients and labor are committed.',
  },
] as const

export function clampGuests(tier: AgreementPartyTier, guests: number) {
  const { guestMin, guestMax } = agreementPartyTiers[tier]
  return Math.min(guestMax, Math.max(guestMin, guests))
}

export function quoteForParty(tier: AgreementPartyTier, guestCount: number) {
  const config = agreementPartyTiers[tier]
  const guests = clampGuests(tier, guestCount)
  const serviceSubtotal = guests * config.perGuestServiceUsd
  const groceriesEstimate = guests * config.perGuestGroceriesEstimateUsd
  const depositUsd = Math.round(
    (serviceSubtotal * agreementTerms.depositPercent) / 100,
  )
  const balanceUsd = serviceSubtotal - depositUsd

  return {
    guests,
    serviceSubtotal,
    groceriesEstimate,
    depositUsd,
    balanceUsd,
    planningTotalEstimate: serviceSubtotal + groceriesEstimate,
  }
}

export function formatUsd(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}
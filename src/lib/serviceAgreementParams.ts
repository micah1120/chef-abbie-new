import type { AgreementPartyTier } from '@/data/serviceAgreement'
import {
  agreementPartyTiers,
  clampGuests,
} from '@/data/serviceAgreement'

const tierIds = new Set<AgreementPartyTier>(['couple', 'intimate', 'small'])

export type AgreementUrlParams = {
  tier: AgreementPartyTier
  guests: number
  clientName: string
  eventDate: string
  email: string
}

export function parseAgreementSearchParams(
  search: string,
): AgreementUrlParams | null {
  const params = new URLSearchParams(search)
  const tierRaw = params.get('tier')?.trim()
  if (!tierRaw || !tierIds.has(tierRaw as AgreementPartyTier)) {
    return null
  }
  const tier = tierRaw as AgreementPartyTier
  const guestsRaw = params.get('guests')
  const guestsParsed = guestsRaw ? Number.parseInt(guestsRaw, 10) : NaN
  const guests = Number.isFinite(guestsParsed)
    ? clampGuests(tier, guestsParsed)
    : agreementPartyTiers[tier].defaultGuests

  return {
    tier,
    guests,
    clientName: params.get('name')?.trim() ?? '',
    eventDate: params.get('date')?.trim() ?? '',
    email: params.get('email')?.trim() ?? '',
  }
}

export function buildAgreementPath(params: Partial<AgreementUrlParams>) {
  const q = new URLSearchParams()
  if (params.tier) q.set('tier', params.tier)
  if (params.guests) q.set('guests', String(params.guests))
  if (params.clientName) q.set('name', params.clientName)
  if (params.eventDate) q.set('date', params.eventDate)
  if (params.email) q.set('email', params.email)
  const query = q.toString()
  return `/private-chef-agreement${query ? `?${query}` : ''}`
}
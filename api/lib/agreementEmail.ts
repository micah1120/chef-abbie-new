import type { VercelRequest } from '@vercel/node'

const tierDefaultGuests: Record<string, number> = {
  couple: 2,
  intimate: 4,
  small: 6,
}

export type AgreementEmailBooking = {
  first_name: string
  last_name: string
  email: string
  party_size: string
  event_date: string
}

export function siteOriginFromRequest(req: VercelRequest): string {
  const fromEnv =
    process.env.SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (fromEnv) {
    const normalized = fromEnv.replace(/\/$/, '')
    return normalized.startsWith('http')
      ? normalized
      : `https://${normalized}`
  }

  const hostHeader = req.headers['x-forwarded-host'] || req.headers.host
  const host = Array.isArray(hostHeader) ? hostHeader[0] : hostHeader
  if (!host) return ''

  const protoHeader = req.headers['x-forwarded-proto']
  const proto = Array.isArray(protoHeader)
    ? protoHeader[0]
    : protoHeader || 'https'

  return `${proto}://${host}`
}

export function agreementUrlForBookingInput(
  origin: string,
  booking: AgreementEmailBooking,
): string | null {
  const tier = booking.party_size
  if (!tierDefaultGuests[tier] || !origin) return null

  const params = new URLSearchParams()
  params.set('tier', tier)
  params.set('guests', String(tierDefaultGuests[tier]))
  const name = `${booking.first_name} ${booking.last_name}`.trim()
  if (name) params.set('name', name)
  if (booking.event_date) params.set('date', booking.event_date)
  if (booking.email?.trim()) params.set('email', booking.email.trim())

  return `${origin.replace(/\/$/, '')}/private-chef-agreement?${params.toString()}`
}

export function agreementEmailContent(
  firstName: string,
  agreementUrl: string,
) {
  const subject = 'Please kindly review and sign your service agreement.'
  const text = `Hi ${firstName},

Please use the link below to review your private chef service agreement, sign electronically, and pay your deposit to secure your date:

${agreementUrl}

If anything looks off or you have questions, reply to this email and we will adjust the details together.

Warmly,
Chef Abbie`

  return { subject, text }
}
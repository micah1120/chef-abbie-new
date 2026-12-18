import type { BookingRecord } from '@/types/admin'

import { agreementPartyTiers, type AgreementPartyTier } from '@/data/serviceAgreement'

import { buildAgreementPath } from '@/lib/serviceAgreementParams'

export function bookingPartyToTier(
  partySize: string,
): AgreementPartyTier | null {
  if (
    partySize === 'couple' ||
    partySize === 'intimate' ||
    partySize === 'small'
  ) {
    return partySize
  }
  return null
}

export function agreementUrlForBooking(
  booking: BookingRecord,
  origin = typeof window !== 'undefined' ? window.location.origin : '',
): string | null {
  const tier = bookingPartyToTier(booking.party_size)
  if (!tier || !origin) return null

  const path = buildAgreementPath({
    tier,
    guests: agreementPartyTiers[tier].defaultGuests,
    clientName: `${booking.first_name} ${booking.last_name}`.trim(),
    eventDate: booking.event_date,
    email: booking.email,
  })

  return `${origin}${path}`
}

function agreementMailto(booking: BookingRecord, url: string, clientEmail: string) {
  const subject = 'Please kindly review and sign your service agreement.'
  const body = `Hi ${booking.first_name},

Please use the link below to review your private chef service agreement, sign electronically, and pay your deposit to secure your date:

${url}

If anything looks off or you have questions, reply to this email and we will adjust the details together.

Warmly,
Chef Abbie`

  window.location.href = `mailto:${clientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export type SendAgreementResult =
  | { ok: true; mode: 'email'; clientEmail: string }
  | { ok: true; mode: 'mailto'; clientEmail: string }
  | { ok: false; reason: string }

/** Sends via Resend when configured; otherwise opens the local mail app. */
export async function sendAgreementForBooking(
  booking: BookingRecord,
  accessToken: string,
): Promise<SendAgreementResult> {
  const clientEmail = booking.email?.trim()
  if (!clientEmail) {
    return { ok: false, reason: 'This booking has no client email on file.' }
  }

  const url = agreementUrlForBooking(booking)
  if (!url) {
    return { ok: false, reason: 'This party size cannot be linked to an agreement yet.' }
  }

  const res = await fetch('/api/admin/send-agreement', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      first_name: booking.first_name,
      last_name: booking.last_name,
      email: booking.email,
      party_size: booking.party_size,
      event_date: booking.event_date,
    }),
  })

  const payload = (await res.json().catch(() => ({}))) as {
    error?: string
    agreementUrl?: string
  }

  if (res.ok) {
    return { ok: true, mode: 'email', clientEmail }
  }

  if (res.status === 503) {
    agreementMailto(booking, payload.agreementUrl || url, clientEmail)
    return { ok: true, mode: 'mailto', clientEmail }
  }

  return {
    ok: false,
    reason: payload.error || `Could not send (${res.status})`,
  }
}
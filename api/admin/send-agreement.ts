import type { VercelRequest, VercelResponse } from '@vercel/node'

import {
  agreementEmailContent,
  agreementUrlForBookingInput,
  siteOriginFromRequest,
  type AgreementEmailBooking,
} from '../lib/agreementEmail'
import { requireAdminUser } from '../lib/adminAuth'
import { backendUnavailable, requirePost } from '../lib/http'
import { sendClientEmail } from '../lib/sendClientEmail'
import { CHEF_FORMS_INBOX } from '../lib/siteEmail'
import { isBackendConfigured } from '../lib/supabaseAdmin'

function parseBody(body: unknown): AgreementEmailBooking | null {
  if (!body || typeof body !== 'object') return null
  const data = body as Record<string, unknown>
  const first_name =
    typeof data.first_name === 'string' ? data.first_name.trim() : ''
  const last_name =
    typeof data.last_name === 'string' ? data.last_name.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const party_size =
    typeof data.party_size === 'string' ? data.party_size.trim() : ''
  const event_date =
    typeof data.event_date === 'string' ? data.event_date.trim() : ''
  if (!first_name || !email || !party_size) return null
  return { first_name, last_name, email, party_size, event_date }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return

  if (!isBackendConfigured()) {
    return backendUnavailable(res)
  }

  const user = await requireAdminUser(req, res)
  if (!user) return

  const booking = parseBody(req.body)
  if (!booking) {
    return res.status(400).json({ error: 'Invalid booking payload' })
  }

  const origin = siteOriginFromRequest(req)
  const agreementUrl = agreementUrlForBookingInput(origin, booking)
  if (!agreementUrl) {
    return res.status(400).json({ error: 'Could not build agreement link' })
  }

  const { subject, text } = agreementEmailContent(booking.first_name, agreementUrl)

  const result = await sendClientEmail({
    to: booking.email,
    subject,
    text,
    replyTo: CHEF_FORMS_INBOX,
  })

  if (!result.sent) {
    return res.status(result.error?.includes('not configured') ? 503 : 502).json({
      error: result.error || 'Could not send email',
      agreementUrl,
    })
  }

  return res.status(200).json({ ok: true, agreementUrl })
}
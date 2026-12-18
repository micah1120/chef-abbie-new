import type { VercelRequest, VercelResponse } from '@vercel/node'

import { buildAgreementPdf } from './lib/buildAgreementPdf'
import { backendUnavailable, requirePost } from './lib/http'
import {
  findBookingIdForAgreement,
  insertSignedAgreement,
} from './lib/signedAgreementDb'
import { sendSignedAgreementEmails } from './lib/sendSignedAgreementEmails'
import { isBackendConfigured } from './lib/supabaseAdmin'

type Body = {
  tier?: string
  guest_count?: number
  signer_name?: string
  signer_email?: string
  event_date?: string
  service_subtotal_usd?: number
  deposit_usd?: number
  signature_data_url?: string
  signed_at?: string
}

function parseBody(body: unknown) {
  if (!body || typeof body !== 'object') return null
  const d = body as Body
  const tier = typeof d.tier === 'string' ? d.tier.trim() : ''
  const guest_count =
    typeof d.guest_count === 'number' ? Math.floor(d.guest_count) : NaN
  const signer_name =
    typeof d.signer_name === 'string' ? d.signer_name.trim() : ''
  const signer_email =
    typeof d.signer_email === 'string' ? d.signer_email.trim() : ''
  const signature_data_url =
    typeof d.signature_data_url === 'string' ? d.signature_data_url : ''
  const service_subtotal_usd =
    typeof d.service_subtotal_usd === 'number'
      ? Math.round(d.service_subtotal_usd)
      : NaN
  const deposit_usd =
    typeof d.deposit_usd === 'number' ? Math.round(d.deposit_usd) : NaN
  const event_date =
    typeof d.event_date === 'string' && d.event_date.trim()
      ? d.event_date.trim()
      : undefined
  const signed_at =
    typeof d.signed_at === 'string' && d.signed_at.trim()
      ? d.signed_at.trim()
      : new Date().toISOString()

  if (
    !tier ||
    !signer_name ||
    !signer_email ||
    !signature_data_url.startsWith('data:image') ||
    !Number.isFinite(guest_count) ||
    !Number.isFinite(service_subtotal_usd) ||
    !Number.isFinite(deposit_usd)
  ) {
    return null
  }

  return {
    tier,
    guest_count,
    signer_name,
    signer_email,
    event_date,
    service_subtotal_usd,
    deposit_usd,
    signature_data_url,
    signed_at,
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return

  if (!isBackendConfigured()) {
    return backendUnavailable(res)
  }

  const payload = parseBody(req.body)
  if (!payload) {
    return res.status(400).json({ error: 'Invalid signed agreement payload' })
  }

  const booking_request_id = await findBookingIdForAgreement({
    email: payload.signer_email,
    event_date: payload.event_date ?? null,
  })

  const pdfBytes = await buildAgreementPdf({
    signerName: payload.signer_name,
    signerEmail: payload.signer_email,
    tier: payload.tier,
    guestCount: payload.guest_count,
    eventDate: payload.event_date,
    serviceSubtotalUsd: payload.service_subtotal_usd,
    depositUsd: payload.deposit_usd,
    signedAtIso: payload.signed_at,
    signatureDataUrl: payload.signature_data_url,
  })

  const pdfBase64 = Buffer.from(pdfBytes).toString('base64')

  const stored = await insertSignedAgreement({
    booking_request_id,
    tier: payload.tier,
    guest_count: payload.guest_count,
    signer_name: payload.signer_name,
    signer_email: payload.signer_email,
    event_date: payload.event_date ?? null,
    service_subtotal_usd: payload.service_subtotal_usd,
    deposit_usd: payload.deposit_usd,
    signature_data_url: payload.signature_data_url,
    signed_at: payload.signed_at,
  })

  if (!stored) {
    return res.status(500).json({ error: 'Could not save signed agreement' })
  }

  const emailResult = await sendSignedAgreementEmails({
    clientEmail: payload.signer_email,
    clientName: payload.signer_name,
    pdfBase64,
  })

  return res.status(201).json({
    ok: true,
    id: stored.id,
    pdfBase64,
    email: emailResult,
  })
}
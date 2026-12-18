import type { VercelRequest, VercelResponse } from '@vercel/node'

import { requireAdminUser } from '../lib/adminAuth'
import { buildAgreementPdf } from '../lib/buildAgreementPdf'
import { backendUnavailable, methodNotAllowed } from '../lib/http'
import { getSignedAgreementById } from '../lib/signedAgreementDb'
import { isBackendConfigured } from '../lib/supabaseAdmin'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return methodNotAllowed(res, ['GET'])
  }

  if (!isBackendConfigured()) {
    return backendUnavailable(res)
  }

  const user = await requireAdminUser(req, res)
  if (!user) return

  const id = typeof req.query.id === 'string' ? req.query.id : ''
  if (!id) {
    return res.status(400).json({ error: 'Missing id' })
  }

  const row = await getSignedAgreementById(id)
  if (!row) {
    return res.status(404).json({ error: 'Agreement not found' })
  }

  const pdfBytes = await buildAgreementPdf({
    signerName: row.signer_name,
    signerEmail: row.signer_email,
    tier: row.tier,
    guestCount: row.guest_count,
    eventDate: row.event_date ?? undefined,
    serviceSubtotalUsd: row.service_subtotal_usd,
    depositUsd: row.deposit_usd,
    signedAtIso: row.signed_at,
    signatureDataUrl: row.signature_data_url,
  })

  const filename = `service-agreement-${row.signer_name.replace(/\s+/g, '-').toLowerCase()}.pdf`
  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
  return res.status(200).send(Buffer.from(pdfBytes))
}
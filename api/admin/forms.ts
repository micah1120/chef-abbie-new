import type { VercelRequest, VercelResponse } from '@vercel/node'

import { requireAdminUser } from '../lib/adminAuth'
import {
  listBookingRequests,
  listContactSubmissions,
  listNewsletterSignups,
} from '../lib/adminDb'
import { listSignedAgreements } from '../lib/signedAgreementDb'
import { backendUnavailable, methodNotAllowed } from '../lib/http'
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

  const [bookings, contacts, signups, signedAgreements] = await Promise.all([
    listBookingRequests(),
    listContactSubmissions(),
    listNewsletterSignups(),
    listSignedAgreements(),
  ])

  if (
    bookings === null ||
    contacts === null ||
    signups === null ||
    signedAgreements === null
  ) {
    return res.status(500).json({ error: 'Could not load submissions' })
  }

  return res.status(200).json({
    bookings,
    contacts,
    signups,
    signedAgreements,
    loadedAt: new Date().toISOString(),
  })
}
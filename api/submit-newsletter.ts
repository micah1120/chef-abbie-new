import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertNewsletterSignup } from './lib/appDb'
import { backendUnavailable, requirePost } from './lib/http'
import { notifyFormsInbox } from './lib/notifyFormsInbox'
import { isBackendConfigured } from './lib/supabaseAdmin'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return

  if (!isBackendConfigured()) {
    return backendUnavailable(res)
  }

  const body = req.body as { email?: string } | undefined
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email' })
  }

  const result = await insertNewsletterSignup(email)
  if (!result.stored) {
    return res.status(500).json({ error: 'Could not save signup' })
  }

  if (!result.duplicate) {
    void notifyFormsInbox({
      subject: `Newsletter signup: ${email}`,
      replyTo: email,
      text: `New newsletter subscriber:\n\n${email}`,
    })
  }

  return res.status(201).json({ ok: true, duplicate: result.duplicate })
}
import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertContactSubmission } from './lib/appDb'
import { backendUnavailable, requirePost } from './lib/http'
import { notifyFormsInbox } from './lib/notifyFormsInbox'
import { isBackendConfigured } from './lib/supabaseAdmin'

type Body = {
  name?: string
  email?: string
  message?: string
  phone?: string
}

type ContactBody = {
  name: string
  email: string
  message: string
  phone?: string
}

function parseBody(body: unknown): ContactBody | null {
  if (!body || typeof body !== 'object') return null
  const data = body as Body
  const name = typeof data.name === 'string' ? data.name.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const message = typeof data.message === 'string' ? data.message.trim() : ''
  const phone =
    typeof data.phone === 'string' && data.phone.trim()
      ? data.phone.trim()
      : undefined
  if (!name || !email || !message) return null
  return { name, email, message, phone }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requirePost(req, res)) return

  if (!isBackendConfigured()) {
    return backendUnavailable(res)
  }

  const payload = parseBody(req.body)
  if (!payload) {
    return res.status(400).json({ error: 'Invalid payload' })
  }

  const result = await insertContactSubmission(payload)
  if (!result.stored) {
    return res.status(500).json({ error: 'Could not save submission' })
  }

  const phoneLine = payload.phone ? `\nPhone: ${payload.phone}` : ''
  void notifyFormsInbox({
    subject: `Contact form: ${payload.name}`,
    replyTo: payload.email,
    text: `New contact message\n\nName: ${payload.name}\nEmail: ${payload.email}${phoneLine}\n\n${payload.message}`,
  })

  return res.status(201).json({ ok: true })
}
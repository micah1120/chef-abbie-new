import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertContactSubmission } from './lib/appDb'
import { backendUnavailable, requirePost } from './lib/http'
import { isBackendConfigured } from './lib/supabaseAdmin'

type Body = {
  name?: string
  email?: string
  message?: string
}

function parseBody(body: unknown): ContactBody | null {
  if (!body || typeof body !== 'object') return null
  const data = body as Body
  const name = typeof data.name === 'string' ? data.name.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const message = typeof data.message === 'string' ? data.message.trim() : ''
  if (!name || !email || !message) return null
  return { name, email, message }
}

type ContactBody = { name: string; email: string; message: string }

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

  return res.status(201).json({ ok: true })
}
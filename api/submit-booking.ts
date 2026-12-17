import type { VercelRequest, VercelResponse } from '@vercel/node'

import { insertBookingRequest, type BookingRow } from './lib/appDb'
import { backendUnavailable, requirePost } from './lib/http'
import { notifyFormsInbox } from './lib/notifyFormsInbox'
import { isBackendConfigured } from './lib/supabaseAdmin'

const PARTY_LABELS: Record<BookingRow['party_size'], string> = {
  couple: 'Couple (2 guests)',
  intimate: 'Intimate dinner (3–4 guests)',
  small: 'Small gathering (5–8 guests)',
}

const PARTY_IDS = new Set(['couple', 'intimate', 'small'])

type Body = {
  partySize?: string
  date?: string
  time?: string
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  notes?: string
}

function parseBody(body: unknown): BookingRow | null {
  if (!body || typeof body !== 'object') return null
  const data = body as Body

  const partySize = typeof data.partySize === 'string' ? data.partySize.trim() : ''
  if (!PARTY_IDS.has(partySize)) return null

  const eventDate = typeof data.date === 'string' ? data.date.trim() : ''
  const eventTime = typeof data.time === 'string' ? data.time.trim() : ''
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) return null
  if (!/^\d{2}:\d{2}(:\d{2})?$/.test(eventTime)) return null

  const firstName = typeof data.firstName === 'string' ? data.firstName.trim() : ''
  const lastName = typeof data.lastName === 'string' ? data.lastName.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const phone = typeof data.phone === 'string' ? data.phone.trim() : ''
  const notes = typeof data.notes === 'string' ? data.notes.trim() : ''

  if (!firstName || !lastName || !email || !phone) return null

  return {
    party_size: partySize as BookingRow['party_size'],
    event_date: eventDate,
    event_time: eventTime.length === 5 ? `${eventTime}:00` : eventTime,
    first_name: firstName,
    last_name: lastName,
    email,
    phone,
    notes: notes || undefined,
  }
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

  const result = await insertBookingRequest(payload)
  if (!result.stored) {
    return res.status(500).json({ error: 'Could not save booking request' })
  }

  const guestName = `${payload.first_name} ${payload.last_name}`.trim()
  const notesLine = payload.notes ? `\n\nNotes:\n${payload.notes}` : ''
  void notifyFormsInbox({
    subject: `Booking request: ${guestName} — ${payload.event_date}`,
    replyTo: payload.email,
    text: [
      'New Book Chef request',
      '',
      `Party: ${PARTY_LABELS[payload.party_size]}`,
      `When: ${payload.event_date} at ${payload.event_time}`,
      '',
      `Name: ${guestName}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      notesLine,
    ].join('\n'),
  })

  return res.status(201).json({ ok: true })
}
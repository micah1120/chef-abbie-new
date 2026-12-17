import { getSupabaseAdmin } from './supabaseAdmin'

export type ContactRow = {
  name: string
  email: string
  message: string
  phone?: string
}

export type BookingRow = {
  party_size: 'couple' | 'intimate' | 'small'
  event_date: string
  event_time: string
  first_name: string
  last_name: string
  email: string
  phone: string
  notes?: string
}

export async function insertContactSubmission(
  row: ContactRow,
): Promise<{ stored: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false }

  const { error } = await supabase.from('contact_submissions').insert({
    name: row.name,
    email: row.email,
    message: row.message,
    phone: row.phone?.trim() || null,
  })

  if (error) {
    console.error('insertContactSubmission', error.message, error.code, error.hint ?? '')
    return { stored: false }
  }
  return { stored: true }
}

export async function insertBookingRequest(
  row: BookingRow,
): Promise<{ stored: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false }

  const { error } = await supabase.from('booking_requests').insert({
    party_size: row.party_size,
    event_date: row.event_date,
    event_time: row.event_time,
    first_name: row.first_name,
    last_name: row.last_name,
    email: row.email,
    phone: row.phone,
    notes: row.notes?.trim() || null,
  })

  if (error) {
    console.error('insertBookingRequest', error.message)
    return { stored: false }
  }
  return { stored: true }
}

export async function insertNewsletterSignup(
  email: string,
): Promise<{ stored: boolean; duplicate: boolean }> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return { stored: false, duplicate: false }

  const { error } = await supabase.from('newsletter_signups').insert({ email })

  if (error) {
    if (error.code === '23505') {
      return { stored: true, duplicate: true }
    }
    console.error('insertNewsletterSignup', error.message)
    return { stored: false, duplicate: false }
  }
  return { stored: true, duplicate: false }
}
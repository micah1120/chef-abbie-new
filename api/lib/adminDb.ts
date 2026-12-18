import { getSupabaseAdmin } from './supabaseAdmin'

const LIST_LIMIT = 250

export type BookingRecord = {
  id: string
  party_size: string
  event_date: string
  event_time: string
  first_name: string
  last_name: string
  email: string
  phone: string
  notes: string | null
  status: string
  created_at: string
}

export type ContactRecord = {
  id: string
  name: string
  email: string
  message: string
  phone: string | null
  created_at: string
}

export type NewsletterRecord = {
  id: string
  email: string
  created_at: string
}

export async function listBookingRequests(): Promise<BookingRecord[] | null> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('booking_requests')
    .select(
      'id, party_size, event_date, event_time, first_name, last_name, email, phone, notes, status, created_at',
    )
    .order('created_at', { ascending: false })
    .limit(LIST_LIMIT)

  if (error) {
    console.error('listBookingRequests', error.message)
    return null
  }
  return (data ?? []) as BookingRecord[]
}

export async function listContactSubmissions(): Promise<ContactRecord[] | null> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('contact_submissions')
    .select('id, name, email, message, phone, created_at')
    .order('created_at', { ascending: false })
    .limit(LIST_LIMIT)

  if (error) {
    console.error('listContactSubmissions', error.message)
    return null
  }
  return (data ?? []) as ContactRecord[]
}

export async function listNewsletterSignups(): Promise<NewsletterRecord[] | null> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('newsletter_signups')
    .select('id, email, created_at')
    .order('created_at', { ascending: false })
    .limit(LIST_LIMIT)

  if (error) {
    console.error('listNewsletterSignups', error.message)
    return null
  }
  return (data ?? []) as NewsletterRecord[]
}
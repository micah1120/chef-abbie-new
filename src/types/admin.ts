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

export type SignedAgreementRecord = {
  id: string
  booking_request_id: string | null
  tier: string
  guest_count: number
  signer_name: string
  signer_email: string
  event_date: string | null
  service_subtotal_usd: number
  deposit_usd: number
  signed_at: string
  created_at: string
}

export type AdminFormsPayload = {
  bookings: BookingRecord[]
  contacts: ContactRecord[]
  signups: NewsletterRecord[]
  signedAgreements: SignedAgreementRecord[]
  loadedAt: string
}
import { getSupabaseAdmin } from './supabaseAdmin'

export type SignedAgreementRow = {
  id: string
  booking_request_id: string | null
  tier: string
  guest_count: number
  signer_name: string
  signer_email: string
  event_date: string | null
  service_subtotal_usd: number
  deposit_usd: number
  signature_data_url: string
  signed_at: string
  created_at: string
}

export type InsertSignedAgreement = {
  booking_request_id?: string | null
  tier: string
  guest_count: number
  signer_name: string
  signer_email: string
  event_date?: string | null
  service_subtotal_usd: number
  deposit_usd: number
  signature_data_url: string
  signed_at: string
}

export async function findBookingIdForAgreement(input: {
  email: string
  event_date?: string | null
}): Promise<string | null> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  let query = supabase
    .from('booking_requests')
    .select('id')
    .eq('email', input.email.trim())
    .order('created_at', { ascending: false })

  if (input.event_date) {
    query = query.eq('event_date', input.event_date)
  }

  const { data, error } = await query.limit(1)
  if (error || !data?.length) return null
  return data[0].id as string
}

export async function insertSignedAgreement(
  row: InsertSignedAgreement,
): Promise<SignedAgreementRow | null> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('signed_agreements')
    .insert({
      booking_request_id: row.booking_request_id ?? null,
      tier: row.tier,
      guest_count: row.guest_count,
      signer_name: row.signer_name,
      signer_email: row.signer_email,
      event_date: row.event_date || null,
      service_subtotal_usd: row.service_subtotal_usd,
      deposit_usd: row.deposit_usd,
      signature_data_url: row.signature_data_url,
      signed_at: row.signed_at,
    })
    .select(
      'id, booking_request_id, tier, guest_count, signer_name, signer_email, event_date, service_subtotal_usd, deposit_usd, signature_data_url, signed_at, created_at',
    )
    .single()

  if (error) {
    console.error('insertSignedAgreement', error.message)
    return null
  }
  return data as SignedAgreementRow
}

export async function listSignedAgreements(): Promise<
  Omit<SignedAgreementRow, 'signature_data_url'>[] | null
> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('signed_agreements')
    .select(
      'id, booking_request_id, tier, guest_count, signer_name, signer_email, event_date, service_subtotal_usd, deposit_usd, signed_at, created_at',
    )
    .order('signed_at', { ascending: false })
    .limit(250)

  if (error) {
    console.error('listSignedAgreements', error.message)
    return null
  }
  return (data ?? []) as Omit<SignedAgreementRow, 'signature_data_url'>[]
}

export async function getSignedAgreementById(
  id: string,
): Promise<SignedAgreementRow | null> {
  const supabase = getSupabaseAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('signed_agreements')
    .select(
      'id, booking_request_id, tier, guest_count, signer_name, signer_email, event_date, service_subtotal_usd, deposit_usd, signature_data_url, signed_at, created_at',
    )
    .eq('id', id)
    .maybeSingle()

  if (error || !data) return null
  return data as SignedAgreementRow
}
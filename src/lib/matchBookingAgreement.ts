import type { SignedAgreementRecord } from '@/types/admin'
import type { BookingRecord } from '@/types/admin'

export function agreementForBooking(
  booking: BookingRecord,
  agreements: SignedAgreementRecord[],
): SignedAgreementRecord | undefined {
  const byBooking = agreements.find(
    (row) => row.booking_request_id && row.booking_request_id === booking.id,
  )
  if (byBooking) return byBooking

  const email = booking.email.trim().toLowerCase()
  const matches = agreements.filter(
    (row) => row.signer_email.trim().toLowerCase() === email,
  )
  if (!matches.length) return undefined

  const withDate = matches.find(
    (row) => row.event_date && row.event_date === booking.event_date,
  )
  return withDate ?? matches[0]
}
import type { BookingRequestValues } from '@/lib/schemas/booking'
import { ApiSubmitError } from '@/lib/submitContact'

const BOOKING_DEMO_KEY = 'chef-booking-demo'

export function saveBookingDemo(values: BookingRequestValues) {
  try {
    sessionStorage.setItem(
      BOOKING_DEMO_KEY,
      JSON.stringify({ ...values, savedAt: new Date().toISOString() }),
    )
  } catch {
    /* ignore quota */
  }
}

/** POST booking request. 503 = no Supabase yet — caller may treat as demo-ok. */
export async function deliverBooking(
  values: BookingRequestValues,
): Promise<{ stored: boolean; demo: boolean }> {
  saveBookingDemo(values)

  try {
    const response = await fetch('/api/submit-booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })

    if (response.status === 503) {
      return { stored: false, demo: true }
    }

    if (!response.ok) {
      const text = await response.text()
      throw new ApiSubmitError(text || response.statusText, response.status)
    }

    return { stored: true, demo: false }
  } catch (error) {
    if (error instanceof ApiSubmitError) throw error
    throw new ApiSubmitError('Network error', 0)
  }
}
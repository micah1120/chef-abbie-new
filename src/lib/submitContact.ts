import type { ContactFormValues } from '@/lib/schemas/contact'

const CONTACT_DEMO_KEY = 'starter-contact-demo'

export function saveContactDemo(values: ContactFormValues) {
  try {
    sessionStorage.setItem(
      CONTACT_DEMO_KEY,
      JSON.stringify({ ...values, savedAt: new Date().toISOString() }),
    )
  } catch {
    /* ignore quota */
  }
}

export class ApiSubmitError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiSubmitError'
    this.status = status
  }
}

/** POST contact form. 503 = no Supabase yet — caller may treat as demo-ok. */
export async function deliverContact(
  values: ContactFormValues,
): Promise<{ stored: boolean; demo: boolean }> {
  saveContactDemo(values)

  try {
    const response = await fetch('/api/submit-contact', {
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
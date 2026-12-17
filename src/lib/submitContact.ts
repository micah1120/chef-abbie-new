import type { ContactFormValues } from '@/lib/schemas/contact'
import type { ContactPageValues } from '@/lib/schemas/contactPage'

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

export function contactPageToApi(values: ContactPageValues): ContactFormValues {
  return {
    name: `${values.firstName} ${values.lastName}`.trim(),
    email: values.email,
    message: values.message,
    phone: values.phone?.trim() || undefined,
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
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        message: values.message,
        phone: values.phone,
      }),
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

export async function deliverContactPage(
  values: ContactPageValues,
): Promise<{ stored: boolean; demo: boolean }> {
  return deliverContact(contactPageToApi(values))
}
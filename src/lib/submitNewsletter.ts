import { ApiSubmitError } from '@/lib/submitContact'

const NEWSLETTER_DEMO_KEY = 'chef-newsletter-demo'

export function saveNewsletterDemo(email: string) {
  try {
    sessionStorage.setItem(
      NEWSLETTER_DEMO_KEY,
      JSON.stringify({ email, savedAt: new Date().toISOString() }),
    )
  } catch {
    /* ignore */
  }
}

export async function deliverNewsletterSignup(
  email: string,
): Promise<{ stored: boolean; demo: boolean }> {
  saveNewsletterDemo(email)

  try {
    const response = await fetch('/api/submit-newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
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
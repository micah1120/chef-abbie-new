import { CHEF_FORMS_INBOX, RESEND_FROM } from './siteEmail'

type NotifyInput = {
  subject: string
  text: string
  replyTo?: string
}

/** Sends to chef@chefabbie.com when RESEND_API_KEY is set. Never throws. */
export async function notifyFormsInbox(
  input: NotifyInput,
): Promise<{ sent: boolean }> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.info('notifyFormsInbox skipped (no RESEND_API_KEY):', input.subject)
    return { sent: false }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: [CHEF_FORMS_INBOX],
        reply_to: input.replyTo,
        subject: input.subject,
        text: input.text,
      }),
    })

    if (!response.ok) {
      const body = await response.text()
      console.error('notifyFormsInbox failed', response.status, body.slice(0, 200))
      return { sent: false }
    }

    return { sent: true }
  } catch (error) {
    console.error('notifyFormsInbox error', error)
    return { sent: false }
  }
}
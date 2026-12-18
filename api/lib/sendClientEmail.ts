import { RESEND_FROM } from './siteEmail'

type SendClientEmailInput = {
  to: string
  subject: string
  text: string
  replyTo?: string
}

export async function sendClientEmail(
  input: SendClientEmailInput,
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    return {
      sent: false,
      error: 'Email sending is not configured (RESEND_API_KEY).',
    }
  }

  const to = input.to.trim()
  if (!to) {
    return { sent: false, error: 'Missing recipient email.' }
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
        to: [to],
        reply_to: input.replyTo,
        subject: input.subject,
        text: input.text,
      }),
    })

    if (!response.ok) {
      const body = await response.text()
      console.error('sendClientEmail failed', response.status, body.slice(0, 300))
      return {
        sent: false,
        error: 'The email provider could not send this message. Try again shortly.',
      }
    }

    return { sent: true }
  } catch (error) {
    console.error('sendClientEmail error', error)
    return { sent: false, error: 'Could not reach the email service.' }
  }
}
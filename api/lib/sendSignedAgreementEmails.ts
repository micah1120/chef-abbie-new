import { CHEF_FORMS_INBOX, RESEND_FROM } from './siteEmail'

type SendSignedAgreementEmailsInput = {
  clientEmail: string
  clientName: string
  pdfBase64: string
}

export type EmailStageResult = {
  clientSent: boolean
  chefSent: boolean
  staged: boolean
  message?: string
}

/** Sends PDF to client + chef@chefabbie.com when RESEND_API_KEY is set; otherwise logs and stages. */
export async function sendSignedAgreementEmails(
  input: SendSignedAgreementEmailsInput,
): Promise<EmailStageResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const filename = 'chef-abbie-service-agreement.pdf'
  const subject = `Signed service agreement — ${input.clientName}`
  const text = `Attached is the signed private chef service agreement for ${input.clientName}.

Thank you,
Chef Abbie`

  if (!apiKey) {
    console.info(
      'sendSignedAgreementEmails staged (no RESEND_API_KEY):',
      input.clientEmail,
      CHEF_FORMS_INBOX,
    )
    return {
      clientSent: false,
      chefSent: false,
      staged: true,
      message: 'Email delivery staged — add RESEND_API_KEY to send automatically.',
    }
  }

  const attachment = {
    filename,
    content: input.pdfBase64,
  }

  const sendOne = async (to: string) => {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: [to],
        subject,
        text,
        attachments: [attachment],
      }),
    })
    return response.ok
  }

  try {
    const [clientSent, chefSent] = await Promise.all([
      sendOne(input.clientEmail.trim()),
      sendOne(CHEF_FORMS_INBOX),
    ])
    return { clientSent, chefSent, staged: false }
  } catch (error) {
    console.error('sendSignedAgreementEmails', error)
    return {
      clientSent: false,
      chefSent: false,
      staged: true,
      message: 'Email could not be sent right now.',
    }
  }
}
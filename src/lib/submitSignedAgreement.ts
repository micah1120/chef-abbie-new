import type { AgreementPartyTier } from '@/data/serviceAgreement'

export type SubmitSignedAgreementPayload = {
  tier: AgreementPartyTier
  guest_count: number
  signer_name: string
  signer_email: string
  event_date?: string
  service_subtotal_usd: number
  deposit_usd: number
  signature_data_url: string
  signed_at: string
}

export type SubmitSignedAgreementResult = {
  id: string
  pdfBase64: string
  email: {
    clientSent: boolean
    chefSent: boolean
    staged: boolean
    message?: string
  }
}

export async function submitSignedAgreement(
  payload: SubmitSignedAgreementPayload,
): Promise<SubmitSignedAgreementResult> {
  const res = await fetch('/api/submit-signed-agreement', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const body = (await res.json().catch(() => ({}))) as {
    error?: string
    id?: string
    pdfBase64?: string
    email?: SubmitSignedAgreementResult['email']
  }

  if (!res.ok || !body.id || !body.pdfBase64) {
    throw new Error(body.error || `Could not save agreement (${res.status})`)
  }

  return {
    id: body.id,
    pdfBase64: body.pdfBase64,
    email: body.email ?? {
      clientSent: false,
      chefSent: false,
      staged: true,
      message: 'Email status unknown',
    },
  }
}
import type { AdminFormsPayload } from '@/types/admin'

export async function fetchAdminForms(
  accessToken: string,
): Promise<AdminFormsPayload> {
  const res = await fetch('/api/admin/forms', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/json',
    },
  })

  const body = (await res.json().catch(() => ({}))) as {
    error?: string
  } & Partial<AdminFormsPayload>

  if (!res.ok) {
    throw new Error(body.error || `Request failed (${res.status})`)
  }

  if (
    !body.bookings ||
    !body.contacts ||
    !body.signups ||
    !body.loadedAt ||
    !Array.isArray(body.signedAgreements)
  ) {
    throw new Error('Invalid response from server')
  }

  return body as AdminFormsPayload
}
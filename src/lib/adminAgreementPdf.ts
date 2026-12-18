export async function fetchAdminAgreementPdf(
  agreementId: string,
  accessToken: string,
): Promise<Blob> {
  const res = await fetch(
    `/api/admin/agreement-pdf?id=${encodeURIComponent(agreementId)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string }
    throw new Error(body.error || `Download failed (${res.status})`)
  }
  return res.blob()
}
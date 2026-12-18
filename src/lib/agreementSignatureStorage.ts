import type { AgreementPartyTier } from '@/data/serviceAgreement'

export type StoredAgreementSignature = {
  signedAt: string
  signerName: string
  signerEmail: string
  tier: AgreementPartyTier
  guestCount: number
  eventDate: string
  depositUsd: number
  /** PNG data URL of drawn signature */
  signatureDataUrl?: string
  agreementId?: string
  pdfBase64?: string
}

function storageKey(tier: AgreementPartyTier) {
  return `chef-abbie-agreement:${tier}`
}

export function loadAgreementSignature(
  tier: AgreementPartyTier,
): StoredAgreementSignature | null {
  try {
    const raw = sessionStorage.getItem(storageKey(tier))
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredAgreementSignature
    if (parsed.tier !== tier) return null
    return parsed
  } catch {
    return null
  }
}

export function saveAgreementSignature(record: StoredAgreementSignature) {
  sessionStorage.setItem(storageKey(record.tier), JSON.stringify(record))
}
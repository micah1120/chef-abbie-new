export const AGREEMENT_TIER_LABELS: Record<string, string> = {
  couple: 'Couple',
  intimate: 'Intimate dinner',
  small: 'Small gathering',
}

export function tierLabel(tier: string) {
  return AGREEMENT_TIER_LABELS[tier] ?? tier
}
import { useOutletContext } from 'react-router-dom'

import type { AdminFormsPayload } from '@/types/admin'

export function useAdminFormsOutlet() {
  return useOutletContext<AdminFormsPayload>()
}
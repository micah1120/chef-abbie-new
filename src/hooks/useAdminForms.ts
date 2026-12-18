import { useQuery } from '@tanstack/react-query'

import { useAuth } from '@/contexts/AuthContext'
import { fetchAdminForms } from '@/lib/adminApi'

export function useAdminForms() {
  const { session } = useAuth()
  const token = session?.access_token

  return useQuery({
    queryKey: ['admin', 'forms', token],
    enabled: Boolean(token),
    queryFn: () => fetchAdminForms(token!),
    refetchOnWindowFocus: true,
  })
}
'use client'

import { useQuery } from '@tanstack/react-query'
import { getCurrentUser } from '../services/auth.service'
import { QUERY_KEYS } from '@/lib/query-keys'

export function useCurrentUser() {
  return useQuery({
    queryKey: QUERY_KEYS.CURRENT_USER,
    queryFn: getCurrentUser,
  })
}

'use client'

import { useRouter } from 'next/navigation'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { logout } from '../services/auth.service'
import { QUERY_KEYS } from '@/lib/query-keys'

export function useLogout() {
  const router = useRouter()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logout,

    onSuccess: async () => {
      await queryClient.removeQueries({
        queryKey: QUERY_KEYS.CURRENT_USER,
      })

      router.replace('/login')
      router.refresh()
    },
  })
}

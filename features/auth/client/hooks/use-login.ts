import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'

import { login } from '../services/auth.service'

export function useLogin() {
  const router = useRouter()
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: () => {
      router.push('/dashboard')
    },
    onError: (error) => {
      console.error(error)
    },
  })
  return mutation
}

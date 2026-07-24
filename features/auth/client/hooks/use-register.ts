import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { register } from '../services/auth.service'

export function useRegister() {
  const router = useRouter()
  const mutation = useMutation({
    mutationFn: register,
    onSuccess: () => {
      router.push('/login')
    },
    onError: (error) => {
      console.error(error)
    },
  })
  return mutation
}

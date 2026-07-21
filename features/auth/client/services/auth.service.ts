import { apiClient } from '@/lib/api-client'
import type {
  User,
  LoginRequest,
  RegisterRequest,
} from '@/features/auth/types/index'

export async function login(data: LoginRequest): Promise<User> {
  return apiClient<User>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function register(data: RegisterRequest): Promise<User> {
  return apiClient<User>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

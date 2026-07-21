import jwt, { SignOptions } from 'jsonwebtoken'
import type { AuthJwtPayload } from '@/features/auth/types/index'

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    throw new Error('JWT_SECRET is not defined')
  }

  return secret
}

const signOptions: SignOptions = {
  expiresIn: '7d',
}

export function generateToken(userId: string): string {
  return jwt.sign(
    {
      userId,
    },
    getJwtSecret(),
    signOptions,
  )
}

export function verifyToken(token: string): AuthJwtPayload {
  return jwt.verify(token, getJwtSecret()) as AuthJwtPayload
}

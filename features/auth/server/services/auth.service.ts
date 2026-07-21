import { prisma } from '@/lib/prisma/client'
import type {
  LoginInput,
  RegisterInput,
} from '../../client/schemas/auth.schema'
import { comparePassword, hashPassword } from '../utils/hash'
import { generateToken } from '../utils/token'

export async function registerUser(input: RegisterInput) {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: input.email,
    },
  })

  if (existingUser) {
    throw new Error('User already exists')
  }

  const passwordHash = await hashPassword(input.password)

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
  })

  const token = generateToken(user.id)

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl,
    },
  }
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: {
      email: input.email,
    },
  })

  if (!user) {
    throw new Error('Invalid email or password')
  }

  const isPasswordValid = await comparePassword(
    input.password,
    user.passwordHash,
  )

  if (!isPasswordValid) {
    throw new Error('Invalid email or password')
  }

  const token = generateToken(user.id)

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl,
    },
  }
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      avatarUrl: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  if (!user) {
    throw new Error('Unauthorized')
  }

  return user
}

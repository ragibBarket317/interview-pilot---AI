import { AUTH_COOKIE_NAME } from '@/features/auth/constants'
import { getCurrentUser } from '@/features/auth/server/services/auth.service'
import { verifyToken } from '@/features/auth/server/utils/token'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const cookieStore = await cookies()

    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 },
      )
    }

    const payload = verifyToken(token)

    const user = await getCurrentUser(payload.userId)

    return NextResponse.json(
      { success: true, message: 'User fetched successfully', data: user },
      { status: 200 },
    )
  } catch {
    return NextResponse.json(
      { success: false, message: 'unauthorized' },
      { status: 401 },
    )
  }
}

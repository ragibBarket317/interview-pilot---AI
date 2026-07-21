import { NextResponse } from 'next/server'
import { registerSchema } from '@/features/auth/client/schemas/auth.schema'
import { registerUser } from '@/features/auth/server/services/auth.service'
import { AUTH_COOKIE_NAME } from '@/features/auth/constants'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const result = registerSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: result.error.flatten(),
        },
        { status: 400 },
      )
    }

    const { user, token } = await registerUser(result.data)

    const response = NextResponse.json(
      {
        success: true,
        user,
      },
      { status: 201 },
    )

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })

    return response
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Internal server error'

    const status = message === 'Email already exists' ? 409 : 500

    return NextResponse.json({ success: false, message }, { status })
  }
}

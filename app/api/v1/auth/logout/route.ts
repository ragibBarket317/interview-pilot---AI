import { NextResponse } from 'next/server'

import { AUTH_COOKIE_NAME } from '@/features/auth/constants'

export async function POST() {
  const response = NextResponse.json(
    {
      success: true,
      message: 'Logged out successfully',
    },
    {
      status: 200,
    },
  )

  //   response.cookies.set({
  //     name: AUTH_COOKIE_NAME,
  //     value: '',
  //     httpOnly: true,
  //     secure: process.env.NODE_ENV === 'production',
  //     sameSite: 'lax',
  //     path: '/',
  //     maxAge: 0,
  //   })

  response.cookies.delete(AUTH_COOKIE_NAME)

  return response
}

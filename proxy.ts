import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { AUTH_COOKIE_NAME, AUTH_ROUTES } from '@/features/auth/constants'

export function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value

  const { pathname } = request.nextUrl

  const isAuthPage =
    pathname === AUTH_ROUTES.LOGIN || pathname === AUTH_ROUTES.REGISTER

  const isProtectedPage = pathname.startsWith(AUTH_ROUTES.DASHBOARD)

  if (!token && isProtectedPage) {
    return NextResponse.redirect(new URL(AUTH_ROUTES.LOGIN, request.url))
  }

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL(AUTH_ROUTES.DASHBOARD, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/login', '/register'],
}

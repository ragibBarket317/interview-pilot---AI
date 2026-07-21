import { NextRequest, NextResponse } from 'next/server'
import { AUTH_COOKIE_NAME } from './features/auth/constants'
import { verifyToken } from './features/auth/server/utils/token'

export function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value

  const { pathname } = request.nextUrl

  const authRoutes = ['/login', '/register']
  const protectedRoutes = ['/dashboard', '/profile', '/history', '/interview']
  let isAuthenticated = false

  if (token) {
    try {
      verifyToken(token)
      isAuthenticated = true
    } catch {
      isAuthenticated = false
    }
  }

  const isAuthRoute = authRoutes.includes(pathname)
  const isProtectedRoute = protectedRoutes.includes(pathname)

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/login',
    '/register',
    '/dashboard/:path*',
    '/profile/:path*',
    '/history/:path*',
    '/interview/:path*',
  ],
}

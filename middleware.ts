import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/auth'

const PUBLIC_ROUTES = ['/auth/login', '/auth/register']
//const ADMIN_ROUTES = ['/dashboard/users']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('auth_token')?.value
  const isPublic = PUBLIC_ROUTES.some(r => pathname.startsWith(r))
  //const isAdmin = ADMIN_ROUTES.some(r => pathname.startsWith(r))

  // Non connecté → login
  if (!token && !isPublic && pathname !== '/') {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // Déjà connecté → dashboard
  if (token && isPublic) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Route admin → vérifier le rôle
  /* if (token && isAdmin) {
     const payload = verifyToken(token)
     if (!payload || payload.role !== 'ADMIN') {
       return NextResponse.redirect(new URL('/dashboard', request.url))
     }
   }*/

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
}

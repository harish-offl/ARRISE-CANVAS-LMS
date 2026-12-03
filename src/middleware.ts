import { type NextRequest, NextResponse } from 'next/server'

// Define public paths that don't require authentication
const PUBLIC_PATHS = ['/', '/login', '/register', '/forgot-password']

export async function middleware(request: NextRequest) {
  // Check for session token in cookies
  const token = request.cookies.get('sb-access-token')?.value
  const refreshToken = request.cookies.get('sb-refresh-token')?.value

  if (!token) {
    // Not authenticated, redirect to login
    const url = new URL('/login', request.url)
    url.searchParams.set('callbackUrl', request.nextUrl.pathname)
    return NextResponse.redirect(url)
  }

  // If authenticated, check role and redirect appropriately
  // We'll handle role-based routing on the client side
  // For now, just let authenticated users proceed

  return NextResponse.next()
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|json|js(?!on)|css|png|jpg|jpeg|gif|svg|webp|ico|webmanifest|txt|csv|doc|docx|xls|xlsx|ppt|pptx)$).*)',
  ],
}
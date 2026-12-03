import { NextResponse, type NextRequest } from 'next/server'
import { updateSupabaseSession } from '@/lib/supabase/auth'

export async function proxy(request: NextRequest) {
  const { response, user, error } = await updateSupabaseSession(request)

  if (
    error &&
    error.name !== 'AuthSessionMissingError' &&
    error.status !== 401
  ) {
    console.error('Could not verify the Supabase session for this request.', error)
    return new NextResponse('Authentication is temporarily unavailable.', { status: 503 })
  }

  if (!user) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    loginUrl.search = ''
    loginUrl.searchParams.set(
      'callbackUrl',
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    )

    const redirectResponse = NextResponse.redirect(loginUrl)
    response.cookies.getAll().forEach((cookie) => redirectResponse.cookies.set(cookie))
    return redirectResponse
  }

  return response
}

export const config = {
  matcher: ['/student/:path*', '/faculty/:path*', '/institution-admin/:path*', '/course/:path*'],
}

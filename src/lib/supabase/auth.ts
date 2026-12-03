import { createClient } from '@supabase/supabase-js'
import { type NextRequest, type NextResponse } from 'next/server'

// Create Supabase client for use in middleware
export const createSupabaseClient = (request: NextRequest) => {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
      },
    }
  )

  return supabase
}

export async function middleware(request: NextRequest) {
  const supabase = createSupabaseClient(request)
  const { data: { user}, error } = await supabase.auth.getUser()

  if (!user || error) {
    const url = new URL('/login', request.url)
    url.searchParams.set('callbackUrl', request.nextUrl.pathname)
    const response = NextResponse.redirect(url)
    response.cookies.delete('sb-access-token')
    response.cookies.delete('sb-refresh-token')
    return response
  }

  // Add user to request for use in getServerSideProps or server components
  ;(request as any).supabaseUser = user

  return NextResponse.next()
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|json|js(?!on)|css|png|jpg|jpeg|gif|svg|webp|ico|webmanifest|txt|csv|doc|docx|xls|xlsx|ppt|pptx)$).*)',
  ],
}
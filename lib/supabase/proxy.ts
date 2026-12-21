import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const isProtected = (p: string) =>
  p.startsWith('/admin') || p.startsWith('/minhas-reservas') || /^\/veiculos\/[^/]+\/reservar$/.test(p)

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
        },
      },
    }
  )

  // getClaims valida a assinatura do JWT e renova a sessão quando necessário
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims
  const { pathname, search } = request.nextUrl

  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone()
    url.pathname = path
    url.search = path === '/login' ? `?next=${encodeURIComponent(pathname + search)}` : ''
    const res = NextResponse.redirect(url)
    response.cookies.getAll().forEach((c) => res.cookies.set(c))
    return res
  }

  if (!claims && isProtected(pathname)) return redirectTo('/login')

  const role = (claims?.app_metadata as { role?: string } | undefined)?.role
  if (pathname.startsWith('/admin') && role !== 'admin') return redirectTo('/')

  return response
}

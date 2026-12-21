import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type SessionUser = { id: string; email?: string; isAdmin: boolean }

export async function getUser(): Promise<SessionUser | null> {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims
  if (!claims) return null
  const role = (claims.app_metadata as { role?: string } | undefined)?.role
  return { id: claims.sub, email: claims.email as string | undefined, isAdmin: role === 'admin' }
}

export async function requireUser() {
  const user = await getUser()
  if (!user) redirect('/login')
  return user
}

// Server Actions são endpoints públicos: sempre revalide o papel aqui (a RLS é a barreira final).
export async function requireAdmin() {
  const user = await requireUser()
  if (!user.isAdmin) redirect('/')
  return user
}

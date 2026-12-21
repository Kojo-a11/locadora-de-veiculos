'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { credentialsSchema, safeNext } from '@/lib/validation'

export async function signIn(formData: FormData) {
  const next = safeNext(String(formData.get('next') ?? ''))
  const parsed = credentialsSchema.safeParse({ email: formData.get('email'), password: formData.get('password') })
  if (!parsed.success) redirect(`/login?error=invalid&next=${encodeURIComponent(next)}`)

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) redirect(`/login?error=credentials&next=${encodeURIComponent(next)}`)
  redirect(next)
}

export async function signUp(formData: FormData) {
  const parsed = credentialsSchema
    .extend({ fullName: z.string().trim().min(2).max(120) })
    .safeParse({ email: formData.get('email'), password: formData.get('password'), fullName: formData.get('fullName') })
  if (!parsed.success) redirect('/cadastro?error=invalid')

  const origin = (await headers()).get('origin') ?? ''
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.fullName }, emailRedirectTo: `${origin}/auth/callback` },
  })
  if (error) redirect('/cadastro?error=signup')
  redirect(data.session ? '/' : '/login?msg=confirm')
}

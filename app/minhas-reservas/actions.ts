'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { requireUser } from '@/lib/auth'
import { uuidOrNull } from '@/lib/validation'

export async function cancelRental(formData: FormData) {
  const id = uuidOrNull(String(formData.get('id') ?? ''))
  if (!id) return
  await requireUser()
  const supabase = await createClient()
  // RLS garante que só a própria locação é afetada; o trigger só permite reserved → cancelled
  await supabase.from('rentals').update({ status: 'cancelled' }).eq('id', id).eq('status', 'reserved')
  revalidatePath('/minhas-reservas')
}

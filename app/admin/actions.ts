'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth'

const schema = z.object({
  id: z.string().uuid(),
  status: z.enum(['in_progress', 'completed', 'cancelled']),
})

export async function updateRentalStatus(formData: FormData) {
  await requireAdmin()
  const parsed = schema.safeParse({ id: formData.get('id'), status: formData.get('status') })
  if (!parsed.success) return
  const supabase = await createClient()
  await supabase.from('rentals').update({ status: parsed.data.status }).eq('id', parsed.data.id)
  revalidatePath('/admin')
}

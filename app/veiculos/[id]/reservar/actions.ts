'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { requireUser } from '@/lib/auth'
import { rentalSchema } from '@/lib/validation'
import { toTimestamptz } from '@/lib/dates'

export async function createRental(formData: FormData) {
  const raw = {
    vehicleId: String(formData.get('vehicleId') ?? ''),
    from: String(formData.get('from') ?? ''),
    to: String(formData.get('to') ?? ''),
  }
  const backUrl = (error: string) =>
    `/veiculos/${encodeURIComponent(raw.vehicleId)}/reservar?from=${encodeURIComponent(raw.from)}&to=${encodeURIComponent(raw.to)}&error=${error}`

  const parsed = rentalSchema.safeParse(raw)
  if (!parsed.success) redirect(backUrl('invalid'))

  const user = await requireUser()
  const supabase = await createClient()

  // Preço, total e status são definidos pelo trigger; o cliente envia só o essencial.
  const { error } = await supabase.from('rentals').insert({
    customer_id: user.id,
    vehicle_id: parsed.data.vehicleId,
    pickup_at: toTimestamptz(parsed.data.from),
    return_at: toTimestamptz(parsed.data.to),
  })

  if (error) {
    if (error.code === '23P01') redirect(backUrl('conflict')) // violação da EXCLUDE (sobreposição)
    if (error.message === 'vehicle_unavailable') redirect(backUrl('unavailable'))
    redirect(backUrl('generic'))
  }
  redirect('/minhas-reservas')
}
